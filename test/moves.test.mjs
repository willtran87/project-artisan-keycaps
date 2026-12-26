import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { MOVES, TICK, effects, isRound, lasts, pastime, poseAt, sequence } from '../src/room/moves.js';
import { EFFECTS } from '../src/room/room-fx.js';
import { unpack } from '../src/room/room-paint.js';

const every = Object.entries(MOVES).flatMap(([name, m]) => [m].flat().map((move) => ({ name, move })));
const open = (file) => unpack(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url));

test('every pose a move asks for has been drawn, from the desk and facing you', () => {
  const room = open(read('assets/room.bin')), you = open(gunzipSync(read('assets/you.bin')));
  assert.deepEqual(you.mats, room.mats, 'baked at different times: run npm run room');
  for (const { name, move } of every) for (const from of ['idle', 'hello']) for (const { name: pose, ticks } of [...sequence(move, from), { name: move.still, ticks: 1 }]) {
    assert.ok(pose === 'typeA' || you.sprites[pose], `${name} needs ${pose}`);
    assert.ok(ticks > 0, `${name} holds ${pose} for ${ticks}`);
  }
  for (const p of Object.values(you.sprites)) assert.ok(p.head && p.face && p.hands.length === 2 && p.x >= 0 && p.y >= 0 && p.x + p.w <= room.w && p.y + p.h <= room.h, p.name);
});

test('every effect exists, and goes with poses the move holds', () => {
  for (const { name, move } of every) {
    const poses = new Set(sequence(move, 'idle').map((p) => p.name)), shown = new Set([...poses].flatMap((p) => effects(move, p)));
    for (const [fx, on] of Object.entries(move.fx ?? {})) {
      assert.ok(EFFECTS[fx] && shown.has(fx), `${name}: ${fx}`);
      for (const p of on.split(' ')) assert.ok(poses.has(p), `${name} never holds ${p}`);
    }
  }
});

test('the game only asks for moves there are', () => {
  let asked = 0;
  for (const file of readdirSync(new URL('../src', import.meta.url), { recursive: true }).filter((f) => f.endsWith('.js')).map((f) => f.replaceAll('\\', '/'))) for (const [, call] of read(`src/${file}`).toString().matchAll(/\breact\(([^,()]*(?:\([^)]*\)[^,()]*)*)/g)) {
    for (const [, name] of call.replace(/^[^?]*\?(?=\s*')/, '').matchAll(/'(\w+)'/g)) { asked++; assert.ok(MOVES[name], `${file} asks for ${name}`); }
  }
  assert.ok(asked > 20);
});

test('the player turns round once, and is back at the desk at the end', () => {
  const names = (move, from) => sequence(move, from).map((p) => p.name);
  assert.ok(names(MOVES.wave, 'idle').join(' ').startsWith('turn1 turn2 turn3 hello'));
  assert.equal(names(MOVES.wave, 'hello')[0], 'hello');
  assert.ok(names(MOVES.type, 'cheerB').join(' ').startsWith('turn3 turn2 turn1 typeA'));
  assert.equal(names(MOVES.type, 'idle')[0], 'typeA');
  for (const { name, move } of every) assert.ok(!isRound(names(move, 'idle').at(-1)), name);
});

test('a move plays through its poses in time, then stops', () => {
  const list = sequence(MOVES.look, 'idle'), all = lasts(list);
  assert.equal(poseAt(list, 0), 'look');
  assert.equal(poseAt(list, 5 * TICK), 'peer');
  assert.equal(poseAt(list, all - 1), 'look');
  assert.equal(poseAt(list, all + 1), null);
  for (const { name, move } of every) assert.ok(lasts(sequence(move, 'idle')) < 7000, `${name} goes on too long`);
});

test('with your keyboard in their hands, the player goes on showing it until you put it down', () => {
  assert.equal(MOVES.hold.then, 'show');
  assert.equal(MOVES.show.then, 'show');
  for (const { name, move } of every) if (move.then) assert.ok(MOVES[move.then], name);
  const held = (name) => sequence(MOVES[name], 'idle').map((p) => p.name);
  assert.ok(held('show').every((p) => /^board/.test(p)), 'it is never back on the desk in between');
  assert.equal(held('putDown').at(-1), 'idle');
});

test('left alone, the player finds something to do that suits the moment', () => {
  const seen = (about) => new Set(Array.from({ length: 400 }, (_, i) => pastime(about, 'breathe', () => (i + 0.5) / 400)));
  for (const name of [...seen({ time: 0.95, caps: 3, title: true, worried: true, ping: true }), ...seen({})]) assert.ok(MOVES[name], name);
  assert.equal(pastime({}, 'sip'), 'breathe');
  assert.ok(seen({ time: 0.95 }).has('doze') && !seen({ time: 0.2 }).has('doze'));
  assert.ok(seen({ worried: true }).has('nerves') && !seen({}).has('nerves'));
  assert.ok(seen({ title: true }).has('wave') && !seen({}).has('wave'));
  assert.ok(seen({ caps: 1 }).has('admire') && !seen({}).has('admire'));
});
