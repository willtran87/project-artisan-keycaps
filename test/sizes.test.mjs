// How wide each cap is, which keys it goes on, and what the player is told about it.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { LAYOUTS, layoutCalled } from '../src/gear/boards/boards.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { isStandIn, sizeOfCap } from '../src/caps/caps.js';
import { CASES } from '../src/gear/cases.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { SCULPTS, shapeOf } from '../src/caps/sculpts.js';
import { CAST, OFF_ROW, SEEN, WIDTHS, atHome, bulkOf, designOf, goesOn, halfOf, placesFor, profileOf, readSize, sizeOf } from '../src/caps/sizes.js';
import { SIZED, WIDE } from '../src/caps/wide/wide.js';
import { filledOn, fitOf, roomOn, sizeName } from '../src/caps/fit.js';
import { renderGeometry } from '../src/render/gbuffer.js';

const POND = 'edenflow';
/** A cap of the koi pond, from the name of its colorway. */
let nextUid = 5000;
const pond = (name, presence = 20) => {
  const real = COLORWAYS[POND].findIndex((c) => c.name === name);
  assert.ok(real >= 0, name);
  return { uid: nextUid++, sculpt: POND, name, cw: { real }, edition: 25, presence, value: 80, retail: 55, colour: 'red' };
};
const layouts = [...Object.values(LAYOUTS), ...Object.values(REALS).map((b) => b.layout)];

test('sizes are read from the names makers use', () => {
  const jelly = (name) => { const { u, row } = readSize(name, true); return [u, row]; };
  assert.deepEqual(jelly('Sakura -2.25u (enter) / SA'), [2.25, 2]);
  assert.deepEqual(jelly('Sakura -2.25u (left-shift) / SA'), [2.25, 1]);
  assert.deepEqual(jelly('Midori Gale - 6.25u / Cherry'), [6.25, undefined]);
  assert.deepEqual(jelly('Prosperity / 2u (backspace)'), [2, 4]);
  assert.deepEqual(jelly('Starry-fish (SA profile R3 - 1,75u)'), [1.75, undefined]);
  assert.deepEqual(jelly('Awakening Blossom / Space SA'), [6.25, 'space']);
  assert.deepEqual(jelly('Kokoro -2.25u (enter) / Droplet'), [2.25, undefined], 'a droplet is the same in every row');
  // Names that look like sizes, or like keys, and aren't.
  for (const name of ['Alpine 4 U', 'Fubsy <3 U', 'Blue Shift', 'Space Cadet', 'Tab Soda', 'Control Freak']) assert.equal(sizeOf('k0', name, 'Somebody').u, 1, name);
});

test('one design has one name in every size', () => {
  for (const name of ['Sakura -1u / Droplet', 'Sakura -2.25u (enter) / SA', 'Sakura -6.25u / Cherry']) assert.equal(designOf(name), 'Sakura');
  assert.notEqual(designOf('Capybara (Orange Cap)'), designOf('Capybara'));
  assert.equal(profileOf('Sakura -6.25u / Cherry'), 'cherry');
  assert.equal(profileOf('Sakura'), '');
});

test('every colorway that is wide has a shape as wide as that, and every sculpt sold in sizes a scene of its own', () => {
  const sized = new Set(SIZED);
  let wide = 0;
  for (const id in COLORWAYS) for (const cw of COLORWAYS[id]) {
    const { u } = sizeOf(id, cw.name, SCULPTS[id].maker);
    if (u === 1) continue;
    wide++;
    assert.ok(sized.has(id) || CAST[id], `${id} ${SCULPTS[id].name} is sold ${u}u wide`);
    const shape = SCULPTS[shapeOf(id, cw)];
    assert.equal(shape.u, u, `${id} ${cw.name}`);
    assert.equal(shape.half, halfOf(u));
  }
  assert.ok(wide > 1500, `${wide} wide colorways`);
  const doxie = (name) => ({ sculpt: 'k1fd744a', name, cw: { real: 0 } });
  assert.ok(!isStandIn(doxie('Black Doxie 2.25u')) && isStandIn(doxie('Poro')) && !isStandIn(doxie('Capybara')));
  // In a mixed bag, it is the wide cap's own shape that has the scene.
  const drawn = (id) => WIDE[id] || Object.keys(SCULPTS[id].shapes ?? {}).some((name) => WIDE[`${id}~${name}`]);
  for (const id of [...SIZED, ...Object.keys(CAST)]) assert.ok(drawn(id), `${id} ${SCULPTS[id].name} is only repeated`);
  for (const id in SEEN) for (const name in SEEN[id]) { const own = shapeOf(id, COLORWAYS[id].find((c) => c.name === name)).replace(/~[\d.]+u$/, ''); assert.ok(WIDE[own], `${own} ${name} is only repeated`); }
});

