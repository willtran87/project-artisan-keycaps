// The workers every page shares: how many there are, and who gets one first.

import test from 'node:test';
import assert from 'node:assert/strict';

const made = [];
class Pretend {
  constructor() { this.got = []; made.push(this); }
  postMessage(m) { this.got.push(m); }
  loaded() { this.onmessage({ data: { job: 0 } }); }
  answer(m = this.got.at(-1), answer = { from: made.indexOf(this) }) { this.onmessage({ data: { job: m.job, answer } }); }
  fail(m = this.got.at(-1)) { this.onmessage({ data: { job: m.job, answer: null, failed: true } }); }
  broken() { this.onerror({}); }
  terminate() { this.gone = true; }
}
const settle = () => new Promise((r) => { setTimeout(r, 0); });
const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });

/** The pool as it starts on a computer with so many cores. */
let fresh = 0;
async function poolFor(cores) {
  made.length = 0;
  globalThis.Worker = Pretend;
  Object.defineProperty(globalThis, 'navigator', { value: { hardwareConcurrency: cores }, configurable: true });
  return import(`../src/render/pool.js?${++fresh}`);
}
const slow = (name, urgent = true, done = () => {}) => ({ urgent, name, ask: { kind: 'view', name }, done });
const asked = () => made.map((w) => w.got.filter((m) => m.kind === 'view').map((m) => m.name));

test('there are few workers, however many cores there are', async () => {
  const { crew } = await poolFor(8);
  assert.deepEqual([1, 2, 4, 8, 16, 40].map(crew), [3, 3, 3, 5, 9, 9]);
});

test('they never go over that number, and extra ones load one at a time', async () => {
  const P = await poolFor(40);
  P.open();
  assert.equal(made.length, 6);
  for (let i = 0; i < 30; i++) P.add(slow(i));
  assert.equal(made.length, 6, 'no more while some are loading');
  made.slice(0, 6).forEach((w) => w.loaded());
  assert.equal(made.length, 7);
  for (let i = 6; i < made.length; i++) made[i].loaded();
  assert.equal(made.length, 9);
  for (let i = 0; i < 5; i++) { P.split({ kind: 'rows' }); P.home({ kind: 'cap', sculpt: `s${i}` }); P.first({ kind: 'keys' }); }
  assert.equal(made.length, 9);
});

test('the first worker is kept free of slow work', async () => {
  for (const cores of [2, 4, 8, 40]) {
    const P = await poolFor(cores);
    P.open();
    for (let i = 0; i < 40; i++) P.add(slow(i));
    for (let i = 0; i < made.length; i++) made[i].loaded();
    assert.deepEqual(asked()[0], [], `${cores} cores`);
    assert.ok(asked().slice(1).every((a) => a.length === 1), 'and each of the others has one piece of it');
    P.first({ kind: 'keys' });
    assert.equal(made[0].got.at(-1).kind, 'keys');
  }
});

test('what somebody looks at goes before work ahead, and work ahead leaves a worker free', async () => {
  const P = await poolFor(8), order = [];                // five workers, of which four do slow work
  P.open();
  const ahead = [1, 2, 3, 4, 5, 6].map((n) => slow(`ahead${n}`, false, () => order.push(n)));
  ahead.forEach(P.add);
  made.forEach((w) => w.loaded());
  assert.equal(asked().flat().length, 3);
  P.add(slow('now'));
  assert.ok(asked().flat().includes('now'), 'there was one left for it');
  P.hurry(ahead[5]);
  made[1].answer();
  await settle();
  assert.equal(asked()[1].at(-1), 'ahead6', 'and the one that is wanted now is next');
});

test('work can be taken out of the line, and a job that fails holds nobody up', async () => {
  const P = await poolFor(4), got = [];
  P.open();
  made.forEach((w) => w.loaded());
  for (const n of ['a', 'b', 'c', 'd']) P.add(slow(n, true, (g) => got.push([n, g])));
  assert.deepEqual(P.drop((j) => j.name === 'c').map((j) => j.name), ['c']);
  made[1].answer(undefined, null);
  await settle();
  assert.deepEqual(got, [['a', null]]);
  assert.equal(asked()[1].at(-1), 'd');
  assert.ok(!asked().flat().includes('c'));
});

test('a page is filled from the top while the workers load, and after that the latest click goes first', async () => {
  const P = await poolFor(4);                             // three workers, of which two do slow work
  P.open();
  for (const n of ['big', 'one', 'two', 'three']) P.add(slow(n));
  assert.deepEqual(asked().flat(), [], 'nobody is given work before it can do any');
  made.forEach((w) => w.loaded());
  assert.deepEqual(asked(), [[], ['big'], ['one']]);
  P.add(slow('click'));
  made[1].answer();
  assert.equal(asked()[1].at(-1), 'click');
});

