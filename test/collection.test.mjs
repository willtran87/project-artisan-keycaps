// Your collection: what counts as seen online, seen at a meetup and owned, and that it lasts.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../src/collection/collection.js';
import * as G from '../src/season/season.js';
import { stops } from '../src/meetup/meetup.js';
import { SITES } from '../src/season/community.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { CASES, STOCK } from '../src/gear/cases.js';
import { MATS, drawMat, matDots } from '../src/gear/mats/deskmats.js';
import { PLACES, VENUES, tourOf, weeksOf } from '../src/meetup/hall/venues.js';
import { SMALL, VIEW } from '../src/meetup/hall/venueart.js';
import { closer } from '../src/ui/closer.js';

const { ONLINE, MEETUP, OWNED } = C;
const begin = (seed = 7) => { const S = G.newSeason(seed); G.openBag(S); return S; };
/** A season that has just got to the market of its first week. */
function market(seed) {
  const S = begin(seed);
  G.closeDrops(S);
  while (G.openNext(S));
  G.finishMail(S);
  assert.equal(S.phase, 'market');
  return S;
}
const kinds = (things) => new Set(things.map(([kind]) => kind));

test('there are seven lists, with nothing on them twice', () => {
  assert.deepEqual(Object.values(C.KINDS).map((k) => k.name), ['Artisans', 'Keysets', 'Switches', 'Keyboards', 'Deskmats', 'Cases', 'Places']);
  for (const { name, all } of Object.values(C.KINDS)) { assert.ok(all.length >= 30, name); assert.equal(new Set(all).size, all.length, name); }
  assert.equal(C.MAKERS.reduce((n, [, ids]) => n + ids.length, 0), C.KINDS.cap.all.length, 'every artisan is under a maker');
  assert.deepEqual(C.total(C.blank()).n.slice(1), [0, 0, 0], 'and you begin with nothing');
});

test('a thing moves up a step at a time, and never back down', () => {
  const book = C.blank(), S = begin(), thing = ['mat', C.KINDS.mat.all[0]], step = () => C.stepOf(book, ...thing);
  assert.equal(step(), 0);
  assert.equal(C.note(book, S, ONLINE, [thing]), true);
  assert.equal(step(), ONLINE);
  S.week = 3;
  C.note(book, S, OWNED, [thing]);
  assert.equal(step(), OWNED);
  assert.equal(C.whenOf(book, ...thing, MEETUP), null, 'bought unseen, so it has not been seen at a meetup');
  assert.equal(C.note(book, S, ONLINE, [thing]), false, 'seeing it online again is nothing new');
  assert.equal(step(), OWNED);
  assert.deepEqual(C.whenOf(book, ...thing, ONLINE), { season: 1, week: 1 });
  assert.deepEqual(C.whenOf(book, ...thing, OWNED), { season: 1, week: 3 });
  assert.equal(book.fresh.length, 1, 'and it is marked as new once');
});

test('things that are not on the list are left alone', () => {
  const book = C.blank(), S = begin();
  assert.equal(C.note(book, S, OWNED, [['cap', 'no-such-cap', 'Red'], ['board', 'home', undefined], ['mat', undefined]]), false);
  assert.equal(C.total(book).found, 0);
  assert.deepEqual(book.seasons, []);
});

test('it lasts from one season to the next, and through being saved', () => {
  let book = C.blank();
  const [a, b] = C.KINDS.set.all;
  C.note(book, begin(1), MEETUP, [['set', a]]);
  book = C.read(JSON.stringify(book));
  const next = begin(2);
  C.note(book, next, MEETUP, [['set', a], ['set', b]]);
  assert.deepEqual(C.whenOf(book, 'set', a, MEETUP), { season: 1, week: 1 });
  assert.deepEqual(C.whenOf(book, 'set', b, MEETUP), { season: 2, week: 1 });
  assert.equal(C.newThisSeason(book, next), 1);
  assert.equal(C.newThisSeason(book, begin(3)), 0, 'a season with nothing in it yet');
  for (const junk of [null, '', 'nonsense', '{}', '[]', '{"version":1}', '{"version":1,"found":{"cap":{"x":3}}}', '{"version":9,"found":{}}']) assert.deepEqual(C.read(junk), C.blank(), String(junk));
});