test('caps whose names keep quiet about their size have the one in their photos', () => {
  for (const id in SEEN) for (const name in SEEN[id]) {
    const cw = COLORWAYS[id].find((c) => c.name === name), { u } = SEEN[id][name];
    assert.ok(cw, `${id} ${name}`);
    assert.ok(WIDTHS.includes(u));
    assert.ok(shapeOf(id, cw).startsWith(id) && shapeOf(id, cw).endsWith(`~${u}u`), shapeOf(id, cw));
  }
  assert.equal(sizeOf('k2ce49793', 'Sắc Việt', 'Craftkey').u, 1);
  assert.equal(sizeOf('kac800060', 'Cylo', 'Creasi Workshop').u, 2);
});

test('a wide cap is as wide as its key, and stays in its picture', () => {
  for (const [id, u] of [['edenflow', 2.25], ['kff5eb8d5', 6.25], ['kfcb95ecd', 6.25], ['k8302508d', 2], ['k2ce49793', 2.25], ['kac800060', 2]]) {
    const sculpt = SCULPTS[CAST[id] ? id : `${id}~${u}u`], g = renderGeometry(sculpt, 48, 0, 1.4, true);
    let left = Infinity, right = -1;
    for (let y = 0; y < 48; y++) for (let x = 0; x < g.across; x++) if (g.mat[y * g.across + x] >= 0 && g.mat[y * g.across + x] !== 255) { left = Math.min(left, x); right = Math.max(right, x); }
    const across = (right - left + 1) / (g.across / u);
    assert.ok(left >= 0 && right < g.across, id);
    assert.ok(across > u - 0.35 && across <= u, `${id}: ${across.toFixed(2)}u of ${u}u`);
  }
});

test('all the colorways of one design look alike', () => {
  const by = (name) => COLORWAYS[POND].find((c) => c.name === name).finish;
  assert.deepEqual(by('Sakura -6.25u / Cherry'), by('Sakura -1.5u / SA'));
  for (const id in COLORWAYS) for (const cw of COLORWAYS[id]) if (cw.like) {
    assert.ok(cw.byName && !cw.like.like, `${id} ${cw.name}`);
    assert.equal(designOf(cw.name).toLowerCase(), designOf(cw.like.name).toLowerCase());
  }
});

test('every key on every keyboard is of a real size, and its zones come first, small places before big ones', () => {
  for (const l of layouts) {
    assert.equal(l.seats.length, l.places, l.id);
    l.seats.forEach((key, slot) => assert.equal(key.w === 1, slot < l.small || slot >= l.small + l.wide, `${l.id}: ${key.legend} is place ${slot}`));
    // Saves have a cap for each place, so the numbers of the zones stay as they were before there were places outside them.
    assert.deepEqual(l.zones.filter((z) => z.id !== 'rest').flatMap((z) => z.slots).sort((a, b) => a - b), Array.from({ length: l.small + l.wide }, (_, i) => i), l.id);
    assert.ok(l.keys.every((k) => k.w !== 1 || k.slot !== undefined), `${l.id} has a small key that takes no cap`);
    for (const key of l.keys) if (key.w > 1 && key.slot !== undefined) assert.ok(WIDTHS.includes(key.w), `${l.id}: ${key.legend} is ${key.w}u`);

  }
});

test('a cap goes on keys of its own width only, and first where it was made for', () => {
  const l = LAYOUTS['75'], legends = (name) => placesFor(sizeOfCap(pond(name)), l).map((slot) => l.seats[slot].legend);
  assert.deepEqual(legends('Sakura -2.25u (enter) / SA'), ['Enter', 'Shift']);
  assert.deepEqual(legends('Sakura -2.25u (left-shift) / SA'), ['Shift', 'Enter']);
  assert.deepEqual(legends('Sakura -2u / SA'), ['Backspace']);
  assert.deepEqual(legends('Sakura -6.25u / SA'), ['']);
  assert.deepEqual(legends('Sakura -7u / SA'), []);
  for (const all of layouts) for (const u of WIDTHS) for (const slot of placesFor({ u }, all)) assert.equal(all.seats[slot].w, u);
  assert.ok(goesOn({ u: 2 }, { w: 2 }) && !goesOn({ u: 2 }, { w: 2.25 }));
  assert.ok(atHome({ u: 2.25 }, { row: 1 }) && !atHome({ u: 2.25, row: 2 }, { row: 1 }));
});