test('a worker that cannot load is replaced, and nothing it was asked for is lost', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const P = await poolFor(4), got = [];
  P.open();
  const keys = P.first({ kind: 'keys' });
  for (const n of ['a', 'b', 'c']) P.add(slow(n, true, () => got.push(n)));
  made[0].broken();                                       // the one that draws keyboards
  made[1].broken();
  made[2].loaded();
  assert.ok(made[0].gone && made[1].gone && !made[2].gone);
  for (let i = 0; i < 3; i++) made[2].answer();
  assert.deepEqual(got, ['a', 'b', 'c'], 'the one that did load does it all');
  assert.equal(made.length, 3);
  t.mock.timers.tick(300);
  assert.equal(made.length, 5);
  assert.equal(made[3].got.at(-1).kind, 'keys');
  made[3].broken();                                       // again
  t.mock.timers.tick(900);
  assert.equal(made.length, 5, 'and it waits longer each time');
  t.mock.timers.tick(100);
  made[5].loaded();
  made[5].answer(undefined, 'the keys');
  assert.equal(await keys, 'the keys');
});

test('slow work that fails is tried once more by another worker', async () => {
  const P = await poolFor(4), got = [];
  P.open();
  made.forEach((w) => w.loaded());
  for (const n of ['a', 'b']) P.add(slow(n, true, (g) => got.push([n, g])));
  made[2].answer(undefined, 'B');
  made[1].fail();
  assert.deepEqual(asked(), [[], ['a'], ['b', 'a']]);
  made[2].fail();
  assert.deepEqual(got, [['b', 'B'], ['a', null]], 'and then it is given up');
});

test('a worker that says nothing for too long is replaced, and somebody else does its work', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const P = await poolFor(4), got = [];
  P.open();
  made.forEach((w) => w.loaded());
  P.add(slow('a', true, (g) => got.push(g)));
  t.mock.timers.tick(29000);
  assert.ok(!made[1].gone, 'a busy computer can take a while');
  t.mock.timers.tick(1000);
  assert.ok(made[1].gone);
  assert.deepEqual(asked()[2], ['a']);
  made[1].answer(undefined, 'too late');
  made[2].answer(undefined, 'A');
  assert.deepEqual(got, ['A']);
});

test('a picture is shared by the workers that are free, and every row is somebody\'s', async () => {
  const P = await poolFor(8);
  P.open();
  made.forEach((w) => w.loaded());
  P.add(slow('long'));
  const busy = made.findIndex((w) => w.got.length), picture = P.split({ kind: 'rows' });
  const parts = made.flatMap((w) => w.got.filter((m) => m.kind === 'rows'));
  assert.ok(!made[busy].got.some((m) => m.kind === 'rows'), 'not the one with a long job');
  assert.deepEqual(parts.map((m) => m.from), [0, 1, 2, 3]);
  assert.ok(parts.every((m) => m.of === 4));
  made.forEach((w) => w.got.filter((m) => m.kind === 'rows').forEach((m) => w.answer(m, m.from)));
  assert.deepEqual(await picture, [0, 1, 2, 3], 'in order');
});

test('a sculpt goes back to the worker that knows it, unless that one is busy', async () => {
  const P = await poolFor(8), where = (s) => made.findLastIndex((w) => w.got.some((m) => m.sculpt === s));
  P.open();
  made.forEach((w) => w.loaded());
  for (const s of ['a', 'b', 'c', 'd']) P.home({ kind: 'cap', sculpt: s });
  assert.equal(new Set(['a', 'b', 'c', 'd'].map(where)).size, 4, 'spread out');
  const at = where('a');
  P.home({ kind: 'cap', sculpt: 'a' });
  assert.equal(made[at].got.filter((m) => m.sculpt === 'a').length, 2);
  for (let i = 0; i < 4; i++) P.add(slow(i));
  P.home({ kind: 'cap', sculpt: 'a' });
  assert.equal(made[0].got.filter((m) => m.sculpt === 'a').length, 1, 'then the first one helps out');
});

test('work ahead waits while somebody is turning something', async () => {
  const P = await poolFor(8);
  P.open();
  made.forEach((w) => w.loaded());
  P.split({ kind: 'rows' });
  P.add(slow('ahead', false));
  assert.deepEqual(asked().flat(), []);
  await wait(320);
  assert.deepEqual(asked().flat(), ['ahead']);
});
