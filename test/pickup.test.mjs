// Picking a keyboard up off a page: does the solid one match the flat one it takes the place
// of, does it start and end exactly where that lies, and is there always room for it?

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ABOVE, LOWEST } from '../src/render/solidboard.js';
import { FIRST, LAYOUTS } from '../src/gear/boards/boards.js';
import { placeMat, riseOf } from '../src/ui/matspot.js';
import { newSeason, seatedOn } from '../src/season/season.js';

test('the solid keyboard has the keys of the one drawn on the page', () => {
  // setart.js keeps its rows to itself, so they are read from its source.
  const art = readFileSync(new URL('../src/gear/keysets/setart.js', import.meta.url), 'utf8'), from = art.indexOf('const run = (text'), to = art.indexOf('];\n', art.indexOf('const LAYOUT = [')) + 3;
  const rows = new Function(`${art.slice(from, to)} return LAYOUT;`)(), { keys, w, h } = LAYOUTS[FIRST], same = (legend) => (legend === ':' ? ';' : legend);
  assert.equal(rows.length, h);
  assert.equal(rows.flat().length, keys.length);
  rows.forEach((row, y) => {
    let x = 0;
    for (const [wide, part, legend] of row) {
      const k = keys.find((c) => Math.abs(c.x - x) < 0.01 && c.y === y);
      assert.deepEqual([k?.w, k?.kind, same(k?.legend)], [wide, part, legend], `row ${y}, ${legend}`);
      x += wide;
    }
    assert.equal(x, w);
  });
});

test('lying flat it is in its place, and turned it is all the way up', () => {
  assert.equal(riseOf({ yaw: 0, elevation: ABOVE }), 0);
  assert.ok(riseOf({ yaw: 2 * Math.PI, elevation: ABOVE }) < 1e-9);      // once round is where it started
  assert.ok(riseOf({ yaw: -4 * Math.PI, elevation: ABOVE }) < 1e-9);
  for (const pose of [{ yaw: 0.5, elevation: 0.72 }, { yaw: 0, elevation: 0.85 }, { yaw: 0, elevation: LOWEST }, { yaw: 1, elevation: ABOVE }, { yaw: Math.PI, elevation: ABOVE }]) assert.equal(riseOf(pose), 1);
  let last = 0;
  for (let e = ABOVE; e > LOWEST; e -= 0.05) { const now = riseOf({ yaw: 0, elevation: e }); assert.ok(now >= last); last = now; }
});

test('the mat stays on the page, wherever the keyboard lies', () => {
  for (const room of [{ x: 14, y: 14, w: 1412, h: 782 }, { x: 14, y: 14, w: 404, h: 740 }, { x: 14, y: 5200, w: 347, h: 640 }, { x: 14, y: 14, w: 700, h: 200 }])
    for (const x of [0, 0.1, 0.5, 1]) for (const y of [0, 0.3, 1]) {
      const m = placeMat({ x: room.x + room.w * x, y: room.y + room.h * y }, room);
      assert.ok(m.x >= room.x && m.x + m.w <= room.x + room.w + 0.5, `${m.x}, ${m.w} in ${room.x}, ${room.w}`);
      assert.ok(m.y >= room.y && m.y + m.h <= room.y + room.h + 0.5, `${m.y}, ${m.h} in ${room.y}, ${room.h}`);
      assert.ok(m.w > 300 && m.h >= 160);
    }
  assert.deepEqual(placeMat({ x: 600, y: 400 }, { x: 14, y: 14, w: 1412, h: 782 }), { w: 552, h: 336, x: 324, y: 232 });     // its middle is on the keyboard's
});

test('your own keyboard is picked up with the artisans that are on it, each in its place', () => {
  const S = newSeason(3), [a, b] = S.caps;
  assert.ok(b, 'a season starts with two caps or more');
  S.board = S.board.map((_, slot) => (slot === 1 ? a.uid : slot === 3 ? b.uid : null));
  assert.deepEqual(seatedOn(S).map((c) => [c.slot, c.uid, c.sculpt]), [[1, a.uid, a.sculpt], [3, b.uid, b.sculpt]]);
  for (const c of seatedOn(S)) assert.ok(c.colorway, 'it has its colours');
  S.board = S.board.map(() => null);
  assert.deepEqual(seatedOn(S), []);
});

test('drawn small, every key of every layout still lies on whole pixels', () => {
  for (const { id, w, keys } of Object.values(LAYOUTS)) {
    assert.ok(Number.isInteger(w * 16), id);
    for (const k of keys) for (const v of [k.x, k.y, k.w]) assert.ok(Number.isInteger(v * 16), `${id}: ${k.legend}`);
  }
});
