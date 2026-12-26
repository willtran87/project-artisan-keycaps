// Buying from, selling to and swapping with whoever is behind a table at the meetup. closeup.js
// shows it: a line under the thing you're looking at, the keys below the card, and on the card
// a list of what you own when you have to pick something. The rules are in tables.js and season.js.

import * as G from '../season/season.js';
import { dealtWith, evenUp, hadFrom, haveIt, haveSet, haveThis, isGone, offersOf, theirs, worthTo } from './tables.js';
import { about, goesIn, isBoard, isCase, isSwitch } from '../gear/deskgear.js';
import { caseBack } from '../gear/cases.js';
import { facts } from '../season/setmarket.js';
import { idOf } from '../season/mechmarket.js';
import { DEAL } from './talk/sayings.js';
import { another, fill } from './talk/talk.js';

/** What somebody says they're after. */
const wants = ({ by, is }) => (by === 'colour' ? `${is === 'Neutral' ? 'neutral' : is.toLowerCase()} caps` : `caps by ${is}`);
/** Which of theirs a tab is about. */
const whatIs = (at) => (at.tab && at.tab !== 'caps' ? at.tab : at.cap);

/**
 * `at.deal` is the list that is open: { how: 'sell' or 'swap', what, mine }. `changed()` draws the card and
 * its keys again, `say` is whoever you're dealing with, and `wear(uid)` the key that takes a cap to your own table, or null.
 * Null if there is nobody here to deal with.
 */
