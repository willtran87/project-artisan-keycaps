// What covers one scene before the next. There is no browser here, so a canvas only remembers which dots are filled.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

class Sheet {
  constructor(w = 300, h = 150) { this.size = [w, h]; this.globalAlpha = 1; this.fresh(); }
  fresh() { this.on = new Uint8Array(this.size[0] * this.size[1]); }
  get width() { return this.size[0]; } set width(w) { this.size[0] = w; this.fresh(); }
  get height() { return this.size[1]; } set height(h) { this.size[1] = h; this.fresh(); }
  getContext() { return this; }
  each(x, y, w, h, f) { for (let b = Math.max(0, y); b < Math.min(this.height, y + h); b++) for (let a = Math.max(0, x); a < Math.min(this.width, x + w); a++) f(b * this.width + a, a, b); }
  fillRect(x, y, w, h) { if (this.globalAlpha === 1) this.each(x, y, w, h, (i) => { this.on[i] = 1; }); }
  clearRect(x, y, w, h) { this.each(x, y, w, h, (i) => { this.on[i] = 0; }); }
  drawImage(from, ...at) {
    const [sx, sy, sw, sh, x, y, w, h] = at.length > 4 ? at : [0, 0, from.width, from.height, at[0], at[1], at[2] ?? from.width, at[3] ?? from.height];
    this.each(x, y, w, h, (i, a, b) => { if (from.on[Math.floor(sy + ((b - y + 0.5) / h) * sh) * from.width + Math.floor(sx + ((a - x + 0.5) / w) * sw)]) this.on[i] = 1; });
  }
  createImageData(w, h) { return new ImageData(w, h); }
  putImageData({ data }) { this.film = 0; for (let i = 0; i < this.on.length; i++) { const a = data[i * 4 + 3]; this.on[i] = a === 255 ? 1 : 0; if (a) this.film++; } }      // what is under a film can still be seen
  get filled() { return this.on.reduce((a, b) => a + b, 0) / this.on.length; }
}
Object.assign(globalThis, {
  ImageData: class { constructor(width, height) { Object.assign(this, { width, height, data: new Uint8ClampedArray(width * height * 4) }); } },
  document: { createElement: () => Object.assign(new Sheet(), { style: {} }), documentElement: { toggleAttribute() {} }, addEventListener() {} },
  matchMedia: () => ({ matches: false }), localStorage: { getItem: () => null }, innerWidth: 1440, innerHeight: 810, devicePixelRatio: 1,
});
const { KINDS, TIMES, coverOf, pourOf } = await import('../src/ui/between.js');
const { KITS } = await import('../src/season/kits.js');
const { swell } = await import('../src/sound/music.js');
const { DOOR_KINDS, FRONTS, WALL_KINDS, frontOf } = await import('../src/meetup/hall/entrance.js');
const { hallColours } = await import('../src/meetup/hall/hall-colours.js');
const { PLACES } = await import('../src/meetup/hall/venues.js');

const make = (kind, [w, h], way, i = 0) => {
  const ctx = new Sheet(w, h), pixel = 4;
  Object.assign(globalThis, { innerWidth: w * pixel, innerHeight: h * pixel });
  return [ctx, coverOf(kind, { ctx, w, h, kit: KITS[i], next: KITS[(i + 1) % KITS.length], way, seed: i + 1, pixel, focus: (w * pixel) / 2, words: ['Week', '12'] })];
};
const show = ([ctx, cover], move, p) => { ctx.clearRect(0, 0, ctx.width, ctx.height); cover[move](p); return ctx.filled; };

test('closed, a cover hides every dot of the old scene, and it comes from nothing and goes to nothing', () => {
  for (const kind of KINDS) for (const size of [[360, 203], [108, 192], [480, 203], [640, 203]]) for (const way of [1, -1]) {
    const it = make(kind, size, way), what = `${kind}, ${size.join(' by ')}, ${way}`;
    assert.equal(show(it, 'close', 1), 1, `${what}: closed`);
    assert.equal(show(it, 'open', 0), 1, `${what}: about to open`);
    assert.equal(show(it, 'close', 0), 0, `${what}: about to close`);
    assert.equal(show(it, 'open', 1), 0, `${what}: open`);
  }
});

