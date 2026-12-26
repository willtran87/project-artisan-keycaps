// Bots play one season after another so that balance can be measured instead of guessed.
//   node tools/playtest.mjs [games] [bots] [seasons]
// Name some bots, with commas between them, to run only those. Each game goes on for that many seasons, and
// the first table is only about the first of them.
//
// The main bots play identically except for one thing: how much risk of not
// covering the bill they accept when entering raffles. The others look for
// strategies that would break the game.

import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import * as G from '../src/season/season.js';
import { LAYOUTS, SIZES, layoutOf } from '../src/gear/boards/boards.js';
import { CASES } from '../src/gear/cases.js';
import { MM, askOdds, askTake, isNew, searchOdds } from '../src/season/mechmarket.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { checkNow, plannedPrice } from '../src/season/interest.js';
import { askedNow, recordOf } from '../src/season/pricecheck.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { DESK, isBoard, isMat, isSwitch } from '../src/gear/deskgear.js';
import { offersOf, theirs, dealtWith, haveThis, worthTo } from '../src/meetup/tables.js';
import { readyStops, stops } from '../src/meetup/meetup.js';
import { others } from '../src/meetup/evening.js';
import { cardOf } from '../src/meetup/hunt.js';
import { comingSpecial, loudAt } from '../src/meetup/hall/venues.js';
import { POTS, WAYS, mouldsOf } from '../src/meetup/stands/workshop.js';

const BOTS = [
  ...[0, 0.05, 0.1, 0.2, 0.3, 0.45, 1].map((risk) => ({ name: `risk ${risk * 100}%`, risk })),
  { name: 'flip all spares', risk: 0.2, flip: true },
  { name: 'enter all + flip', risk: 1, flip: true },
  { name: 'boxes + groups', risk: 0.2, extras: true },
  { name: 'never raffles', risk: -1, extras: true },
  { name: 'no keysets', risk: 0.2, keysets: 'none' },
  { name: 'keysets first', risk: 0.2, keysets: 'all' },
  { name: 'cheap keysets', risk: 0.2, keysets: 'cheap' },
  { name: 'only keysets', risk: -1, keysets: 'all' },
  ...[0, 0.1, 0.2, 0.3, 0.45, 1].map((risk) => ({ name: `skilled ${risk * 100}%`, risk, skilled: true })),
  { name: 'skilled, no sets', risk: 0.2, skilled: true, keysets: 'none' },
  { name: 'skilled + trading', risk: 0.2, skilled: true, trader: true },
  { name: 'skilled + boards', risk: 0.2, skilled: true, boards: true },
  { name: 'skilled + case', risk: 0.2, skilled: true, case: true },
  { name: 'skilled + desk', risk: 0.2, skilled: true, desk: true },
  { name: 'skilled + tables', risk: 0.2, skilled: true, tables: true },
  { name: 'skilled + all', risk: 0.2, skilled: true, trader: true, boards: true, case: true, desk: true, tables: true },
  // Somebody's first season: a few cheap raffles, one keycap set, the odd cap when the board falls short. Then one who finds the rest as well.
  { name: 'newcomer', risk: 0.2, newcomer: true, keysets: 'one' },
  { name: 'newcomer, no set', risk: 0.2, newcomer: true, keysets: 'none' },
  // They leave every cap on the keyboard, because it looks as if it is in use there.
  { name: 'newcomer, keeps all', risk: 0.2, newcomer: true, keysets: 'one', hoards: true },
  { name: 'newcomer + desk', risk: 0.2, newcomer: true, keysets: 'one', desk: true },
  { name: 'newcomer + tables', risk: 0.2, newcomer: true, keysets: 'one', tables: true },
  // Everybody reads on the card that switches will count for more, and that there is a bench. These do something about it.
  { name: 'newcomer + places', risk: 0.2, newcomer: true, keysets: 'one', places: true },
  { name: 'skilled + places', risk: 0.2, skilled: true, places: true },
  { name: 'skilled + desk + places', risk: 0.2, skilled: true, desk: true, places: true },
  // They fill the whole card and find the swap that goes round, every time. Nobody does better than that.
  { name: 'newcomer + evenings', risk: 0.2, newcomer: true, keysets: 'one', evenings: true },
  { name: 'skilled + evenings', risk: 0.2, skilled: true, evenings: true },
  { name: 'only evenings', risk: -1, evenings: true },
  { name: 'newcomer + both', risk: 0.2, newcomer: true, keysets: 'one', desk: true, tables: true },
  ...SIZES.filter((id) => LAYOUTS[id].price).map((id) => ({ name: `only ${LAYOUTS[id].name}`, risk: 0.2, skilled: true, always: id })),
  // They fill in the forum's form, and ask in the price check thread before they post.
  { name: 'newcomer + forum', risk: 0.2, newcomer: true, keysets: 'one', forum: true },
  { name: 'skilled + forum', risk: 0.2, skilled: true, forum: true },
  { name: 'skilled + trading + forum', risk: 0.2, skilled: true, trader: true, forum: true },
  // Looking for ways to break it.
  { name: 'only forum', risk: -1, skilled: true, forum: true, keysets: 'all', dealer: true },
  { name: 'swap all evening', risk: -1, skilled: true, swapper: true },
  { name: 'buy low sell high', risk: -1, skilled: true, dealer: true },
  { name: 'gear flipper', risk: -1, skilled: true, desk: true, tables: true, flipper: true },
  { name: 'only door raffle', risk: -1 },
  { name: 'only places', risk: -1, skilled: true, places: true },
  { name: 'only desk + tables', risk: -1, skilled: true, desk: true, tables: true },
  { name: 'only vouches', risk: -1, skilled: true, tables: true, talker: true },
  { name: 'skilled + vouches', risk: 0.2, skilled: true, tables: true, talker: true },
];

