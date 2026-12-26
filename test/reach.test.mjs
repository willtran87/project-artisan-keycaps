// A finger that comes down just beside an artisan gets it, and one that doesn't is left alone.

import test from 'node:test';
import assert from 'node:assert/strict';
import { FINGER, nearestBox, nearestKey, reachOf, spotUnder } from '../src/ui/reach.js';
import { LAYOUTS } from '../src/gear/boards/boards.js';

const box = (left, top, size) => ({ left, top, right: left + size, bottom: top + size });

test('the nearest box wins, and only within reach', () => {
  const boxes = [box(100, 100, 12), box(112, 100, 12), box(200, 100, 12)];
  assert.equal(nearestBox(boxes, 105, 105), 0, 'in it');
  assert.equal(nearestBox(boxes, 113, 105), 1, 'in the one next to it');
  assert.equal(nearestBox(boxes, 130, 118), 1, 'beside it');
  assert.equal(nearestBox(boxes, 106, 100 - reachOf(12) + 1), 0, 'only just within reach');
  assert.equal(nearestBox(boxes, 106, 100 - reachOf(12)), -1, 'only just out of reach');
  assert.equal(nearestBox(boxes, 160, 105), -1, 'between two, and too far from both');
  assert.equal(nearestBox([], 0, 0), -1);
});

test('in the drawer on a phone, every artisan is a target of about 40 pixels', () => {
  for (const { id, keys } of Object.values(LAYOUTS)) for (const k of keys.filter((c) => c.slot !== undefined)) {
    const alone = [box(k.x * 12, k.y * 12, 12)], x = k.x * 12 + 6, y = k.y * 12 + 6;
    for (const [dx, dy] of [[19, 0], [-19, 0], [0, 19], [0, -19], [13, 13]]) assert.equal(nearestBox(alone, x + dx, y + dy), 0, `${id}, place ${k.slot}`);
  }
});

test('large ones need no help, and the middle of the key beside one is never taken', () => {
  assert.equal(reachOf(FINGER), 0);
  assert.equal(nearestBox([box(0, 0, 64)], 30, 30), 0, 'a large one is still itself');
  assert.equal(nearestBox([box(0, 0, 64)], 65, 30), -1);
  // Stock keys can be pressed too at the meetup and on the mat.
  for (let size = 8; size < 70; size++) assert.equal(nearestBox([box(0, 0, size)], size * 1.5, size / 2, true), -1, `${size} wide`);
});

test('with artisans side by side, a finger still gets the one it is on', () => {
  for (const { id, keys } of Object.values(LAYOUTS)) {
    const places = keys.filter((c) => c.slot !== undefined), boxes = places.map((k) => box(k.x * 12, k.y * 12, 12));
    // On an Alice the columns step, and two keys share up to a pixel at their corners.
    const on = (b, x, y) => x > b.left && x < b.right && y > b.top && y < b.bottom;
    places.forEach((k, i) => { for (const [dx, dy] of [[0, 0], [5, 5], [-5, 5], [5, -5], [-5, -5]]) { const x = k.x * 12 + 6 + dx, y = k.y * 12 + 6 + dy, got = nearestBox(boxes, x, y); assert.ok(got === i || ((dx || dy) && on(boxes[got], x, y)), `${id}, place ${k.slot}`); } });
  }
});

test('in a picture of the keyboard, only artisans are reached for', () => {
  const w = 40, h = 20, who = new Int16Array(w * h).fill(-1), fill = (id, x0, y0, x1, y1) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) who[y * w + x] = id; };
  fill(1, 0, 0, 10, 10);                               // a stock key
  fill(2, 10, 0, 20, 10);                              // an artisan
  fill(3, 30, 0, 40, 10);                              // and another
  const art = (id) => id === 2 || id === 3, pic = { w, h, who };
  assert.equal(nearestKey(pic, 6, 5, 8, art), 2, 'from the stock key beside it');
  assert.equal(nearestKey(pic, 1, 5, 8, art), -1, 'from too far over that key');
  assert.equal(nearestKey(pic, 26, 5, 8, art), 3, 'nearer to the other one');
  assert.equal(nearestKey(pic, 35, 16, 8, art), 3, 'from below');
  assert.equal(nearestKey(pic, 43, 5, 8, art), 3, 'from outside the picture');
  assert.equal(nearestKey(pic, 35, 5, 8, () => false), -1);
});

test('on the page, it is the spot the finger meant', () => {
  const spots = [box(10, 10, 12), box(60, 10, 12)].map((b, n) => ({ n, getBoundingClientRect: () => b })), board = { querySelectorAll: () => spots };
  assert.equal(spotUnder(board, { clientX: 52, clientY: 20 })?.n, 1);
  assert.equal(spotUnder(board, { clientX: 41, clientY: 20 }), null);
});
