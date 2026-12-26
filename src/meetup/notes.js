// What you have in your hand at some meetups: a card with things to find, or notes of who is after
// which cap. At somebody's table you can ask them, on the card beside it, and between the tables
// you can look at the whole of it. closeup.js shows both. The rules are in hunt.js and threeway.js.

import { burst } from '../ui/motion.js';
import { kitFor } from '../season/kits.js';
import { askAbout, bringTogether, canAdjust, newFaces, signCard, takeThanks } from '../season/season.js';
import { DESK } from '../gear/deskgear.js';
import { others } from './evening.js';
import { FIRST, askedOf, cardOf, isOpen, signed, ticketsFor } from './hunt.js';
import { ASKS, SWAP, goesRound, heardOf, isOn, knowsAll, pointTo } from './threeway.js';
import { cashIn } from './stands/rafflestand.js';
import { SCULPTS } from '../caps/sculpts.js';
import { SIGN, TALK } from './talk/sayings.js';
import { another, fill, thisWeek } from './talk/talk.js';

const makerOf = (cap) => SCULPTS[cap.sculpt].maker, word = (cap) => cap.colour.toLowerCase();
const some = (n, what) => `${n} ${what}${n === 1 ? '' : 's'}`;
/** The people you've talked to who are after a cap, in the order that you found them. */
const found = (S, people) => Object.keys(S.tonight.heard).map((name) => people.find((p) => p.name === name)).filter((p) => p?.swap);

/** What is in your hand, for a key: null if there is nothing yet. */
export function inHand(S, list, short) {
  const { tonight } = S;
  if (tonight?.what === 'card') { const n = signed(S).size, of = cardOf(S, others(list)).length; return short ? `Card ${n}/${of}` : `Your card, ${n} of ${of}`; }
  const n = tonight?.what === 'swap' ? found(S, others(list)).length : 0;
  return n ? (short ? 'Notes' : `Your notes, ${n}`) : null;
}
/** What to call it when it's open. */
export const handStop = (S) => ({ id: 'notes', kind: 'notes', name: S.tonight?.what === 'card' ? 'Your card' : 'Your notes', lines: [''] });
/** What the hall says about tonight, before you show your board. `short` is for a phone. */
export const tonightSays = ({ tonight }, short) => (tonight?.what === 'card' ? (short ? 'You have a card to fill in.' : 'At the door they gave you a card with things to find.') : tonight?.what === 'swap' ? (short ? 'People need help with a swap.' : 'Some people can\'t find a swap. Ask them about it.') : null);
/** What somebody has told you about them, for the label over their table. */
export const pointedOut = (S, stop) => !!stop.swap && isOn(S) && (S.tonight.told.includes(stop.name) || heardOf(S, stop.name) > 0);

/** What the signatures are worth so far, and what is still to be had. */
function worth(S, size) {
  const n = signed(S).size, got = ticketsFor(n, size), first = Math.min(FIRST, size);
  if (!isOpen(S)) return got ? `It got you ${some(got, 'more ticket')}. The draw has started, so it's closed.` : 'The draw has started, so it\'s closed.';
  return n >= size ? `It's full. You have ${some(got, 'more ticket')} for the raffle.` : got ? `You have another ticket for the raffle. A full card is worth one more.` : `${first} signatures get you another ticket for the raffle${size > first ? ', and a full card one more' : ''}.`;
}

// --- at somebody's table -------------------------------------------------------------------------------------

const QUESTIONS = { after: 'What are you after?', more: 'What else about it?', gives: 'What do you have for it?', who: 'Who else is looking?' };

/**
 * Asking whoever is at the table. `at.asking` is whether that is open. `changed()` draws the card and its keys again, `say` is
 * them, `crowd` what everybody at the table does, and `onnotes` puts what is in your hand on the table. Null if there is nothing to ask tonight.
 */
