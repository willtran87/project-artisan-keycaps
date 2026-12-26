// The screens for r/mechmarket and the MechMarket Discord, and the letters that come of
// them on Mail Day. Both places are real. Nobody who posts on them here is. play.js
// lends its own building blocks through `play`.

import * as G from '../season/season.js';
import { MM, SITE, as, askOdds, askPrice, askTake, haggleOdds, haggled, idOf, isNew, searchOdds, searchable } from '../season/mechmarket.js';
import { hash } from '../season/chance.js';
import { sculptName } from '../caps/caps.js';
import { about, isBoard, isMat, isSwitch } from '../gear/deskgear.js';
import { facts as setFacts, keysOn } from '../season/setmarket.js';
import { askedLast, askedNow, recordOf, regulars, wasRight } from '../season/pricecheck.js';
import { PATTER } from '../meetup/talk/sayings.js';
import { list } from '../gear/keysets/setwords.js';
import { Comes, Swaps, bought, comes, due, hear, isShow, isSure, paid, swapped } from '../season/express.js';

export const REDDIT = { id: 'mechmarket', name: SITE.reddit, tagline: 'Have, want, timestamp' };
export const DISCORD = { id: 'discord', name: SITE.discord, tab: 'Discord', tagline: 'Slow mode is on' };

const pct = (v) => `${Math.round(v * 100)}%`;
const hours = (n) => (n === 1 ? '1 hour' : `${n} hours`);
const PLACES = ['US-TX', 'US-CA', 'US-NY', 'US-WA', 'US-IL', 'CA-ON', 'CA-BC', 'UK', 'EU-DE', 'EU-NL', 'SG', 'AU'];
const from = (l) => PLACES[hash(`${l.id}/from`) % PLACES.length];
// Said with the cap's name in front, so they read as a message.
const patter = (l) => PATTER[hash(`${l.id}/patter`) % PATTER.length];