test('two tabs add up', () => {
  const S = begin(), one = C.blank(), two = C.blank(), [a, b] = C.KINDS.board.all, cap = C.KINDS.cap.all.find((id) => C.colorwaysOf(id).size > 1), [x, y] = C.colorwaysOf(cap);
  C.note(one, S, ONLINE, [['board', a], ['cap', cap, x]]);
  C.note(two, S, OWNED, [['board', a], ['board', b], ['cap', cap, x], ['cap', cap, y]]);
  C.merge(one, C.read(JSON.stringify(two)));
  assert.equal(C.stepOf(one, 'board', a), OWNED);
  assert.ok(C.whenOf(one, 'board', a, ONLINE), 'what this tab had is still there');
  assert.equal(C.stepOf(one, 'board', b), OWNED);
  assert.deepEqual(new Map(C.foundColorways(one, cap)), new Map([[x, OWNED], [y, OWNED]]));
});

test('the bag keeps your first two caps a secret until it is open', () => {
  const S = G.newSeason(7);
  assert.ok(!kinds(C.yours(S)).has('cap'));
  G.openBag(S);
  assert.equal(C.yours(S).filter(([kind]) => kind === 'cap').length, S.caps.length);
});

test('a site shows you what is on it, and nothing else', () => {
  const S = begin(), sites = SITES.map((s) => s.id);
  const shown = sites.flatMap((id) => C.onSite(S, id)).filter(([kind]) => kind === 'cap');
  assert.equal(shown.length, S.drops.length, 'every drop is on one of the sites');
  assert.deepEqual(C.onSite(S, 'sale'), [], 'Swapmeet is not open yet');

  const M = market(11), m = M.market;
  assert.equal(C.onSite(M, 'sale').length, m.listings.length);
  assert.ok(m.gear.shop.length > 0);
  assert.ok([...kinds(C.onSite(M, 'gear', 'mats'))].every((k) => k === 'mat'), 'Deskworks shows one shelf at a time');
  assert.ok(!kinds(C.onSite(M, 'gear', 'keyboards')).has('mat'));
  assert.deepEqual(C.onSite(M, 'nowhere'), []);
});

test('a case counts where it is for sale, and not on a page that says it is sold out', () => {
  const used = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    const S = market(seed), ids = (site, shelf) => C.onSite(S, site, shelf).filter(([kind]) => kind === 'case').map(([, id]) => id), { cases } = S.market;
    assert.deepEqual(ids('gear', 'cases'), STOCK, 'Deskworks has the ones that are still made');
    for (const shelf of ['keyboards', 'mats', 'switches', undefined]) assert.deepEqual(ids('gear', shelf), [], 'and only on the shelf with cases');
    assert.deepEqual(ids('mechmarket'), cases.reddit.map((l) => l.item));
    assert.deepEqual(ids('discord'), cases.discord.map((l) => l.item));
    for (const id of [...ids('mechmarket'), ...ids('discord')]) used.add(id);
  }
  assert.ok([...used].some((id) => !CASES[id].stock), 'the sold-out ones turn up used');
  const S = market(3), had = () => C.yours(S).filter(([kind]) => kind === 'case');
  assert.deepEqual(had(), []);
  S.case = STOCK[0];
  assert.deepEqual(had(), [['case', STOCK[0]]]);
  S.case = 'walnut';                                         // one that an old season can still have, and nobody can find any more
  assert.equal(C.note(C.blank(), S, OWNED, had()), false);
});

