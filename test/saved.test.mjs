// Shapes kept between visits: nothing is lost in packing, and an old shape is never kept for a sculpt that changed.

import test from 'node:test';
import assert from 'node:assert/strict';
import { SCULPTS } from '../src/caps/sculpts.js';
import { renderGeometry } from '../src/render/gbuffer.js';
import { pack, proof, unpack } from '../src/render/pack.js';

const settle = (ms = 60) => new Promise((r) => { setTimeout(r, ms); });
const view = (sculpt) => (size) => renderGeometry(sculpt, size, 0.3), seat = (sculpt) => (size) => renderGeometry(sculpt, size, 0, 1.4, true);

test('a shape comes back exactly as it was', () => {
  for (const id of ['skull', 'rudory', 'edenflow~2.25u']) for (const how of [view, seat]) {
    const g = how(SCULPTS[id])(40), back = unpack(pack(g), g);
    assert.deepEqual(Object.keys(back).sort(), Object.keys(g).sort());
    assert.deepEqual(back, g, id);
  }
});

test('half a shape is no shape', () => {
  const g = view(SCULPTS.skull)(24);
  assert.throws(() => unpack(pack(g).slice(0, -5), g));
});

test('the proof stays the same until the sculpt changes, however little', () => {
  for (const id of ['skull', 'watcher', 'rudory']) for (const how of [view, seat]) {
    const s = SCULPTS[id], g = how(s)(40), was = proof(s, g, how(s));
    assert.equal(proof(s, unpack(pack(g), g), how(s)), was);
    const shifted = { ...s, map: (x, y, z) => s.map(x - 0.002, y, z) }, coarser = { ...s, step: (s.step ?? 0.85) * 0.9 };
    for (const now of [shifted, coarser]) assert.notEqual(proof(now, g, how(now)), was, id);
  }
});

// --- a pretend browser: a database that lasts, and workers that do what pool-worker.js does -------------------------

const stores = {};
let silent = false;                                         // does the database keep us waiting for shapes?
const later = (q, result) => { setTimeout(() => { q.result = result; q.onsuccess?.(); }, 0); return q; };
const db = {
  createObjectStore(name) { stores[name] = new Map(); },
  transaction() {
    const t = { objectStore: (s) => ({
      get: (k) => (silent && s === 'shapes' ? {} : later({}, stores[s].get(k))), getAll: () => later({}, [...stores[s].values()]), getAllKeys: () => later({}, [...stores[s].keys()]),
      put(v, k) { stores[s].set(k, structuredClone(v)); }, delete(k) { stores[s].delete(k); },
    }) };
    setTimeout(() => t.oncomplete?.(), 15);
    return t;
  },
};
globalThis.indexedDB = { open() { const q = { result: db }; setTimeout(() => { q.onupgradeneeded(); q.onsuccess(); }, 0); return q; } };

const asked = [], busy = new Set();                          // `busy` has what the workers are still at, which takes longer on a computer with other things to do
globalThis.Worker = class {
  constructor() { setTimeout(() => this.onmessage({ data: { job: 0 } }), 0); }
  postMessage(message) { const work = this.work(message).finally(() => busy.delete(work)); busy.add(work); }
  async work({ job, sculpt: id, size, save, check }) {
    asked.push(check ? `check ${id}` : id);
    const { keep, stillRight } = await import('../src/render/saved.js'), sculpt = SCULPTS[id], draw = view(sculpt);
    if (check && await stillRight(save.name, sculpt, draw)) { this.onmessage({ data: { job, answer: null } }); return; }
    const g = draw(size), after = keep(save, sculpt, g, draw);
    this.onmessage({ data: { job, answer: g } });
    await after();
  }
};

let visits = 0;
/** Open the page again, ask for a cap and draw it. */
async function visit(id, size = 20) {
  asked.length = 0;
  const { find, paint } = await import(`../src/render/shapes.js?${++visits}`), drawn = [], ask = { kind: 'view', sculpt: id, size }, canvas = {};
  let changed = null;
  await new Promise((r) => { find({ urgent: true, ask, done(g) { paint(canvas, ask, g, (now) => drawn.push(now)); r(); }, changed(g) { changed = g; } }); });
  await settle(120);
  while (busy.size) { await Promise.all(busy); await settle(60); }
  return { drawn, changed, asked: [...asked] };
}

test('the first visit asks a worker, and the next one only has it checked', async () => {
  const one = await visit('skull'), two = await visit('skull');
  assert.deepEqual(one.asked, ['skull']);
  assert.deepEqual(two.asked, ['check skull']);
  assert.equal(two.drawn.length, 1);
  assert.equal(two.changed, null);
  assert.deepEqual(two.drawn[0], one.drawn[0]);
});

test('an edit to a sculpt shows before anything is drawn', async () => {
  const s = SCULPTS.watcher, { map } = s;
  try {
    await visit('watcher');
    s.map = (x, y, z) => map(x, y, z * 1.1);
    const now = await visit('watcher');
    assert.deepEqual(now.asked, ['watcher'], 'the old shape is not used');
    assert.deepEqual(now.drawn, [view(s)(20)]);
  } finally { s.map = map; }
});

test('an edit to something that a sculpt uses is found, and the cap is drawn again', async () => {
  const s = SCULPTS.kolkrabba, { map } = s;
  let tall = 1;
  try {
    s.map = (x, y, z) => map(x, y, z * tall);
    const old = (await visit('kolkrabba')).drawn[0];
    tall = 1.05;                                             // the code of the sculpt itself is still the same
    const now = await visit('kolkrabba'), right = view(s)(20);
    assert.deepEqual(now.asked, ['check kolkrabba']);
    assert.deepEqual(now.drawn, [old, right]);
    assert.deepEqual(now.changed, right);
    const next = await visit('kolkrabba');
    assert.deepEqual([next.asked, next.drawn], [['check kolkrabba'], [right]], 'and it was saved');
  } finally { s.map = map; }
});

test('a damaged shape is worked out again', async () => {
  await visit('skull');
  stores.shapes.get('view/skull/20').bytes = new ArrayBuffer(7);
  const now = await visit('skull');
  assert.deepEqual(now.asked, ['skull']);
  assert.deepEqual(now.drawn, [view(SCULPTS.skull)(20)]);
});

test('a database that says nothing holds no cap up', async () => {
  await visit('skull');
  silent = true;
  try { assert.deepEqual((await visit('skull')).drawn, [view(SCULPTS.skull)(20)]); } finally { silent = false; }
});

test('when there are too many, those not seen for longest go, but none from this visit', async () => {
  const { tooMany } = await import('../src/render/shapes.js?limit'), all = new Map([...'abcdefghij'].map((n, i) => [n, { at: i, bytes: 10 }]));
  assert.deepEqual(tooMany(all, 100, new Set()), []);
  assert.deepEqual(tooMany(all, 90, new Set()), ['a', 'b', 'c']);
  assert.deepEqual(tooMany(all, 90, new Set(['a', 'c'])), ['b', 'd', 'e']);
});