/** How freely they spend. Whoever has a lot of money left over pays more for the same Clout. */
const flush = (S) => Math.max(1, S.cash / 500);

/** The caps on the keys that are in no zone. */
const elsewhere = (S) => { const { small, wide } = layoutOf(S); return S.board.slice(small + wide).filter(Boolean).map((uid) => G.capById(S, uid)); };
/** The ones among them that are worth more as money than as Clout, by what the bots pay for some. */
const idle = (S) => (!S.keepsAll ? elsewhere(S).filter((c) => G.presenceOf(c) * G.RULES.elsewhere * 4 < c.value) : []);

/** The best Clout this collection could have around a keycap set. */
function flexWith(S, own) {
  const T = { caps: S.caps, board: [...S.board], keysets: own ? [own] : [], worn: own?.uid ?? null, layout: S.layout, case: S.case };
  G.arrange(T);
  return G.scoreBoard(T).flex;
}
const bestFlex = (S) => Math.max(...[null, ...S.keysets].map((own) => flexWith(S, own)));
const gain = (S, offer) => flexWith(S, { uid: -1, id: offer.set, shine: offer.shine ?? 1 }) - bestFlex(S);
const wearBest = (S) => {
  const best = [null, ...S.keysets].map((own) => ({ own, flex: flexWith(S, own) })).sort((a, b) => b.flex - a.flex)[0];
  G.wearSet(S, best.own?.uid ?? null);
};

/** Buy a set when it adds enough Clout for its price. */
function shopForSets(S, bot, budget) {
  if (bot.keysets === 'none') return;
  if (bot.keysets === 'one' && S.keysets.length + S.orders.length >= S.season) return;
  const keen = bot.keysets === 'all' ? 12 : 6;
  for (const o of [...S.shop]) {
    const cheap = bot.keysets === 'cheap', price = o.kind === 'run' && cheap ? Math.round((o.price - o.shipping) * 0.8) + o.shipping : o.price;
    if (S.orders.length > (bot.keysets ? 2 : 0) || S.cash - price < budget || gain(S, o) * keen * flush(S) < price) continue;
    if (o.kind === 'run') G.joinRun(S, o.id, cheap ? 'cheap' : 'steady'); else G.buySet(S, o.id);
  }
}

/** For something that is sold in many sizes, the one that adds the most for its price. */
function pickSize(S, d) {
  const best = G.sizesIn(S, d).filter((s) => !d.took?.includes(s.real)).map(({ real }) => { const cap = G.resized(d.cap, real); return { real, worth: adds(S, cap) / (cap.retail + d.shipping) }; }).sort((a, b) => b.worth - a.worth)[0];
  if (best) G.chooseSize(S, d.id, best.real);
  return best?.worth ?? 0;
}

