import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { SCULPTS } from '../src/caps/sculpts.js';
import { LAYOUTS, layoutOf } from '../src/gear/boards/boards.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { SWITCHES } from '../src/gear/switches/switches.js';
import { STARTER } from '../src/gear/deskgear.js';
import { sizeNamed, sizeOfCap } from '../src/caps/caps.js';
import { placesFor } from '../src/caps/sizes.js';
import { fitOf } from '../src/caps/fit.js';
import { stemsOf } from '../src/caps/stems.js';

const HHKB = 'hhkb';
const every = Object.keys(COLORWAYS).flatMap((id) => COLORWAYS[id].map((cw, real) => ({ id, cw, real, stems: stemsOf(SCULPTS[id], cw), size: sizeNamed(id, cw.name) })));
let uid = 9000;
const capOf = ({ id, cw, real }) => ({ uid: uid++, sculpt: id, name: cw.name, cw: { real }, edition: 3, presence: 40, value: 60, retail: 40, colour: 'Red' });
const pick = (is) => capOf(every.find(is));
const topre = () => pick((c) => c.size.topre && c.size.u === 1), both = () => pick((c) => c.stems.length === 2 && c.size.u === 1), mx = () => pick((c) => c.stems[0] === 'mx' && c.stems.length === 1 && c.size.u === 1);
const own = (S, id) => { const b = REALS[id]; S.owned.push({ id, colour: b.colours[0].name, switch: b.takes?.[0] ?? null, value: 100 }); S.layouts.push(id); };
const atMarket = (seed) => {
  const S = G.newSeason(seed);
  G.closeDrops(S); while (G.unopened(S)) G.openNext(S);
  for (const d of G.invoices(S)) G.lapse(S, d.id);
  assert.ok(G.finishMail(S)); assert.equal(S.phase, 'market');
  return S;
};
/** Nothing on the keyboard is there against the rules. */
const legal = (S) => S.board.every((id, slot) => !id || placesFor(sizeOfCap(G.capById(S, id)), layoutOf(S)).includes(slot));

test('only the keyboards with Topre switches are Topre', () => {
  const is = Object.values(REALS).filter((b) => b.layout.topre);
  assert.equal(is.length, 17);
  for (const b of Object.values(REALS)) assert.equal(!!b.layout.topre, !!b.takes?.every((s) => SWITCHES[s].fits === 'Topre'), b.name);
  for (const l of [...Object.values(REALS).map((b) => b.layout), ...Object.values(LAYOUTS)]) assert.ok(l.seats.every((k) => !!k.topre === !!l.topre), l.id);
});

test('a cap needs a Topre keyboard only if it never came in anything else', () => {
  for (const c of every) assert.equal(!!c.size.topre, !c.stems.includes('mx'), `${c.id} ${c.cw.name}`);
  const rolled = { ...topre(), cw: { seed: 5 } };
  assert.ok(!sizeOfCap(rolled).topre, 'an invented colorway is for MX');
});

test('it goes on a Topre keyboard and no other, and the rest go on both', () => {
  const S = G.newSeason(3), cap = topre();
  S.caps.push(cap); own(S, HHKB);
  assert.ok(!G.fitsOn(S, cap));
  for (let slot = 0; slot < S.board.length; slot++) assert.ok(!G.place(S, cap.uid, slot));
  assert.ok(G.useLayout(S, HHKB) && legal(S));
  assert.ok(S.board.includes(cap.uid), 'there is room for it, so it goes on');
  for (const c of [mx(), both()]) for (const layout of [LAYOUTS['75'], REALS[STARTER.id].layout, REALS[HHKB].layout]) assert.ok(G.fitsOn(S, c, layout), c.name);
  // And it comes off again.
  assert.ok(G.useLayout(S, STARTER.id) && legal(S));
  assert.ok(!S.board.includes(cap.uid) && G.shelf(S).some((c) => c.uid === cap.uid));
});

test('tidying never puts one where it can\'t go, however good it is', () => {
  for (const wide of [false, true]) {
    const S = G.newSeason(8), cap = { ...pick((c) => c.size.topre && (c.size.u !== 1) === wide), presence: 900 };
    S.caps.push(cap, { ...mx(), presence: 30 });
    G.arrange(S);
    assert.ok(legal(S) && !S.board.includes(cap.uid));
    assert.equal(G.tryCap(S, { ...topre(), presence: 900 }), 0, 'and says that it would add nothing');
    if (wide) continue;
    own(S, HHKB); G.useLayout(S, HHKB); G.arrange(S);
    assert.ok(legal(S) && S.board.includes(cap.uid));
    assert.equal(layoutOf(S).zones[layoutOf(S).zoneOf[S.board.indexOf(cap.uid)]].id, 'esc', 'the best cap gets Esc');
  }
});

