import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { BEAT, PARTS, SCORE } from '../src/story/film-score.js';
import { band } from '../src/sound/band.js';
import { HALL, LENGTH, SHOTS } from '../src/story/film-shots.js';
import { openReel, paintCap, paintSet } from '../src/story/film-paint.js';
import { unpack } from '../src/room/room-paint.js';
import { SCULPTS } from '../src/caps/sculpts.js';

const raw = gunzipSync(readFileSync(new URL('../assets/film.bin', import.meta.url)));
const reel = openReel(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));

/** An audio context that makes no sound, and only wants to be asked sensible things. */
function silence() {
  const number = (v, what) => assert.ok(Number.isFinite(v), `${what} was given ${v}`);
  const param = () => new Proxy({ value: 0 }, { get: (o, k) => (k === 'value' ? o.value : (v, t) => { number(v, String(k)); number(t, String(k)); if (String(k).startsWith('exponential')) assert.ok(v > 0, 'an exponential ramp cannot reach 0'); }) });
  const node = () => { const params = {}; return new Proxy({}, { get: (o, k) => (k === 'connect' ? (to) => to : ['disconnect', 'start', 'stop'].includes(k) ? (...a) => a.forEach((v) => typeof v === 'number' && number(v, k)) : o[k] ?? (params[k] ??= param())), set: (o, k, v) => { o[k] = v; return true; } }); };
  const buffer = (c, n, rate) => { const all = Array.from({ length: c }, () => new Float32Array(Math.ceil(n))); return { sampleRate: rate, duration: n / rate, getChannelData: (i) => all[i] }; };
  return new Proxy({ currentTime: 0, sampleRate: 8000, createBuffer: buffer }, { get: (o, k) => o[k] ?? node });
}

test('the shots run from the first beat to the last, with nothing missing between them', () => {
  let at = 0;
  for (const s of SHOTS) {
    assert.equal(s.from, at, `${s.id} starts where the shot before it ends`);
    assert.ok(s.to > s.from, `${s.id} takes some time`);
    assert.equal(typeof s.draw, 'function');
    for (const t of s.warm ?? []) assert.ok(t >= 0 && t <= s.to - s.from, `${s.id} is only made ready for moments that are in it`);
    at = s.to;
  }
  assert.equal(LENGTH, at * BEAT);
  assert.ok(LENGTH > 60 && LENGTH < 100, `it is ${LENGTH.toFixed(0)} seconds long`);
});

test('the score is in time order, inside the film, and every note can be played', () => {
  let before = 0;
  const ctx = silence(), players = band({ ctx, out: ctx.createGain(), hiss: ctx.createBuffer(1, 2000, 8000), beat: BEAT }, ({ at }) => assert.ok(at === undefined || at >= 0));
  for (const n of SCORE) {
    assert.ok(n.at >= before && n.at * BEAT < LENGTH, `a ${n.play} at beat ${n.at}`);
    assert.ok(players.instruments.includes(n.play), `somebody plays the ${n.play}`);
    players.play(n, n.at * BEAT);
    before = n.at;
  }
});

test('the parts it is recorded in add up to the whole score', () => {
  assert.deepEqual(PARTS.flatMap((p) => p.notes), SCORE);
  for (const p of PARTS) for (const n of p.notes) assert.ok(n.at * BEAT >= p.from - 1e-9);
});

test('the sounds that matter land with the picture', () => {
  const beats = (id) => { const { from } = SHOTS.find((s) => s.id === id); return (t) => from + t / BEAT; }, near = (at, plays) => SCORE.some((n) => plays.includes(n.play) && Math.abs(n.at - at) < 0.13);
  for (const b of [15, 17, 23, 24.5, 26]) assert.ok(near(b, ['thock', 'kick']), `the cap changes on a hit at beat ${b}`);
  assert.ok(near(beats('press')(2.5), ['thock', 'boom', 'thud']), 'Enter goes down with a sound');
  assert.ok(near(beats('seat')(5), ['thock', 'boom', 'thud']), 'the cap lands with a sound');
  assert.ok(near(beats('post')(0), ['shutter']), 'the flash comes with a shutter');
});

