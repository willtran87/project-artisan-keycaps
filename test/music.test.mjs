import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { band } from '../src/sound/band.js';
import { TUNES, keyOf, partsOf } from '../src/sound/tunes.js';
import { GENRES, genreOf } from '../src/sound/genres.js';
import { RULES } from '../src/season/season.js';

/** Every tune of every genre, with a name to know it by. */
const ALL = GENRES.flatMap((g) => Object.entries(g.tunes()).map(([id, t]) => [`${g.id} ${id}`, t]));

/** An audio context that makes no sound, and only checks what it is asked to do. */
function silence() {
  const fine = (what, ...values) => { for (const v of values) assert.ok(Number.isFinite(v), `${what} was given ${v}`); };
  const param = () => new Proxy({ value: 0 }, { get: (o, k) => (k === 'value' ? o.value : (...a) => { fine(String(k), ...a); if (String(k).startsWith('exponential')) assert.ok(a[0] > 0, 'an exponential ramp cannot reach 0'); }) });
  const node = () => { const o = {}; return new Proxy(o, { get: (_, k) => (k === 'connect' ? (to) => to : ['start', 'stop', 'disconnect'].includes(k) ? (...a) => fine(String(k), ...a.filter((v) => typeof v === 'number')) : (o[k] ??= param())) }); };
  const createBuffer = (c, n) => { const all = Array.from({ length: c }, () => new Float32Array(Math.ceil(n))); return { getChannelData: (i) => all[i] }; };
  return new Proxy({ currentTime: 0, sampleRate: 8000, createBuffer }, { get: (o, k) => o[k] ?? node });
}

test('every screen has a tune, and every tune has a screen', () => {
  const play = readFileSync(new URL('../src/play.js', import.meta.url), 'utf8'), named = play.match(/const id = \{(.*?)\}\[screen\]/)[1];
  const views = play.match(/const views = \{(.*?)\};/)[1].match(/\w+(?=:)/g), over = ['won', 'closing'];
  const wanted = new Set([...views.filter((v) => v !== 'over'), 'story', 'title', ...over]);
  assert.deepEqual([...wanted].sort(), Object.keys(TUNES).sort());
  for (const id of ['title', 'drops', ...over]) assert.ok(named.includes(`'${id}'`), `play.js asks for ${id}`);
});

test('every genre has a tune for every screen, and no two tunes have the same name', () => {
  for (const g of GENRES) {
    assert.deepEqual(Object.keys(g.tunes()).sort(), Object.keys(TUNES).sort(), g.name);
    assert.equal(g.tunes(), g.tunes(), 'they are written out once');
    assert.ok(g.name && g.about);
  }
  assert.equal(new Set(ALL.map(([, t]) => t.name)).size, ALL.length);
  assert.equal(new Set(GENRES.map((g) => g.id)).size, GENRES.length);
});

test('the genre that is saved is found again, and anything else is the first one', () => {
  for (const g of GENRES) assert.equal(genreOf(g.id), g);
  for (const odd of [null, undefined, '', 'polka']) assert.equal(genreOf(odd), GENRES[0]);
  assert.equal(GENRES[0].tunes(), TUNES);
});

test('every bar of a melody is four beats long', () => {
  let bars = 0;
  for (const f of readdirSync(new URL('../src/sound', import.meta.url)).filter((n) => /^tunes.*\.js$/.test(n))) {
    for (const [, words] of readFileSync(new URL(`../src/sound/${f}`, import.meta.url), 'utf8').matchAll(/['`]([^'`\n]*\|[^'`\n]*)['`]/g)) {
      for (const bar of words.split('|').map((b) => b.trim())) {
        if (!bar || bar.includes('$')) continue;
        assert.equal(bar.split(/\s+/).reduce((sum, w) => sum + Number(w.split(':')[1] ?? 1), 0), 8, `${f}: ${bar}`);
        bars++;
      }
    }
  }
  assert.ok(bars > 800, `${bars} bars were read`);
});

test('a tune is in time order, goes round without a gap, and the band can play all of it in the lowest key and the highest', () => {
  const ctx = silence(), keys = Array.from({ length: RULES.weeks }, (_, i) => keyOf(i + 1));
  for (const [id, t] of ALL) {
    assert.equal(t.long, t.bars * 4);
    assert.equal(t.long % 8, 0, `${id} is made of whole parts`);
    for (const shift of [Math.min(...keys), Math.max(...keys)]) {
      const players = band({ ctx, out: ctx.createGain(), hiss: ctx.createBuffer(1, 2000), beat: t.beat, shift }, ({ at }) => assert.ok(at >= 0));
      let before = 0;
      for (const n of t.notes) {
        assert.ok(n.at >= before && n.at < t.long, `${id}: a ${n.play} at beat ${n.at}`);
        assert.ok(players.instruments.includes(n.play), `somebody plays the ${n.play}`);
        assert.ok(n.gain > 0 && (n.note === undefined || Number.isFinite(n.note)), `${id}: a ${n.play} at beat ${n.at}`);
        players.play(n, n.at * t.beat);
        before = n.at;
      }
    }
  }
});

test('the parts a tune is recorded in add up to all of it', () => {
  for (const [id, t] of ALL) {
    const parts = partsOf(t);
    assert.deepEqual(parts.flatMap((p) => p.notes), t.notes, id);
    for (const p of parts) for (const n of p.notes) assert.ok(n.at * t.beat >= p.from - 1e-9);
  }
});

test('a long melody note is never a semitone above a note of its chord, except for the root and the minor third', () => {
  const bar = (n) => Math.floor(n.at / 4 + 0.01);
  const LOW = ['low', 'bass', 'upright', 'slap', 'sub', 'tri'], CHORDS = ['keys', 'pad', 'grand', 'glass', 'brass', 'stab', 'arp', 'beep'], MELODY = ['box', 'lead', 'pluck', 'grand', 'vibes', 'reed', 'glass', 'brass', 'saw', 'pulse'];
  for (const [id, t] of ALL) {
    const lofi = id.startsWith('lofi'), low = t.notes.filter((n) => LOW.includes(n.play)), under = t.notes.filter((n) => (lofi ? ['keys'] : CHORDS).includes(n.play) && n.note < 66);
    for (const m of t.notes.filter((n) => MELODY.includes(n.play) && (lofi ? n.long > 1.3 : n.note >= 66 && n.long * t.beat > 0.7))) {
      const root = low.find((n) => bar(n) === bar(m))?.note, over = (m.note - root + 120) % 12;       // a bass line starts on the root, wherever it walks after that
      if (!Number.isFinite(root) || [0, 3].includes(over)) continue;
      assert.ok(!under.some((n) => bar(n) === bar(m) && (m.note - n.note + 120) % 12 === 1), `${id}, bar ${bar(m)}`);
    }
  }
});

test('no two weeks in a row are in the same key', () => {
  const keys = Array.from({ length: RULES.weeks }, (_, i) => keyOf(i + 1));
  assert.equal(new Set(keys).size, keys.length);
});