/** A season with nothing on the board but these caps, all of them spare. */
const having = (caps, layout = '75') => {
  const S = G.newSeason(4);
  if (S.layout !== layout) { S.layouts.push(layout); G.useLayout(S, layout); }
  S.caps = caps;
  S.board = Array(layoutCalled(layout).places).fill(null);
  return S;
};

test('you can only put a cap on a key that is as wide as it is', () => {
  const enter = pond('Sakura -2.25u (enter) / SA'), shift = pond('Yugen -2.25u (left-shift) / SA'), one = pond('Yugen -1u / Droplet'), S = having([enter, shift, one]), { seats, small } = layoutCalled(S.layout);
  const at = (legend, row) => seats.findIndex((k) => k.legend === legend && k.row === row && k.w > 1);
  assert.ok(!G.place(S, enter.uid, 0), 'not on a letter');
  assert.ok(!G.place(S, enter.uid, at('Caps Lock', 2)), 'and not on Caps Lock');
  assert.ok(!G.place(S, one.uid, at('Enter', 2)) && G.place(S, one.uid, small - 1));
  assert.ok(G.place(S, enter.uid, at('Enter', 2)));
  const right = G.scoreBoard(S).flex;
  assert.ok(G.place(S, enter.uid, at('Shift', 1)), 'it goes on Shift, too');
  assert.ok(G.scoreBoard(S).flex < right, 'but it counts for less there');
  assert.equal(G.presenceOf(G.onKey(enter, seats[at('Shift', 1)])), Math.round(20 * (1 - OFF_ROW)));
  assert.ok(G.place(S, shift.uid, at('Shift', 1)));
  assert.ok(!S.board.includes(enter.uid) || S.board[at('Enter', 2)] === enter.uid);
});

test('auto-arrange puts every cap where it goes, however many there are', () => {
  const names = ['Sakura -2.25u (enter) / SA', 'Sakura -2.25u (left-shift) / SA', 'Sakura -2u / SA', 'Sakura -1.75u / SA', 'Sakura -1.5u / SA', 'Sakura -6.25u / SA', 'Sakura -7u / SA'];
  for (const spare of [0, 3, 16, 25]) {
    const S = having([...names.map((n) => pond(n)), ...Array.from({ length: spare }, (_, i) => pond('Yugen -1u / Droplet', 10 + i))]), { seats, small } = layoutCalled(S.layout);
    G.arrange(S);
    const on = S.board.map((uid, slot) => uid && [G.capById(S, uid), seats[slot]]).filter(Boolean);
    for (const [cap, key] of on) assert.ok(goesOn(sizeOfCap(cap), key) && G.onKey(cap, key) === cap, `${cap.name} is on ${key.legend}`);
    assert.equal(on.filter(([, key]) => key.w > 1).length, 6, 'all of the big ones but the 7u');
    assert.equal(on.filter(([, key]) => key.w === 1).length, spare, 'there is a key for each');
    assert.equal(S.board.slice(0, small).filter(Boolean).length, Math.min(spare, small), 'and the zones come first');
    const flex = G.scoreBoard(S).flex;
    G.arrange(S);
    assert.equal(G.scoreBoard(S).flex, flex);
  }
});

test('three big keys that match are a set', () => {
  const set = having(['Sakura -2.25u (enter) / SA', 'Sakura -2u / SA', 'Sakura -1.75u / SA'].map((n) => pond(n)));
  G.arrange(set);
  const big = G.scoreBoard(set).zones.find((z) => z.id === 'big');
  assert.equal(big.mult, 3);
  assert.equal(big.flex, 3 * 60);
});

test('caps for big keys come along to another keyboard if it has the key', () => {
  const S = having(['Sakura -2.25u (enter) / SA', 'Sakura -6.25u / SA', 'Yugen -1u / Droplet'].map((n) => pond(n)));
  G.arrange(S);
  for (const id of ['tkl', '40', 'alice', '60', '65', '75']) {
    if (!S.layouts.includes(id)) S.layouts.push(id);
    if (S.layout !== id) assert.ok(G.useLayout(S, id), id);
    const { seats } = layoutCalled(id);
    assert.equal(S.board.length, seats.length);
    S.board.forEach((uid, slot) => uid && assert.ok(goesOn(sizeOfCap(G.capById(S, uid)), seats[slot]), `${id}: place ${slot}`));
    assert.equal(S.caps.length, 3, 'and nothing is lost');
    for (const cap of S.caps) if (G.fitsOn(S, cap)) assert.ok(S.board.includes(cap.uid), `${id}: ${cap.name} could be on it`);
  }
});

