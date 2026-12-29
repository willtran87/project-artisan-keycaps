// The two tables at The Sorting Office, close up: the counter, where you pick up what is in the post for you,
// and the shelf with parcels that nobody came for. closeup.js has the people behind them and the card beside them.
// season.js knows what is in the post, and unclaimed.js has the rules for the shelf.

import { LAYOUTS } from '../../gear/boards/boards.js';
import { CASES } from '../../gear/cases.js';
import { about as gearFacts } from '../../gear/deskgear.js';
import { layoutArt } from '../../gear/gearart.js';
import { burst } from '../../ui/motion.js';
import { KEYSETS } from '../../gear/keysets/keysets.js';
import { EVENTS, POST } from '../talk/sayings.js';
import { addsTonight, canAdjust, canCollect, capById, collectPost, inPost, keepParcel } from '../../season/season.js';
import { facts as setFacts, wornSet } from '../../season/setmarket.js';
import { setClose } from '../../gear/keysets/setart.js';
import { adds, capCard, parcelArt, thingCard } from './standparts.js';
import { another, lineFor } from '../talk/talk.js';
import { LOOKS, PACKED, POSTAGE, canKeep, couldBe, handle, known } from './unclaimed.js';

const { min, round } = Math;

/** The picture of a keyset, `css` wide. */
export function setArt(id, css) {
  const c = setClose(KEYSETS[id], 1, round(css / 2), round(css / 2.4));
  Object.assign(c.style, { width: `${c.width}px`, height: `${c.height}px` });
  return c;
}
/** And of something for your desk. */
function gearArt(play, item, css) {
  if (CASES[item.id]) return play.cases.box(item.id, [], css, round(css * 0.7));
  let c;
  if (LAYOUTS[item.id]) {
    const l = LAYOUTS[item.id], width = Math.max(css, l.w * 2 + 8);
    if (play.board) c = play.board(item.id, width);
    else {
      const own = wornSet(play.S);
      c = layoutArt(l, setFacts(own), { width, shine: own.shine });
      c.className = 'flat';
      c.style.width = `${c.width}px`;
      c.style.height = `${c.height}px`;
    }
  } else c = play.desk.shot(item, css, round(css * 0.7));
  const [w, tall] = [c.style.width, c.style.height].map(parseFloat);
  if (w > css) Object.assign(c.style, { width: `${css}px`, height: `${round((tall * css) / w)}px` });      // a small keyboard on a phone
  return c;
}

const gearName = (id) => (LAYOUTS[id] ? `${LAYOUTS[id].name} keyboard` : (gearFacts(id) ?? CASES[id]).name);