test('everybody at the meetup is drawn down to their shoes, and those are behind the table', () => {
  const file = gunzipSync(readFileSync(new URL('../assets/filmfolk.bin', import.meta.url))), folk = unpack(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
  for (const mood of ['watch', 'aside', 'cheer', 'smile', 'photo', 'wow', 'clapA', 'clapB', 'point']) {
    const s = folk.sprites[mood], last = [...s.mat.subarray((s.h - 1) * s.w)].filter(Boolean).map((m) => folk.mats[m].split(':')[0]);
    assert.ok(last.length && last.every((m) => m === 'shoe'), `${mood} ends in shoes, not in ${last}`);
    assert.ok(HALL.rows[0] - HALL.from[1] + s.y + s.h >= HALL.table, `${mood} stops above the table`);
  }
});

test('film.bin holds the sets, frames and caps that the shots use', () => {
  assert.deepEqual(Object.keys(reel.sets).sort(), ['bench', 'enter', 'esc', 'grail', 'hall', 'parcel']);
  const frames = { enter: ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6'], esc: ['seated', 'cap'], parcel: ['shut', 'o1', 'o2', 'o3', 'o4', 'open'] };
  for (const [set, names] of Object.entries(frames)) for (const n of names) assert.ok(reel.sets[set].frames[n], `${set} has ${n}`);
  const { caps } = reel, many = (name, n) => Array.from({ length: n }, (_, i) => `${name}${i}`), all = ['hero', 'owl', 'post', ...many('pour', 3), ...many('reveal', 4), ...many('lost', 9), ...many('parade', 12), ...many('seated', 12)];
  for (const id of all) assert.ok(caps[id]?.views.length > 0, `${id} is there`);
  assert.equal(caps.hero.views.length, 34);
  for (const id of all) assert.ok(SCULPTS[caps[id].id], `${caps[id].id} is a sculpt in the game`);
  // Only two caps come back: the one everybody wants is the first one you lose, and the one you win stays with you.
  assert.equal(caps.post.id, caps.lost0.id);
  assert.equal(caps.hero.id, caps.seated0.id);
  const once = all.filter((id) => id !== 'post' && id !== 'seated0').map((id) => caps[id].id);
  assert.equal(new Set(once).size, once.length, 'no other cap is in the film twice');
});

test('a set gets brighter with its lights, and only the part that is asked for is painted', () => {
  const s = reel.sets.bench, sum = (a) => a.reduce((q, v, i) => (i % 4 === 3 ? q : q + v), 0), paint = (lights, more) => paintSet(s.first, lights, new Uint8ClampedArray(s.w * s.h * 4), more);
  const dark = paint({ moon: [0.5, '#8fb0ff'] }), lit = paint({ moon: [0.5, '#8fb0ff'], lamp: [1, '#ffc27a'] });
  assert.ok(sum(lit) > sum(dark) * 1.5);
  const part = paint({ lamp: [1, '#ffc27a'] }, { see: [100, 100, 200, 180] });
  for (let y = 0; y < s.h; y += 7) for (let x = 0; x < s.w; x += 7) if (x < 100 || x >= 200 || y < 100 || y >= 180) assert.equal(part[(y * s.w + x) * 4 + 3], 0);
  assert.ok(sum(part) > 0);
});

test('a cap is poured from the bottom up', () => {
  const cap = reel.caps.pour0, count = (full) => { const o = paintCap(cap, 2, new Uint8ClampedArray(cap.size ** 2 * 4), { full }); let n = 0; for (let k = 3; k < o.length; k += 4) n += o[k] > 0; return n; };
  const levels = [0.1, 0.4, 0.7, 1].map(count);
  for (let i = 1; i < levels.length; i++) assert.ok(levels[i] > levels[i - 1], `${levels}`);
});