test('a season saved when every cap went on every key gets its caps seated', () => {
  const S = having([pond('Sakura -2.25u (enter) / SA'), pond('Sakura -7u / SA'), pond('Yugen -1u / Droplet')]);
  S.board = [S.caps[0].uid, S.caps[1].uid, S.caps[2].uid, ...Array(9).fill(null)];
  G.upgrade(S);
  const { seats, places } = layoutCalled(S.layout);
  assert.equal(S.board.length, places);
  assert.equal(S.board[2], S.caps[2].uid, 'the 1u cap stays where it was');
  assert.equal(seats[S.board.indexOf(S.caps[0].uid)]?.legend, 'Enter');
  assert.ok(!S.board.includes(S.caps[1].uid) && S.caps.length === 3, 'one that fits nowhere is a spare');
  const once = JSON.stringify(S);
  G.upgrade(S);
  assert.equal(JSON.stringify(S), once);
});

const ones = (n, from = 10) => Array.from({ length: n }, (_, i) => pond('Yugen -1u / Droplet', from + i));
const keyOf = (S, legend) => layoutCalled(S.layout).seats.findIndex((k) => k.legend === legend && k.w === 1);

test('a season saved before every key took a cap keeps each cap in its place', () => {
  for (const id of Object.keys(LAYOUTS)) {
    const { small, wide, places } = LAYOUTS[id], S = having(ones(small), id);
    S.board = [...S.caps.map((c) => c.uid), ...Array(wide).fill(null)];
    const old = [...S.board], { flex } = G.scoreBoard(S);
    G.upgrade(S);
    assert.deepEqual(S.board, [...old, ...Array(places - small - wide).fill(null)], id);
    assert.equal(G.scoreBoard(S).flex, flex);
  }
});

test('a 1u cap goes on a letter, where it counts for a part of its Presence and in no set', () => {
  const caps = ones(4, 50), S = having(caps), rest = () => G.scoreBoard(S).zones.find((z) => z.id === 'rest'), none = G.scoreBoard(S).flex;
  assert.deepEqual([rest().flex, rest().set], [0, '']);
  for (const [i, legend] of ['Q', '5', 'F9', '/'].entries()) assert.ok(G.place(S, caps[i].uid, keyOf(S, legend)), legend);
  assert.equal(rest().flex, Math.round((50 + 51 + 52 + 53) * G.RULES.elsewhere));
  assert.equal(G.scoreBoard(S).flex, none + rest().flex);
  assert.deepEqual([rest().set, G.outside(S).length, G.shelf(S).length], ['', 4, 0]);
  // Swap two of them, take one off, and move one to a zone, where it shows all it has.
  assert.ok(G.place(S, caps[0].uid, keyOf(S, '5')) && S.board[keyOf(S, 'Q')] === caps[1].uid);
  assert.ok(G.takeOff(S, caps[1].uid) && S.board[keyOf(S, 'Q')] === null);
  const before = G.scoreBoard(S).flex;
  assert.ok(G.place(S, caps[0].uid, 0) && G.scoreBoard(S).flex > before);
  assert.ok(!G.place(S, pond('Sakura -2u / SA').uid, keyOf(S, 'Q')), 'a cap that is not yours');
});

test('auto-arrange fills the zones first, and leaves the others where you put them', () => {
  const S = having(ones(20)), { small } = layoutCalled(S.layout), low = S.caps.slice(0, 8);
  low.forEach((c, i) => assert.ok(G.place(S, c.uid, keyOf(S, 'TYUIOPGH'[i]))));
  G.arrange(S);
  assert.deepEqual(S.board.slice(0, small).map((uid) => G.capById(S, uid).presence).sort((a, b) => a - b), S.caps.slice(8).map((c) => c.presence), 'the best ones are in the zones');
  low.forEach((c, i) => assert.equal(S.board[keyOf(S, 'TYUIOPGH'[i])], c.uid, 'and the rest did not move'));
  assert.equal(G.loose(S).length, 0);
});