/** The best Clout this collection could have with one cap swapped for another, or added. */
const flexAfter = (S, cap, out) => {
  const T = { ...S, caps: [...S.caps.filter((c) => c.uid !== out), cap], board: S.board.map((u) => (u === out ? null : u)) };
  G.arrange(T);
  return G.scoreBoard(T).flex;
};

// What you buy is on your board next week, not tonight, so it is judged by the collection there will be then.
const ahead = (S) => ({ ...S, board: [...S.board], caps: [...S.caps, ...S.incoming.map((p) => p.cap), ...S.mm.parcels.map((p) => p.cap)] });
const flexAhead = (S) => { const T = { ...ahead(S), week: Math.min(S.week + 1, G.RULES.weeks) }; G.arrange(T); return G.scoreBoard(T).flex; };
/** The Clout a cap would add once it comes. */
const adds = (S, cap) => flexAfter(ahead(S), cap) - flexAhead(S);

/** A swap: yours leaves tonight, and theirs comes next week. What it adds then, or nothing if it would cost tonight's meetup. */
const swapAdds = (S, cap, out) => { const T = ahead(S), left = G.without(S, out); return left < G.target(S) && G.scoreBoard(S).flex >= G.target(S) ? 0 : flexAfter(T, cap, out) - flexAhead(S); };

/** What a careful collector does on r/mechmarket and in the Discord. */
function tradeCaps(S, bot, budget) {
  const deals = [...S.market.posts.map((l) => ({ l, buy: () => G.orderPost(S, l.id) })), ...S.market.chat.map((l) => ({ l, buy: () => G.buyChat(S, l.id) }))];
  for (const { l, buy } of deals) {
    if (bot.dealer ? l.price < l.cap.value * 0.95 && S.cash >= l.price : S.cash - l.price >= budget && adds(S, l.cap) * 4 * flush(S) >= l.price) buy();
  }
  // Swap a cap when it helps. Some people would do it until the hours run out.
  for (let n = 0; n < (bot.swapper ? 8 : 2) && S.hours && S.caps.length; n++) {
    G.arrange(S);
    const give = [...S.caps].sort((a, b) => b.value / (G.presenceOf(b) + 1) - a.value / (G.presenceOf(a) + 1))[n % S.caps.length];
    if (!G.offerCap(S, give.uid)) break;
    const best = S.market.offers.list.map((o) => ({ o, gain: swapAdds(S, o.cap, give.uid) })).filter(({ o }) => S.cash - o.extra >= budget || o.extra <= 0).sort((a, b) => b.gain - a.gain)[0];
    if (best && best.gain * 4 * flush(S) > Math.max(0, best.o.extra) && best.gain > 0) G.swapCap(S, best.o.id);
  }
  if (!G.canPost(S)) return;
  G.arrange(S);
  const spare = [...G.shelf(S), ...idle(S)].sort((a, b) => b.value - a.value)[0], count = (c) => S.caps.filter((x) => x.sculpt === c.sculpt).length;
  const twin = [...S.caps].sort((a, b) => count(b) - count(a))[0];
  if (spare && spare.value > 80) G.postSale(S, spare.uid, Object.keys(MM.asks).sort((a, b) => askTake(spare, b) * askOdds(S, spare, b) - askTake(spare, a) * askOdds(S, spare, a))[0]);
  else if (twin && searchOdds(S, twin.sculpt) > 0.4) G.postSearch(S, twin.sculpt);
}

/** Another keyboard or a case, when it adds enough Clout for its price. */
function shopForGear(S, bot, budget) {
  if (bot.always) G.useLayout(S, bot.always) || G.buyLayout(S, bot.always);
  if (bot.boards) {
    // The best of the ones it has goes on the desk, and a better one is ordered for next week.
    const best = (ids) => ids.map((id) => ({ id, gain: G.tryLayout(S, id), price: LAYOUTS[id]?.price ?? 0 })).filter((x) => x.gain > 0).sort((a, b) => b.gain - a.gain);
    const own = best(S.layouts)[0];
    if (own) G.useLayout(S, own.id);
    const next = !S.gear.length && best(SIZES.filter((id) => LAYOUTS[id].price && !S.layouts.includes(id))).find((x) => S.cash - x.price >= budget && x.gain * 4 * flush(S) >= x.price);
    if (next) G.buyLayout(S, next.id);
  }
  G.arrange(S);
  if (bot.case) {
    const all = Object.values(S.market.cases).flat().filter((l) => l.item !== S.case).map((l) => ({ l, gain: G.tryCase(S, l.item) }));
    const best = all.filter(({ l, gain }) => S.cash - l.price >= budget && gain * 5 * flush(S) >= l.price).sort((a, b) => b.gain - a.gain || CASES[b.l.item].places - CASES[a.l.item].places)[0];
    if (best) G.buyCase(S, best.l.id);
  }
}