test('you have been to a place once you are there, and beaten it once you have been told', () => {
  const S = G.newSeason(7), book = C.blank(), look = () => { C.note(book, S, MEETUP, C.been(S)); C.note(book, S, OWNED, C.beaten(S)); }, step = (week) => C.stepOf(book, 'place', S.tour[week - 1]);
  look();
  assert.equal(step(1), 0);
  G.openBag(S);
  look();
  assert.equal(step(1), MEETUP, 'the season opens where the first meetup is');
  const week = (flex) => { G.closeDrops(S); while (G.openNext(S)); for (const d of G.invoices(S)) G.lapse(S, d.id); G.finishMail(S); look(); const { week: now } = S; if (now > 1) assert.equal(step(now), 0, 'not before you go'); G.goToMeetup(S); Object.assign(S.result, { passed: flex }); look(); assert.equal(step(now), MEETUP, 'the verdict is not out yet'); S.result.told = true; look(); assert.equal(step(now), flex ? OWNED : MEETUP); S.stats.passed = 0; G.nextWeek(S); };
  week(true);
  week(false);
  look();
  assert.deepEqual([step(1), step(2), step(3)], [OWNED, MEETUP, 0]);
  assert.deepEqual(C.whenOf(book, 'place', S.tour[1], MEETUP), { season: 1, week: 2 });
  assert.equal(C.whenOf(book, 'place', S.tour[1], ONLINE), null);
});

test('a season that was under way before there was a list of places gets the ones it has been to', () => {
  const S = begin(7);
  Object.assign(S, { week: 4, phase: 'market', result: null });
  const at = (list) => list.map(([, id, , week]) => [id, week]), first = S.tour.slice(0, 3).map((id, i) => [id, i + 1]);
  S.stats.passed = 3;
  assert.deepEqual(at(C.been(S)), first);
  assert.deepEqual(at(C.beaten(S)), first, 'they all went well');
  S.stats.passed = 2;
  assert.deepEqual(C.beaten(S), [], 'one of them didn\'t, and nothing says which');
  const book = C.blank();
  C.note(book, S, MEETUP, C.been(S));
  assert.deepEqual(C.whenOf(book, 'place', S.tour[1], MEETUP), { season: 1, week: 2 }, 'with the week it was');
  assert.deepEqual([C.been({ ...S, tour: undefined }), C.beaten({ ...S, tour: undefined })], [[], []]);
});

test('every place can come up, in the weeks that its card says, and has its pictures', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 400; seed++) tourOf(seed).forEach((id, i) => { const [from, to] = weeksOf(id); assert.ok(i + 1 >= from && i + 1 <= to, `${id} in week ${i + 1}`); seen.add(id); });
  assert.deepEqual([...seen].sort(), [...PLACES].sort());
  assert.deepEqual([...PLACES].sort(), Object.keys(VENUES).sort());
  // Bytes 16 to 24 of a PNG say how large it is.
  const size = (name) => { const file = new URL(`../assets/venues/${name}.png`, import.meta.url); assert.ok(existsSync(file), `run tools/views.mjs for ${name}`); const b = readFileSync(file); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
  for (const id of PLACES) {
    assert.deepEqual(size(id), VIEW, id);
    const [w, h] = size(`near/${id}`);
    assert.ok(w > VIEW[0] && h > VIEW[1], `${id} has more to see when you zoom in`);
  }
  assert.deepEqual(size('all'), [SMALL[0], SMALL[1] * PLACES.length], 'run tools/views.mjs, the list has other places in it');
});

test('a place is not something you own', () => {
  const S = begin(), book = C.blank(), [a, b] = PLACES;
  C.note(book, S, OWNED, [['place', a], ['place', b], ['mat', C.KINDS.mat.all[0]]]);
  const { n, found, places } = C.total(book);
  assert.deepEqual([n[OWNED], found, places], [1, 3, 2]);
  assert.equal(C.stepsOf('place')[ONLINE], null);
  for (const kind of Object.keys(C.KINDS)) assert.ok(C.stepsOf(kind)[MEETUP].name && C.stepsOf(kind)[OWNED].name);
});

test('a collection from before there were cases and places keeps all it has', () => {
  const book = C.blank(), S = begin(), [mat] = C.KINDS.mat.all;
  C.note(book, S, OWNED, [['mat', mat]]);
  delete book.found.case;
  delete book.found.place;
  const now = C.read(JSON.stringify(book));
  assert.equal(C.stepOf(now, 'mat', mat), OWNED);
  assert.ok(C.note(now, S, MEETUP, [['place', PLACES[0]], ['case', STOCK[0]]]));
});

