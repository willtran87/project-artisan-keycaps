// The screens for real keyboards, switches and deskmats, wherever they are sold: a page and a card at
// Deskworks, a row on r/mechmarket and in the Discord, and the letter when one comes. gearshop.js,
// tradeshop.js and loadout.js put them where they belong. The rules are in deskgear.js.

import * as G from '../season/season.js';
import { DESK, onStarter, about, boardFlex, deskFlex, goesIn, goesUnder, isBoard, isMat, isSwitch, matFlex, ownsGear, priceNew, switchFlex, vouches } from '../gear/deskgear.js';
import { loudAt } from '../meetup/hall/venues.js';
import { MM, haggleOdds, haggled, isNew } from '../season/mechmarket.js';
import { drawMat, matAlt, matCredit, matDots, matLine } from '../gear/mats/deskmats.js';
import { layoutArt } from '../gear/gearart.js';
import { KINDS, SWITCHES } from '../gear/switches/switches.js';
import { drawSwitch } from '../gear/gearcards.js';
import { roomOn } from '../caps/fit.js';
import { facts as setFacts, keysOn, wornSet } from '../season/setmarket.js';
import { Comes, bought as whereabouts, comes, due, isSure, paid } from '../season/express.js';

const pct = (v) => `${Math.round(v * 100)}%`;
// What it says of the keyboard you started with, in place of the Clout it adds.
const HAD = 'Everybody has had one of these, so it adds no Clout.';
const some = (n, one, many = `${one}s`) => (n === 1 ? `1 ${one}` : `${n} ${many}`);