test('caps go where they show most: the zones, then a case, then the other keys', () => {
  for (const id of [null, ...Object.keys(CASES)]) {
    const S = having(ones(40)), { small } = layoutCalled(S.layout);
    S.case = id;
    G.arrange(S);
    const kept = G.inCase(S).length, room = id && CASES[id].share > G.RULES.elsewhere ? Math.min(CASES[id].places, 40 - small) : 0;
    assert.deepEqual([kept, G.outside(S).length], [room, 40 - small - room], `with ${id ?? 'no case'}`);
    if (!id) for (const c of Object.keys(CASES)) assert.ok(G.tryCase(S, c) >= 0, `${c} takes Clout away`);
  }
});

test('nobody puts a new cap on a letter for you, and a cap on one looks for the same key on another keyboard', () => {
  const S = having(ones(14)), [cap, late] = S.caps;
  G.place(S, cap.uid, keyOf(S, 'Q'));
  S.layouts.push('tkl', '65');
  assert.ok(G.useLayout(S, 'tkl'));
  assert.equal(S.board.indexOf(cap.uid), keyOf(S, 'Q'));
  assert.deepEqual(G.outside(S), [cap], 'the spare ones only went in the zones');
  G.place(S, late.uid, keyOf(S, 'F9'));
  assert.ok(G.useLayout(S, '65'));
  assert.equal(S.board.indexOf(cap.uid), keyOf(S, 'Q'));
  assert.ok(S.board.includes(late.uid), 'and one whose key is gone goes on another');
});

test('a season saved before the lists grew finds its colorways again', () => {
  for (let seed = 1; seed < 40; seed++) {
    const S = G.newSeason(seed), d = S.drops.find((x) => G.sizesIn(S, x).length > 2);
    if (!d) continue;
    G.chooseSize(S, d.id, G.sizesIn(S, d).at(-1).real);
    const old = JSON.parse(JSON.stringify(S)), late = old.drops.find((x) => x.id === d.id);
    late.cap.cw.real += 3;
    late.cap.was.real += 3;
    old.caps[0].cw.real += 1;
    G.upgrade(old);
    assert.deepEqual(late.cap, d.cap);
    assert.deepEqual(old.caps[0], S.caps[0]);
    return;
  }
  assert.fail('no drop with sizes');
});

test('you say which size you want, and pay for it', () => {
  let tried = 0;
  for (let seed = 1; seed < 40 && tried < 6; seed++) {
    const S = G.newSeason(seed), d = S.drops.find((x) => G.sizesIn(S, x).length > 2);
    if (!d) continue;
    tried++;
    const sizes = G.sizesIn(S, d), was = d.cap.cw.real;
    assert.ok(sizes.some((s) => s.real === was));
    assert.deepEqual(sizes.map((s) => s.u), sizes.map((s) => s.u).sort((a, b) => a - b));
    let price = 0;
    for (const s of sizes) {
      if (d.cap.cw.real !== s.real) assert.ok(G.chooseSize(S, d.id, s.real));
      assert.equal(sizeOfCap(d.cap).u, s.u);
      assert.ok(d.price >= price, `a ${s.u}u costs less than a narrower one`);
      price = d.price;
      assert.equal(G.sizesIn(S, d).length, sizes.length, 'and you can still have any of the others');
    }
    assert.ok(!G.chooseSize(S, d.id, d.cap.cw.real) && !G.chooseSize(S, d.id, 99999));
  }
  assert.ok(tried >= 3, `${tried} drops with sizes`);
  assert.ok(bulkOf(1) === 1 && WIDTHS.every((u, i) => !i || bulkOf(u) > bulkOf(WIDTHS[i - 1])));
});

test('a group buy takes an order for each key', () => {
  for (let seed = 1; seed < 60; seed++) {
    const S = G.newSeason(seed), d = S.drops.find((x) => x.kind === 'group');
    if (!d) continue;
    const [a, b] = G.sizesIn(S, d);
    S.cash = 5000;
    if (d.cap.cw.real !== a.real) G.chooseSize(S, d.id, a.real);
    assert.ok(G.buy(S, d.id) && !G.buy(S, d.id), 'one of each');
    assert.ok(G.chooseSize(S, d.id, b.real) && G.buy(S, d.id));
    const mine = S.incoming.filter((p) => p.from === 'group').map((p) => p.cap);
    assert.deepEqual(mine.map((c) => sizeOfCap(c).u), [a.u, b.u]);
    assert.notEqual(mine[0].uid, mine[1].uid);
    return;
  }
  assert.fail('no group buy in 60 seasons');
});