/** Real keyboards, mats and switches from Deskworks, r/mechmarket and the Discord, when they add enough Clout for their price. What isn't used any more is sold. */
function shopForDesk(S, bot, budget) {
  const T = ahead(S), better = (ids) => ids.map((id) => ({ id, gain: G.tryGear(T, id) })).filter((x) => x.gain > 0).sort((a, b) => b.gain - a.gain)[0];
  const board = better(S.layouts.filter((id) => id !== S.layout)), mat = better(S.owned.filter((g) => isMat(g.id)).map((g) => g.id));
  if (board) G.useLayout(S, board.id);
  if (mat) G.useMat(S, mat.id);
  const inside = better(S.owned.filter((g) => isSwitch(g.id)).map((g) => g.id));
  if (inside) G.useSwitch(S, inside.id);
  if (bot.flipper) flipThings(S);
  for (const g of [...S.owned]) if (![S.layout, S.mat, S.switch, S.mm.post?.uid].includes(g.id)) G.sellGear(S, g.id);
  // Someone new looks at the shop and r/mechmarket, and buys the first that suits them.
  const lists = S.market.gear, all = [...lists.shop, ...lists.reddit.filter((l) => l.trades >= MM.newcomer), ...(bot.newcomer ? [] : lists.discord)];
  for (const is of bot.noSwitches ? [isBoard, isMat] : [isBoard, isMat, isSwitch]) {
    if (S.gear.some((g) => is(g.id)) || (bot.newcomer && S.owned.some((g) => is(g.id)))) continue;
    const worth = all.filter((l) => is(l.item) && S.cash - l.price >= budget).map((l) => ({ l, gain: G.tryGear(T, l.item, l.switch) })).filter(({ l, gain }) => gain * 4 * flush(S) >= l.price);
    const best = worth.sort((a, b) => b.gain - b.l.price / 6 - (a.gain - a.l.price / 6))[0];
    if (best) G.buyGear(S, best.l.id);
  }
}

/** Somebody who tries to live off it: buys every keyset, keyboard, mat and bag that costs less than it's worth, and posts the dearest one that isn't in use. */
function flipThings(S) {
  for (const l of [...S.market.keysets]) if (l.price < l.value * 0.95) G.buyUsedSet(S, l.id);
  for (const l of Object.values(S.market.gear).flat()) if (l.price < l.value * 0.95) G.buyGear(S, l.id);
  const spare = [...S.keysets.filter((k) => k.uid !== S.worn), ...S.owned.filter((g) => ![S.layout, S.mat, S.switch].includes(g.id))].sort((a, b) => b.value - a.value)[0];
  if (spare) G.postSale(S, spare.uid ?? spare.id, 'quick');
}