export function deskScreens(play) {
  const { h, key, cx, act, stage, cash, ui, clout, avatar, sellerOf, roll, thud, react, celebrate, accent } = play;
  /** One of three, for a keyboard, a mat or switches. */
  const by = (id, board, mat, bag) => (isBoard(id) ? board : isMat(id) ? mat : bag);
  const nameOf = (id) => about(id).name, colourOf = ({ id, colour }) => about(id).colours.find((c) => c.name === colour) ?? about(id).colours[0];
  const flat = (canvas) => { canvas.className = 'flat'; canvas.style.width = `${canvas.width}px`; canvas.style.height = `${canvas.height}px`; return canvas; };

  /** As many of a switch side by side as there is room for, up to three. */
  function bag(id, width) {
    const one = width >= 140 ? 2 : 1, n = Math.max(1, Math.min(3, Math.floor((width / one + 4) / 38))), c = h('canvas', { width: n * 38 - 4, height: 38, role: 'img', 'aria-label': `${nameOf(id)} switches` }), ctx = c.getContext('2d'), art = h('canvas', { width: 34, height: 38 });
    drawSwitch(art.getContext('2d'), SWITCHES[id]);
    for (let i = 0; i < n; i++) ctx.drawImage(art, i * 38, 0);
    flat(c).classList.add('loose');
    c.style.width = `${c.width * one}px`; c.style.height = `${38 * one}px`;
    return c;
  }
  /** A keyboard from above with your keycaps on it, a few switches, or a mat, always the whole of it. At most `width` wide, and a mat at most `tall` high. */
  function shot(item, width, tall = Math.round(width * 0.48)) {
    const { id } = item, m = about(id);
    if (isSwitch(id)) return bag(id, width);
    if (isBoard(id)) { const own = wornSet(play.S); return flat(layoutArt(m.layout, setFacts(own), { width: Math.max(width, m.layout.w * 2 + 8), mark: accent(), desk: colourOf(item).hex, shine: own.shine })); }
    const [w, high] = matDots(m.size ?? [900, 400]), by = Math.min(width / w, tall / high), c = h('canvas', { width: w, height: high, role: 'img', 'aria-label': matAlt(m) });
    drawMat(c, m);
    flat(c).classList.add('mat-shot');
    c.style.width = `${Math.round(w * by)}px`; c.style.height = `${Math.round(high * by)}px`;
    return c;
  }

  /** What it would do for your Clout, or does already. */
  const gains = new Map();
  function gain({ id, switch: has }) {
    const { S } = play, k = JSON.stringify([id, has, S.seed, S.week, S.layout, S.mat, S.switch, keysOn(S), S.case, S.owned.map((g) => g.id), S.caps.map((c) => c.uid)]);
    if (isSwitch(id) && !goesIn(S.layout, id)) return h('span', { class: 'soft' }, `They don't fit the ${nameOf(S.layout)}`);
    if (gains.size > 60) gains.clear();
    if (!gains.has(k)) gains.set(k, G.tryGear(S, id, has));
    const n = gains.get(k);
    return n > 0 ? (isSwitch(id) && !ownsGear(S, id) && loudAt({ ...S, week: G.nextMail(S) }) > 1 ? h('span', {}, clout(n), ' in the studio') : clout(n)) : h('span', { class: 'soft' }, `No better than ${by(id, 'your keyboard', 'your mat', 'yours')}`);
  }
  const underSet = (id) => isMat(id) && goesUnder(id, setFacts(wornSet(play.S)));
  /** The facts of one, on one line. */
  const traits = (item, short) => { const m = about(item.id), l = m.layout; return isBoard(item.id) ? [h('span', {}, m.kind), h('span', {}, roomOn(l)), l.topre && !short && h('span', { class: 'good' }, 'Takes Topre caps, too'), l.boost > 1 && !short && h('span', {}, `Every zone ×${l.boost}`), !short && h('span', { class: 'soft' }, item.colour), item.switch && h('span', { class: 'soft' }, SWITCHES[item.switch].name)] : isSwitch(item.id) ? [h('span', {}, KINDS[m.kind].name), h('span', {}, `Bag of ${DESK.bag}`), m.price && !short && h('span', { class: 'soft' }, `$${m.price.toFixed(2)} each`)] : [h('span', {}, 'Deskmat'), underSet(item.id) && h('span', { class: 'good' }, short ? 'Matches your keycaps' : 'Made for the keycaps you have on, so it counts twice')]; };

  const waiting = (id) => { const { S } = play, g = G.coming(S, id); return g ? h('p', { class: 'good' }, `Paid. It ${due(S, g.week, G.weekName(g.week))}.`) : null; };
  /** Can it be used with the keyboard you have on your desk? */
  const fits = (id) => !isSwitch(id) || goesIn(play.S.layout, id);
  const inUse = (id) => play.S[by(id, 'layout', 'mat', 'switch')] === id;
  const use = (id) => act(() => { const { S } = play, ok = by(id, G.useLayout, G.useMat, G.useSwitch)(S, id); if (ok) { if (isBoard(id)) G.arrange(S); roll(6, 0.05); react('type'); } return ok; }, by(id, `The ${nameOf(id)} is on your desk.`, `${nameOf(id)} is under your keyboard.`, `Your keyboard has ${nameOf(id)} switches in it.`));
  const useKey = (id, more) => key(isSwitch(id) ? 'Use these' : 'Use this one', () => use(id), { id: `use-${id}`, accent: true, ...more });
  const sellKey = (own, more) => { if (G.onlyBoard(play.S, own.id)) return h('p', { class: 'soft' }, 'It\'s your only keyboard, so it isn\'t for sale.'); const price = G.gearPrice(play.S, own); return key(`Sell, $${price}`, () => act(() => { const ok = G.sellGear(play.S, own.id); if (ok) { ui.pick = null; roll(4); react('enter'); } return ok; }, `Sold ${isSwitch(own.id) ? `your ${nameOf(own.id)} switches` : `the ${nameOf(own.id)}`} for $${price}.`), { id: `sell-${own.id}`, title: isBoard(own.id) && inUse(own.id) ? 'Your caps move to the best of your other keyboards' : undefined, ...more }); };
  const bought = (l, note) => act(() => { const ok = G.buyGear(play.S, l.id); if (ok) { ui.pick = `gear${l.item}`; roll(7, 0.05); if (l.id.startsWith('shop')) celebrate(null); react('yes', '+'); } return ok; }, note ?? paid(play.S, nameOf(l.item)));

  // --- Deskworks ------------------------------------------------------------------------------------

  /** This week's new ones, and yours: { id, item, l, own }. `which` is the shelf: 'keyboards', 'mats' or 'switches'. */
  function shelf(which) {
    const { S } = play, kind = { mats: isMat, switches: isSwitch }[which] ?? isBoard, news = (S.market?.gear?.shop ?? []).filter((l) => kind(l.item)), own = S.owned.filter((g) => kind(g.id));
    return [...news.filter((l) => !ownsGear(S, l.item)).map((l) => ({ id: l.item, item: { ...l, id: l.item }, l })), ...own.map((g) => ({ id: g.id, item: g, own: g }))];
  }
  function page({ id, item, l, own }) {
    const m = about(id), board = isBoard(id), on = inUse(id), { S } = play;
    return stage(null, { id: `desk${id}${!!own}${!!G.coming(S, id)}`, name: m.name, view: shot(item, play.wide() ? 240 : 146),
      label: [h('p', {}, h('b', {}, isMat(id) ? matLine(m) : [m.by && `by ${m.by}`, m.year].filter(Boolean).join(', '))), (!isMat(id) || underSet(id)) && h('p', { class: 'traits' }, traits(item)), isMat(id) && h('p', { class: 'soft extra' }, m.reserved ? `On the real one: ${m.shows} ${matCredit(m)}` : m.shows), isSwitch(id) && m.sound && h('p', { class: 'soft extra' }, `${m.sound}.`),
        on && board && onStarter(S) ? h('p', { class: 'soft' }, HAD) : on ? h('p', { class: 'good' }, `${isSwitch(id) ? 'They add' : 'It adds'} ${by(id, boardFlex(id), deskFlex(S).mat, deskFlex(S).switches)} Clout.`) : h('p', {}, gain(item))],
      actions: own ? [on && h('p', { class: 'good' }, by(id, 'It\'s on your desk.', 'It\'s under your keyboard.', 'They\'re in your keyboard.')), h('div', { class: 'keys' }, !on && fits(id) && useKey(id), sellKey(own))]
        : waiting(id) ?? [h('p', { class: 'price' }, cash(l.price), h('b', {}, comes(S)), h('span', { class: 'soft extra' }, by(id, 'You keep your old one', 'New, and posted flat', 'New, and never pressed'))), key('Buy', () => bought(l), { id: 'buygear', accent: true, disabled: S.cash < l.price })] });
  }
  /** Its card. `card` is gearshop.js's. */
  const tile = (card, { id, item, l, own }, picked) => card(id, picked, { shot: shot(item, play.wide() ? 112 : 86), name: nameOf(id), on: inUse(id), tag: l && !G.coming(play.S, id) && cash(l.price), kind: G.coming(play.S, id) ? 'In the post' : own ? (inUse(id) ? 'In use' : 'Yours') : isBoard(id) ? about(id).kind : `Adds ${isMat(id) ? matFlex(id, setFacts(wornSet(play.S))) : switchFlex(id)}` });

  // --- r/mechmarket and the Discord -----------------------------------------------------------------

  /** What is listed in a place: everything, only the 'switches', or the rest, which is the 'gear'. */
  const listed = (place, which) => (play.S.market?.gear?.[place] ?? []).filter((l) => !which || isSwitch(l.item) === (which === 'switches'));
  const left = (place, which) => listed(place, which).filter((l) => !l.sold && !l.gone).length;
  const PATTER = ['desk cleanout', 'built it twice', 'comes with cables', 'moving house', 'my third one', 'no box, sorry'], patter = (l) => PATTER[l.value % PATTER.length];

  function row(place, l) {
    const { S } = play, big = play.wide(), who = sellerOf({ uid: l.value * 7 + l.item.length }), item = { ...l, id: l.item }, off = l.sold || l.gone, own = ownsGear(S, l.item), have = own || (!l.sold && !!G.coming(S, l.item)), one = isSwitch(l.item) ? 'these' : 'one', reddit = place === 'reddit';
    const price = reddit && h('p', { class: 'price' }, cash(l.price)), flair = reddit && h('span', { class: 'flair' }, big ? some(l.trades, 'confirmed trade') : isNew(l) && !isSure(S) ? `${pct(MM.ghost)} never ship` : some(l.trades, 'trade'));
    const buy = (label) => key(label, () => bought(l, paid(S, nameOf(l.item), reddit)), { id: `gear-${l.id}`, accent: true, disabled: S.cash < l.price || have, title: have ? `You ${own ? 'own' : 'ordered'} ${one}` : reddit && isNew(l) && !isSure(S) ? `A new seller. ${pct(MM.ghost)} of them never ship, and then you get your money back` : Comes(S) });
    const says = l.sold ? h('p', { class: 'good' }, whereabouts(S)) : l.gone ? h('p', { class: 'soft' }, 'Sold') : null, low = haggled(l), odds = haggleOdds(S);
    return h('article', { class: cx('post', 'rig', reddit ? 'reddit' : 'chatter', off && 'off') },
      h('div', { class: 'photo' }, shot(item, big ? 146 : 62)),
      h('div', { class: 'about' }, reddit ? h('h3', {}, '[H] ', nameOf(l.item), isSwitch(l.item) && ' switches', big && h('span', { class: 'soft' }, ' [W] PayPal')) : h('h3', {}, avatar(who), h('b', {}, who), h('span', { class: 'soft extra' }, l.gone ? ' sold it to somebody else' : ` ${patter(l)}`)),
        !reddit && said(item)[0], h('p', { class: 'traits' }, reddit ? traits(item, true) : said(item)[1], !off && !have && gain(item), have && h('span', { class: 'good' }, `You ${own ? 'own' : 'ordered'} ${one}`)),
        reddit && big && h('p', { class: 'traits' }, flair, h('span', { class: 'soft' }, isNew(l) ? (isSure(S) ? 'New here, but it comes before the convention' : `New here. ${pct(MM.ghost)} never ship, and you'd be refunded`) : `Used. $${priceNew(l.item)} new`))),
      h('div', { class: 'deal' }, reddit ? [price, !big && flair, says ?? buy('Buy')] : says ?? h('div', { class: 'keys' }, buy(`Buy $${l.price}`),
        !l.asked && !have && key(big ? `Offer $${low}, ${pct(odds)}` : `$${low}? ${pct(odds)}`, () => act(() => { const ok = G.haggle(S, l.id); if (ok) { if (l.gone) { thud(0.05); react('grump'); } else { roll(3); react('sly', '%'); } } return ok; }, () => (l.gone ? `${who} sold it to somebody else.` : `${who} said yes. It's $${l.price} now.`)),
          { id: `haggle-${l.id}`, title: `${pct(odds)} chance that they agree. If they don't, they sell it to somebody else` }))));
  }
  const rows = (place, which) => listed(place, which).map((l) => row(place, l));

  // --- letters, on Mail Day ---------------------------------------------------------------------------

  /** What came, and what never will. */
  const letters = () => { const { S } = play, came = (S.mail.gear ?? []).filter((id) => isBoard(id) || isMat(id) || isSwitch(id)); return [...came.map((id) => ({ id: `gear${id}`, gear: { id, name: nameOf(id) } })), ...(S.mail.lost ?? []).map(({ id, refund }) => ({ id: `gear${id}`, gear: { id, name: nameOf(id), refund } }))]; };
  function letterPage({ gear: { id, name, refund } }) {
    const { S } = play, own = S.owned.find((g) => g.id === id), item = own ?? { id };
    return stage(null, { id: `came${id}${!!own}`, name, mood: refund ? 'lost' : '', view: shot(item, play.wide() ? 240 : 146),
      label: refund ? [h('p', { class: 'big bad' }, 'They never shipped it.'), h('p', {}, `You paid with buyer protection, so you have your $${refund} back.`)]
        : [h('p', { class: 'big good' }, by(id, 'Your keyboard arrived.', 'Your deskmat arrived.', 'Your switches arrived.')), h('p', { class: 'traits' }, traits(item)), own && !inUse(id) && h('p', {}, gain(item))],
      actions: refund ? null : !own ? h('p', { class: 'soft' }, `You've sold ${isSwitch(id) ? 'them' : 'it'}.`) : inUse(id) ? h('p', { class: 'good' }, by(id, 'It\'s on your desk.', `It's under your keyboard, and adds ${deskFlex(S).mat} Clout.`, `They're in your keyboard, and add ${deskFlex(S).switches} Clout.`)) : fits(id) && useKey(id) });
  }
  const letterCard = (card, { gear: { id, name, refund } }, picked) => card(id, picked, { shot: shot(play.S.owned.find((g) => g.id === id) ?? { id }, play.wide() ? 112 : 86), name, kind: refund ? 'Never came' : 'Arrived', on: !refund });
  /** One of yours, with something to press under it. */
  const holding = (own, button, flag) => { const says = flag || (inUse(own.id) && 'In use'); return h('div', { class: 'tile own gear' }, h('span', { class: 'shot', title: nameOf(own.id) }, shot(own, play.wide() ? 112 : 86), says && h('span', { class: 'flag' }, says)), h('span', { class: 'tile-name' }, nameOf(own.id)), button); };
  /** For when you have to sell something in a hurry. */
  const sellCards = () => play.S.owned.filter((own) => !G.onlyBoard(play.S, own.id)).map((own) => () => holding(own, sellKey(own, { mini: true })));

  // --- one that is yours or somebody else's, wherever you post it or swap it --------------------------

  /** For the top of a page. */
  const top = (own) => { const m = about(own.id); return { name: m.name, view: shot(own, play.wide() ? 240 : 146), label: [h('p', {}, h('b', {}, isMat(own.id) ? matLine(m) : [m.by && `by ${m.by}`, m.year].filter(Boolean).join(', '))), h('p', { class: 'traits' }, traits(own))] }; };
  /** What somebody in the chat says they have, and what kind it is. */
  const said = (own) => [h('p', {}, h('b', {}, nameOf(own.id)), own.switch && h('span', { class: 'soft' }, ` with ${SWITCHES[own.switch].name}`), isSwitch(own.id) && h('span', { class: 'soft' }, ' switches')), traits({ ...own, switch: null }, true)];

  // --- what is on your desk -----------------------------------------------------------------------------

  /** One line for the table of zones, and a cell at the meetup. */
  function line() {
    const { board, switches, mat, word, flex } = deskFlex(play.S);
    const parts = [['Board', board], ['Switches', switches], ['Mat', mat], ['Vouches', word]].filter(([, n]) => n);
    return flex > 0 && { name: 'Desk', flex, short: parts.length > 1 ? parts.map(([, n]) => n).join(' + ') : parts[0][0], about: parts.map(([what, n], i) => `${i ? what.toLowerCase() : what} ${n}`).join(', ') };
  }

  /** What people say of you, for the page about the makers. */
  function vouched() {
    const { people, trades } = vouches(play.S), { word } = deskFlex(play.S);
    return h('p', { class: 'soft' }, word ? `Vouches from ${[people && some(people, 'person', 'people'), trades && some(trades, 'online trade')].filter(Boolean).join(' and ')} add ${word} Clout.` : `Everybody you deal with vouches for you: ${DESK.person} Clout in person, ${DESK.trade} online.`);
  }

  return { shot, shelf, page, tile, rows, left, letters, letterPage, letterCard, sellCards, holding, top, said, line, vouched, use };
}