export function tradeScreens(play) {
  const { h, key, cx, act, stage, strip, cash, ui, picture, badge, facts, adds, clout, costs, isPosted, presenceBeside, misfit, made, nameOf, colour, avatar, ownCard, sellerOf, roll, thud, react, celebrate, desk, sets } = play;
  const who = (l) => sellerOf({ uid: l.id });
  const mm = () => play.S.mm;
  const trades = (n) => `${n} confirmed ${n === 1 ? 'trade' : 'trades'}`;
  const own = (cap) => play.S.caps.some((c) => c.sculpt === cap.sculpt && c.uid !== cap.uid) && h('span', { class: 'good' }, play.wide() ? 'You own one' : 'Owned');
  const got = (rule, note) => act(() => { const ok = rule(); if (ok) { roll(4); react('yes', '+'); } return ok; }, note);

  /** What each of them is called: a cap, a keyset, or something for the desk, as `as` in mechmarket.js has them. */
  const called = ({ cap, set, gear }) => (cap ?? (set ? setFacts(set) : about(gear.id))).name;
  const kindOf = ({ cap, set, gear }) => (cap ? 'cap' : set ? 'keyset' : isBoard(gear.id) ? 'keyboard' : isMat(gear.id) ? 'mat' : 'switches');
  /** A thing of yours as a card, with a key under it. */
  const holding = (it, label, onclick, props, flag) => (it.sculpt ? ownCard(it, label, onclick, props, flag) : (it.uid ? sets : desk).holding(it, key(label, onclick, { ...props, mini: true }), flag));
  /** What you own besides caps. */
  const others = () => [...play.S.keysets, ...play.S.owned.filter((g) => !G.onlyBoard(play.S, g.id))];

  /** One thing in a list, with a dated note in the photo of a cap. */
  const thing = (l, { cls, title, lines, buttons, off }) => h('article', { class: cx('post', cls, !l.cap && 'rig', off && 'off') },
    h('div', { class: 'photo' }, l.set ? sets.shot(l.set, play.wide() ? 148 : 64, play.wide() ? 78 : 59) : l.gear ? desk.shot(l.gear, play.wide() ? 146 : 62) : [picture(l.cap, play.wide() ? 92 : 68), badge(l.cap), h('span', { class: 'note' }, who(l), h('br'), `week ${play.S.week}`)]),
    h('div', { class: 'about' }, h('h3', {}, title), lines), h('div', { class: 'deal' }, buttons));
  /** On a phone there is only room to say that a cap goes on no key of yours, and not also that it would add nothing. */
  const traits = (cap, more) => { const not = misfit(cap), all = !not || play.wide(); return h('p', { class: 'traits' }, colour(cap), all && presenceBeside(cap, more), all && more, not, own(cap)); };

  // --- r/mechmarket ------------------------------------------------------------------------------

  /** How far to trust a seller. The tall stage has no room for the note beside it, so there a new seller's says the risk. */
  const flair = (l) => h('span', { class: 'flair' }, play.wide() ? trades(l.trades) : isNew(l) && !isSure(play.S) ? `${pct(MM.ghost)} never ship` : `${l.trades} trades`);
  /** A post: who has what, and what they want for it. */
  const post = (l) => thing(l, { cls: 'reddit', off: l.sold,
    title: [play.wide() && h('span', { class: 'soft' }, `[${from(l)}] `), '[H] ', nameOf(l.cap), play.wide() && h('span', { class: 'soft' }, ' [W] PayPal')],
    lines: [h('p', {}, made(l.cap)), traits(l.cap, !l.sold && adds(l.cap)), play.wide() && h('p', { class: 'traits' }, flair(l), h('span', { class: 'soft' }, isNew(l) ? (isSure(play.S) ? 'New here, but it comes before the convention' : `New here. ${pct(MM.ghost)} never ship, and you'd be refunded`) : 'Timestamp checks out'))],
    buttons: [h('p', { class: 'price' }, cash(l.price)), !play.wide() && flair(l), l.sold ? h('p', { class: 'good' }, bought(play.S))
      : key('Buy', () => got(() => G.orderPost(play.S, l.id), paid(play.S, l.cap.name, true)), { id: `post${l.id}`, accent: true, disabled: play.S.cash < l.price, title: isNew(l) && !isSure(play.S) ? `A new seller. ${pct(MM.ghost)} of them never ship, and then you get your money back` : Comes(play.S) })] });

  /** Writing your own: how much to ask for something of yours. */
  function composer(it) {
    const { S } = play, cap = it.sculpt ? it : null, flip = cap && G.isFlip({ ...S, week: S.week + 1 }, cap), many = !cap && !it.uid && isSwitch(it.id), them = many ? 'them' : 'it';
    const asked = askedNow(S), heard = asked?.id === idOf(it) && [...new Set(asked.said.map((r) => r.price))].sort((a, b) => a - b).map((n) => `$${n}`);
    const ask = (id) => key(`$${askPrice(it, id)}, ${pct(askOdds(S, it, id))}`, () => act(() => { const ok = G.postSale(S, idOf(it), id); if (ok) { ui.write = null; react('enter'); } return ok; }, `Posted. ${hear(S)}`),
      { id: `ask-${id}`, accent: true, title: `${MM.asks[id].name}. ${pct(askOdds(S, it, id))} chance that ${many ? 'they sell' : 'it sells'}, and you'd get $${askTake(it, id)} after fees` });
    const stays = cap ? 'It stays on your board until it sells.' : isBoard(it.id) && S.layout === it.id ? 'You can use it until it sells. Then your caps move to the best of your others.' : `You can use ${them} until ${many ? 'they sell' : 'it sells'}.`;
    return stage(cap, { ...(cap ? { label: [facts(cap)] } : (it.uid ? sets : desk).top(it)), id: `write${idOf(it)}`,
      actions: [h('p', { class: 'price' }, h('b', {}, 'What do you ask?'), h('span', { class: 'soft extra' }, heard ? `The thread said ${list(heard)}` : `${many ? 'They\'re' : 'It\'s'} worth about $${it.value}`)),
        h('div', { class: 'keys asks' }, Object.keys(MM.asks).map(ask), key('Back', () => { ui.write = null; play.redraw(); }, { id: 'ask-back' })),
        h('p', { class: 'soft' }, flip ? (play.wide() ? 'Selling it so soon is a flip, and costs 1 Rep.' : 'It\'s a flip, and costs 1 Rep.') : play.wide() ? `${stays} Buyer protection takes ${pct(MM.fee)}.` : `You keep ${them} until ${many ? 'they sell' : 'it sells'}.`)] });
  }

  // The price check thread: you show something of yours, and three people name a figure.

  /** Who turned out to know, once the week is over. */
  const knew = (c) => { const right = c.said.filter((r) => wasRight(c, r)).map((r) => r.who); return `${list(right)} ${right.length > 1 ? 'were' : 'was'} right.`; };
  const record = (who) => { const { right, of } = recordOf(play.S, who); return of ? `right ${right} of ${of}` : 'new to you'; };
  function checking() {
    const { S } = play, c = askedNow(S), last = askedLast(S), big = play.wide();
    if (!c) return stage(null, { id: 'check', name: 'Price check', kind: 'checking', label: [h('p', {}, h('b', {}, 'Price checks only. No deals in here.')), h('p', {}, 'Pick something of yours below. Three people will say what it would sell for this week. At least one will be a long way off, so remember who gets it right.'),
      last && h('p', {}, `Last time you asked about ${called(last.it)}. The best offer was $${last.top}. ${knew(last)}`)],
    actions: last && h('ul', { class: 'records' }, regulars(S).map(({ who: name, right, of }) => h('li', {}, big && avatar(name), h('b', {}, name), h('span', { class: 'soft' }, `${right} of ${of}`)))) });
    const { cap = null, set, gear } = c.it, mine = mm().post, still = G.canPost(S) && G.yours(S, c.id) && !G.onlyBoard(S, c.id), it = cap ?? set ?? gear;
    const ask = (price) => key(`Ask $${price}`, () => act(() => { const ok = G.postSale(S, c.id, price); if (ok) react('enter'); return ok; }, `Posted. ${hear(S)}`), { id: `named-${price}`, accent: true, title: `Post it at $${price}. That takes ${hours(MM.post)}` });
    const note = mine?.uid === c.id ? `Posted at $${mine.price}. ${hear(S)}` : mine ? 'You already have a post up this week.' : !G.yours(S, c.id) ? 'It isn\'t yours any more.' : S.hours < MM.post ? 'You\'re out of hours, so it can\'t go up for sale this week.' : big ? `It sells if you don't ask more than the best offer. A post takes ${hours(MM.post)}.` : `A post takes ${hours(MM.post)}.`;
    return stage(cap, { ...(!cap && (set ? sets : desk).top(it)), id: `check${c.week}`, kind: 'checking', sized: true, label: h('p', { class: 'soft' }, `Usually worth about $${it.value}. This week three people say:`),
      actions: [h('ul', { class: 'replies' }, c.said.map((r) => h('li', {}, h('p', {}, h('b', {}, r.who), h('span', { class: 'soft' }, ` ${record(r.who)}`)), h('p', { class: 'line' }, r.line), still ? ask(r.price) : h('p', { class: 'price' }, cash(r.price))))), h('p', { class: 'soft' }, note)] });
  }

  function reddit() {
    const { S } = play, { posts } = S.market, dark = S.news?.id === 'blackout', mine = mm().post;
    const writing = ui.write && G.canPost(S) && G.yours(S, ui.write), posting = mine?.kind === 'sell' && G.yours(S, mine.uid), more = others();
    // Which of yours to show below: caps, everything else, or the sculpts you could ask for.
    const shown = mine ? (posting ? (posting.sculpt ? 'caps' : 'gear') : 'want') : ui.want === 'gear' && !more.length ? 'caps' : ui.want || 'caps';
    // What there is to show, one kind at a time: an id, a name, its rows and how many are left.
    const kinds = [['caps', play.wide() ? 'Artisans' : 'Caps', posts.map(post), posts.filter((l) => !l.sold).length], ['gear', play.wide() ? 'Keyboards and mats' : 'Gear', desk.rows('reddit', 'gear'), desk.left('reddit', 'gear')], ['switches', 'Switches', desk.rows('reddit', 'switches'), desk.left('reddit', 'switches')], ['cases', 'Cases', play.cases.rows('reddit'), play.cases.left('reddit')]].filter(([id, , rows]) => id === 'caps' || rows.length);
    if (G.canCheck(S)) kinds.push(['check', play.wide() ? 'Price check' : 'Prices', [], 0]);
    const [kind, , rows] = kinds.find(([id]) => id === ui.flair) ?? kinds[0];
    const nav = kinds.length > 1 && h('nav', { class: 'flairs', 'aria-label': 'What to show' }, kinds.map(([id, name, , n]) => h('button', { type: 'button', class: 'flair', 'data-key': `flair-${id}`, 'aria-pressed': String(id === kind), onclick: () => { ui.flair = id; ui.write = null; play.redraw(); } }, name, n > 0 && h('b', { class: 'num' }, n))));
    const checked = kind === 'check' && !writing && askedNow(S);
    const top = writing ? composer(writing) : kind === 'check' ? checking() : rows.length ? h('section', { class: 'posts', 'aria-label': 'For sale on r/mechmarket' }, rows)
      : stage(null, { id: 'noposts', name: dark ? 'Gone dark' : 'No posts', label: h('p', {}, dark ? 'The subreddit is closed in protest this week. People have moved to the Discord.' : 'Nobody is selling this week.') });
    const turn = (want) => () => { ui.want = want; ui.write = null; play.redraw(); };
    const yours = mine && (mine.kind === 'sell' ? `[H] ${posting ? called(as(posting)) : ''} [W] $${mine.price}` : `[W] ${sculptName(mine.sculpt)}`);
    const title = mine ? h('h2', { class: 'mine', title: yours }, `Your post: ${yours}`)
      : h('div', { class: 'keys' }, key('Sell a cap', turn('caps'), { id: 'post-sell', mini: true, pressed: shown === 'caps' }), more.length > 0 && key(play.wide() ? 'Sell a keyset or gear' : 'Sell gear', turn('gear'), { id: 'post-gear', mini: true, pressed: shown === 'gear' }), key(more.length > 0 && !play.wide() ? 'Ask' : 'Ask for a sculpt', turn('want'), { id: 'post-want', mini: true, pressed: shown === 'want', title: 'Ask for a sculpt' }));
    const why = S.hours < MM.post ? 'You\'re out of hours this week.' : mine ? `One post a week. ${hear(S)}` : `A post takes ${hours(MM.post)}. Your flair: ${trades(mm().trades)}.`;
    const seeking = shown === 'want', off = !G.canPost(S);
    const cards = seeking ? searchable(S).map((sculpt) => () => {
      const cap = { sculpt, cw: { real: 0 }, name: sculptName(sculpt), uid: `want${sculpt}` }, asked = mine?.sculpt === sculpt;
      return h('div', { class: cx('tile', 'own', asked && 'entered') }, h('span', { class: 'shot', title: `${cap.name} by ${G.makerOf(cap)}` }, picture(cap, play.thumb()), asked && h('span', { class: 'flag' }, 'Asked')), h('span', { class: 'tile-name' }, cap.name),
        key(`Ask, ${pct(searchOdds(S, sculpt))}`, () => act(() => { const ok = G.postSearch(S, sculpt); if (ok) react('hope'); return ok; }, `Posted. If somebody has a ${cap.name}, you'll hear on Mail Day.`), { id: `want${sculpt}`, mini: true, disabled: off, title: `${pct(searchOdds(S, sculpt))} chance that somebody will part with one` }));
    }) : (shown === 'gear' ? more : S.caps).map((it) => () => { const id = idOf(it), on = posting === it; return holding(it, on ? `$${mine.price}` : 'Post', () => { ui.write = id; play.redraw(); }, { id: `write${id}`, disabled: off }, on && 'Posted'); });
    if (kind === 'check' && !writing) return { top, nav, path: 'price check', row: strip('mechmarket/check', 'Ask about one of yours', [...S.caps, ...more].map((it) => () => { const id = idOf(it), on = checked?.id === id;
      return holding(it, on ? 'Asked' : 'Ask', () => act(() => { const ok = G.checkPrice(S, id); if (ok) react('type'); return ok; }, 'Three people answered.'), { id: `check${id}`, disabled: !!checked }, on && 'Asked'); }), { note: checked ? 'One a week. Next week you\'ll see who was right.' : 'It\'s free, and you can ask once a week.' }) };
    return { top, nav, path: writing ? 'submit' : kind === 'caps' ? 'new' : kind, row: strip(`mechmarket/${shown}`, title, cards, { note: why }) };
  }

  // --- the Discord -----------------------------------------------------------------------------------

  const message = (l, says, buttons, off, more) => {
    const [name, kind] = l.cap ? [h('p', { title: `${l.cap.name}, ${made(l.cap)}` }, h('b', {}, nameOf(l.cap)), `, ${sculptName(l.cap.sculpt)}`)] : l.set ? sets.said(l.set) : desk.said(l.gear);
    return thing(l, { cls: 'chatter', off, title: [avatar(who(l)), h('b', {}, who(l)), h('span', { class: 'soft extra' }, ` ${says}`)], lines: [name, l.cap ? traits(l.cap, more) : h('p', { class: 'traits' }, kind, more)], buttons });
  };
  /** What a swap does to your Clout once theirs has come. Working it out takes a while, so each answer is kept until you own something else. */
  const swaps = { of: '', seen: new Map() };
  function swapAdds(l, give) {
    const { S } = play, of = JSON.stringify([S.seed, S.week, give, keysOn(S), S.layout, S.mat, S.switch, S.case, S.caps.map((c) => c.uid), others().map(idOf)]);
    if (l.cap && G.capById(S, give)) return adds(l.cap, give);
    if (swaps.of !== of) Object.assign(swaps, { of, seen: new Map() });
    if (!swaps.seen.has(l.id)) swaps.seen.set(l.id, G.trySwap(S, give, l));
    return clout(swaps.seen.get(l.id));
  }


  function selling() {
    const { S } = play;
    return S.market.chat.map((l) => {
      const low = haggled(l), odds = haggleOdds(S);
      return message(l, l.gone ? 'sold it to somebody else' : patter(l), l.sold ? h('p', { class: 'good' }, bought(S)) : l.gone ? h('p', { class: 'soft' }, 'Sold') : h('div', { class: 'keys' },
        key(`Buy $${l.price}`, () => got(() => G.buyChat(S, l.id), paid(S, l.cap.name)), { id: `chat${l.id}`, accent: true, disabled: S.cash < l.price, title: Comes(S) }),
        !l.asked && key(play.wide() ? `Offer $${low}, ${pct(odds)}` : `$${low}? ${pct(odds)}`, () => act(() => { const ok = G.haggle(S, l.id); if (ok) { if (l.gone) { thud(0.05); react('grump'); } else { roll(3); react('sly', '%'); } } return ok; }, () => (l.gone ? `${who(l)} sold it to somebody else.` : `${who(l)} said yes. It's $${l.price} now.`)),
          { id: `haggle${l.id}`, title: `${pct(odds)} chance that they agree. If they don't, they sell it to somebody else` })), l.gone, !l.sold && !l.gone && adds(l.cap));
    });
  }

  function swapping() {
    const { S } = play, o = S.market.offers;
    // On a wide screen the channels stand beside it, which leaves less room for the name.
    if (!o) return stage(null, { id: 'noswaps', name: 'Offer something', room: play.wide() ? 700 : undefined, label: h('p', {}, `Pick something of yours below. Three people will say what they'd swap for it. It takes ${hours(MM.offer)}, and you can do it once a week. ${isShow(S) ? 'You both send by express, so theirs is here today.' : 'You both post, so yours leaves today.'}`) });
    const mine = o.gave ?? G.yours(S, o.give), what = mine ? kindOf(as(mine)) : 'cap', still = !o.taken && !!G.yours(S, o.give);
    // You may have bought the same thing somewhere else since they answered.
    const have = (l) => still && G.haveOffered(S, l.id) && h('span', { class: 'good' }, `You ${(l.set ? S.keysets : S.owned).some((x) => x.id === (l.set ?? l.gear).id) ? 'own' : 'ordered'} ${kindOf(l) === 'switches' ? 'these' : 'one'}`);
    return o.list.map((l) => message(l, l.extra > 0 ? `wants your ${what} and $${l.extra}` : l.extra < 0 ? `wants your ${what}, and adds $${-l.extra}` : 'wants to swap, straight up', o.taken === l.id ? h('p', { class: 'good' }, !isShow(S) && (!l.cap || isPosted(l.cap)) ? 'In the post' : 'Swapped')
      : key(!l.extra ? 'Swap' : play.wide() ? `Swap, ${l.extra > 0 ? 'pay' : 'get'} $${Math.abs(l.extra)}` : `${l.extra > 0 ? 'Pay' : 'Get'} $${Math.abs(l.extra)}`,() => got(() => G.swapCap(S, l.id), swapped(S, called(l), what === 'switches' ? 'Yours are' : 'Yours is')), { id: `swap${l.id}`, accent: true, title: Swaps(S), disabled: !still || S.cash < l.extra || !!have(l) }), o.taken && o.taken !== l.id, have(l) || (still && swapAdds(l, o.give))));
  }

  /** `dm` draws the trade that somebody sent you, if there is one. */
  function discord(dm, waiting) {
    const say = (long, short) => (play.wide() ? long : short);
    const { S } = play, o = S.market.offers, rooms = [['selling', say('# for-sale', '# sale'), S.market.chat.filter((l) => !l.sold && !l.gone).length], desk.rows('discord', 'gear').length > 0 && ['desks', say('# desk-gear', '# gear'), desk.left('discord', 'gear')], desk.rows('discord', 'switches').length > 0 && ['switches', '# switches', desk.left('discord', 'switches')], play.cases.rows('discord').length > 0 && ['cases', '# cases', play.cases.left('discord')], ['swapping', say('# trading', '# trade'), 0], dm && ['dm', say('@ Messages', '@ DMs'), waiting]].filter(Boolean);
    const room = rooms.some(([id]) => id === ui.room) ? ui.room : S.market.chat.length ? 'selling' : 'swapping', given = o && (o.gave ? idOf(o.gave) : o.give);
    const top = h('section', { class: cx('server', room), 'aria-label': SITE.discord },
      h('nav', { 'aria-label': 'Channels' }, rooms.map(([id, name, n]) => h('button', { class: 'channel', 'data-key': `room-${id}`, 'aria-current': id === room ? 'page' : undefined, onclick: () => { ui.room = id; play.redraw(); } }, name, n ? h('b', { class: 'num' }, n) : ''))),
      h('div', { class: 'messages' }, room === 'dm' ? dm() : room === 'swapping' ? swapping() : room === 'desks' ? desk.rows('discord', 'gear') : room === 'switches' ? desk.rows('discord', 'switches') : room === 'cases' ? play.cases.rows('discord') : selling()));
    const more = others(), turn = (to) => () => { ui.gear = to; play.redraw(); };
    const offer = (id) => () => act(() => { const ok = G.offerCap(S, id); if (ok) { ui.room = 'swapping'; react('type'); } return ok; }, 'Three people answered.');
    const price = o && !o.taken && G.yours(S, o.give) && costs(o.give, 'Swapping it');      // a phone has no room for the note, so there it is the title, over the row that yours is in
    const gear = more.length > 0 && (price && !play.wide() ? !G.capById(S, o.give) : !!ui.gear);
    const title = price && !play.wide() ? h('h2', { class: 'mine' }, price) : !more.length ? 'Offer a cap for a swap' : h('div', { class: 'keys' }, key('Offer a cap', turn(false), { id: 'offer-caps', mini: true, pressed: !gear }), key(play.wide() ? 'Offer a keyset or gear' : 'Offer gear', turn(true), { id: 'offer-gear', mini: true, pressed: gear }));
    const row = strip(`discord/${gear ? 'gear' : 'caps'}`, title, (gear ? more : S.caps).map((it) => () => { const id = idOf(it); return holding(it, 'Offer', offer(id), { id: `offer${id}`, disabled: !!o || S.hours < MM.offer }, given === id && 'Offered'); }),
      { note: price && play.wide() ? ['Slow mode: one offer a week. ', price] : o ? 'Slow mode: one offer a week.' : S.hours < MM.offer ? `It takes ${hours(MM.offer)}, and you have ${S.hours || 'none'} left.` : gear ? `Takes ${hours(MM.offer)}. People swap one of the same kind, or something else that's worth as much.` : `Takes ${hours(MM.offer)}. People swap like for like: a cap from the same size of run.` });
    return { top, row, path: { dm: 'messages', swapping: 'trading', desks: 'desk-gear', switches: 'switches', cases: 'cases' }[room] ?? 'for-sale' };
  }

  // --- letters, on Mail Day -----------------------------------------------------------------------------

  const NEWS = {
    shipped: { state: 'Arrived', mood: 'good', big: 'It came, and well packed.', verdict: 'won' },
    ghosted: { state: 'Never came', mood: 'bad', big: 'They never shipped it.', text: (n) => `You paid with buyer protection, so you have your $${n.refund} back.`, verdict: 'lost' },
    sold: { state: 'Sold', mood: 'good', big: (n) => `Sold for $${n.price}.`, text: (n) => `$${n.take} is yours after fees.${n.flipped ? ' Its maker noticed how soon you sold it. Rep down 1.' : ''}`, verdict: 'won' },
    unsold: { state: 'No takers', mood: '', big: (n) => `Nobody paid $${n.price}.`, text: (n) => `You still have ${n.gear && isSwitch(n.gear.id) ? 'them' : 'it'}. You could ask for less, or wait.`, verdict: 'lost' },
    found: { state: 'Found one', mood: 'good', big: 'Somebody has one.', verdict: null },
    nothing: { state: 'No luck', mood: '', big: 'Nobody would part with one.', text: 'You can ask again this week.', verdict: 'lost' },
  };
  /** Add these to the mail, where they sit beside the raffle results. */
  const letters = () => (play.S.mail.deals ?? []).map((n) => ({ id: `deal${n.id}`, letter: n, news: NEWS[n.kind], outcome: n.bought ? 'won' : NEWS[n.kind].verdict,
    ...(n.set ? { keyset: setFacts(n.set), set: n.set.id } : n.gear && { gear: { name: about(n.gear.id).name } }),
    cap: n.set || n.gear ? null : n.cap ?? { sculpt: n.sculpt, cw: { real: 0 }, name: sculptName(n.sculpt), uid: `want${n.sculpt}` } }));
  const posted = (cap) => play.S.incoming.some((p) => p.cap.uid === cap.uid);
  const text = (v, n) => (typeof v === 'function' ? v(n) : v);
  /** If you had asked in the price check thread first, this is how that turned out. */
  function hindsight(n) {
    const it = ['sold', 'unsold'].includes(n.kind) && (n.cap ?? n.set ?? n.gear), c = it && play.S.checks.filter((x) => x.week < play.S.week && x.id === idOf(it)).at(-1);
    return c && h('p', { class: 'soft' }, `The best offer was $${c.top}. ${knew(c)}`);
  }
  function letterPage({ id, letter: n, news, cap, outcome }) {
    const { S } = play, plain = n.kind === 'nothing', other = !cap && (n.set ? sets.top(n.set) : desk.top(n.gear));
    const buy = n.kind === 'found' && (n.bought ? h('p', { class: 'good' }, posted(cap) ? `Paid. It ${due(S, S.week + 1, G.weekName(S.week + 1))}.` : isShow(S) ? 'Paid. It came by express.' : 'Paid.') : [h('p', { class: 'price' }, cash(n.price), h('b', {}, comes(S))),
      key('Buy it', () => act(() => { const ok = G.takeFound(S, n.id); if (ok) { ui.spin = cap.uid; roll(6, 0.05); celebrate(cap); react('yes', '+'); } return ok; }, `Bought ${cap.name}.`), { id: 'open', accent: true, disabled: S.cash < n.price })]);
    return stage(cap, { ...(other && { name: other.name, view: other.view }), id: `${id}${n.bought ?? ''}`, mood: outcome === 'lost' ? 'lost' : '', bare: plain, label: [h('p', { class: `big ${news.mood}` }, text(news.big, n)), news.text && h('p', {}, text(news.text, n)), hindsight(n), ['shipped', 'found'].includes(n.kind) && facts(cap), n.kind === 'found' && !n.bought && h('p', {}, adds(cap))], actions: buy });
  }
  const letterCard = (d, picked) => h('div', { class: cx('tile', d.letter.set && 'set', d.letter.gear && 'gear', picked && 'picked', d.outcome === 'won' && 'entered', d.outcome === 'lost' && 'gone') },
    h('button', { class: 'pick', 'data-key': `mail${d.id}`, 'aria-pressed': String(picked), onclick: () => { ui.pick = d.id; play.redraw(); } }, h('span', { class: 'shot' }, d.cap ? picture(d.cap, play.thumb()) : d.letter.set ? sets.shot(d.letter.set, play.wide() ? 120 : 100, play.wide() ? 94 : 80) : desk.shot(d.letter.gear, play.wide() ? 112 : 86)), h('span', { class: 'tile-name' }, d.cap ? d.cap.name : called(d.letter))),
    h('p', { class: 'tile-kind' }, d.letter.bought ? (posted(d.cap) ? 'In the post' : 'Paid') : d.news.state));

  return { reddit, discord, letters, letterPage, letterCard };
}