/** The counter. `wear(uid)` is the key that takes a cap to your own table, or null. */
export function postCounter(play, { at, say, crew, changed, wear }) {
  const { S, h, key, cx, wide, picture, badge, made, roll, kept } = play, my = (at.stand ??= { i: 0 });
  const tray = h('div', { class: 'closer-tray at-counter' }), words = h('div', { class: 'recipe one' }), el = h('div', { class: 'pour-table' }, tray, words);
  const plain = (it, kind, id, name, more) => ({ kind, id, name, more, it });
  /** Everything on the counter: what is waiting, or what you've just picked up. */
  function things() {
    const { fetched } = S.event;
    if (fetched) return [...fetched.caps.map((uid) => capById(S, uid)).filter(Boolean).map((cap) => ({ cap, name: cap.name })), ...fetched.sets.map((uid) => S.keysets.find((k) => k.uid === uid)).filter(Boolean).map((k) => plain(k, 'set', k.id, KEYSETS[k.id].name)),
      ...fetched.gear.map((id) => plain(S.owned.find((g) => g.id === id) ?? { id }, 'gear', id, gearName(id))), ...fetched.back.map(({ name, refund }) => ({ kind: 'lost', name, refund }))];
    const { caps, sets, gear } = inPost(S);
    return [...caps.map((p) => (p.from === 'box' ? { kind: 'box', name: 'A blind box' } : { cap: p.cap, name: p.cap.name })), ...sets.map((o) => plain(o, 'set', o.set, KEYSETS[o.set].name)), ...gear.map((g) => plain(g, 'gear', g.id, gearName(g.id)))];
  }
  const art = (t, css, i) => (t.cap ? picture(t.cap, css) : t.kind === 'set' ? setArt(t.id, round(css * 0.9)) : t.kind === 'gear' ? gearArt(play, t.it, round(css * 1.1)) : parcelArt(h, i, round(css * 0.8), t.kind === 'lost'));
  function refresh() {
    const all = things(), n = all.length, size = wide() ? (n > 8 ? 74 : n > 5 ? 96 : 150) : n > 8 ? 40 : n > 3 ? 54 : 84, { fetched } = S.event;
    my.i = min(my.i, Math.max(0, n - 1));
    tray.dataset.many = n > 5 ? 'lots' : n;
    tray.replaceChildren(...(n ? all.map((t, i) => h('button', { type: 'button', class: cx('pedestal', fetched && t.kind !== 'lost' && 'mine'), style: { width: `${size + (wide() ? 46 : 8)}px` }, 'data-key': `post-${i}`, 'aria-pressed': String(i === my.i), title: t.cap ? `${t.name}, ${made(t.cap)}` : t.name, onclick: () => { my.i = i; changed(true); } },
      h('span', { class: 'art', style: { height: `${size}px` } }, art(t, size, i)), t.cap && badge(t.cap), t.kind === 'lost' && h('span', { class: 'price' }, `$${t.refund} back`))) : [h('p', {}, fetched ? 'Nothing left to pick up' : 'Nothing in the post')]));
    words.replaceChildren(h('p', {}, ...(fetched ? [h('b', {}, `You've picked up ${n - fetched.back.length === 1 ? 'your parcel' : 'all of it'}.`), canAdjust(S) ? ' It\'s yours already, so it can go on your table tonight.' : ' It comes home with you tonight.', fetched.back.length ? ' Some of it was never sent, so you have your money back.' : '']
      : !n ? [h('b', {}, 'There\'s nothing for you to pick up.'), ' What you buy usually takes until Mail Day. Tonight it would have been here.']
        : canAdjust(S) ? [h('b', {}, `There ${n === 1 ? 'is one thing' : `are ${n} things`} in the post for you.`), ' It\'s all here already. Pick it up, and it can go on your table tonight.'] : [h('b', {}, 'The van has gone.'), ' It all comes by post next Mail Day, as always.'])));
  }
  function about() {
    const t = things()[my.i];
    if (!t) return [null, h('p', { class: 'soft' }, 'The shelf next to it has parcels that nobody came for. You can keep one of those.')];
    if (t.cap) return capCard(play, t.cap, canAdjust(S) && !S.board.includes(t.cap.uid) && adds(h, addsTonight(S, t.cap)));
    return thingCard(play, art(t, wide() ? 200 : 88, my.i), t.name, h('span', { class: 'soft' }, t.kind === 'box' ? 'Nobody knows what\'s in it until it\'s yours.' : t.kind === 'lost' ? `They never sent it, so you have your $${t.refund} back.` : t.kind === 'set' ? 'A keycap set' : CASES[t.id] ? 'A case for your caps' : 'For your desk'));
  }
  function pick() {
    if (!collectPost(S)) return;
    kept();
    play.save();
    my.i = 0;
    roll(6);
    say(another(POST.here));
    crew()?.all('smile');
    burst(tray, ['#ffd23f', '#e0b680', '#ffffff', '#e2463f'], 80);
    changed(true);
  }
  const call = () => { const t = things()[my.i]; return S.event.fetched ? (t?.cap ? wear(t.cap.uid) : wear()) : canCollect(S) ? key('Pick it all up', pick, { id: 'closer-draw', accent: true }) : null; };
  return { el, refresh, about, call, subtitle: () => (S.event.fetched ? 'Signed for' : canCollect(S) ? 'Your post, a week early' : 'Where the post waits'), line: () => (S.event.fetched ? lineFor(`${S.seed}/${S.week}/counter`, EVENTS.counter.done) : things().length ? (canAdjust(S) ? null : lineFor(`${S.seed}/${S.week}/post`, POST.late)) : lineFor(`${S.seed}/${S.week}/post`, POST.none)) };
}
/** What to say of the counter in the hall. */
export const counterNote = (S) => { if (S.event?.fetched) return 'Picked up'; const { caps, sets, gear } = inPost(S), n = caps.length + sets.length + gear.length; return !n ? 'Nothing for you' : canCollect(S) ? `${n} thing${n > 1 ? 's' : ''} for you` : 'The van has gone'; };

