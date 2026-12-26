// Your loadout: keycaps from more than one set, no mat at all, and what the page says each choice would do.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import * as K from '../src/season/setmarket.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { coloursOf } from '../src/gear/keysets/setart.js';
import { deskFlex, getGear, goesUnder, ownedMats, ownedSwitches } from '../src/gear/deskgear.js';
import { MATS } from '../src/gear/mats/deskmats.js';

const SETS = ['olivia', 'mizu', 'botanical', 'sacarbon', 'bliss'];

/** A season at the market with caps on the board and these sets. */
function withSets(seed = 3, ids = SETS) {
  const S = G.newSeason(seed);
  G.openBag(S);
  G.closeDrops(S); while (G.openNext(S)); for (const d of G.invoices(S)) G.lapse(S, d.id);
  G.finishMail(S);
  for (const d of S.drops.filter((x) => x.cap).slice(0, 8)) S.caps.push({ ...d.cap, uid: S.nextId++ });
  S.keysets = ids.map((id, i) => ({ uid: 500 + i, id, value: 100, shine: 1, sealed: false, week: 1 }));
  S.worn = 500;
  G.arrange(S);
  return S;
}
const uid = (S, id) => S.keysets.find((k) => k.id === id).uid;
const flex = (S) => G.scoreBoard(S).flex;

test('letters, modifiers and accents can each come from another set', () => {
  const S = withSets();
  assert.ok(G.wearKeys(S, 'mod', uid(S, 'mizu')));
  assert.ok(G.wearKeys(S, 'accent', uid(S, 'botanical')));
  const k = K.facts(K.wornSet(S)), { olivia, mizu, botanical } = KEYSETS;
  assert.deepEqual([k.alpha, k.mod, k.accent], [olivia.alpha, mizu.mod, botanical.accent]);
  assert.deepEqual([coloursOf(k, 'alpha', 'A'), coloursOf(k, 'mod', 'Shift', 2.25), coloursOf(k, 'accent', 'Enter', 2.25)], [coloursOf(olivia, 'alpha', 'A'), coloursOf(mizu, 'mod', 'Shift', 2.25), coloursOf(botanical, 'accent', 'Enter', 2.25)]);
  assert.deepEqual(K.setsOn(S), [500, 501, 502]);
  // Changing the letters leaves the other keys where they are.
  assert.ok(G.wearKeys(S, 'alpha', uid(S, 'botanical')));
  assert.deepEqual(['alpha', 'mod', 'accent'].map((part) => K.partOn(S, part).id), ['botanical', 'mizu', 'botanical']);
  // When everything is from one set again, it is simply that set.
  assert.ok(G.wearKeys(S, 'mod', uid(S, 'botanical')));
  assert.equal(S.mix, undefined);
  assert.equal(K.facts(K.wornSet(S)), botanical);
  G.wearKeys(S, 'mod', uid(S, 'mizu'));
  assert.ok(G.wearSet(S, uid(S, 'olivia')), 'and a whole set takes the place of a mix');
  assert.equal(K.facts(K.wornSet(S)), olivia);
});

test('keys of another shape only go on as a whole set', () => {
  const S = withSets(), before = JSON.stringify(S);
  assert.equal(G.wearKeys(S, 'mod', uid(S, 'sacarbon')), false);
  assert.equal(G.wearKeys(S, 'alpha', uid(S, 'sacarbon')), false, 'the modifiers would be of the other shape then');
  assert.equal(G.wearKeys(S, 'mod', null), false, 'and so are the keys that came with the keyboard');
  assert.equal(G.wearKeys(S, 'mod', 12345), false);
  assert.equal(G.wearKeys(S, 'space', 501), false);
  assert.equal(G.tryKeys(S, 'accent', uid(S, 'bliss')), null);
  assert.equal(JSON.stringify(S), before, 'nothing has changed');
  assert.ok(G.wearKeys(S, 'all', uid(S, 'sacarbon')));
  assert.ok(G.wearKeys(S, 'mod', uid(S, 'bliss')));
});

test('what the page says a choice would add is what it adds', () => {
  for (let seed = 1; seed <= 6; seed++) {
    const S = withSets(seed);
    for (const id of Object.keys(MATS).slice(0, 3)) getGear(S, { id, value: 20 });
    for (const [part, id] of [['mod', 'mizu'], ['accent', 'botanical'], ['alpha', 'mizu'], ['all', 'sacarbon'], ['mod', 'bliss'], ['all', 'olivia']]) {
      const was = flex(S), kept = JSON.stringify(S), says = G.tryKeys(S, part, uid(S, id));
      assert.equal(JSON.stringify(S), kept, 'trying changes nothing');
      assert.ok(G.wearKeys(S, part, uid(S, id)));
      assert.equal(flex(S) - was, says, `${part} of ${id}`);
    }
    for (const id of [...ownedMats(S).map((m) => m.id), null]) {
      const was = flex(S), says = G.tryGear(S, id, 'mat');
      assert.ok(G.useMat(S, id));
      assert.equal(flex(S) - was, says, `the mat ${id}`);
    }
  }
});