test('everything for your desk has an id of its own', () => {
  // The game tells a keyboard from a mat by its id alone, so one that both have is a mat drawn as a keyboard.
  const whose = new Map();
  for (const kind of ['switch', 'board', 'mat', 'case']) for (const id of C.KINDS[kind].all) { assert.ok(!whose.has(id), `${id} is a ${whose.get(id)} and a ${kind}`); whose.set(id, kind); }
});

test('a drawing covers the whole mat, also when it turns up after the canvas was made larger', () => {
  // On a big screen frame.js enlarges the canvas at once, and the drawing comes later. It used to fill only the top left quarter.
  const waiting = [], was = globalThis.Image, drawn = [];
  globalThis.Image = class { complete = false; set onload(run) { waiting.push(run); } addEventListener(name, run) { if (name === 'load') waiting.push(run); } };
  let by = [1, 1];
  const kept = [], ctx = { fillRect() {}, save: () => kept.push(by), restore: () => { by = kept.pop(); }, scale: (x, y) => { by = [by[0] * x, by[1] * y]; }, drawImage: (img, x, y, w, h) => drawn.push([x * by[0], y * by[1], w * by[0], h * by[1]]) };
  try {
    for (const m of [MATS['mp-skeleton-spectre'], MATS['up-red-fuji']]) {
      const [width, height] = matDots(m.size), canvas = { width, height, getContext: () => ctx };
      drawMat(canvas, m);
      canvas.width *= 3; canvas.height *= 3;
      waiting.pop()();
      assert.deepEqual(drawn.pop().map(Math.round), [0, 0, width * 3, height * 3], m.name);
      assert.deepEqual(by, [1, 1]);
    }
  } finally { globalThis.Image = was; }
});

test('the art of a mat can be opened from its card, and going back finds that card again', () => {
  // Going back from a menu looks for a key called menu- and its name, which has to be the picture on the card.
  const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'), menus = read('src/ui/menus.js'), name = menus.match(/show\('(\w+)'\)\), then: game\.collection\.snug/)[1];
  assert.match(menus, new RegExp(`\\n {4}${name}: \\(\\) => .*game\\.collection\\.closeup\\(\\)`));
  assert.ok(read('src/collection/collectionscreen.js').includes(`'data-key': 'menu-${name}'`));
});

test('whatever you have seen of the other lists can be turned on its card, and has a zoom', () => {
  const src = readFileSync(new URL('../src/collection/collectionscreen.js', import.meta.url), 'utf8'), turns = src.match(/const TURNS = new Set\(\[(.*?)\]\)/)[1].match(/\w+/g);
  assert.deepEqual([...turns, 'mat', 'place'].sort(), Object.keys(C.KINDS).sort());        // a mat is flat, and a place is a room
});

test('a place can be looked at closer and dragged about, but never off the stage', () => {
  const on = () => { const heard = {}; return { heard, addEventListener: (type, f) => { (heard[type] ??= []).push(f); }, setPointerCapture() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 1000, height: 500 }) }; };
  const stage = on(), canvas = on(), say = (type, e) => canvas.heard[type].forEach((f) => f({ button: 0, pointerId: 1, preventDefault() {}, stopPropagation() {}, ...e }));
  let at = [1, 0, 0], told = [];
  const move = closer(stage, { canvas, flat: true, size: [1000, 200], most: 5, near: (...now) => { at = now; } }, { wide: 1000, tall: 500, onnear: (...now) => { told = now; } });
  const drag = (x, y) => { say('pointerdown', { clientX: 0, clientY: 0 }); say('pointermove', { clientX: x, clientY: y }); say('pointerup', {}); };
  drag(300, 300);
  assert.deepEqual(at.map(Math.abs), [1, 0, 0], 'all of it shows, so there is nowhere to go');
  stage.heard.wheel[0]({ clientX: 500, clientY: 250, deltaY: -120, deltaMode: 0, preventDefault() {} });
  stage.heard.wheel[0]({ clientX: 500, clientY: 250, deltaY: -120, deltaMode: 0, preventDefault() {} });
  assert.ok(at[0] > 1.6 && at[0] < 1.8);
  drag(40, 90);
  assert.deepEqual(at.slice(1).map(Math.abs), [40, 0], 'it is still less tall than the stage');
  for (let i = 0; i < 9; i++) move.go(true);
  assert.deepEqual(told, [5, 5], 'as near as it says');
  drag(-9000, -9000);
  assert.deepEqual(at, [5, -2000, -250], 'its edge stops at the edge of the stage');
  say('keydown', { key: 'ArrowLeft' });
  assert.deepEqual(at, [5, -1910, -250]);
  for (let i = 0; i < 9; i++) move.go(false);
  assert.deepEqual(at.map(Math.abs), [1, 0, 0]);
});

