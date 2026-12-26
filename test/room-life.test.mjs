import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import test from 'node:test';
import { DOCKED, EVENTS, STAYS, WEATHERS, dampen, forecast, paintWeather, pick, stirUp } from '../src/room/room-life.js';
import { lightAt, paintSky, skyline, unpack } from '../src/room/room-paint.js';
import { KITS } from '../src/season/kits.js';

globalThis.ImageData ??= class { constructor(width, height) { Object.assign(this, { width, height, data: new Uint8ClampedArray(width * height * 4) }); } };
const exact = (b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.length), open = (name) => readFileSync(new URL(`../${name}`, import.meta.url));
const packed = exact(gunzipSync(open('assets/life.bin'))), L = unpack(packed), route = { end: L.route - 1, boxes: L.boxes };
const room = () => unpack(exact(open('assets/room.bin')));
const names = (list) => list.split(' ').map((p) => p.split('*')[0]);

/** Always the same numbers. */
const dice = (seed) => () => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return seed / 0x7fffffff; };

test('life.bin was baked for this room.bin', () => {
  assert.deepEqual(L.mats, room().mats);
});

test('every drawing the cat and the vacuum ask for has been baked', () => {
  const asked = [DOCKED, ...Object.values(STAYS).flatMap(names), ...Object.values(EVENTS).flatMap((e) => e.play(route).flatMap((f) => [f.cat, f.vac]))].filter(Boolean);
  assert.deepEqual([...new Set(asked)].filter((name) => !L.sprites[name]), []);
});

test('the cat only does what it can from where it is, and can always get home', () => {
  for (const where of Object.keys(STAYS)) {
    const seen = new Set();
    for (let i = 0; i < 400; i++) seen.add(pick({ where, time: (i % 10) / 10, wet: i % 3 === 0 }, dice(i * 7919 + 1)));
    for (const name of seen) assert.ok((EVENTS[name].from ?? where) === where, `${name} from ${where}`);
    let at = where;
    for (let i = 0; i < 4 && at !== 'side'; i++) at = EVENTS[pick({ where: at, wish: 'side' })].to;
    assert.equal(at, 'side', `it comes to the player from ${where}`);
  }
});

test('every kind of weather can be had, and snow mostly in winter', () => {
  const year = (month) => Array.from({ length: 1000 }, (_, i) => forecast(i / 1000, month));
  assert.deepEqual([...new Set(year(6))].sort(), [...WEATHERS].sort());
  assert.ok(year(11).filter((w) => w === 'snow').length > 3 * year(6).filter((w) => w === 'snow').length);
  assert.ok(WEATHERS.includes(forecast(0)) && WEATHERS.includes(forecast(0.999999)));
  for (const weather of WEATHERS) assert.ok(dampen(lightAt(0.2), weather).every((l) => l.power >= 0 && l.tint.length === 3));
});

test('the weather stays inside the window, and is the same twice when nothing may move', () => {
  const base = new ImageData(40, 44), a = new ImageData(40, 44), b = new ImageData(40, 44);
  for (const time of [0, 0.5, 1]) for (const weather of WEATHERS) {
    paintSky(base, time);
    for (let t = 0; t < 60; t += 3.7) { paintWeather(base, a, { t, time, weather }); assert.ok(a.data.every((v, k) => k % 4 !== 3 || v === 255)); }
    paintWeather(base, a, { t: 3, time, weather, still: true });
    paintWeather(base, b, { t: 90, time, weather, still: true });
    assert.deepEqual(a.data, b.data);
  }
  assert.ok(Array.from({ length: 40 }, (_, x) => skyline(x, 44)).every((y) => y > 20 && y < 44));
});

test('it goes on raining and snowing for as long as the page is open', () => {
  const base = new ImageData(40, 44), dry = new ImageData(40, 44), out = new ImageData(40, 44);
  paintSky(base, 0.2);
  for (const weather of ['rain', 'snow']) for (const t of [1, 60, 3600, 100000]) {
    paintWeather(base, dry, { t, time: 0.2, weather, still: true });
    paintWeather(base, out, { t, time: 0.2, weather });
    let moved = 0;
    for (let k = 0; k < out.data.length; k += 4) if (out.data[k + 1] - dry.data[k + 1] > 30) moved++;
    assert.ok(moved > 25, `${weather} after ${t} s: ${moved} drops`);
  }
});

test('two hours in the room: every place is visited, every drawing used and nothing is missing', () => {
  const clock = performance.now, places = new Set(), seen = new Set();
  let now = 0;
  performance.now = () => now;
  try {
    for (const seed of [5, 77, 1234, 99]) {
      const R = room(), life = stirUp(R, packed, dice(seed));
      let cat = 'sleepA';
      for (let i = 0; i < 30 * 60 * 12; i++, now += 1000 / 12) {
        if (i % 2400 === 0) life.week(KITS[(i / 2400) % KITS.length]);
        if (i % 4000 === 3000) life.notice('slump');
        if (i % 4000 === 1000) life.notice('cheer');
        if (i % 700 === 500) assert.equal(life.poke(...R.sprites[cat].ears.map((v, k) => v + k * 14)), 'cat');
        const { under, over } = life.beat(now, { time: (i % 3000) / 3000, still: i % 5000 > 4950, busy: false, stroked: false });
        for (const name of [...under, ...over]) { assert.ok(R.sprites[name], name); seen.add(name); }
        assert.equal(over.filter((name) => !name.startsWith('vac')).length, 1, 'there is one cat');
        cat = over.find((name) => !name.startsWith('vac'));
        if (life.where) places.add(life.where);
    }
    }
    assert.deepEqual([...places].sort(), Object.keys(STAYS).sort());
    assert.deepEqual(Object.keys(L.sprites).filter((name) => name !== 'bare' && !seen.has(name)), [], 'every drawing gets used');
  } finally { performance.now = clock; }
});

test('the cat and the vacuum bring nothing of the player or the stool, who may have moved', () => {
  const theirs = L.mats.map((m) => ['stool', 'pads', 'phones', 'jeans', 'shoe', 'hoodie', 'hoodie2', 'skin', 'hair', 'skirt'].includes(m.split(':')[0]));
  for (const [name, s] of Object.entries(L.sprites)) if (name !== 'bare') assert.ok(!s.mat.some((m) => theirs[m]), name);
});

test('no pose of the player brings the painted cat back', () => {
  const R = room(), life = stirUp(R, packed), { sprites, mats } = unpack(exact(gunzipSync(open('assets/you.bin')))), cats = ['cat', 'cat2', 'nose'].map((m) => mats.indexOf(m));
  life.tidy(Object.values(sprites));
  for (const [name, p] of Object.entries(sprites)) assert.ok(!p.mat.some((m) => cats.includes(m)), name);
});