/** An evening of dealing: sell what isn't on the board to whoever pays most, and buy what adds enough for its price. */
function dealAtTables(S, bot, budget) {
  if (!G.canDeal(S)) return;
  const people = readyStops(S);
  if (!bot.newcomer) for (const cap of [...G.shelf(S), ...idle(S), ...(bot.flipper ? S.keysets.filter((k) => k.uid !== S.worn) : [])]) {
    const best = people.filter((w) => !dealtWith(S, w).sold).map((w) => ({ w, price: worthTo(S, w, cap).price })).sort((a, b) => b.price - a.price)[0];
    if (best && best.price >= cap.value * 0.85) G.sellTo(S, best.w, cap.uid);
  }
  // Bots that go without keysets, or stop at one, do so here too.
  const sets = () => bot.keysets !== 'none' && !(bot.keysets === 'one' && (S.keysets.length + S.orders.length >= S.season || S.tables?.got.some((g) => g.set)));
  const deals = people.flatMap((w) => { const o = offersOf(S, w); return [...Object.keys(o.caps).map(Number), 'board', 'mat', 'switch', 'case', ...(sets() ? ['set'] : [])].map((what) => ({ w, what, it: theirs(S, w, what) })); })
    .filter(({ it }) => it?.price && S.cash - it.price >= budget && !haveThis(S, it));
  // Only the likely ones are worked out in full.
  const guess = ({ it }) => (it.cap ? G.presenceOf(it.cap) : it.set ? (S.worn ? 4 : 25) : isBoard(it.gear.id) ? 12 : isMat(it.gear.id) || isSwitch(it.gear.id) ? 6 : S.case ? 0 : 3 + G.shelf(S).length + elsewhere(S).length) / it.price;
  let left = bot.newcomer ? 1 : 3, base = null;
  for (const { w, what, it } of deals.sort((a, b) => guess(b) - guess(a)).slice(0, bot.newcomer ? 4 : 7)) {
    if (!left || S.cash - it.price < budget || haveThis(S, it) || (it.set && !sets())) continue;
    base ??= G.homeFlex(S);
    if ((G.dealFlex(S, w, { what }) - base) * 4 * flush(S) >= it.price && G.buyFrom(S, w, what)) { left--; base = null; }
  }
  // Someone who wants everybody to know them buys the cheapest thing on every table.
  if (bot.talker) for (const w of people.filter((p) => !S.known.includes(p.name) && !S.tables?.with[p.name])) {
    const cheap = deals.filter((d) => d.w === w && !haveThis(S, d.it) && (!d.it.set || sets())).sort((a, b) => a.it.price - b.it.price)[0];
    if (cheap && cheap.it.price <= 40 && S.cash - cheap.it.price >= budget) G.buyFrom(S, w, cheap.what);
  }
}

/** A bag of switches in time for the studio, when it adds enough there for its price. */
function readyForStudio(S, budget) {
  if (!comingSpecial(S) || loudAt({ ...S, week: S.week + 1 }) === 1) return;
  const T = ahead(S), all = [...S.market.gear.shop, ...S.market.gear.reddit.filter((l) => l.trades >= MM.newcomer)].filter((l) => isSwitch(l.item) && S.cash - l.price >= budget);
  const best = all.map((l) => ({ l, gain: G.tryGear(T, l.item) })).filter(({ l, gain }) => gain * 2 * flush(S) >= l.price).sort((a, b) => b.gain - b.l.price / 3 - (a.gain - a.l.price / 3))[0];
  if (best) G.buyGear(S, best.l.id);
}
/** Cast a cap. Someone new takes whatever they like the look of, and the others what goes best with what they have. */
function castOne(S, bot, budget) {
  if (!G.canPour(S) || S.cash - 30 < budget) return;
  const all = mouldsOf(S).flatMap((mould) => POTS.map((_, a) => ({ mould, a, b: (a + 5) % POTS.length, way: a % WAYS.length })));
  const pick = bot.newcomer ? all[(S.seed >>> 3) % all.length] : all.map((how) => ({ how, gain: flexAfter(ahead(S), { ...G.pourOf(S, how), uid: -1 }) })).sort((a, b) => b.gain - a.gain)[0].how;
  if (!G.pourCap(S, pick)) return;
  S.stats.cast = 1;
  G.arrange(S);                                        // it goes on tonight
  G.judgeAgain(S);
}

/** This week's form: say so if there is one like it already, and otherwise ask for a cheaper kit if the set would do, or say yes to be polite. */
function fillForm(S, bot) {
  const c = checkNow(S);
  if (!c) return;
  const want = bot.keysets !== 'none' && gain(S, { set: c.set }) * 6 >= plannedPrice(KEYSETS[c.set]);
  G.fillIn(S, want ? (c.odds >= 0.6 ? 'small' : 'yes') : c.same ? 'same' : 'yes');
}
/** Ask what the dearest thing you could spare would fetch, and post it at what the one with the best record says. When nobody has one, the middle price has to do. */
function askAndPost(S) {
  G.arrange(S);
  const spare = [...G.shelf(S), ...idle(S), ...S.keysets.filter((k) => k.uid !== S.worn)].sort((a, b) => b.value - a.value)[0];
  if (!spare || !G.checkPrice(S, spare.uid)) return;
  const said = askedNow(S).said.map((r) => { const { right, of } = recordOf(S, r.who); return { ...r, trust: (right + 0.8) / (of + 2) }; }).sort((a, b) => a.price - b.price);
  const best = [said[1], said[0], said[2]].sort((a, b) => b.trust - a.trust)[0];
  if (spare.value > 30) G.postSale(S, spare.uid, best.price);
}

