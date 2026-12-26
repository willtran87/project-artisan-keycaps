// The screens for artisan cases, wherever they are sold: a page and a card at Deskworks, a row on
// r/mechmarket and in the Discord, the letter when one comes, and the one you have, open on your
// desk with your caps in it. gearshop.js puts them where they belong. The rules are in cases.js.

import * as G from '../season/season.js';
import { CASES, CASE_IDS, CASE_RULES, caseBack, caseOf } from '../gear/cases.js';
import { MM, haggleOdds, haggled, isNew } from '../season/mechmarket.js';
import { Comes, arrived, bought as whereabouts, comes, due as dueOn, isSure, paid } from '../season/express.js';
import { EDGE, drawCase, footOf, headOf, rowsOf, seatsOf } from '../gear/caseart.js';

const pct = (v) => `${Math.round(v * 100)}%`;
const some = (n, one, many = `${one}s`) => (n === 1 ? `1 ${one}` : `${n} ${many}`);
const SITE_OF = { reddit: ['mechmarket', 'r/mechmarket'], discord: ['discord', 'the Discord'] };

export function caseScreens(play) {
  const { h, key, cx, act, stage, cash, ui, avatar, sellerOf, roll, thud, react, celebrate, stowed } = play;
  const nameOf = (id) => CASES[id].name;

  /**
   * A case with caps in it, as wide as fits in `room` by `tall` stage pixels. `hold` makes a button of each cap.
   * Then they have to be big enough to pick up, so of a case with many rows you only see the ones with caps in them.
   */
  const GRIP = 30;
  function box(id, caps, room, tall = room, hold) {
    const c = CASES[id], { cols } = c.look, rows = rowsOf(c), seats = seatsOf(c), top = headOf(c), over = EDGE * 2 + top + Math.max(5, footOf(c));
    const fit = (px, n = rows, rim = over) => Math.floor(Math.min((room - EDGE * 2 * px) / cols, (tall - rim * px) / n, 64) / px), dot = (room < 130 && !hold) || fit(2) < (hold ? 9 : 8) ? 1 : 2, whole = Math.max(4, fit(dot));
    const used = caps.length ? Math.floor(seats[Math.min(caps.length, seats.length) - 1] / cols) + 1 : 1, near = Math.min(Math.floor(GRIP / dot), fit(dot, used + 0.5, EDGE + top)), cut = hold && near > whole;
    const cell = (cut ? near : whole) * dot, art = drawCase(h('canvas', { class: 'flat', 'aria-hidden': 'true' }), c, cell / dot);
    Object.assign(art.style, { width: `${art.width * dot}px`, height: `${art.height * dot}px` });
    // The caps stand square on, and each fills the recess that caseart.js draws for it.
    const show = (cap) => stowed(cap, cell, cell - dot * 2);
    // A badge or a screw takes a square of the grid, and then each cap has to be told where it goes.
    const seat = (el, i) => { if (c.look.gap) el.style.gridArea = `${Math.floor(seats[i] / cols) + 1} / ${(seats[i] % cols) + 1}`; return el; };
    return h('div', { class: cx('casing', cut && 'cropped'), role: 'group', 'aria-label': `${c.name}, ${caps.length ? `${caps.length} of ${c.places} places taken` : some(c.places, 'place')}`, style: { '--cell': `${cell}px`, '--edge': `${EDGE * dot}px`, '--top': `${(EDGE + top) * dot}px`, '--cols': cols, ...(cut && { height: `${tall}px` }) } }, art,
      caps.length > 0 && h('div', { class: 'places-in' }, caps.map((cap, i) => seat(hold ? hold(cap, show) : h('span', { role: 'img', title: cap.name, 'aria-label': cap.name }, show(cap)), i))));
  }
  const spare = () => [...G.shelf(play.S), ...G.outside(play.S)].sort((a, b) => G.presenceOf(b) - G.presenceOf(a) || a.uid - b.uid), fill = (id) => spare().slice(0, CASES[id].places);

  /** What it would do for your Clout with the caps you have. */
  function gain(id) {
    const { S } = play, n = G.tryCase(S, id);
    return h('span', { class: n > 0 ? 'good' : n < 0 ? 'bad' : 'soft' }, n > 0 ? `Adds ${n} Clout` : n < 0 ? `Loses ${-n} Clout` : spare().length ? 'Adds no Clout' : 'Adds Clout once you have spare caps');
  }
  const traits = (id) => [h('span', {}, `Holds ${some(CASES[id].places, 'cap')}`), h('span', {}, `Each adds ${pct(CASES[id].share)} of its Presence`)];
  const goesBack = () => { const { S } = play, old = caseOf(S); return old && `Deskworks takes your ${old.name} back for $${caseBack(S)} when it comes`; };
  const bought = (l, note, mark) => act(() => { const ok = G.buyCase(play.S, l.id); if (ok) { ui.pick = `gear${l.item}`; roll(5, 0.05); if (mark) celebrate(null); react('yes', '+'); } return ok; }, note ?? paid(play.S, `The ${nameOf(l.item)}`));

  /** Where it is for sale this week. */
  const found = (id) => Object.entries(play.S.market?.cases ?? {}).flatMap(([place, all]) => all.map((l) => ({ place, l }))).find(({ l }) => l.item === id && !l.sold && !l.gone);

  // --- Deskworks ------------------------------------------------------------------------------------

  /** What the page says instead of a price: that it is on its way, or what has to come first. */
  function waiting(id) {
    const { S } = play, g = G.coming(S, id), other = G.caseComing(S);
    return g ? h('p', { class: 'good' }, `Paid. It ${dueOn(S, g.week, G.weekName(g.week))}.`) : other ? h('p', { class: 'soft' }, `Your ${nameOf(other.id)} has to come first.`) : null;
  }
  function page(id) {
    const { S } = play, c = CASES[id], mine = S.case === id, { place, l } = found(id) ?? {}, wide = play.wide();
    return stage(null, { id: `case${id}${mine}${!!G.coming(S, id)}`, name: c.name, view: box(id, mine ? G.inCase(S) : fill(id), wide ? 224 : 132),
      label: [h('p', {}, h('b', {}, c.about)), h('p', { class: 'traits' }, traits(id)), c.demand && h('p', { class: 'soft extra' }, `${c.demand}. $${c.price} new.`), !mine && h('p', {}, gain(id), spare().length > 0 && h('span', { class: 'soft' }, ' with the caps you have'))],
      actions: mine ? [h('p', { class: 'good' }, `It's yours. It adds ${G.scoreBoard(S).kept.flex} Clout.`), G.inCase(S).length > 0 && key('Look inside', open, { id: 'inside', accent: true })]
        : waiting(id) ?? (place === 'shop' ? [h('p', { class: 'price' }, cash(l.price), h('b', {}, comes(S)), wide && caseOf(S) && h('span', { class: 'soft' }, `$${caseBack(S)} back for your old one`)), key('Buy', () => bought(l, null, true), { id: 'buygear', accent: true, disabled: S.cash < l.price })]
          : place ? [h('p', {}, wide ? `Sold out here, but somebody on ${SITE_OF[place][1]} has one for $${l.price}.` : `Sold out here. It's $${l.price} used.`), key(`See it on ${SITE_OF[place][1]}`, () => { ui.flair = ui.room = 'cases'; play.visit(SITE_OF[place][0]); }, { id: 'seegear', accent: true })]
            : h('p', { class: 'soft' }, 'Sold out here. Used ones turn up on r/mechmarket, the Discord and at meetups.')) });
  }
  /** A small picture of one, and what there is to say about one on somebody's table. `kept` is what is in it, if it's in use. closeup.js shows the case itself. */
  const shot = (id, width, tall = width) => box(id, [], width, tall);
  const card = (id, line, kept, sells) => { const c = CASES[id]; return [h('div', { class: 'gear-name' }, h('h3', {}, c.name), h('p', { class: 'soft' }, c.demand)), kept?.length > 0 && h('p', {}, play.wide() ? 'Click a cap to see it up close.' : 'Tap a cap to see it up close.'),
    h('dl', { class: 'closer-facts gear' }, line('Holds', some(c.places, 'cap')), line('In it', kept?.length ? some(kept.length, 'cap') : 'Nothing', sells && kept?.length > 0 && h('span', { class: 'soft' }, 'They keep those')), line('Shows', `${pct(c.share)} of their Presence`), line('Cost', `$${c.price}`, h('span', { class: 'soft' }, 'when it was new'))), h('p', { class: 'story' }, c.about)]; };
  /** Its card. `card` is gearshop.js's. */
  function tile(card, id, picked) {
    const { S } = play, { place, l } = found(id) ?? {}, on = S.case === id, due = G.coming(S, id);
    return card(id, picked, { shot: box(id, [], play.wide() ? 104 : 78, 64), name: nameOf(id), on, tag: !on && !due && l && cash(l.price), kind: due ? 'In the post' : on ? 'Yours' : place && place !== 'shop' ? 'Second-hand' : place ? some(CASES[id].places, 'place') : 'Sold out' });
  }
  /** Yours, and then what is for sale, before what is sold out. Each from cheap to dear. */
  const shelf = () => { const rank = (id) => (play.S.case === id ? 0 : found(id) ? 1 : 2), costs = (id) => found(id)?.l.price ?? CASES[id].price; return [...(caseOf(play.S)?.old ? [play.S.case] : []), ...CASE_IDS].sort((a, b) => rank(a) - rank(b) || costs(a) - costs(b)); };
  /** The one to show first: what would add the most, of the ones you can get. */
  const star = (ids) => { const { S } = play; return G.caseComing(S)?.id ?? ids.filter((id) => id !== S.case && found(id)).map((id) => ({ id, n: G.tryCase(S, id) })).sort((a, b) => b.n - a.n).find(({ n }) => n > 0)?.id ?? S.case ?? ids[0]; };
  const note = () => `Your best spares go in it. Loose ones lose ${pct(CASE_RULES.scuff)} a week.`;

  // --- r/mechmarket and the Discord -----------------------------------------------------------------

  const PATTER = ['sold my collection', 'moving to a smaller desk', 'only the caps are staying', 'got a bigger one', 'comes with the stand'];
  const listed = (place) => play.S.market?.cases?.[place] ?? [];
  const left = (place) => listed(place).filter((l) => !l.sold && !l.gone).length;

  function row(place, l) {
    const { S } = play, wide = play.wide(), who = sellerOf({ uid: l.value * 11 + l.item.length }), off = l.sold || l.gone, have = S.case === l.item, other = G.caseComing(S), reddit = place === 'reddit', name = nameOf(l.item);
    const flair = reddit && h('span', { class: 'flair' }, wide ? some(l.trades, 'confirmed trade') : isNew(l) && !isSure(S) ? `${pct(MM.ghost)} never ship` : some(l.trades, 'trade')), odds = haggleOdds(S), low = haggled(l);
    const buy = (label) => key(label, () => bought(l, paid(S, `The ${name}`, reddit)), { id: l.id, accent: true, disabled: S.cash < l.price || have || !!other, title: have ? 'You have one' : other ? `Your ${nameOf(other.id)} has to come first` : [reddit && isNew(l) && !isSure(S) ? `A new seller. ${pct(MM.ghost)} of them never ship, and then you get your money back` : Comes(S), goesBack()].filter(Boolean).join('. ') });
    const says = l.sold ? h('p', { class: 'good' }, whereabouts(S)) : l.gone ? h('p', { class: 'soft' }, 'Sold') : null;
    return h('article', { class: cx('post', 'desk', reddit ? 'reddit' : 'chatter', off && 'off') },
      h('div', { class: 'photo' }, box(l.item, [], wide ? 140 : 62, wide ? 76 : 56)),
      h('div', { class: 'about' }, reddit ? h('h3', {}, '[H] ', name, wide && h('span', { class: 'soft' }, ' [W] PayPal')) : h('h3', {}, avatar(who), h('b', {}, who), h('span', { class: 'soft extra' }, l.gone ? ' sold it to somebody else' : ` ${PATTER[l.value % (PATTER.length - (CASES[l.item].look.stand ? 0 : 1))]}`)),
        !reddit && h('p', {}, h('b', {}, name)), h('p', { class: 'traits' }, wide ? traits(l.item) : h('span', {}, `Holds ${CASES[l.item].places}`), !off && !have && gain(l.item), have && h('span', { class: 'good' }, 'You have one')),
        reddit && wide && h('p', { class: 'traits' }, flair, h('span', { class: 'soft' }, isNew(l) ? (isSure(S) ? 'New here, but it comes before the convention' : `New here. ${pct(MM.ghost)} never ship, and you'd be refunded`) : `Used. $${CASES[l.item].price} new`))),
      h('div', { class: 'deal' }, reddit ? [h('p', { class: 'price' }, cash(l.price)), !wide && flair, says ?? buy('Buy')] : says ?? h('div', { class: 'keys' }, buy(`Buy $${l.price}`),
        !l.asked && key(wide ? `Offer $${low}, ${pct(odds)}` : `$${low}? ${pct(odds)}`, () => act(() => { const ok = G.haggle(S, l.id); if (ok) { if (l.gone) { thud(0.05); react('grump'); } else { roll(3); react('sly', '%'); } } return ok; }, () => (l.gone ? `${who} sold it to somebody else.` : `${who} said yes. It's $${l.price} now.`)),
          { id: `haggle-${l.id}`, title: `${pct(odds)} chance that they agree. If they don't, they sell it to somebody else` }))));
  }
  const rows = (place) => listed(place).map((l) => row(place, l));

  // --- letters, on Mail Day ---------------------------------------------------------------------------

  const letters = () => { const { box: b } = play.S.mail; return b ? [{ id: `gear${b.id}`, gear: { name: nameOf(b.id), ...b } }] : []; };
  function letterPage({ gear: { id, name, refund, back } }) {
    const { S } = play, n = G.inCase(S).length;
    return stage(null, { id: `came${id}`, name, mood: refund ? 'lost' : '', view: box(id, refund || S.case !== id ? [] : G.inCase(S), play.wide() ? 224 : 132),
      label: refund ? [h('p', { class: 'big bad' }, 'They never shipped it.'), h('p', {}, `You paid with buyer protection, so you have your $${refund} back.`)]
        : [h('p', { class: 'big good' }, arrived(S, 'Your case arrived')), h('p', {}, h('b', {}, CASES[id].about)), h('p', { class: 'traits' }, traits(id)), back > 0 && h('p', { class: 'soft' }, `Deskworks took your old one back for $${back}.`)],
      actions: refund ? null : h('p', { class: 'good' }, n ? `Your spare caps are in it. It adds ${G.scoreBoard(S).kept.flex} Clout.` : G.outside(S).length ? 'Auto-arrange moves your best caps from the other keys into it.' : 'It fills up as soon as you have caps to spare.') });
  }
  const letterCard = (card, { gear: { id, name, refund } }, picked) => card(id, picked, { shot: box(id, [], play.wide() ? 104 : 78, 64), name, kind: refund ? 'Never came' : 'Arrived', on: !refund });

  // --- the one you have --------------------------------------------------------------------------------

  /** Open it on your desk, wherever you were. */
  const open = () => { ui.inside = true; play.showCase(); };

  /** What the Case tab says of it. */
  function stored() {
    const { S } = play, c = caseOf(S), due = G.caseComing(S), out = G.loose(S).length, kept = G.inCase(S);
    return h('div', { class: 'stored' }, h('div', {}, h('h3', {}, c ? c.name : 'No case yet'),
      h('p', {}, c ? `${kept.length} of ${some(c.places, 'place')}, adds ${G.scoreBoard(S).kept.flex} Clout` : due ? `Your ${nameOf(due.id)} ${dueOn(S, due.week, G.weekName(due.week))}.` : 'A case brings your spare caps to the meetup, where they add a little Clout. Deskworks sells new ones, and r/mechmarket and the Discord used ones.'),
      out > 0 && h('p', { class: 'soft' }, `${out} loose ${out === 1 ? 'cap loses' : 'caps lose'} ${pct(CASE_RULES.scuff)} of their worth each week.`),
      c && key('Look inside', open, { id: 'inside', mini: true })), c && box(S.case, kept, play.wide() ? 170 : 128, play.wide() ? 120 : 92));
  }

  /** The case, open, as large as the drawer. You can take a cap out of it and put it on your board. */
  function inside() {
    const { S } = play, c = caseOf(S), kept = G.inCase(S), wide = play.wide();
    if (!c) return null;
    return [h('div', { class: 'heading' }, h('h3', {}, c.name), key('Close it', () => { ui.inside = false; play.redrawSide(); }, { id: 'shut', mini: true })),
      h('p', { class: 'soft' }, kept.length ? `${kept.length} of ${some(c.places, 'place')}. Each adds ${pct(c.share)} of its Presence. ${wide ? 'Click a cap, then a key on your board.' : 'Tap a cap to put it on your board.'}` : 'Empty. Your best spare caps go in it.'),
      h('div', { class: 'opened' }, box(S.case, kept, wide ? 424 : 376, wide ? 270 : 144, (cap, show) => h('button', { class: 'kept', 'data-key': `shelf${cap.uid}`, ...play.sayCap(cap) }, show(cap))))];
  }

  return { nameOf, box, shot, card, page, tile, shelf, star, note, rows, left, letters, letterPage, letterCard, stored, inside };
}