export function asking(play, { stop, list, at, say, crowd, changed, onnotes }) {
  const { S, h, key, cx, picture, nameOf, made, colour, wide, thock, roll, kept } = play, what = S.tonight?.what, people = others(list);
  if (!what || !people.includes(stop)) { at.asking = false; return null; }
  const shut = () => { at.asking = false; at.thing = null; at.page = 0; changed(); };
  const open = () => { at.asking = true; at.deal = null; at.thing = null; at.page = 0; thock({ gain: 0.6 }); changed(); };

  if (what === 'card') {
    const card = cardOf(S, people), asked = () => askedOf(S, stop.name);
    const row = (t) => { const by = signed(S).get(t.id); return h('button', { type: 'button', class: cx('square', by && 'signed'), 'data-key': `thing-${card.indexOf(t)}`, 'aria-pressed': String(at.thing === t.id), disabled: !!by || !!asked() || !isOpen(S), onclick: () => { at.thing = t.id; thock({ gain: 0.5 }); changed(); } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, h('b', {}, t.says), by && h('span', { class: 'soft' }, `Signed by ${by}`))); };
    const ask = () => {
      const said = signCard(S, people, stop, at.thing);
      if (!said) return;
      at.thing = null;
      if (said.yes) roll(said.tickets ? 8 : 4, 0.05); else thock({ pitch: 0.7, gain: 0.7 });
      kept();
      changed();
      say(another(said.yes ? SIGN.yes : SIGN.no));
      crowd(said.yes ? 'smile' : 'aside');
      if (said.tickets) burst(document.querySelector('.closer-card'), ['#ffd23f', '#3fe08a', '#35b7ff', '#ffffff'], 90);
    };
    const about = () => { const a = asked(); return !a ? (isOpen(S) ? 'What is true of theirs? Everybody signs once, so be sure.' : worth(S, card.length)) : a.yes ? `They've signed it. ${worth(S, card.length)}` : 'They didn\'t have what you asked for, and everybody only gets one go.'; };
    return { shut, open, opener: () => (wide() ? inHand(S, list) : inHand(S, list, true)),
      list: () => [h('div', { class: 'gear-name' }, h('h3', {}, 'Your card'), h('p', { class: 'soft' }, about())), ...card.map(row)],
      keys: () => [key('Ask them to sign', ask, { id: 'ask-sign', accent: true, disabled: !at.thing })] };
  }

  const wishers = people.filter((p) => p.swap), n = wishers.indexOf(stop), nth = n < 0 ? people.filter((p) => !p.swap).indexOf(stop) : n;
  const mine = (name) => { const all = thisWeek(S, `talk/${name}`, TALK[name], wishers.length); return all[nth % all.length]; }, heard = () => heardOf(S, stop.name);
  const wanted = stop.swap && wishers.find((p) => p.name === stop.swap.wants).swap.cap, about = wanted && { colour: word(wanted), maker: makerOf(wanted) };
  const says = (ask) => (!stop.swap ? mine('notme') : ask === 'gives' ? mine('gives') : fill(mine(ask === 'after' ? stop.swap.first : stop.swap.first === 'colour' ? 'maker2' : 'colour2'), about));
  /** What you haven't asked them yet. */
  const next = () => (stop.swap ? ASKS[heard()] : heard() ? undefined : 'after');
  function ask() {
    const to = next();
    if (to) {
      if (!askAbout(S, stop)) return;
      if (to === 'gives') play.met({ drops: [{ cap: stop.swap.cap }] });
      thock({ gain: 0.6 });
      kept();
      changed();
      say(says(to));
      return;
    }
    // They know somebody that you haven't been to. Whoever nobody has told you about comes first.
    const left = wishers.filter((p) => p !== stop && !heardOf(S, p.name)), who = left.find((p) => !S.tonight.told.includes(p.name)) ?? left[0];
    if (who) { pointTo(S, who.name); kept(); }
    say(who ? fill(another(TALK.ask), { who: who.name }) : another(TALK.all));
  }
  function said() {
    const all = (stop.swap ? ASKS : ASKS.slice(0, 1)).slice(0, heard()).map((q) => h('p', { class: 'talked' }, h('span', { class: 'soft' }, QUESTIONS[q]), h('b', {}, says(q)))), { cap } = stop.swap ?? {};
    return heard() < ASKS.length ? all : [...all, h('div', { class: 'offer pocket' }, h('span', { class: 'shot' }, picture(cap, 46, 48)), h('span', { class: 'about' }, h('b', {}, nameOf(cap)), h('span', { class: 'soft' }, made(cap)), h('span', { class: 'traits' }, colour(cap))))];
  }
  return { shut, open, opener: () => (isOn(S) ? (wide() ? 'About the swap' : 'The swap') : null),
    list: () => [h('div', { class: 'gear-name' }, h('h3', {}, 'Talking'), !heard() && h('p', { class: 'soft' }, 'Some people here have one cap to swap, and want one that somebody else has.')), ...said()],
    keys: () => [key(QUESTIONS[next() ?? 'who'], ask, { id: 'ask-next', accent: true }), found(S, people).length > 0 && key('Notes', onnotes, { id: 'ask-notes', title: 'What everybody has told you' })].filter(Boolean) };
}