test('a small picture of a mat is the whole mat', () => {
  // Nothing may cut a piece off it: not the code that makes it, and not a style sheet.
  const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'), shot = read('src/shops/deskshop.js').match(/function shot\([\s\S]*?\n {2}\}/)[0];
  assert.match(shot, /Math\.min\(width \/ w, tall \/ high\)/);
  for (const file of readdirSync(new URL('../styles', import.meta.url)).map((f) => `styles/${f}`)) for (const [rule] of read(file).matchAll(/[^{}]*\.mat-shot(?![\w-])[^{}]*\{[^}]*\}/g)) assert.doesNotMatch(rule, /max-height|max-width|overflow|height:/, `${file}: ${rule.trim()}`);
});

/** A season on its own, up to a verdict: you win the raffles you can pay for. */
function evening(S, passed, flex = 100) {
  G.closeDrops(S);
  while (G.openNext(S));
  for (const d of G.invoices(S)) if (!G.pay(S, d.id)) G.lapse(S, d.id);
  G.finishMail(S);
  G.goToMeetup(S);
  S.stats.passed += Number(passed) - Number(S.result.passed);
  Object.assign(S.result, { passed, flex });
}

test('how your seasons go is kept, and a verdict only once you have been told', () => {
  const S = G.newSeason(7), book = C.blank();
  assert.equal(C.record(book, S), false, 'it has not begun while the bag is shut');
  assert.equal(C.career(book).seasons, 0);
  G.openBag(S);
  assert.ok(C.record(book, S));
  assert.equal(C.record(book, S), false, 'and nothing has changed since');
  for (const d of S.drops.slice(0, 3)) d.entered = true;
  evening(S, true, 140);
  C.record(book, S);
  let c = C.career(book);
  assert.deepEqual([c.seasons, c.met, c.passed, c.clout, c.entered], [1, 0, 0, 0, 3]);
  S.result.told = true;
  C.record(book, S);
  c = C.career(book);
  assert.deepEqual([c.seasons, c.met, c.passed, c.clout, c.week], [1, 1, 1, 140, 1]);
  assert.equal(c.won, S.stats.won);
  assert.equal(c.best.value, Math.max(...S.caps.map((cap) => cap.value)));
  G.nextWeek(S);
  evening(S, false, 60);
  S.result.told = true;
  C.record(book, S);
  c = C.career(C.read(JSON.stringify(book)));
  assert.deepEqual([c.seasons, c.met, c.passed, c.clout, c.week], [1, 2, 1, 140, 2], 'the best evening stays, also through being saved');
});

test('your seasons add up, and the same one again is another', () => {
  const book = C.blank(), play = (seed, over) => { const S = begin(seed); C.record(book, S); Object.assign(S, over); C.record(book, S); return S; };
  const stats = { entered: 9, won: 2, paid: 2, lapsed: 0, shortWeeks: 0, passed: 8, prizes: 1 };
  play(7, { week: 8, phase: 'over', finished: true, stats, result: { flex: 720, target: 710, passed: true } });
  play(7, { week: 3, phase: 'over', finished: false, stats: { ...stats, passed: 1 }, result: { flex: 50, target: 110, passed: false } });
  play(8, { week: 2, phase: 'over', finished: false, stats: { ...stats, passed: 1 }, result: null });          // your last life went on an invoice, before there was a meetup
  const { best, ...c } = C.career(book);
  assert.deepEqual(c, { seasons: 3, made: 1, week: 8, met: 8 + 3 + 1, passed: 10, entered: 27, won: 6, prizes: 3, clout: 720 });
  assert.ok(best.name && best.sculpt && best.value > 0);
});

