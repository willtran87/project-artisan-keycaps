// The artisans that Keycap Archivist does not list: what is known of them, their shapes, colorways and prices, and how they get into a season.

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { FACTS } from '../data/found.js';
import { FOUND, FOUND_LISTS } from '../src/caps/found/founds.js';
import { isFound } from '../src/caps/found/found.js';
import { SCULPTS, MODELLED } from '../src/caps/sculpts.js';
import { COLORWAYS, namesToSearch } from '../src/caps/colorways/colorways.js';
import { ORDER } from '../src/caps/archive.js';
import { describe, makerSite, makerUrl, sizeNamed } from '../src/caps/caps.js';
import { stemsOf } from '../src/caps/stems.js';
import { TIERS, marketOf } from '../src/season/market.js';
import { KINDS } from '../src/collection/collection.js';
import { mouldsBy } from '../src/meetup/stands/workshop.js';
import * as G from '../src/season/season.js';

// The page that compares caps with photos is not in the public repository.
const withPhotos = existsSync(new URL('../dev/photos.js', import.meta.url)) ? (await import('../dev/photos.js')).withPhotos : null;

const ids = Object.keys(FACTS), squash = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

test('each has a shape, colorways and a page it comes from', () => {
  assert.deepEqual([...ids].sort(), Object.keys(FOUND).sort());
  for (const id of ids) {
    const f = FACTS[id], s = SCULPTS[id];
    assert.ok(f.maker && f.name, id);
    assert.equal(new URL(f.url).protocol, 'https:', id);
    assert.doesNotMatch(f.url, /reddit|discord|keychatter|zapcables/, id);
    assert.ok(MODELLED.includes(id) && !s.standIn, id);
    assert.equal(COLORWAYS[id], FOUND_LISTS[id]);
    assert.equal(s.count, COLORWAYS[id].length);
    assert.ok(s.count > 0, id);
    assert.equal(makerUrl(s), f.url);
    assert.match(makerSite(s), /^Where we found /);
  }
});

test('none of them is in the archive under the same name', () => {
  const there = new Set(ORDER.map((id) => squash(SCULPTS[id].maker + SCULPTS[id].name)));
  for (const id of ids) {
    assert.ok(!ORDER.includes(id), id);
    assert.ok(!there.has(squash(FACTS[id].maker + FACTS[id].name)), `${FACTS[id].name} by ${FACTS[id].maker} is in the archive`);
  }
  assert.equal(new Set(ids.map((id) => squash(FACTS[id].maker + FACTS[id].name))).size, ids.length, 'two have the same maker and name');
});

test('their colorways are told apart, and say what they are made of', () => {
  for (const id of ids) {
    const names = COLORWAYS[id].map((cw) => cw.name);
    assert.equal(new Set(names).size, names.length, id);
    for (const cw of COLORWAYS[id]) {
      assert.ok(cw.name && cw.name.length <= 48, `${id}: ${cw.name}`);
      for (const part in cw.finish) assert.ok(SCULPTS[id].mats.includes(part), `${id} has no ${part}`);
      if (FACTS[id].metal) assert.ok(cw.stuff, `${id} ${cw.name} does not say what metal it is`);
      if (cw.stuff) assert.equal(describe(cw), cw.stuff);
    }
  }
});

test('one that was made for a wide key is as wide as that', () => {
  for (const id of ids) {
    const { u = 1, sizes } = FACTS[id], own = COLORWAYS[id].map((cw) => sizeNamed(id, cw.name).u);
    if (sizes) assert.ok(own.includes(1) && own.some((w) => w > 1), `${id} is sold in more than one size, but has ${own}`);
    else assert.ok(own.every((w) => w === u), `${id} is ${u}u, but has ${own}`);
  }
});

test('they cost about what their makers asked', () => {
  for (const id of ids) {
    const f = FACTS[id], m = marketOf(id);
    assert.ok(m.tier in TIERS, id);
    assert.ok(m.retail[0] > 0 && m.retail[0] <= m.retail[1] && m.middle > 0, id);
    if (f.price >= 5 && f.price <= 150 && !f.u) assert.ok(Math.abs((m.retail[0] + m.retail[1]) / 2 - f.price) < 1, id);
  }
});

test('the ones with a Topre stem say so', () => {
  for (const id of ids) if (FACTS[id].stem) assert.deepEqual(stemsOf(SCULPTS[id], COLORWAYS[id][0]), [FACTS[id].stem]);
});

test('they turn up in a season, always in a color that was made, and their makers are never the ones you follow', () => {
  const met = new Set();
  for (let seed = 1; seed <= 120; seed++) {
    const S = G.newSeason(seed);
    assert.ok(S.makers.every((id) => !isFound(id)), `season ${seed}`);
    for (let press = 0; S.phase !== 'over' && press < 60; press++) {
      if (S.phase === 'drops') G.closeDrops(S);
      if (S.phase === 'mail') G.finishMail(S);
      for (const { cap } of S.market?.listings ?? []) {
        if (!isFound(cap.sculpt)) continue;
        met.add(cap.sculpt);
        assert.ok(cap.cw.real !== undefined && COLORWAYS[cap.sculpt][cap.cw.real], cap.name);
        assert.ok(cap.retail > 0 && cap.value > 0 && cap.presence > 0, cap.name);
      }
      G.goToMeetup(S); G.nextWeek(S);
    }
  }
  assert.ok(met.size > 20, `only ${met.size} turned up`);
});

test('they count in the collection, and nobody pours one of metal', () => {
  const listed = new Set(KINDS.cap.all);
  for (const id of ids) assert.ok(listed.has(id), id);
  for (const maker of new Set(ids.map((id) => FACTS[id].maker))) for (const id of mouldsBy(maker)) assert.ok(!SCULPTS[id].facts?.metal, id);
});

test('the cap tray can search every sculpt, and the photo page can list it', () => {
  const names = namesToSearch();
  for (const id in SCULPTS) assert.equal(typeof names.get(id), 'string', id);
  for (const id of ids) {
    assert.deepEqual(names.get(id).split('\t'), COLORWAYS[id].map((cw) => cw.name.toLowerCase()), id);
    if (!withPhotos) continue;
    const caps = withPhotos(id);
    assert.deepEqual(caps.map((c) => c.cw), COLORWAYS[id], id);
    assert.ok(caps.every((c, i) => c.at === i && !c.photo), id);
  }
});
