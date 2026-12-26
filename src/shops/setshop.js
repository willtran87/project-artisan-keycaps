// The screens for keycap sets: a shop, a second-hand page and letters about orders. What is
// on your keyboard you choose in loadout.js. play.js lends its own building blocks through
// `play`, so these pages look and work like the rest.

import * as G from '../season/season.js';
import { KEYSETS, LEGENDS, MATERIALS, PROFILES } from '../gear/keysets/keysets.js';
import { SET_RULES, SHOPS, cheapPrice, facts, setsOn } from '../season/setmarket.js';
import { setBoard, setClose, setCorner, setSide, setThree } from '../gear/keysets/setart.js';
import { layoutOf } from '../gear/boards/boards.js';
import { pickup } from '../ui/pickup.js';
import { IC } from '../season/interest.js';
import { Comes, arrived, bought as whereabouts, dueIn, isShow, paid } from '../season/express.js';
import { REGULARS } from '../season/community.js';
import { LOOKALIKE } from '../meetup/talk/sayings.js';
import { fill, lineFor } from '../meetup/talk/talk.js';
import { buildOf, capital, creditOf, lacksFor, liftOf, madeOf, suits, worthOf } from '../gear/keysets/setwords.js';

export const SETLIST = { id: 'setlist', name: 'Setlist', about: 'Keycap sets', tagline: 'Group buys and leftovers', heading: 'This week\'s keysets', holds: () => false };

const pct = (v) => `${Math.round(v * 100)}%`;

