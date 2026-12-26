// The deskmats whose own art the game may not copy. Each has a drawing of ours on the same theme.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

import { MATS, hasArt, matAlt, matCredit, matDots } from '../src/gear/mats/deskmats.js';
import { OURS } from '../src/gear/mats/ourmats.js';

const reserved = Object.values(MATS).filter((m) => m.reserved), here = (path) => new URL(path, import.meta.url);

test('every mat whose art is not free has a drawing of our own, and no two are the same', () => {
  const drawn = readdirSync(here('../tools/mats/ours/')).filter((f) => f.endsWith('.mjs')).map((f) => f.slice(0, -4)), seen = new Map();
  assert.deepEqual(reserved.map((m) => m.id).filter((id) => !drawn.includes(id)), [], 'draw these in tools/mats/ours/');
  assert.deepEqual(drawn.filter((id) => !MATS[id]?.reserved), [], 'there are no such mats, or their art is free');
  assert.deepEqual(Object.keys(OURS).sort(), drawn.sort(), 'run npm run mats');
  for (const m of reserved) {
    assert.ok(existsSync(here(`../${m.picture}`)), `${m.id}: run npm run mats ${m.id}`);
    const png = readFileSync(here(`../${m.picture}`)), colours = png.indexOf('PLTE'), sum = createHash('sha1').update(png).digest('hex');
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], matDots(m.size), `${m.id}: bake it again with tools/mats.mjs`);
    assert.ok(png.readUInt32BE(colours - 4) / 3 <= 64, `${m.id}: too many colours for a drawing`);
    assert.ok(!seen.has(sum), `${m.id} is the same as ${seen.get(sum)}`);
    seen.set(sum, m.id);
  }
});

test('a drawing of ours covers its mat, comes out the same every time, and is the one in mats/', async () => {
  for (const m of reserved.filter((_, i) => i % 12 === 5)) {
    const { default: draw } = await import(`../tools/mats/ours/${m.id}.mjs`), { png } = await import('../tools/mats/kit.mjs'), [w, h] = matDots(m.size), pic = draw(w, h);
    assert.ok(pic.px.every((c) => /^#[0-9a-f]{6}$/.test(c)), `${m.id} has bare dots`);
    assert.ok(png(pic).equals(readFileSync(here(`../${m.picture}`))), `${m.id}: run npm run mats ${m.id}`);
  }
});

test('its card says that the drawing is not the art on the real one, and what is on ours is not what is on that', () => {
  for (const m of reserved) {
    assert.ok(hasArt(m) && /not ours to copy/.test(matCredit(m)) && /our own/.test(matCredit(m)), m.name);
    assert.ok(m.ours.length >= 20 && m.ours.length <= 110 && m.ours !== m.shows && matAlt(m).includes(m.ours), `${m.id}: ${m.ours}`);
  }
  assert.equal(new Set(reserved.map((m) => m.ours)).size, reserved.length);
  assert.ok(Object.values(MATS).some((m) => !hasArt(m)), 'the ones that are plain in real life stay plain');
});