test('a mix has the Clout of its parts, so it never beats the best set in it by itself', () => {
  const S = withSets(), base = () => G.scoreBoard(S).keyset.base, alone = Object.fromEntries(SETS.map((id) => { G.wearSet(S, uid(S, id)); return [id, base()]; }));
  for (const a of SETS) for (const m of SETS) for (const c of SETS) {
    G.wearSet(S, uid(S, a));
    if (!G.wearKeys(S, 'mod', uid(S, m)) || !G.wearKeys(S, 'accent', uid(S, c))) continue;
    const all = [a, m, c].map((id) => alone[id]);
    assert.ok(base() >= Math.min(...all) && base() <= Math.max(...all), `${a}, ${m}, ${c}`);
  }
});

test('a cap goes with a mix by its colours, and a mat and a named cap by its letters', () => {
  const S = withSets();
  G.wearKeys(S, 'mod', uid(S, 'mizu'));
  const k = K.facts(K.wornSet(S)), mat = Object.keys(MATS).find((id) => goesUnder(id, KEYSETS.olivia)), other = Object.keys(MATS).find((id) => goesUnder(id, KEYSETS.botanical));
  assert.ok(goesUnder(mat, k) && !goesUnder(other, k));
  assert.equal(K.goesWith(k, { name: 'Olivia', colour: 'none' }), 'name');
  assert.equal(K.goesWith(k, { name: 'Mizu', colour: 'none' }), null);
  assert.ok(k.matches.every((c) => K.goesWith(k, { name: 'x', colour: c }) === 'colour'));
  assert.ok(k.matches.length <= 3);
});

test('when a set in a mix is sold, the letters take its place, and without the letters another set goes on', () => {
  const mixed = () => { const S = withSets(); G.wearKeys(S, 'mod', uid(S, 'mizu')); G.wearKeys(S, 'accent', uid(S, 'botanical')); return S; };
  const S = mixed();
  assert.ok(G.sellSet(S, uid(S, 'mizu')));
  assert.deepEqual(['alpha', 'mod', 'accent'].map((part) => K.partOn(S, part).id), ['olivia', 'olivia', 'botanical']);
  const T = mixed();
  assert.ok(G.sellSet(T, uid(T, 'olivia')));
  assert.equal(T.mix, undefined);
  assert.ok(T.keysets.some((k) => k.uid === T.worn));
  // Asking what you could show without one doesn't touch the season.
  const U = mixed(), kept = JSON.stringify(U);
  G.without(U, uid(U, 'mizu'));
  assert.equal(JSON.stringify(U), kept);
});

test('an evening wears every set that has keys on your board, once', () => {
  const S = withSets();
  G.wearKeys(S, 'mod', uid(S, 'mizu'));
  K.useSet(S);
  assert.deepEqual(S.keysets.map((k) => k.shine), [0.9, 0.9, 1, 1, 1]);
  assert.deepEqual(Object.values(K.facts(K.wornSet(S)).shines), [0.9, 0.9, 0.9]);
});

test('a mix and a bare table are still there after saving, and an older season has neither', () => {
  const S = withSets();
  G.wearKeys(S, 'accent', uid(S, 'mizu'));
  assert.ok(G.useMat(S, null));
  assert.equal(deskFlex(S).mat, 0);
  const T = JSON.parse(JSON.stringify(S));
  G.upgrade(T);
  assert.deepEqual([K.keysOn(T), T.mat, flex(T)], [K.keysOn(S), null, flex(S)]);
  const old = withSets();
  G.upgrade(old);
  assert.equal(K.facts(K.wornSet(old)), KEYSETS.olivia);
});

test('taking your own switches out puts back the ones the keyboard came with', () => {
  const S = withSets(), l = Object.values(S.market.gear).flat().find((x) => x.item in S === false && !x.colour && !MATS[x.item]);
  getGear(S, { id: l.item, value: 20 });
  G.useSwitch(S, ownedSwitches(S)[0].id);
  const was = flex(S), says = G.tryGear(S, null, 'switch');
  assert.ok(says <= 0);
  assert.ok(G.useSwitch(S, null));
  assert.equal(flex(S) - was, says);
});