function playWeek(S, bot) {
  shopForSets(S, bot, bot.keysets === 'all' ? 0 : 70);
  if (bot.extras) for (const d of S.drops) if (['box', 'group'].includes(d.kind)) { if (d.kind === 'group') pickSize(S, d); G.buy(S, d.id); }

  // Enter raffles, best value first, while the risk stays acceptable.
  const open = S.drops.filter((d) => d.kind === 'raffle' && !G.isBanned(S, d));
  // Someone new enters the three cheapest, and one more every season.
  if (bot.newcomer) open.sort((a, b) => a.price - b.price).splice(2 + S.season);
  const worth = (d) => G.presenceOf(d.cap) * d.odds + (S.caps.some((c) => c.sculpt === d.cap.sculpt) ? 3 : 0);
  if (!bot.newcomer) open.sort((a, b) => worth(b) - worth(a));
  if (bot.skilled) for (const d of open) pickSize(S, d);
  for (const d of open) {
    const now = S.drops.filter((x) => x.entered);
    if (G.exposure(S, [...now, d]).short <= bot.risk + 1e-9) G.toggleEntry(S, d.id);
  }
  // Skilled bots spend leftover hours on the flash sale and leftover cash on a box.
  if (bot.skilled) {
    const affordable = (d) => {
      S.cash -= d.price;
      const ok = S.cash >= 0 && G.exposure(S).short <= bot.risk + 1e-9;
      S.cash += d.price;
      return ok;
    };
    for (const d of S.drops) {
      if (d.kind === 'group') for (let n = 0; n < 3 && pickSize(S, d) > (n ? 0.2 : 0) && affordable(d); n++) G.buy(S, d.id);
      if (d.kind === 'flash' && S.hours && affordable(d)) G.camp(S, d.id, Math.min(3, S.hours));
      if (d.kind === 'box' && affordable(d)) G.buy(S, d.id);
    }
  }
  if (bot.forum) fillForm(S, bot);
  G.closeDrops(S);
  while (G.openNext(S));
  for (const l of S.mail.deals) if (l.kind === 'found' && S.cash - l.price > G.amountDue(S) + 40 && adds(S, l.cap) * 4 * flush(S) >= l.price) G.takeFound(S, l.id);

  // Pay the best invoices first; raise money before letting any lapse.
  for (const d of G.invoices(S).sort((a, b) => b.cap.value - a.cap.value)) {
    while (S.cash < d.price) {
      const spare = [...G.shelf(S), ...elsewhere(S)].sort((a, b) => a.value - b.value)[0];
      if (spare) G.dump(S, spare.uid);
      else if (!G.borrow(S)) break;
    }
    if (!G.pay(S, d.id)) G.lapse(S, d.id);
  }
  G.finishMail(S);

  if (bot.skilled && S.market.trade) {
    // Trades swap like for like, so take one whenever next week's board is better for it.
    const { cap, give } = S.market.trade;
    G.arrange(S);
    if (swapAdds(S, cap, give) > 0) G.acceptTrade(S);
  }
  if (bot.keysets !== 'none') {
    if (bot.keysets !== 'one' || S.keysets.length < S.season) for (const l of S.market.keysets) if (S.cash - l.price >= (bot.keysets === 'all' ? 0 : 60) && gain(S, l) * 6 * flush(S) >= l.price) G.buyUsedSet(S, l.id);
    wearBest(S);
    if (bot.keysets !== 'one') for (const own of [...S.keysets]) if (own.uid !== S.worn) G.sellSet(S, own.uid);
  }
  if (bot.forum) askAndPost(S);
  if (bot.trader || bot.swapper || bot.dealer) tradeCaps(S, bot, bot.dealer ? 0 : 60);
  if (bot.boards || bot.case || bot.always) shopForGear(S, bot, 40);
  if (bot.places) readyForStudio(S, 40);
  if (bot.desk) shopForDesk(S, bot, 60);
  G.arrange(S);
  const post = S.mm.post?.uid;
  for (const c of [...G.loose(S), ...idle(S)]) if (c.uid !== post) if (bot.flip || !G.isFlip(S, c)) G.sell(S, c.uid);
  // Buy listings only when the board is about to fall short next week, and there is enough left to enter raffles.
  for (const l of [...S.market.listings].sort((a, b) => a.price - b.price)) {
    if (flexAhead(S) >= G.nextTarget(S)) break;
    if (S.cash + G.RULES.payday - S.debt - l.price >= 100 && adds(S, l.cap) * 4 * flush(S) >= l.price) G.buyListing(S, l.id);
  }
  const { flex, keyset, desk } = G.scoreBoard(S), seen = { flex, keyset: keyset.flex, desk, passed: 0 };
  G.goToMeetup(S);
  if (bot.places) castOne(S, bot, 30);
  if (bot.tables) dealAtTables(S, bot, 60);
  if (bot.evenings) spendEvening(S);
  seen.passed = S.result.passed;
  G.nextWeek(S);
  return seen;
}

