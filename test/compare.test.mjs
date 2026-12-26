// The page that shows every cap beside its photo (dev/compare.html).

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { SCULPTS } from '../src/caps/sculpts.js';
import { ORDER } from '../src/caps/archive.js';
import { COLORWAYS as NAMES } from '../data/colorways.js';

// That page is not in the public repository.
const here = existsSync(new URL('../dev/photos.js', import.meta.url)), skip = !here && 'dev/ is not here';
const { PHOTO_IDS } = here ? await import('../dev/photoids.js') : {}, { kindOf, photoUrl, withPhotos } = here ? await import('../dev/photos.js') : {};

test('every colorway has a photo of its own', { skip }, () => {
  const lines = NAMES.split('\n'), photos = PHOTO_IDS.split('\n'), seen = new Set();
  assert.equal(photos.length, ORDER.length, 'run tools/import.mjs again');
  ORDER.forEach((id, i) => {
    const names = lines[i].split('\t').map((n) => n.split('\u001f')[0]), caps = withPhotos(id);
    assert.equal(photos[i].split(' ').length, names.length, id);
    assert.equal(caps.length, names.length, id);
    assert.equal(new Set(caps.map((c) => c.at)).size, names.length, `${id}: two caps share a photo`);
    for (const { cw, at, photo } of caps) {
      assert.match(photo ?? '', /^[0-9a-f]{1,8}$/, `${id} ${cw.name}`);
      if (names[at]) assert.equal(cw.name, names[at], id); else assert.match(cw.name, /^Unnamed \d+$/, id);
      seen.add(photo);
    }
  });
  assert.equal(seen.size, lines.reduce((n, l) => n + l.split('\t').length, 0));
});

test('a stand-in is not called modeled', { skip }, () => {
  for (const id of ORDER) for (const { cw } of withPhotos(id)) if (SCULPTS[id].standIn) assert.equal(kindOf(id, cw), 'none', id);
  assert.equal(photoUrl('ab12', 250), 'https://cdn.keycap-archivist.com/keycaps/250/ab12.jpg');
});

test('the game itself has nothing to do with the photos', () => {
  const src = new URL('../src/', import.meta.url);
  for (const f of readdirSync(src, { recursive: true })) if (f.endsWith('.js')) assert.doesNotMatch(readFileSync(new URL(f, src), 'utf8'), /cdn\.keycap-archivist|\.\.\/dev\//, f);
});