export function dealing(play, { stop, at, say, wear, changed }) {
  const { S, h, key, wide, picture, nameOf, made, clout, roll, thock, kept, desk, sets, cases, purse: cash } = play;      // `cash()` is what you know you have: the prize for tonight may be in `S.cash` before anybody has told you
  if (stop.kind !== 'board' || stop.id === 'you' || !G.canDeal(S)) return null;
  let base = null;
  const sums = new Map();
  /**
   * What a deal does to your Clout, tonight if you can still change your board, or else from next week on. Each answer is kept until something changes. Arranging doesn't always
   * find the best there is, so now and then it does better with a cap less. Giving one away is never said to be worth more than keeping it.
   */
  const sum = ({ what, mine }) => {
    const id = `${what}/${mine}`;
    if (!sums.has(id)) { const n = G.dealFlex(S, stop, { what, mine }) - (base ??= G.homeFlex(S)); sums.set(id, mine === undefined ? n : Math.min(n, sum({ what }))); }
    return sums.get(id);
  };
  const change = (deal) => clout(sum(deal));
  const nameOfWhat = (what) => { const it = theirs(S, stop, what); return it?.cap?.name ?? (it?.set ? facts(it.set) : about(it?.gear.id))?.name; };
  /** What they say is about when you get it: now, or when everybody packs up. */
  const words = (what) => (G.canAdjust(S) ? DEAL.now : DEAL)[what];
  /** Something that you have from them already. */
  function yours(what, { cap, set }) {
    if (cap) return !G.capById(S, cap.uid) ? 'You\'ve passed it on already.' : S.board.includes(cap.uid) ? 'It\'s yours, and it\'s on your board.' : G.canAdjust(S) && G.fitsOn(S, cap) ? 'It\'s yours, so it can go on your board tonight.' : 'It\'s yours.';
    return what === 'switch' ? 'A bag of these is yours already.' : `${set ? 'They\'re' : 'It\'s'} yours already. What you see here is their second ${set ? 'set' : 'one'}.`;
  }
  const done = (words) => { sums.clear(); base = null; at.deal = null; at.page = 0; roll(5, 0.04); kept(); changed(); say(words); };

  /** Under what you're looking at: what it would take, and what it would do for you. */
  function line(what = whatIs(at)) {
    if (what === null) return null;
    const had = hadFrom(S, stop, what);
    if (had) return h('p', { class: 'asks good' }, yours(what, had));
    if (dealtWith(S, stop).got.includes(what)) return h('p', { class: 'asks good' }, what === 'switch' ? 'A bag of these is yours. You take it home tonight.' : 'It\'s yours. You take it home tonight.');
    const it = theirs(S, stop, what);
    if (!it) return h('p', { class: 'asks soft' }, 'Not for sale');
    if (what === 'switch' && haveIt(S, it.gear.id)) return h('p', { class: 'asks soft' }, 'They\'re selling a spare bag, but you have these');
    if (haveThis(S, it)) return h('p', { class: 'asks soft' }, `For sale, but you have one${what === 'case' && S.case !== it.gear.id ? ' coming' : ''}`);
    const back = what === 'case' && S.case && !isGone(S, { id: S.case }) ? caseBack(S) : 0;
    return h('p', { class: 'asks' }, it.price ? h('b', { class: 'num' }, `$${it.price}`) : h('b', {}, 'Only for a swap'), change({ what }), what === 'switch' && h('span', { class: 'soft' }, goesIn(S.layout, it.gear.id) ? 'for a spare bag of these' : `for a spare bag. They don't fit the ${about(S.layout)?.name ?? 'keyboard you use'}`), back > 0 && h('span', { class: 'soft' }, `Deskworks gives you $${back} for yours`));
  }

  const open = (how, what) => () => {
    at.deal = { how, what, mine: null }; at.page = 0;
    thock({ gain: 0.6 });
    changed();
    say(fill(another(DEAL[how]), { wants: wants(offersOf(S, stop).likes) }));
  };
  const shut = () => { at.deal = null; at.page = 0; changed(); };

  /** What you could give them, with what they'd pay for it or what evens it up. */
  function mine() {
    const { how, what } = at.deal, all = G.spareAt(S, stop).map((it) => ({ it, id: idOf(it) }));
    if (how === 'sell') return all.map((o) => ({ ...o, ...worthTo(S, stop, o.it) })).sort((a, b) => b.price - a.price);
    return all.map((o) => ({ ...o, extra: evenUp(S, stop, what, o.it) })).filter((o) => o.extra !== null).sort((a, b) => Math.abs(a.extra) - Math.abs(b.extra));
  }
  const terms = ({ price, extra }) => (price !== undefined ? `$${price}` : extra > 0 ? `Pay $${extra}` : extra < 0 ? `Get $${-extra}` : 'Even');

  /** One of yours in the list. A whole name takes as many lines as it needs. */
  function row(o) {
    const { it, id, keen } = o, { how, what } = at.deal, cap = !!it.sculpt, set = !cap && !!it.uid, flip = how === 'sell' && cap && G.isFlip(S, it);
    return h('button', { type: 'button', class: 'offer', 'data-key': `mine-${id}`, 'aria-pressed': String(at.deal.mine === id), onclick: () => { at.deal.mine = id; thock({ gain: 0.5 }); changed(); } },
      h('span', { class: 'shot' }, cap ? picture(it, 46, 48) : set ? sets.shot(it, 46) : isCase(it.id) ? cases.shot(it.id, 46) : desk.shot(it, 46)),
      h('span', { class: 'about' }, h('b', {}, cap ? nameOf(it) : (set ? facts(it) : about(it.id)).name), h('span', { class: 'soft' }, cap ? made(it) : set ? 'Your keyset' : isBoard(it.id) ? 'Your keyboard' : isCase(it.id) ? 'Your case' : isSwitch(it.id) ? 'Your bag of switches' : 'Your deskmat'),
        h('span', { class: 'traits' }, change(how === 'sell' ? { mine: id } : { what, mine: id }), keen && how === 'sell' && h('span', { class: 'good' }, 'Just what they\'re after'), flip && h('span', { class: 'bad' }, G.flipBans(S, it) ? 'A flip, and gets you banned' : 'A flip, Rep down 1'))),
      h('b', { class: 'num' }, terms(o)));
  }

  /** The card while a list is open, as parts for dealCard in gearcards.js. */
  function list() {
    const { how, what } = at.deal, { likes, purse } = offersOf(S, stop), all = mine(), it = theirs(S, stop, what);
    return [h('div', { class: 'gear-name' }, h('h3', {}, how === 'sell' ? 'Sell them something' : `Swap for ${what === 'switch' ? 'a bag of ' : ''}${nameOfWhat(what)}`),
      h('p', { class: 'soft' }, how === 'sell' ? `They're after ${wants(likes)}, and have $${purse} on them.` : it?.cap ? 'A cap goes for one from the same size of run.' : 'They\'d take a cap, a keyset or something for the desk.')),
    ...(all.length ? all.map(row) : [h('p', {}, how === 'sell' ? 'You have nothing left to sell.' : 'You have nothing that they\'d swap it for.')])];
  }

  const buy = (what) => () => {
    const it = theirs(S, stop, what), name = nameOfWhat(what);
    if (G.buyFrom(S, stop, what, cash())) done(fill(another(words(it.set ? 'set' : it.gear ? 'gear' : 'cap')), { name }));
  };
  function agree() {
    const { how, what, mine: id } = at.deal, o = mine().find((m) => m.id === id);
    if (how === 'sell' ? G.sellTo(S, stop, id) : G.swapWith(S, stop, what, id, cash())) done(fill(another(words(how === 'swap' ? 'swapped' : o.keen ? 'keen' : 'sold')), { price: `$${o.price}` }));
  }

  /** The keys that go with it. The first one is what you most likely came for. */
  function keys() {
    if (at.deal) {
      const o = mine().find((m) => m.id === at.deal.mine), sell = at.deal.how === 'sell', short = o?.extra > 0 && o.extra > cash();
      return [key(!o ? (sell ? 'Sell' : 'Swap') : sell ? `Sell for $${o.price}` : o.extra > 0 ? `Swap and pay $${o.extra}` : o.extra < 0 ? `Swap and get $${-o.extra}` : 'Swap', agree, { id: 'deal-agree', accent: true, disabled: !o || short, title: short ? `You have $${cash()}` : undefined })];
    }
    const what = whatIs(at), it = what === null ? null : theirs(S, stop, what), have = !!it && haveThis(S, it), had = what === null ? null : hadFrom(S, stop, what);
    return [had && wear(had.cap?.uid), it?.price && !have && key(`Buy, $${it.price}`, buy(what), { id: 'deal-buy', accent: true, disabled: cash() < it.price, title: cash() < it.price ? `You have $${cash()}` : G.canAdjust(S) ? 'It\'s yours at once, so you can use it tonight' : 'You take it home tonight' }),
      it && !have && !dealtWith(S, stop).swapped && key('Swap', open('swap', what), { id: 'deal-swap', accent: !it.price, title: 'Pick something of yours for it' }),
      !wide() && sell()].filter(Boolean);
  }
  /** There is no room for this one with the others on a wide page, so there it goes beside their name. */
  const sell = () => !dealtWith(S, stop).sold && key('Sell', open('sell'), { id: 'deal-sell', mini: wide(), title: 'Sell them something of yours' });

  return { line, list, keys, shut, beside: () => (wide() ? sell() : null) };
}