test('selling your best cap does not make it any less your best', () => {
  const S = begin(7), book = C.blank();
  C.record(book, S);
  const { best } = C.career(book);
  S.caps = [];
  C.record(book, S);
  assert.deepEqual(C.career(book).best, best);
});

test('seasons from before their stats were kept count, with the week they got to', () => {
  const book = C.blank(), [a, b, c] = C.KINDS.mat.all;
  C.note(book, { seed: 5, week: 2 }, ONLINE, [['mat', a]]);
  C.note(book, { seed: 5, week: 4 }, ONLINE, [['mat', b]]);
  C.note(book, { seed: 6, week: 3 }, ONLINE, [['mat', c]]);
  delete book.runs;
  const now = C.read(JSON.stringify(book)), S = begin(6);
  assert.deepEqual(now.runs.map(({ seed, week }) => [seed, week]), [[5, 4], [6, 3]]);
  S.week = 4;
  C.record(now, S);
  assert.deepEqual([C.career(now).seasons, C.career(now).week], [2, 4], 'the one you are in is not counted twice');
});

test('two tabs keep the season that got further', () => {
  const mine = C.blank(), theirs = C.blank(), S = begin(7);
  C.record(mine, S);
  S.week = 3;
  C.record(theirs, S);
  C.record(theirs, begin(9));
  assert.deepEqual(C.merge(mine, theirs).runs.map((r) => [r.seed, r.week]), [[7, 3], [9, 1]]);
  assert.deepEqual(C.merge(mine, C.blank()).runs.length, 2);
});

test('leaning in at a table shows you all six kinds of things in the end', () => {
  const found = new Set();
  for (const seed of [3, 4, 5, 6, 8]) {
    const S = market(seed);
    G.goToMeetup(S);
    const before = JSON.stringify(S);
    for (const stop of stops(S)) for (const [kind, id] of C.onTable(stop, S)) { assert.ok(id, `${stop.id} has a ${kind} without an id`); found.add(kind); }
    assert.equal(JSON.stringify(S), before, 'and looking changes nothing');
  }
  assert.deepEqual([...found].sort(), ['board', 'cap', 'case', 'mat', 'set', 'switch']);
});

test('selling something does not take it off your collection', () => {
  const S = market(12), book = C.blank();
  C.note(book, S, OWNED, C.yours(S));
  const cap = S.caps[0];
  S.caps = S.caps.filter((c) => c !== cap);
  C.note(book, S, OWNED, C.yours(S));
  assert.equal(C.stepOf(book, 'cap', cap.sculpt), OWNED);
});

test('switches that no keyboard comes with stop at the meetup', () => {
  const { all } = C.KINDS.switch, only = all.filter((id) => C.mostOf('switch', id) === MEETUP);
  assert.ok(only.length > 0 && only.length < all.length / 3, `${only.length} of ${all.length}`);
  for (const real of Object.values(REALS)) for (const id of real.takes ?? []) assert.equal(C.mostOf('switch', id), OWNED, id);
  for (const kind of ['cap', 'set', 'board', 'mat', 'case', 'place']) assert.equal(C.mostOf(kind, C.KINDS[kind].all[0]), OWNED);
});

test('only colorways with a name of their own are counted', () => {
  const S = begin(), book = C.blank(), cap = C.KINDS.cap.all.find((id) => C.colorwaysOf(id).size > 2), [name] = C.colorwaysOf(cap);
  C.note(book, S, ONLINE, [['cap', cap, name], ['cap', cap, 'made up by the game']]);
  assert.deepEqual(C.foundColorways(book, cap), [[name, ONLINE]]);
});