/** What there is to do besides looking: the card with things to find, or three people who can help each other. */
function spendEvening(S) {
  if (!S.tonight) return;
  const people = others(stops(S));
  if (S.tonight.what === 'card') {
    // Somebody else for each thing. The ones that the fewest people have go first.
    const used = new Set(), card = [...cardOf(S, people)].sort((a, b) => a.who.length - b.who.length), who = [];
    const fill = (i) => i === card.length || card[i].who.some((name) => { if (used.has(name)) return false; used.add(name); who[i] = name; if (fill(i + 1)) return true; used.delete(name); return false; });
    if (fill(0)) card.forEach((t, i) => G.signCard(S, people, people.find((p) => p.name === who[i]), t.id));
    return;
  }
  for (const p of people) while (G.askAbout(S, p));
  const by = new Map(people.filter((p) => p.swap).map((p) => [p.name, p.swap.wants]));
  for (const a of by.keys()) { const b = by.get(a), c = by.get(b); if (by.get(c) === a && G.bringTogether(S, people, [a, b, c])) break; }
  // Whichever adds the most to the board: their word, or the cap.
  if (S.tonight.done) G.takeThanks(S, adds(S, S.tonight.cap) >= DESK.person * G.newFaces(S).length ? 'cap' : 'word');
}

/** What one season of all the games of a bot comes to. */
const tally = () => ({ keyflex: G.RULES.targets.map(() => []), desk: { board: 0, switches: 0, mat: 0, word: 0, n: 0 }, finished: 0, passed: 0, entered: 0, won: 0, prizes: 0, short: 0, lapsed: 0, weeks: 0, flex: G.RULES.targets.map(() => []), met: G.RULES.targets.map(() => 0), cash: [], caps: [] });

/** The same of two lots of games together. */
const added = (a, b) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, (a[k] ?? 0) + (b[k] ?? 0)]));
const joined = (a, b) => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, typeof v === 'number' ? v + b[k] : k === 'desk' ? added(v, b[k]) : k === 'met' ? v.map((n, i) => n + b[k][i]) : k === 'cash' || k === 'caps' ? [...v, ...b[k]] : v.map((list, i) => [...list, ...b[k][i]])]));

function run({ bot, from, to, seasons }) {
  const each = Array.from({ length: seasons }, tally), ends = {};        // `ends` is which keyboard the first season ended on
  for (let seed = from; seed <= to; seed++) {
    const S = G.newSeason(seed * 7919);
    if (bot.hoards) S.keepsAll = true;
    for (const [i, t] of each.entries()) {
      if (i) G.nextSeason(S);
      while (S.phase !== 'over') {
        const w = S.week - 1, { flex, keyset, desk, passed } = playWeek(S, bot);
        t.flex[w].push(flex); t.keyflex[w].push(keyset); t.met[w] += passed; t.weeks++;
        if (S.phase === 'over') { for (const part of ['board', 'switches', 'mat', 'word']) t.desk[part] += desk[part]; t.desk.n++; }
      }
      t.finished += S.finished; t.passed += S.stats.passed; t.entered += S.stats.entered; t.won += S.stats.won; t.prizes += S.stats.prizes;
      t.short += S.stats.shortWeeks; t.lapsed += S.stats.lapsed; t.cash.push(S.cash); t.caps.push(S.caps.length);
      if (bot.boards && !i) ends[S.layout] = (ends[S.layout] ?? 0) + 1;
    }
  }
  return { each, ends };
}