/** What somebody has for sale, in a few words for the label over their table. Null if there's nothing. */
export function selling(S, stop) {
  if (stop.kind !== 'board' || stop.id === 'you' || !G.canDeal(S)) return null;
  const { caps, board, mat, switch: bag, set, case: box } = offersOf(S, stop), left = Object.keys(caps).filter((uid) => theirs(S, stop, +uid)), sold = left.filter((uid) => caps[uid]).length, swaps = left.length - sold;
  const all = [sold && (sold === 1 ? ['a cap', 'a cap'] : [`${sold} caps`, `${sold} caps`]), board && theirs(S, stop, 'board') && !haveIt(S, board.id) && ['their keyboard', 'keyboard'], set && theirs(S, stop, 'set') && !haveSet(S, set.id) && ['their keyset', 'keyset'], mat && theirs(S, stop, 'mat') && !haveIt(S, mat.id) && ['a deskmat', 'mat'], bag && theirs(S, stop, 'switch') && !haveIt(S, bag.id) && ['switches', 'switches'], box && theirs(S, stop, 'case') && !haveIt(S, box.id) && ['a case', 'case']].filter(Boolean);
  const things = all.map(([whole, short]) => (all.length > 4 ? short : whole)), last = things.pop();      // the label is one line
  return last ? `Selling ${things.length ? `${things.join(', ')} and ` : ''}${last}` : swaps ? `Swapping ${swaps === 1 ? 'a cap' : `${swaps} caps`}` : null;
}
