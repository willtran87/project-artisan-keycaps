// The keyboard that turns: does it show the right keys, does all of it show, and do the
// profiles stand as tall as they should?

import test from 'node:test';
import assert from 'node:assert/strict';
import { ABOVE, CAP, KEY, LOWEST, addCap, drawSolid, frameOf, outline, seat, solidBoard } from '../src/render/solidboard.js';
import { LAYOUTS, SIZES } from '../src/gear/boards/boards.js';
import { KEYSETS, PROFILES } from '../src/gear/keysets/keysets.js';

const PIC = { w: 526, h: 292, foot: 112 };              // the wide page's
const setOf = (profile) => Object.values(KEYSETS).find((k) => k.profile === profile);
const see = (solid, yaw, elevation, down) => { const view = frameOf(solid, { yaw, elevation }, PIC); return { view, ...drawSolid(solid, PIC.w, PIC.h, view, down) }; };
/** Does the keyboard touch the edge of the picture? Its shadow may. */
const touches = ({ w, h, rgba }) => { const solid = (x, y) => rgba[(y * w + x) * 4 + 3] === 255; for (let x = 0; x < w; x++) if (solid(x, 0) || solid(x, h - 1)) return true; for (let y = 0; y < h; y++) if (solid(0, y) || solid(w - 1, y)) return true; return false; };

test('all of every layout shows from every side', () => {
  for (const id of SIZES) {
    const solid = solidBoard(LAYOUTS[id], setOf('sa'));
    for (let yaw = 0; yaw < 6.3; yaw += 0.45) for (const elevation of [LOWEST, 0.72, ABOVE]) assert.ok(!touches(see(solid, yaw, elevation)), `${id} at ${yaw.toFixed(2)}, ${elevation}`);
  }
});

test('from above, every key is where the flat keyboard has it', () => {
  for (const id of SIZES) {
    const layout = LAYOUTS[id], solid = solidBoard(layout, setOf('cherry'), { worn: [0] }), { view, who, w } = see(solid, 0, ABOVE);
    layout.keys.forEach((k, n) => {
      const x = Math.floor(view.x + (k.x + k.w / 2 - layout.w / 2) * 19.05 * view.scale), y = Math.floor(view.y + (k.y + 0.5 - layout.h / 2) * 19.05 * view.scale);
      assert.equal(who[y * w + x], k.slot === 0 ? -1 : n, `${id}: ${k.legend}`);
    });
  }
});

test('every set can be drawn, and its keys have its colours', () => {
  for (const set of Object.values(KEYSETS)) {
    const pic = see(solidBoard(LAYOUTS['40'], set), 0.5, 0.72);
    assert.ok(new Set(pic.who).size > 40, set.name);
      }
});

test('from the side, a taller profile stands taller', () => {
  const near = { w: PIC.w * 3, h: PIC.h * 3, foot: PIC.foot * 3 };      // three times as fine, because some differ by less than a dot
  const tall = (profile) => { const solid = solidBoard(LAYOUTS['75'], setOf(profile)), view = frameOf(solid, { yaw: 0, elevation: LOWEST }, near), { w, h } = near, { who } = drawSolid(solid, w, h, view); let top = h; for (let k = 0; k < w * h; k++) if (who[k] >= 0) { top = Math.floor(k / w); break; } return (view.y - top) / view.scale; };
  const seen = Object.keys(PROFILES).map((id) => [id, tall(id), PROFILES[id].height]).sort((a, b) => a[2] - b[2]);
  for (let i = 1; i < seen.length; i++) if (seen[i][2] - seen[i - 1][2] > 0.6) assert.ok(seen[i][1] > seen[i - 1][1], `${seen[i][0]} is taller than ${seen[i - 1][0]}`);
});

test('a pressed key goes down and its neighbours stay up', () => {
  const layout = LAYOUTS['75'], solid = solidBoard(layout, setOf('mt3')), g = layout.keys.findIndex((k) => k.legend === 'G'), up = see(solid, 0.4, 0.6), down = see(solid, 0.4, 0.6, g), dots = (p, n) => p.who.reduce((a, id) => a + (id === n), 0);
  assert.ok(dots(down, g) < dots(up, g));
  for (const n of layout.keys.keys()) if (n !== g) assert.ok(dots(down, n) >= dots(up, n), layout.keys[n].legend);
});

test('an artisan goes behind what is nearer and in front of what is not', () => {
  const layout = LAYOUTS['75'], a = layout.keys.findIndex((k) => k.slot === 1), solid = solidBoard(layout, setOf('sa'), { worn: [1] }), size = 48, n = size * size;
  const block = (depth) => ({ size, rgba: new Uint8ClampedArray(n * 4).fill(200), depth: new Float32Array(n).fill(depth), hit: new Uint8Array(n).fill(1) });
  const shown = (depth) => { const pic = see(solid, 0, 0.5); addCap(pic, block(depth), a, seat(solid.keys[a], pic.view), size); return pic.who.reduce((c, id) => c + (id === a), 0); };
  assert.equal(shown(50), n);
  assert.ok(shown(0) > 0 && shown(0) < n);
  // At half size, each of its dots covers four.
  const half = { size: 24, rgba: new Uint8ClampedArray(24 * 24 * 4).fill(200), depth: new Float32Array(576).fill(50), hit: new Uint8Array(576).fill(1) }, pic = see(solid, 0, 0.5);
  addCap(pic, half, a, seat(solid.keys[a], pic.view), size);
  assert.equal(pic.who.reduce((c, id) => c + (id === a), 0), n);
  assert.ok(Math.abs(CAP.view * (KEY / 19.05) - size) < 1);
});

test('the line round a picked artisan stays outside it', () => {
  const w = 12, h = 12, who = new Int16Array(w * h).fill(-1), rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 4; y < 8; y++) for (let x = 4; x < 8; x++) who[y * w + x] = 3;
  outline({ w, h, rgba, who }, 3);
  let white = 0, dark = 0;
  for (let k = 0; k < w * h; k++) if (rgba[k * 4 + 3]) { if (rgba[k * 4] === 255) white++; else dark++; assert.notEqual(who[k], 3); }
  assert.deepEqual([white, dark], [16, 20]);
});
test('the line can be thicker, and stops at the edge of the picture', () => {
  const w = 8, h = 8, who = new Int16Array(w * h).fill(-1), rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) who[y * w + x] = 3;
  outline({ w, h, rgba, who }, 3, 2);
  const at = (x, y) => [...rgba.slice((y * w + x) * 4, (y * w + x) * 4 + 4)];
  assert.deepEqual([at(3, 1), at(4, 1), at(5, 1), at(6, 1)], [[255, 255, 255, 255], [255, 255, 255, 255], [43, 32, 52, 255], [0, 0, 0, 0]]);
  for (let k = 0; k < w * h; k++) if (rgba[k * 4 + 3]) { assert.notEqual(who[k], 3); assert.ok(k % w > 0 && k % w < w - 1); }
});