export function keysetScreens(play) {
  const { h, key, cx, act, stage, leaf, cash, ui, redraw, react, roll, celebrate } = play;

  /** Art at a whole number of stage pixels each, for frame.js to sharpen. */
  const flat = (canvas, scale) => {
    canvas.className = 'flat';
    canvas.style.width = `${canvas.width * scale}px`;
    canvas.style.height = `${canvas.height * scale}px`;
    return canvas;
  };
  /** The set on show. Picked up, the rest of the keyboard comes with it. */
  const corner = (k, shine) => {
    const size = play.wide() ? 118 : 58, c = pickup(flat(setCorner(k, size, size, shine, 2), 1), { set: k, shine, unit: 2 });
    c.controls = h('div', { class: 'stem' }, key('Turn it', () => c.click(), { id: 'turn', title: 'Or drag the keyboard' }));
    return c;
  };
  const thumb = (k, shine) => flat(setClose(k, shine, play.wide() ? 60 : 50), 1);
  /** One key of each colour, for a row of the loadout. */
  const three = (own) => flat(setThree(facts(own), own.shine), 1);
  /** A few of its keys, `width` by `high`. The close-up is only four keys wide, so a wider picture shows the corner of the keyboard. */
  const shot = (own, width, high = width) => { const k = facts(own), [w, tall] = [width, high].map((n) => Math.round(n / 2)); return flat(width > 130 ? setCorner(k, w, tall, own.shine, 2) : setClose(k, own.shine, w, tall), 1); };

  const change = (own) => { const n = G.tryOn(play.S, own); return h('p', { class: n > 0 ? 'good' : 'soft' }, n > 0 ? `Adds ${n} Clout to your board` : n < 0 ? `${-n} Clout less than the set you have on` : 'No better than the set you have on'); };
  const about = (k, own) => [h('p', {}, h('b', {}, creditOf(k))),
    h('p', { class: 'traits' }, h('span', {}, buildOf(k)), h('span', {}, madeOf(k))),
    h('p', { class: 'traits soft' }, h('span', {}, suits(k)), h('span', { class: lacksFor(k, layoutOf(play.S)) ? '' : 'extra' }, liftOf(k, layoutOf(play.S), !play.wide()))), own && change(own)];

  /** Keep showing this offer once it is taken, instead of moving on to the next. */
  const stay = (o) => { ui.pick = `set${o.id}`; };
  const bought = (rule, note) => act(() => { const ok = rule(); if (ok) { roll(5, 0.05); celebrate(null); react('yes', '+'); } return ok; }, note);

  /** Put a set you have just got on your keyboard, if it is not there already. */
  const fitting = (own) => own && (setsOn(play.S).includes(own.uid) ? h('p', { class: 'good' }, 'It\'s on your keyboard.') : key('Put it on', () => putOn(own), { id: 'open', accent: true }));

  /** You can't buy a set that you own or have ordered. This says which it is, if it is either. */
  const already = (id) => { const { S } = play; return S.keysets.some((k) => k.id === id) ? 'You own one' : S.orders.some((o) => o.set === id) ? 'You ordered one' : null; };

  // --- the shop, in Drops --------------------------------------------------------------------

  const state = (o) => ({ steady: 'Ordered', cheap: 'Ordered', bought: 'In the post' }[o.done] ?? { 'You own one': 'Owned', 'You ordered one': 'Ordered' }[already(o.set)] ?? (o.kind === 'run' ? 'Group buy' : o.extra ? 'Leftovers' : 'In stock'));

  function controls(o) {
    const { S } = play, k = facts(o);
    if (o.done === 'bought') return [h('p', { class: 'good' }, `You paid $${o.price}. It comes on Mail Day.`), fitting(S.keysets.find((x) => x.id === o.set))];
    if (o.done) return h('p', { class: 'good' }, `Ordered from ${SHOPS[o.done]}. ${isShow(S) ? 'It comes on Mail Day, by express' : `Due in ${dueIn(o.due, G.weekName(o.due))}`}.`);
    const has = already(o.set);
    if (has) return [h('p', { class: 'price' }, cash(o.price)), h('p', { class: 'good' }, `${has} already.`)];
    if (o.kind === 'stock') return [h('p', { class: 'price' }, cash(o.price), h('b', {}, 'comes on Mail Day'), h('span', { class: 'soft extra' }, o.extra ? 'Left over from a group buy' : 'Free shipping')),
      key('Buy', () => { stay(o); bought(() => G.buySet(S, o.id), `Paid. ${k.name} comes on Mail Day.`); }, { id: `on${o.id}`, accent: true, disabled: S.cash < o.price })];
    const order = (shop) => () => { stay(o); act(() => { const ok = G.joinRun(S, o.id, shop); if (ok) react('enter'); return ok; }, `You joined the group buy for ${k.name}.`); }, low = cheapPrice(o);
    return [h('p', { class: 'price' }, cash(o.price), h('b', {}, `${pct(o.odds)} to be made`), h('span', { class: 'soft extra' }, o.small ? `A smaller kit, worth ${pct(1 - SET_RULES.small)} less later` : 'or your money back')),
      h('div', { class: 'keys' }, key(`Order, $${o.price}`, order('steady'), { id: `on${o.id}`, accent: true, disabled: S.cash < o.price, title: `From ${SHOPS.steady}. Includes $${o.shipping} shipping.` }),
        !S.shut && key(`${play.wide() ? SHOPS.cheap : 'Cheaper'}, $${low}`, order('cheap'), { id: `on${o.id}-cheap`, disabled: S.cash < low, title: `From ${SHOPS.cheap}. Includes $${o.shipping} shipping.` })),
      isShow(S) ? h('p', { class: 'soft risk' }, `If enough people join, it comes on Mail Day, by express.${S.shut ? ` ${SHOPS.cheap} has closed down.` : ''}`) : h('p', { class: 'soft risk' }, `Due ${play.wide() ? dueIn(o.due, G.weekName(o.due)) : G.weekName(o.due)}. `, S.shut ? `${SHOPS.cheap} has closed down.` : play.wide() ? `Each week the cheaper shop has a ${pct(SET_RULES.shuts)} chance of closing with your money.` : `${pct(SET_RULES.shuts)} a week that the cheaper shop closes with your money.`)];
  }

  /** How the set on show is shaped and what it is made of, for the space beside the cards. */
  function beside(o) {
    const k = facts(o), shape = PROFILES[k.profile], plastic = MATERIALS[k.material];
    return h('section', { class: 'build', 'aria-label': 'How it is made' }, flat(setSide(k), 2),
      h('div', {}, h('p', {}, h('b', {}, `${shape.name} profile, ${shape.height} mm tall`)), h('p', {}, `${shape.about}.`), h('p', {}, h('b', {}, plastic.name)), h('p', {}, `${plastic.about}.`)));
  }

  const shopPage = (o) => stage(null, { id: `set${o.id}${o.done ?? ''}`, name: facts(o).name, view: corner(facts(o)), label: about(facts(o), !o.done && !already(o.set) && { id: o.set, shine: 1 }), actions: controls(o) });

  const tile = (id, k, { picked, cls, tag, kind, shine, off, flag }) => h('div', { class: cx('tile', 'set', picked && 'picked', cls) },
    h('button', { class: 'pick', 'data-key': id, 'aria-pressed': String(!!picked), onclick: off ? undefined : () => { ui.pick = id; redraw(); } },
      h('span', { class: 'shot' }, thumb(k, shine), flag && h('span', { class: 'flag' }, flag), tag && h('span', { class: 'tag' }, tag)), h('span', { class: 'tile-name' }, k.name)),
    h('p', { class: 'tile-kind' }, kind));
  const shopCard = (o, picked) => tile(`set${o.id}`, facts(o), { picked, cls: o.done && 'entered', tag: [cash(o.price), h('span', {}, o.kind === 'run' ? pct(o.odds) : '')], flag: o.forum && 'Forum', kind: state(o) });

  // --- interest checks, on the forum --------------------------------------------------------------

  /** What it would add to your board, short enough to go beside something else. */
  const gains = (own) => { const n = G.tryOn(play.S, own); return h('span', { class: n > 0 ? 'good' : 'soft' }, n > 0 ? `Adds ${n} Clout` : 'Adds no Clout'); };
  /** What came of filling in the form. */
  const SAID = {
    yes: () => ['You said yes, and told your friends.', 'good'],
    small: () => [`They'll plan a smaller base kit, for ${pct(IC.cut)} less.`, 'good'],
    same: (c) => (c.same ? [`People agree: it's very close to ${KEYSETS[c.like].name}. ${play.S.rep === G.RULES.maxRep ? '' : 'Rep up 1.'}`, 'good'] : [`People put it beside ${KEYSETS[c.like].name}. Nobody mixes those up.`, 'bad']),
  };
  function checkPage(c) {
    const { S } = play, k = KEYSETS[c.set], other = KEYSETS[c.like], big = play.wide(), page = { id: `ic${c.week}${c.said ?? ''}${c.state}`, name: k.name, view: corner(k), kind: 'ic', sized: true };
    if (c.state !== 'open') {
      const offer = S.shop.find((o) => o.forum && o.set === c.set), made = c.state === 'made';
      return stage(null, { ...page, mood: made ? '' : 'lost', label: [h('p', { class: `big ${made ? 'good' : ''}` }, made ? 'The group buy is open.' : 'Not enough people said yes.'),
        h('p', {}, made ? (offer ? 'So this thread is locked, with a link to it.' : 'You have one already, so this thread is only here for the others.') : 'It won\'t be made again this season.')],
      actions: offer && key('Go to the group buy', () => { ui.site = SETLIST.id; ui.pick = `set${offer.id}`; react('look'); redraw(); }, { id: 'open', accent: true }) });
    }
    const say = (what, note) => () => act(() => { const ok = G.fillIn(S, what); if (ok) { const good = SAID[what](c)[1] === 'good'; react('type'); react(good ? 'yes' : 'puzzled', good ? '+' : '?', 1400); } return ok; }, note);
    const versus = h('figure', { class: 'versus' }, shot({ id: c.like }, big ? 128 : 80, big ? 96 : 66), h('figcaption', {}, other.name));
    return stage(null, { ...page, label: [h('div', {}, h('p', {}, h('b', {}, c.who), ' asks who would buy another run'), big && h('p', { class: 'traits' }, h('span', {}, buildOf(k)), h('span', {}, madeOf(k))), h('p', { class: 'traits' }, h('span', { class: 'soft extra' }, suits(k)), !already(c.set) && gains({ id: c.set, shine: 1 })),
      h('p', { class: 'quote' }, h('b', {}, REGULARS[(S.seed + c.week * 3) % REGULARS.length]), ` ${fill(lineFor(`${S.seed}/${c.week}/like`, LOOKALIKE), { set: other.name })}`)), versus],
    actions: [h('p', { class: 'price' }, cash(c.price), h('b', {}, `${pct(c.odds)} to open${big ? ` in ${G.weekName(c.opens)}` : ''}`), h('span', { class: 'soft extra' }, 'if enough people say yes')),
      c.said ? h('p', { class: SAID[c.said](c)[1] }, h('b', {}, SAID[c.said](c)[0])) : h('div', { class: 'keys' },
        key('I\'d buy one', say('yes'), { id: 'ic-yes', disabled: S.hours < IC.hours, title: `Makes it ${pct(IC.yes)} likelier to open` }), key(big ? 'Make the kit smaller' : 'Smaller kit', say('small'), { id: 'ic-small', disabled: S.hours < IC.hours, title: `Costs ${pct(IC.cut)} less if it opens, and is worth less later` }),
        key(big ? 'They do look the same' : 'They look the same', say('same'), { id: 'ic-same', disabled: S.hours < IC.hours, title: `If ${k.name} and ${other.name} do look the same, you earn 1 Rep` })),
      h('p', { class: 'soft' }, c.said ? `You'll hear in ${G.weekName(c.opens)}.` : S.hours < IC.hours ? 'You\'re out of hours this week.' : big ? `1 hour. A yes adds ${pct(IC.yes)}, a smaller kit is ${pct(IC.cut)} cheaper, a good eye earns 1 Rep.` : `1 hour. Yes: +${pct(IC.yes)}. Smaller: ${pct(IC.cut)} off. Alike: 1 Rep.`)] });
  }
  const checkCard = (c, picked) => tile(`ic${c.week}`, KEYSETS[c.set], { picked, cls: c.state === 'dropped' ? 'gone' : c.said && 'entered', flag: c.state === 'open' ? 'IC' : 'Locked', tag: c.state === 'open' && [cash(c.price), h('span', {}, pct(c.odds))],
    kind: { made: 'Group buy open', dropped: 'Not made' }[c.state] ?? (c.said ? 'Replied' : '1 hour') });

  // --- letters, on Mail Day ---------------------------------------------------------------------

  const NEWS = {
    running: { state: 'Being made', mood: 'good', big: 'It\'s being made.', text: (n) => `Enough people joined. Due in ${dueIn(n.due, G.weekName(n.due))}.` },
    cancelled: { state: 'Cancelled', mood: 'bad', big: 'The group buy was cancelled.', text: (n) => `Fewer than ${SET_RULES.orders} people joined, so you got your $${n.refund} back.` },
    late: { state: 'Late', mood: '', big: 'It\'s running late.', text: (n) => `The factory is behind. It should come in ${dueIn(n.due, G.weekName(n.due))}.` },
    shut: { state: 'Shop closed', mood: 'bad', big: () => `${SHOPS.cheap} has closed down.`, text: (n) => `Your set isn't coming, and neither is your $${n.lost}.` },
    arrived: { state: 'Arrived', mood: 'good', big: () => arrived(play.S, 'Your keyset arrived'), text: () => '' },
  };
  /** Add these to the mail. They look like its other items, with a set in place of a cap. */
  const letters = () => (play.S.mail.keysets ?? []).map((n) => ({ ...n, id: `set${n.id}`, keyset: facts(n), news: NEWS[n.kind] }));
  function letterPage(n) {
    const own = play.S.keysets.find((x) => x.uid === n.uid), { big } = n.news;
    return stage(null, { id: n.id, name: n.keyset.name, view: corner(n.keyset), mood: /cancelled|shut/.test(n.kind) ? 'lost' : '',
      label: [h('p', { class: `big ${n.news.mood}` }, typeof big === 'function' ? big() : big), n.kind === 'arrived' ? about(n.keyset) : h('p', {}, n.news.text(n))],
      actions: fitting(own) });
  }
  const letterCard = (n, picked) => tile(n.id, n.keyset, { picked, cls: { arrived: 'entered', shut: 'gone', cancelled: 'gone' }[n.kind], kind: n.news.state });

  // --- second-hand, in the market -------------------------------------------------------------------

  const wear = (own, brief) => (own.shine < 1 ? `Shiny${brief ? '' : ' from use'}, ${pct(own.shine)} of its Clout left` : own.sealed ? 'Still sealed' : 'Used, but not shiny');
  const condition = (own) => (own.sealed ? 'Sealed' : own.shine < 1 ? 'Used, shiny' : 'Used');
  /** A photo of the keyboard, with the seller's dated note. There is only room for a corner of it on a phone. */
  const photo = (l, who) => h('div', { class: 'photo set' }, pickup(play.wide() ? flat(setBoard(facts(l), { shine: l.shine }), 1) : flat(setCorner(facts(l), 74, 65, l.shine), 1), { set: facts(l), shine: l.shine }),
    play.wide() && h('span', { class: 'flag', title: wear(l) }, condition(l)), h('span', { class: 'note' }, who, h('br'), `week ${play.S.week}`));

  function listings(sellerOf) {
    const { S } = play, all = S.market.keysets ?? [];
    if (!all.length) return stage(null, { id: 'nosets', name: 'No keysets', label: h('p', {}, S.news ? `${S.news.title}. Nobody is selling this week.` : 'Nobody is selling a set this week.') });
    return h('section', { class: 'listings', 'aria-label': 'Keysets for sale' }, all.map((l) => {
      const k = facts(l), has = !l.sold && already(l.set);
      return h('article', { class: cx('listing', l.sold && 'sold') }, photo(l, sellerOf({ uid: l.id })),
        h('div', { class: 'about' }, h('h3', {}, k.name), h('p', { title: buildOf(k) }, play.wide() ? buildOf(k) : `${condition(l)}. ${PROFILES[k.profile].name}, ${MATERIALS[k.material].name}`), h('p', { class: 'soft', title: `${suits(k)}. ${liftOf(k, layoutOf(S))}` }, suits(k)), has ? h('p', { class: 'good' }, has) : !l.sold && change({ id: l.set, shine: l.shine })),
        h('div', { class: 'buy' }, h('p', { class: 'price' }, cash(l.price)), l.sold ? fitting(S.keysets.find((x) => x.id === l.set)) ?? h('p', { class: 'good' }, whereabouts(S))
          : key('Buy', () => bought(() => G.buyUsedSet(S, l.id), () => paid(S, k.name)), { id: `buyset${l.id}`, accent: true, disabled: S.cash < l.price || !!has, title: has || Comes(S) })));
    }));
  }

  /** One of yours, with something to press under it. */
  const holding = (own, button, flag) => { const k = facts(own), says = flag || (setsOn(play.S).includes(own.uid) && 'In use'); return h('div', { class: 'tile own set' }, h('span', { class: 'shot', title: `${k.name}. ${wear(own)}.` }, thumb(k, own.shine), says && h('span', { class: 'flag' }, says)), h('span', { class: 'tile-name' }, k.name), button); };
  /** Cards for selling the sets you own. `hurry` is Mail Day, when they fetch less. */
  const sellCards = () => (play.S.keysets ?? []).map((own) => () => {
    const { S } = play, k = facts(own), price = G.setPrice(S, own);
    return holding(own, key(`Sell $${price}`, () => act(() => { const ok = G.sellSet(S, own.uid); if (ok) react('enter'); return ok; }, `Sold ${k.name} for $${price}.`), { id: `sellset${own.uid}`, mini: true }));
  });

  // --- one that is yours or somebody else's, wherever you post it, swap it or look at it ----------------

  /** For the top of a page. */
  const top = (own) => ({ name: facts(own).name, view: corner(facts(own), own.shine), label: [play.wide() ? about(facts(own)) : [h('p', {}, h('b', {}, creditOf(facts(own)))), h('p', {}, buildOf(facts(own)))], h('p', { class: 'soft' }, `${wear(own)}.`)] });
  /** What somebody in the chat says they have, and what kind it is. */
  const said = (own) => [h('p', { title: buildOf(facts(own)) }, h('b', {}, facts(own).name), h('span', { class: 'soft' }, ' keyset')), [h('span', {}, `${PROFILES[facts(own).profile].name} ${MATERIALS[facts(own).material].name}`), h('span', { class: 'soft' }, condition(own))]];
  /** The one on a keyboard at the meetup, as parts for dealCard in gearcards.js. `line` makes a row of facts. */
  function card(own, line) {
    const k = facts(own), shape = PROFILES[k.profile], plastic = MATERIALS[k.material], soft = (words) => h('span', { class: words.length > 22 ? 'soft long' : 'soft' }, words);
    // The ones that came with a keyboard have less to say for themselves.
    if (k.plain) return [h('div', { class: 'gear-name' }, h('h3', {}, k.name), h('p', { class: 'soft' }, 'Came with the keyboard')), play.wide() && h('div', { class: 'case-shot' }, shot(own, 236, 118)),
      h('dl', { class: 'closer-facts gear' }, line('Profile', shape.name, soft(shape.about)), line('Plastic', plastic.name, soft(plastic.about)), line('Legends', capital(LEGENDS[k.legends])), line('Clout', 'None')), h('p', { class: 'story' }, 'Plain black keycaps, like most people start with. Artisans stand out on them.')];
    // Of a mix it says which keys are from which set.
    if (k.parts) return [h('div', { class: 'gear-name' }, h('h3', {}, 'A mix of keysets'), h('p', { class: 'soft' }, `${shape.name} profile`)), play.wide() && h('div', { class: 'case-shot' }, shot(own, 236, 118)),
      h('dl', { class: 'closer-facts gear' }, [['alpha', 'Letters'], ['mod', 'Modifiers'], ['accent', 'Accents']].map(([part, name]) => line(name, k.parts[part].name, soft(MATERIALS[k.parts[part].material].name)))), h('p', { class: 'story' }, `${suits(k)}. ${liftOf(k, layoutOf(play.S))}.`)];
    const [rare, many] = madeOf(k).split(': ');
    return [h('div', { class: 'gear-name' }, h('h3', {}, k.name), h('p', { class: 'soft' }, creditOf(k))), play.wide() && h('div', { class: 'case-shot' }, shot(own, 236, 118)),      // on a phone the keyboard is right above it
      h('dl', { class: 'closer-facts gear' }, line('Profile', shape.name, soft(shape.about)), line('Plastic', plastic.name, soft(plastic.about)), line('Legends', capital(LEGENDS[k.legends])), line('Made', many ? capital(many.replace(' made', ' sets')) : rare, ...(many ? [soft(rare)] : []))),
      k.about && h('p', { class: 'story' }, k.about), h('p', { class: k.about ? 'soft' : 'story' }, `${suits(k)}. ${liftOf(k, layoutOf(play.S))}. ${worthOf(k)} new.`)];
  }

  // --- what is on your keyboard ----------------------------------------------------------------------------

  const putOn = (own) => act(() => { const ok = G.wearSet(play.S, own.uid); if (ok) { roll(6, 0.05); react('type'); } return ok; }, `${facts(own).name} is on your keyboard.`);

  /** One line for the table of zones. */
  const line = () => { const { keyset } = G.scoreBoard(play.S); return { name: 'Keyset', flex: keyset.flex, about: facts(keyset.own).name }; };

  /** The lines for the page on how boards score. */
  const scoring = () => h('p', { class: 'soft' }, !play.wide() ? `A keyset adds its own Clout, plus ${pct(SET_RULES.match)} of the Presence of caps in its colours.` : `A keyset adds its own Clout, plus ${pct(SET_RULES.match)} of the Presence of every cap in its colours, or all of it for a cap named after the set. ${MATERIALS.abs.name} sets lose Clout as they go shiny. PBT never does.`);

  return { checkPage, checkCard, shopPage, shopCard, beside, letters, letterPage, letterCard, listings, sellCards, holding, shot, three, condition, top, said, card, line, scoring };
}