if (!isMainThread) {
  parentPort.on('message', (job) => parentPort.postMessage(run(job)));
} else {
  const N = +(process.argv[2] ?? 400), seasons = +(process.argv[4] ?? 1);
  const only = process.argv[3]?.split(',').filter(Boolean);
  // Every bot's games are dealt out in lots, so the slow ones don't keep everybody waiting.
  const bots = BOTS.filter((b) => !only?.length || only.some((name) => (name.startsWith('=') ? b.name === name.slice(1) : b.name.includes(name))));
  const lot = Math.max(1, Math.ceil(N / 8)), todo = bots.flatMap((bot, i) => Array.from({ length: Math.ceil(N / lot) }, (_, n) => ({ i, bot, from: n * lot + 1, to: Math.min(N, (n + 1) * lot), seasons }))), sums = [];
  const threads = Math.max(1, Math.min(todo.length, availableParallelism() - 2, 12));
  await Promise.all(Array.from({ length: threads }, () => new Promise((resolve, reject) => {
    const w = new Worker(new URL(import.meta.url));
    let job;
    const next = () => { job = todo.shift(); if (job) w.postMessage(job); else { w.terminate(); resolve(); } };
    w.on('message', ({ each, ends }) => { const sum = sums[job.i]; sums[job.i] = sum ? { each: sum.each.map((t, i) => joined(t, each[i])), ends: added(sum.ends, ends) } : { each, ends }; next(); });
    w.on('error', reject);
    next();
  })));
  const results = sums.map(({ each, ends }, i) => ({ bot: bots[i], each, ...each[0], places: Object.entries(ends).sort((a, b) => b[1] - a[1]).map(([id, n]) => `${(LAYOUTS[id] ?? REALS[id]).name} ${Math.round((100 * n) / N)}%`).join(', ') }));

  console.log(`${N} games per bot\n`);
  console.log('bot               big show  passed  entries/wk  caps won  short weeks  lapsed  door prizes  last week: keyboard, switches, mat, vouches');
  for (const t of results) {
    console.log(t.bot.name.padEnd(17), `${((100 * t.finished) / N).toFixed(0).padStart(7)}%`, `${(t.passed / N).toFixed(1).padStart(5)}/8`,
      (t.entered / t.weeks).toFixed(1).padStart(10), (t.won / N).toFixed(1).padStart(9), (t.short / N).toFixed(2).padStart(12), (t.lapsed / N).toFixed(2).padStart(7), (t.prizes / N).toFixed(1).padStart(12), ['board', 'switches', 'mat', 'word'].map((part) => (t.desk[part] / (t.desk.n || 1)).toFixed(0).padStart(4)).join(''), t.places);
  }
  const good = results.find((t) => t.bot.name === 'risk 20%') ?? results[0];
  const q = (a, p) => a.sort((x, y) => x - y)[Math.floor(a.length * p)];
  console.log(`\nClout by week for ${good.bot.name}: 25th / median / 75th percentile, against what is hoped for`);
  good.flex.forEach((a, i) => a.length && console.log(`  week ${i + 1}: ${q(a, 0.25)} / ${q(a, 0.5)} / ${q(a, 0.75)}   hoped for ${G.RULES.targets[i]}   of which keyset ${q(good.keyflex[i], 0.5)}`));
  if (seasons > 1) for (const { bot, each } of results) {
    console.log(`\n${bot.name}, season after season: meetups that went well, the big show, what is left, and the Clout and how many have enough of it each week`);
    each.forEach((t, i) => console.log(`  ${String(i + 1).padStart(2)}: ${(t.passed / N).toFixed(1)}/8 ${((100 * t.finished) / N).toFixed(0).padStart(4)}%  $${String(q(t.cash, 0.5)).padEnd(6)} ${String(q(t.caps, 0.5)).padStart(3)} caps  ${t.flex.map((a, w) => `${q(a, 0.5)} (${Math.round((100 * t.met[w]) / N)}%)`.padStart(12)).join('')}`));
  }
}