// --- all of it, on the table ----------------------------------------------------------------------------------

/** A stand for closeup.js, as the raffle has. `at.picks` are the names of the people you'd introduce, and `gather()` has them come over. */
export function notesTable(play, { at, list, say, changed, crew, gather, wear }) {
  const { S, h, key, cx, wide, picture, badge, nameOf, made, colour, presence, misfit, turntable, roll, thock, thud, kept } = play, people = others(list), el = h('div', { class: 'notes-table' });
  const nothing = { line: () => null };

  if (S.tonight?.what === 'card') {
    const card = cardOf(S, people);
    const refresh = () => { const by = signed(S); el.replaceChildren(h('div', { class: 'paper', style: { '--squares': card.length } }, h('h3', {}, 'Find somebody with'), h('ul', {}, card.map((t) => h('li', { class: cx('square', by.has(t.id) && 'signed') }, h('i', { 'aria-hidden': 'true' }), h('span', {}, h('b', {}, t.says), (wide() || by.has(t.id)) && h('span', { class: 'soft' }, by.has(t.id) ? `Signed by ${by.get(t.id)}` : 'Not signed yet'))))))); };
    return { ...nothing, el, refresh, call: () => null, subtitle: () => `${signed(S).size} of ${card.length} signed`,
      about: () => [null, h('div', { class: 'notes-about' }, h('p', {}, worth(S, card.length)), isOpen(S) && h('p', {}, wide() ? 'Everybody signs once, whether they have it or not. So look at their keyboard, flip it over and read its tabs before you ask.' : 'You can ask everybody once, so have a good look first.'), isOpen(S) && h('p', { class: 'soft' }, 'Be done before you start the draw.'))] };
  }

  at.picks = (at.picks ?? []).filter((name) => knowsAll(S, name));
  const { tonight } = S, thanks = () => [{ id: 'cash', price: `$${SWAP.cash(S.week)}`, says: 'They all chip in. It\'s yours at once.' }, { id: 'cap', cap: tonight.cap, price: `Worth $${tonight.cap.value}`, says: canAdjust(S) ? 'It\'s yours at once, so it can go on your board tonight.' : 'It goes home with you tonight.' }, { id: 'word', price: 'Their good word', says: newFaces(S).length ? `They vouch for you at every meetup from next week. That's ${DESK.person * newFaces(S).length} Clout.` : 'They all vouch for you already.' }];
  const pick = (name) => { at.picks = at.picks.includes(name) ? at.picks.filter((n) => n !== name) : [...at.picks, name].slice(-3); at.without = null; thock({ gain: 0.5 }); changed(); };
  /** What somebody wants, as far as they have said. */
  const wish = (p) => { const cap = people.find((o) => o.name === p.swap.wants).swap.cap, n = heardOf(S, p.name), by = `by ${makerOf(cap)}`; return n > 1 ? `${cap.colour}, ${by}` : p.swap.first === 'colour' ? cap.colour : by[0].toUpperCase() + by.slice(1); };
  const person = (p) => { const all = knowsAll(S, p.name), { cap } = p.swap; return h('button', { type: 'button', class: cx('pedestal', 'person', at.without === p.name && 'without'), 'data-key': `pick-${p.id}`, 'aria-pressed': String(at.picks.includes(p.name)), disabled: !all || !isOn(S), title: all ? undefined : 'You haven\'t asked them everything', onclick: () => pick(p.name) },
    h('b', {}, p.name), all ? picture(cap, wide() ? 92 : 58) : h('span', { class: 'art unknown' }, '?'), h('span', { class: 'has' }, all ? `${cap.colour}, by ${makerOf(cap)}` : 'Ask what they have'), h('span', { class: 'seeks' }, h('i', {}, 'Wants'), ` ${wish(p)}`)); };
  function refresh() {
    if (tonight.done && !tonight.took) {
      el.replaceChildren(h('div', { class: 'closer-tray thanks' }, thanks().map((t) => h('button', { type: 'button', class: 'pedestal', 'data-key': `thanks-${t.id}`, 'aria-pressed': String(at.gift === t.id), disabled: t.id === 'word' && !newFaces(S).length, onclick: () => { at.gift = t.id; thock({ gain: 0.5 }); changed(true); } }, h('span', { class: 'art' }, t.cap ? picture(t.cap, wide() ? 148 : 84) : t.id === 'cash' ? cashIn({ cash: SWAP.cash(S.week) }, wide() ? 140 : 78) : h('span', { class: 'up' }, `+${DESK.person * newFaces(S).length}`)), t.cap && badge(t.cap), h('span', { class: 'price' }, t.price)))));
      return;
    }
    el.replaceChildren(h('div', { class: 'closer-tray people', 'data-many': found(S, people).length }, tonight.done ? goesRound(S, people).map((step) => h('div', { class: 'pedestal person' }, h('b', {}, step.to), picture(step.cap, wide() ? 92 : 58), h('span', { class: 'has' }, step.cap.name), h('span', { class: 'seeks' }, h('i', {}, 'From'), ` ${step.from}`))) : found(S, people).map(person)));
  }
  function go() {
    const names = [...at.picks], said = bringTogether(S, people, names);
    if (!said) return;
    kept();
    at.gathered = said.ok ? names : [said.without, ...names.filter((n) => n !== said.without)];
    at.without = said.ok ? null : said.without;
    at.picks = [];
    if (said.ok) { at.gift = 'cap'; play.met({ drops: [{ cap: tonight.cap }] }); }
    gather();
    changed(true);
    if (said.ok) { roll(8); burst(el, ['#ffd23f', '#3fe08a', '#35b7ff', '#ffffff'], 150); } else thud();
    say(another(said.ok ? TALK.right : TALK.wrong));
    crew()?.all(said.ok ? 'cheer' : 'aside');
  }
  function take() {
    if (!takeThanks(S, at.gift)) return;
    kept();
    roll(5, 0.04);
    changed();
  }
  function about() {
    const says = (...lines) => [null, h('div', { class: 'notes-about' }, lines.filter(Boolean).map((l) => (typeof l === 'string' ? h('p', {}, l) : l)))];
    if (tonight.done && !tonight.took) {
      const gift = thanks().find((t) => t.id === at.gift) ?? thanks()[1], { cap } = gift, big = cap && turntable(cap, wide() ? 200 : 104);
      at.gift = gift.id;
      if (!cap) return says(h('p', {}, h('b', {}, gift.price)), gift.says);
      return [big, h('figure', { class: 'closer-cap' }, h('div', { class: 'shot' }, big, badge(cap)), h('figcaption', {}, h('b', {}, nameOf(cap)), h('span', { class: 'soft' }, made(cap)), h('span', { class: 'traits' }, colour(cap), ` Presence ${presence(cap)}`), misfit(cap), h('span', {}, gift.says)))];
    }
    if (tonight.done) return says(tonight.took === 'cap' ? tonight.given ? `${tonight.cap.name} is yours.` : `${tonight.cap.name} goes home with you tonight.` : tonight.took === 'cash' ? `They gave you $${SWAP.cash(S.week)}.` : 'All three vouch for you from next week.');
    if (!tonight.tries) return says(`${at.without ? `${at.without} still had nothing. ` : ''}They've put their caps away for tonight.`);
    const left = people.filter((p) => p.swap && tonight.told.includes(p.name) && !heardOf(S, p.name)).map((p) => p.name), half = found(S, people).filter((p) => !knowsAll(S, p.name)).map((p) => p.name);
    return says(at.without && h('p', { class: 'bad' }, `That left ${at.without} with nothing. You can try once more.`), 'Find three people who each want what another of the three has.',
      at.picks.length ? h('p', { class: 'soft' }, `Picked: ${at.picks.join(', ')}`) : h('p', { class: 'soft' }, `${wide() ? 'Click' : 'Tap'} three of them to introduce them. ${tonight.tries > 1 ? `They'll come over ${tonight.tries} times at most.` : 'They won\'t come over again after this.'}`),
      half.length > 0 && h('p', { class: 'soft' }, `Not finished talking to: ${half.join(', ')}`), left.length > 0 && h('p', { class: 'soft' }, `Still to talk to: ${left.join(', ')}`));
  }
  return { ...nothing, el, refresh, about, subtitle: () => (tonight.done ? (tonight.took ? 'Everybody got what they came for' : 'They want to thank you. Pick one') : isOn(S) ? 'Who wants what' : 'It didn\'t work out'),
    call: () => (tonight.done ? (tonight.took ? (tonight.given ? wear(tonight.cap.uid) : null) : key({ cash: 'Take the money', cap: 'Take the cap', word: 'Take their word' }[at.gift], take, { id: 'take-thanks', accent: true })) : isOn(S) ? key('Introduce them', go, { id: 'introduce', accent: true, disabled: at.picks.length !== 3 }) : null) };
}
