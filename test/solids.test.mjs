// The things in your collection that you can turn: switches, cases, and going nearer to any of them.

import test from 'node:test';
import assert from 'node:assert/strict';
import { drawFacets, drawHalved, fitOf } from '../src/render/facets.js';
import { SWITCHES } from '../src/gear/switches/switches.js';
import { CASES } from '../src/gear/cases.js';
import { bodyOf, solidSwitch } from '../src/render/solidswitch.js';
import { solidCase } from '../src/render/solidcase.js';
import { closer } from '../src/ui/closer.js';

const { PI } = Math, ROUND = [0.4, 1.9, 3.5, 5.2].flatMap((yaw) => [1.5, 0.7, -0.5, -1.4].map((elevation) => ({ yaw, elevation })));
/** What you see of it from there, and whether that is a whole thing in the middle of the picture. */
function see(solid, at, down, size = { w: 90, h: 64 }) {
  const f = fitOf(solid, at, size), pic = drawFacets(solid, size.w, size.h, { ...at, scale: f.scale, x: size.w / 2 - f.x * f.scale, y: size.h / 2 + f.y * f.scale }, down);
  let filled = 0, rim = 0;
  for (let i = 0; i < pic.depth.length; i++) if (pic.depth[i] > -1e8) { const x = i % size.w, y = (i / size.w) | 0; filled++; rim += !x || !y || x === size.w - 1 || y === size.h - 1; }
  return { ...pic, filled, rim };
}
const whole = (solid, name) => ROUND.forEach((at) => {
  const { filled, rim } = see(solid, at);
  assert.equal(rim, 0, `${name} runs off the picture at ${at.yaw}, ${at.elevation}`);
  assert.ok(filled > 90 * 64 * 0.04, `${name} is hardly there at ${at.yaw}, ${at.elevation}: ${filled}`);
});

test('every switch can be built, and every kind of body is whole from all sides', () => {
  const seen = new Set();
  for (const [id, s] of Object.entries(SWITCHES)) {
    const solid = solidSwitch(s), kind = `${bodyOf(s).body} ${solid.count}`;
    assert.ok(solid.count > 20 && solid.keys.length === 1 && solid.travel > 0, id);
    assert.ok([...solid.low, ...solid.high].every(Number.isFinite), id);
    if (seen.has(kind)) continue;
    seen.add(kind);
    whole(solid, id);
  }
  assert.deepEqual([...new Set([...seen].map((k) => k.split(' ')[0]))].sort(), ['alps', 'choc', 'dome', 'low', 'mx', 'old', 'spring']);
});

test('a switch goes down when you press it, and only its stem does', () => {
  const at = { yaw: 0.4, elevation: 0.5 };
  for (const id of ['oilking', ...Object.keys(SWITCHES).slice(0, 60)].filter((id) => SWITCHES[id])) {
    const solid = solidSwitch(SWITCHES[id]), up = see(solid, at), down = see(solid, at, 0), top = ({ depth }) => depth.findIndex((d) => d > -1e8) / 90 | 0;
    assert.ok(up.who.includes(0), `${id} has nothing to press`);
    assert.ok(top(down) > top(up), `${id} stays up`);
  }
});

test('with dots twice the size, for a slow computer, it stays where it is', () => {
  const solid = solidCase(CASES.zomometal), at = { yaw: 0.4, elevation: 0.7 }, w = 91, h = 65, f = fitOf(solid, at, { w, h }), view = { ...at, scale: f.scale, x: w / 2 - f.x * f.scale, y: h / 2 + f.y * f.scale };
  const [one, two] = [drawFacets, drawHalved].map((draw) => draw(solid, w, h, view)), there = ({ rgba }) => Array.from({ length: w * h }, (_, i) => rgba[i * 4 + 3] > 128), [a, b] = [there(one), there(two)];
  assert.equal(two.rgba.length, one.rgba.length);
  assert.ok(a.filter((v, i) => v !== b[i]).length < a.filter(Boolean).length * 0.06);
});

test('every case is whole from all sides', () => {
  for (const [id, box] of Object.entries(CASES)) whole(solidCase(box), id);
});

/** A stage with nothing on it, in a page that is shown at half its size. */
function stage() {
  const on = {}, told = [], near = [], it = { near: (...a) => near.push(a), letgo: () => told.push('letgo') };
  const el = { addEventListener: (type, fn) => { on[type] = fn; }, getBoundingClientRect: () => ({ left: 100, top: 50, width: 500, height: 200 }) };
  const move = closer(el, it, { wide: 1000, tall: 400, onnear: (n) => told.push(n) });
  const send = (type, more) => { let stopped = false; on[type]({ preventDefault() {}, stopPropagation() { stopped = true; }, target: { closest: () => null }, pointerType: 'touch', ...more }); return stopped; };
  return { move, send, near, told };
}

test('a wheel goes nearer to what is under the pointer, and never past the edge', () => {
  const { move, send, near, told } = stage();
  send('wheel', { deltaY: -100, deltaMode: 0, clientX: 475, clientY: 150 });                  // right of the middle, by 250 stage pixels
  const [n, x, y] = near.at(-1);
  assert.ok(n > 1.1 && n < 1.5);
  assert.ok(Math.abs(250 - (250 * n + x)) < 1e-6, 'what was under the pointer has moved');
  assert.equal(Math.round(y), 0);
  for (let i = 0; i < 20; i++) move.go(true);
  assert.equal(near.at(-1)[0], 3);
  for (let i = 0; i < 30; i++) { send('wheel', { deltaY: -100, deltaMode: 0, clientX: 600, clientY: 250 }); send('wheel', { deltaY: 90, deltaMode: 0, clientX: 100, clientY: 50 }); }
  for (const [m, px, py] of near) assert.ok(Math.abs(px) <= ((m - 1) * 1000) / 2 + 1e-6 && Math.abs(py) <= ((m - 1) * 400) / 2 + 1e-6);
  for (let i = 0; i < 20; i++) move.go(false);
  assert.deepEqual(near.at(-1).map(Math.abs), [1, 0, 0]);
  assert.equal(told.at(-1), 1);
});

test('two fingers go nearer without turning it, and one finger only turns it', () => {
  const { send, near, told } = stage(), at = (pointerId, clientX, clientY = 150) => ({ pointerId, clientX, clientY });
  assert.equal(send('pointerdown', at(1, 300)), false);
  assert.equal(send('pointermove', at(1, 310)), false);
  assert.equal(near.length, 0);
  assert.equal(send('pointerdown', at(2, 390)), true);
  assert.deepEqual(told, ['letgo']);
  assert.equal(send('pointermove', at(2, 470)), true);
  assert.equal(near.at(-1)[0], 2);                       // twice as far apart
  assert.equal(send('pointerup', at(2, 470)), true);
  assert.equal(send('pointermove', at(1, 200)), true);   // the finger that is left does nothing until it has been lifted
  assert.equal(near.length, 1);
  assert.equal(send('pointerup', at(1, 200)), true);
  assert.equal(send('pointerdown', at(1, 300)), false);
});