test('every wide cap that was ever made fits a keyboard in the game', () => {
  const taken = new Set(layouts.flatMap((l) => l.seats.map((k) => k.w)));
  for (const id in COLORWAYS) for (const cw of COLORWAYS[id]) { const { u } = sizeOf(id, cw.name, SCULPTS[id].maker); assert.ok(taken.has(u), `${SCULPTS[id].name} ${cw.name} is ${u}u`); }
});

test('a 6.5u space bar goes on the nine keyboards with a key like that, and on no other', () => {
  const bar = pond('Sakura -6.5u / Droplet'), on = layouts.filter((l) => placesFor(sizeOfCap(bar), l).length);
  assert.equal(on.length, 9);
  for (const l of on) {
    const fit = fitOf(bar, l), S = having([bar], l.id);
    assert.ok(fit.good && !fit.none, fit.text);
    assert.ok(G.place(S, bar.uid, fit.on[0]) && G.scoreBoard(S).zones.find((z) => z.id === 'big').flex >= bar.presence, l.id);
  }
  assert.equal(fitOf(bar, LAYOUTS['75']).none, 'No 6.5u key on your keyboard');
  assert.ok(G.sizesOf(pond('Sakura -1u / Droplet')).some((s) => s.u === 6.5), 'and you can order one');
});

test('a season from before those had a place keeps every cap where it was', () => {
  for (const l of layouts) {
    const bar = l.seats.findIndex((k) => k.w === 6.5), after = l.seats.findIndex((k, i) => i > bar && k.w === 2), letter = l.places - 1;
    if (bar < 0) continue;
    const S = having([pond('Yugen -1u / Droplet'), pond('Sakura -2u / SA'), pond('Yugen -1u / Droplet')], l.id), [first, two, last] = S.caps;
    S.board[0] = first.uid; S.board[letter] = last.uid;
    if (after >= 0) S.board[after] = two.uid;
    const now = [...S.board];
    S.board.splice(bar, 1);
    S.incoming = [{ cap: pond('Yugen -1u / Droplet'), week: 9, from: 'swap', seat: letter - 2 }, { cap: pond('Yugen -1u / Droplet'), week: 9, from: 'swap', seat: 1 }, { cap: pond('Yugen -1u / Droplet'), week: 9, from: 'group' }];
    for (let load = 0; load < 2; load++) {
      G.upgrade(S);
      assert.deepEqual(S.board, now, l.id);
      assert.deepEqual(S.incoming.map((p) => p.seat), [letter - 1, 1, undefined]);
    }
  }
});

test('what the player is told about a size', () => {
  const l = LAYOUTS['75'], fit = (name) => fitOf(pond(name), l), text = (name) => fit(name).text;
  assert.equal(fitOf(pond('Yugen -1u / Droplet'), l), null);
  assert.equal(text('Sakura -2.25u (enter) / SA'), '2.25u wide, for your Enter');
  assert.equal(text('Sakura -2u / SA'), '2u wide, for your Backspace');
  assert.equal(text('Sakura -7u / SA'), '7u wide. No key on your keyboard is.');
  assert.equal(fit('Sakura -7u / SA').good, false);
  assert.match(fitOf(pond('Yugen -1.25u / Droplet'), LAYOUTS.tkl).short, /^1\.25u, for \d of your keys$/, 'a phone has one line for it');
  const alone = { ...l, seats: l.seats.map((k) => (k.legend === 'Enter' ? { ...k, w: 1.5 } : k)) };
  assert.match(fitOf(pond('Sakura -2.25u (enter) / SA'), alone).text, /made for another row.*25% less/);
  assert.equal(roomOn(l), '12 places, 11 big keys');
  const board = Array(l.places).fill(null);
  assert.equal(filledOn(board, l), '0 of 12 places filled');
  board[0] = board[l.small] = 1;
  assert.equal(filledOn(board, l), '1 of 12 places, 1 of 11 big keys filled');
  board[l.small + l.wide] = 1;
  assert.equal(filledOn(board, l), '1 of 12 places, 1 of 11 big keys, 1 other key filled');
  const both = [{ u: 2, row: 4 }, { u: 2.25, row: 2 }, { u: 2.25, row: 1 }];
  assert.deepEqual(both.map((s) => sizeName(s, both)), ['2u', '2.25u Enter', '2.25u Shift']);
});
