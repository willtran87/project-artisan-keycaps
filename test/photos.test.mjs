// Colours read from the archive's photos, and how they are packed.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SCULPTS } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { ORDER } from '../src/caps/archive.js';
import { COLORWAYS as NAMES } from '../data/colorways.js';
import { PARTS, PHOTOS } from '../data/photocolors.js';
import { pack, unpack } from '../src/caps/colorways/photos.js';
import { ART } from '../src/caps/art/art.js';

const ids = Object.keys(PHOTOS), lines = NAMES.split('\n');
/** What a sculpt's colorways may paint: its parts and those of its extra shapes. */
const partsOf = (id) => new Set([SCULPTS[id], ...Object.values(SCULPTS[id].shapes ?? {})].flatMap((s) => s.mats ?? []));

test('every packed list lines up with the archive list it colours', () => {
  assert.ok(ids.length >= 178, `${ids.length} sculpts`);
  assert.deepEqual(Object.keys(PARTS), ids);
  for (const id of ids) {
    const names = lines[ORDER.indexOf(id)].split('\t');
    assert.equal(PHOTOS[id].split(' ').length, names.length, `${id}: read the photos again after importing a new catalog`);
    const parts = partsOf(id);
    for (const m of PARTS[id].split(' ')) assert.ok(parts.has(m), `${id} no longer has a part called ${m}`);
  }
});

test('all the paint read from photos can be used', () => {
  const hex = /^#[0-9a-f]{6}$/;
  let photos = 0;
  for (const id of ids) for (const cw of COLORWAYS[id]) {
    if (!cw.photo) continue;
    const parts = partsOf(id);
    photos++;
    assert.ok(cw.byName && !cw.guessed && cw.finish.body, `${id} ${cw.name}`);
    for (const [part, f] of Object.entries(cw.finish)) {
      assert.ok(parts.has(part), `${id} ${cw.name}: ${part}`);
      for (const c of [].concat(f.c ?? f)) assert.match(c, hex, `${id} ${cw.name}: ${part}`);
    }
  }
  assert.ok(photos > 20000, `${photos} colorways`);
});

test('colours matched by hand are never replaced', () => {
  for (const id of ids) for (const cw of COLORWAYS[id]) if (!cw.byName) assert.equal(cw.photo, undefined, `${id} ${cw.name}`);
});

test('packing keeps the parts, the mix and the colours', () => {
  const parts = ['body', 'eye', 'ear'];
  const paint = { body: { c: ['#ff0000', '#0000ff'], mix: 'fade', axis: 'x' }, ear: '#ffffff' };
  assert.deepEqual(unpack(parts, pack(parts, paint)), paint);
  assert.deepEqual(unpack(parts, pack(parts, { body: '#000000' })), { body: '#000000' });
});

test('packing keeps clear resin and flakes', () => {
  const parts = ['body', 'eye'];
  const clear = { body: { c: '#0000ff', clear: 0.5 }, eye: '#ff0000' };
  assert.deepEqual(unpack(parts, pack(parts, clear)), clear);
  const marbled = { body: { c: ['#0000ff', '#ffffff'], mix: 'marble', clear: 0.5 } };
  assert.deepEqual(unpack(parts, pack(parts, marbled)), marbled);
  const flaked = unpack(parts, pack(parts, { body: { c: '#000000', flake: '#ffffff', density: 0.12 } }));
  assert.equal(flaked.body.c, '#000000');
  assert.equal(flaked.body.flake, '#ffffff');
  assert.ok(flaked.body.density > 0);
});

test('no two pieces of artwork share a name', async () => {
  const files = readdirSync(new URL('../src/caps/art/', import.meta.url)).filter((f) => /^art\d+\.js$/.test(f));
  assert.ok(files.length >= 6, files.join());
  const seen = new Map();
  for (const file of files) for (const [name, drawing] of Object.entries((await import(`../src/caps/art/${file}`))[file.slice(0, -3).toUpperCase()])) {
    assert.ok(!seen.has(name), `${name} is drawn in both ${seen.get(name)} and ${file}, so one cap gets the other's artwork`);
    assert.equal(ART[name], drawing, `${name} from ${file} is hidden by another drawing in art.js`);
    seen.set(name, file);
  }
});