test('every meetup has a front of its own, whole when it is shut and gone when you are in', () => {
  const names = new Set();
  for (const id of PLACES) {
    const { wall, door, paint, of = 'wall', glow } = frontOf(id), own = hallColours(KITS[0], id);
    assert.ok(id in FRONTS, `${id} has no front in entrance.js`);
    assert.ok(WALL_KINDS.includes(wall) && DOOR_KINDS.includes(door), `${id}: ${wall}, ${door}`);
    for (const colour of [own[paint], own[of], glow ?? '#ffffff']) assert.match(colour ?? '', /^#[0-9a-f]{6}$/i, `${id}: ${paint}, ${of}`);
    names.add([wall, door, paint, own[of]].join());
    for (const [w, h] of [[360, 203], [108, 192], [200, 203]]) {
      const ctx = new Sheet(w, h), cover = coverOf('doors', { ctx, w, h, kit: KITS[2], next: KITS[2], way: 1, seed: 5, place: id }), it = [ctx, cover], what = `${id}, ${w} by ${h}`;
      assert.equal(show(it, 'close', 1), 1, `${what}: shut`);
      assert.equal(show(it, 'open', 0), 1, `${what}: about to open`);
      for (const [move, p] of [['close', 0], ['open', 1]]) { show(it, move, p); assert.equal(ctx.film, 0, `${what}: something is left of it, ${move} ${p}`); }
    }
  }
  assert.equal(names.size, PLACES.length, 'two of them look the same');
});

test('it covers more and more, and then less and less, without a jump', () => {
  const STEPS = 30;                                      // about as many pictures as there are of one
  for (const kind of KINDS) {
    const it = make(kind, [360, 203], 1);
    for (const move of ['close', 'open']) {
      let before = move === 'close' ? 0 : 1;
      for (let i = 1; i <= STEPS; i++) {
        const now = show(it, move, i / STEPS), more = move === 'close' ? now - before : before - now;
        assert.ok(more > -0.06, `${kind} goes back while it should ${move}, at ${i}`);          // the doors bounce a little
        assert.ok(more < 0.2, `${kind} jumps by ${Math.round(more * 100)}% as it should ${move}, at ${i}`);
        before = now;
      }
    }
  }
});

test('going in on your keyboard begins with the room as it is, never shows the next scene too soon, and leaves nothing behind', () => {
  for (const [w, h, frame, at, to] of [[360, 200, [5, 19, 350, 159], [150, 120, 36, 19], [17, 142, 238, 0]], [108, 192, [2, 38, 104, 120], [22, 100, 33, 17], [9, 110, 90, 0]]]) {
    const ctx = new Sheet(w, h), full = (a, b) => { const c = new Sheet(a, b); c.fillRect(0, 0, a, b); return c; }, hud = [5, 3, w - 10, 12];
    const cover = coverOf('lean', { ctx, w, h, pixel: 1, seed: 1, kit: KITS[0], from: { room: full(frame[2], frame[3]), behind: full(w, h), frame, at, to, keep: [hud] } });
    const seen = 1 - (hud[2] * hud[3]) / (w * h), show = (move, p) => { ctx.clearRect(0, 0, w, h); cover[move](p); return ctx.filled; };
    for (const [move, p] of [['close', 0], ['close', 0.5], ['close', 1], ['open', 0], ['open', 0.2], ['open', cover.soon]]) assert.ok(Math.abs(show(move, p) - seen) < 1e-6, `${w} by ${h}: ${move} at ${p}, everything but the bar at the top`);
    let before = seen;
    for (let i = 1; i <= 50; i++) { const now = show('open', i / 50); assert.ok(now <= before + 1e-6 && before - now < 0.2, `${w} by ${h}: opens without a jump, at ${i}`); before = now; }
    assert.equal(before, 0);
  }
});

test('no scene change keeps you waiting, and all of them can be told apart from a cut', () => {
  assert.deepEqual(Object.keys(TIMES).sort(), [...KINDS].sort());
  for (const [kind, [down, up]] of Object.entries(TIMES)) assert.ok(down >= 250 && down + up <= (kind === 'doors' ? 1700 : 1300), `${kind}: ${down} and ${up} ms`);       // you go to a meetup once a week, and it may be an occasion
});

test('every phase of the week has a cover of its own, and so have a new week and the title screen', () => {
  const play = readFileSync(new URL('../src/play.js', import.meta.url), 'utf8'), ways = Object.fromEntries([...play.match(/const WAYS = \{(.+?)\};/)[1].matchAll(/(\w+): '(\w+)'/g)].map(([, a, b]) => [a, b]));
  assert.deepEqual(Object.keys(ways), ['drops', 'mail', 'market', 'meetup', 'over']);
  assert.equal(new Set(Object.values(ways)).size, 5);
  const used = [...play.matchAll(/\bgo\((?:out === opening\.away\(\) \? )?'(\w+)'(?: : '(\w+)')?/g)].flatMap(([, a, b]) => [a, b]).filter(Boolean);
  for (const kind of [...used, ...Object.values(ways)]) assert.ok(KINDS.includes(kind), kind);
  for (const kind of ['mat', 'keys']) assert.ok(used.includes(kind) && !Object.values(ways).includes(kind), kind);
});

test('resin is never red, whatever the keyset', () => {
  for (const kit of KITS) { const [r, g, b] = [1, 3, 5].map((i) => parseInt(pourOf(kit).slice(i, i + 2), 16)); assert.ok(!(r > 170 && g < 95 && b < 95), `${kit.name}: ${pourOf(kit)}`); }
});

test('the music goes from one level to another without a jump, and gets all the way there', () => {
  for (const [from, to] of [[0, 0.8], [0.8, 0], [0.3, 0.8]]) {
    assert.ok(Math.abs(swell(from, to, 0) - from) < 1e-9 && Math.abs(swell(from, to, 1) - to) < 1e-9 && swell(from, to, 2) === swell(from, to, 1));
    for (let i = 1; i <= 12; i++) { const step = swell(from, to, i / 12) - swell(from, to, (i - 1) / 12); assert.ok(Math.sign(step) === Math.sign(to - from) && Math.abs(step) < 0.16, `${from} to ${to}: ${step}`); }
  }
});