const DOES = { weigh: 'Weigh it', shake: 'Shake it', read: 'Read the postmark' };
/** The shelf. */
export function parcelShelf(play, { at, say, crew, changed, wear }) {
  const { S, h, key, cx, wide, picture, badge, made, roll, thock, kept } = play, { event } = S, my = (at.stand ??= { nth: 0, i: 0 }), size = wide() ? 118 : 62;
  const tray = h('div', { class: 'closer-tray parcels' }), book = h('div', { class: 'recipe ledger' }), el = h('div', { class: 'pour-table' }, tray, book), arts = event.order.map((_, nth) => parcelArt(h, nth, size));
  const inside = (nth) => event.caps[event.order[nth]], open = () => event.kept !== undefined;

  function look(what) {
    if (!handle(S, my.nth, what)) return;
    kept();
    if (what === 'shake') { arts[my.nth].rock(); for (let i = 0; i < 5; i++) thock({ at: i * 0.1, pitch: [1.5, 0.5, 0.9][event.sent[event.order[my.nth]].packed], gain: 0.4 }); } else thock({ pitch: what === 'weigh' ? 0.55 : 1.2, gain: 0.5 });
    say(another(POST[what]));
    changed();
  }
  const fact = (nth, what) => { const k = known(S, nth)[what]; return k && (what === 'read' ? `Posted in ${k}.` : what === 'weigh' ? `It weighs ${k}.` : k); };
  function refresh() {
    const n = my.nth, could = (i) => couldBe(S, n, i), what = LOOKS.map((w) => fact(n, w)).filter(Boolean);
    tray.replaceChildren(...event.order.map((_, nth) => {
      const cap = inside(nth), did = event.looked[nth]?.length ?? 0;
      return h('button', { type: 'button', class: cx('pedestal', open() && event.kept === nth && 'mine'), 'data-key': `parcel-${nth}`, 'aria-pressed': String(nth === n), title: open() ? `${cap.name}, ${made(cap)}` : `Parcel ${nth + 1}`, 'aria-label': open() ? cap.name : `Parcel ${nth + 1}`, onclick: () => { my.nth = nth; if (open()) my.i = event.order[nth]; changed(open()); } },
        h('span', { class: 'art', style: { height: `${size}px` } }, open() ? picture(cap, size) : arts[nth]), open() && badge(cap), h('span', { class: 'price' }, open() ? (event.kept === nth ? 'Yours' : `$${cap.value}`) : did ? (wide() ? `${did} of 3 looks` : `${did} of 3`) : `No. ${nth + 1}`));
    }));
    if (open()) { const cap = inside(event.kept); book.className = 'recipe one'; book.replaceChildren(h('p', {}, h('b', {}, `${cap.name} was in it, and it's yours.`), ' That\'s what was in the others. They go back on the shelf.')); return; }
    book.className = 'recipe ledger';
    book.replaceChildren(
      h('div', { class: 'looks' }, h('h3', {}, `Parcel ${n + 1}`), h('div', { class: 'keys' }, LOOKS.map((w) => key(DOES[w], () => look(w), { id: `look-${w}`, mini: true, disabled: !!event.looked[n]?.includes(w) }))), h('p', { 'aria-live': 'polite' }, what.length ? what.join(' ') : 'The label has come off. What does the ledger say?')),
      h('div', { class: 'book' }, h('h3', {}, 'The ledger ', h('span', {}, what.length ? 'What it can\'t be is crossed out' : 'What was sent, and how')), event.sent.map((o, i) => { const cap = event.caps[i]; return h('button', { type: 'button', class: cx('entry', !could(i) && 'not'), 'data-key': `entry-${i}`, 'aria-pressed': String(i === my.i), onclick: () => { my.i = i; changed(true); } }, h('b', {}, `${cap.name} `, h('i', {}, `$${cap.value}`)), h('span', {}, wide() ? `${PACKED[o.packed].says}, ${POSTAGE[o.post].says}, from ${event.towns[o.town]}` : `${PACKED[o.packed].short}, to ${POSTAGE[o.post].upTo} g, ${event.towns[o.town]}`)); })));
  }
  function about() {
    const cap = event.caps[my.i], is = open() && event.order[event.kept] === my.i;
    return capCard(play, cap, is ? canAdjust(S) && !S.board.includes(cap.uid) && adds(h, addsTonight(S, cap)) : h('span', { class: 'soft' }, `Worth $${cap.value}`));
  }
  function keep() {
    const cap = keepParcel(S, my.nth);
    if (!cap) return;
    kept();
    play.save();
    my.i = event.order[my.nth];
    const best = event.caps.every((c) => c.value <= cap.value);
    roll(best ? 8 : 4);
    say(another(POST[best ? 'best' : 'kept']));
    crew()?.all(best ? 'cheer' : 'smile');
    burst(tray, ['#ffd23f', '#e0b680', '#ffffff', '#e2463f'], best ? 130 : 60);
    changed(true);
  }
  const call = () => (open() ? wear(inside(event.kept).uid) : key(`Keep parcel ${my.nth + 1}`, keep, { id: 'closer-draw', accent: true, disabled: !canKeep(S), title: 'You can keep one' }));
  return { el, refresh, about, call, subtitle: () => (open() ? 'One each, and that was yours' : 'You can keep one of the five'), line: () => (open() ? lineFor(`${S.seed}/${S.week}/parcels`, EVENTS.parcels.done) : null) };
}
export const shelfNote = (S) => (S.event?.kept === undefined ? 'Keep one' : 'You\'ve kept one');
