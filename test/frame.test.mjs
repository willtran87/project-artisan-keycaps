import test from 'node:test';
import assert from 'node:assert/strict';
import { SHAPES, place } from '../src/ui/frame.js';

test('the stage fits inside every window, in the middle, so nothing has to scroll', () => {
  for (let w = 280; w <= 3840; w += 40) for (let h = 280; h <= 2160; h += 40) for (const dpr of [1, 1.25, 1.5, 2, 3]) {
    const p = place(w, h, dpr), used = [p.w * p.scale, p.h * p.scale], at = `${p.shape} in ${w}x${h}`;
    assert.ok(used[0] <= w + 0.01 && used[1] <= h + 0.01, `${at} is too big`);
    assert.ok(p.left >= 0 && p.top >= 0, `${at} starts outside the window`);
    assert.ok(Math.abs(w - used[0] - p.left * 2) <= 2 && Math.abs(h - used[1] - p.top * 2) <= 2, `${at} is off centre`);
    assert.ok(used[0] > w * 0.96 || used[1] > h * 0.96, `${at} wastes space`);
  }
});

test('computers get the wide stage and upright phones the tall one', () => {
  for (const [w, h] of [[1920, 945], [1440, 789], [1366, 650], [1280, 720], [2560, 1300], [1024, 700]]) assert.equal(place(w, h).shape, 'wide', `${w}x${h}`);
  for (const [w, h] of [[375, 553], [390, 664], [412, 750], [768, 954], [700, 1500]]) assert.equal(place(w, h).shape, 'tall', `${w}x${h}`);
  assert.equal(SHAPES.wide.w / SHAPES.wide.h, 16 / 9);
  // A phone on its side is too short to read the wide stage, but not to watch the film on it.
  for (const [w, h] of [[844, 390], [667, 375], [915, 412]]) { assert.equal(place(w, h).shape, 'tall', `${w}x${h}`); assert.equal(place(w, h, 1, 0).shape, 'wide', `the film in ${w}x${h}`); }
  assert.equal(place(390, 844, 1, 0).shape, 'tall');
});