test('one that comes in the post goes to your spares, and a saved season gets sorted', () => {
  const S = G.newSeason(5), cap = topre();
  S.incoming.push({ cap, week: 1, from: 'group' });
  assert.ok(G.closeDrops(S));
  assert.ok(S.caps.some((c) => c.uid === cap.uid) && !S.board.includes(cap.uid));
  // Before there was a rule it could be anywhere.
  const old = G.newSeason(6), was = topre();
  old.caps.push(was); old.board[S.board.length - 1] = null; old.board[0] = was.uid;
  G.upgrade(old);
  assert.ok(legal(old) && !old.board.includes(was.uid) && old.caps.some((c) => c.uid === was.uid));
});

test('selling your Topre keyboard leaves its caps with you', () => {
  const S = atMarket(4), cap = topre();
  S.caps.push(cap); own(S, HHKB); G.useLayout(S, HHKB); G.arrange(S);
  assert.ok(S.board.includes(cap.uid) && G.sellGear(S, HHKB));
  assert.ok(legal(S) && S.layout !== HHKB && !S.board.includes(cap.uid) && G.capById(S, cap.uid));
});

test('nobody starts a season with one, or with a maker who only made those', () => {
  for (let seed = 1; seed <= 120; seed++) {
    const S = G.newSeason(seed);
    assert.ok(S.caps.length === 2 && S.caps.every((c) => S.board.includes(c.uid)), `season ${seed}`);
    for (const id of S.makers) assert.ok(!G.onlyOdd(id), `season ${seed}: ${SCULPTS[id].name}`);
  }
});

test('Deskworks has a Topre keyboard for whoever needs one, and changes nothing else for them', () => {
  for (let seed = 1; seed <= 25; seed++) {
    const run = (more) => { const S = G.newSeason(seed); more?.(S); G.closeDrops(S); while (G.unopened(S)) G.openNext(S); G.finishMail(S); return S; };
    const plain = run(), shop = (S) => S.market.gear.shop.map((l) => l.item).filter((id) => REALS[id]);
    const S = run((T) => T.caps.push({ ...topre(), cast: true }));
    assert.ok(G.wantsTopre(S) && !G.wantsTopre(plain));
    const has = shop(S).filter((id) => REALS[id].layout.topre);
    assert.ok(has.length >= 1 && REALS[has[0]].price <= 260, `season ${seed}`);
    assert.deepEqual(shop(S).slice(0, 2), shop(plain).slice(0, 2));
    // With one on its way there is no need.
    S.gear.push({ id: HHKB, week: 2 });
    assert.ok(!G.wantsTopre(S));
  }
});

test('the page says so before you pay', () => {
  const cap = topre(), l = LAYOUTS['75'], t = REALS[HHKB].layout;
  assert.match(fitOf(cap, l).text, /Topre stem\. It only goes on a Topre keyboard, and yours isn't one\./);
  assert.equal(fitOf(cap, l).none, 'Needs a Topre keyboard');
  assert.ok(!fitOf(cap, l).good && fitOf(cap, t).good && !fitOf(cap, t).none);
  assert.equal(fitOf(mx(), l), null); assert.equal(fitOf(mx(), t), null); assert.equal(fitOf(both(), l), null);
  const wide = pick((c) => c.size.topre && c.size.u !== 1);
  assert.match(fitOf(wide, l).text, /^[\d.]+u wide, with a Topre stem/);
  assert.ok(!/undefined/.test(JSON.stringify([fitOf(wide, l), fitOf(wide, t), fitOf(cap, t)])));
});

test('two colorways with one name are kept apart', () => {
  const S = G.newSeason(1), id = Object.keys(COLORWAYS).find((k) => new Set(COLORWAYS[k].map((c) => c.name)).size < COLORWAYS[k].length), list = COLORWAYS[id];
  const last = list.findLastIndex((c, i) => list.findIndex((o) => o.name === c.name) < i);
  S.caps.push({ ...capOf({ id, cw: list[last], real: last + 1 }), cw: { real: last + 1 } });
  if (list[last + 1]?.name === list[last].name) return;
  G.upgrade(S);
  assert.equal(S.caps.at(-1).cw.real, last);
});
