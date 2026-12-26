// What people say about your board when you show it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { BOOK, KINDS_OF, ONLOOKERS, commentary, crowdOf, filled, hear, kindOf, read, remember, sights } from '../src/meetup/talk/onlookers.js';
import { REGULARS as FORUM, LOCALS } from '../src/season/community.js';
import { KINDS } from '../src/meetup/talk/chats-guests.js';
import { KITS } from '../src/season/kits.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { MATS } from '../src/gear/mats/deskmats.js';
import { SWITCHES } from '../src/gear/switches/switches.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { SCULPTS } from '../src/caps/sculpts.js';
import { colorwayOf } from '../src/caps/caps.js';
import { dice } from '../src/season/chance.js';

const LIT = ['keyset', 'kept', 'desk', 'wasd', 'arrows', 'frow', 'nav', 'macros', 'big', 'rest', 'esc'], all = Object.entries(BOOK).flatMap(([book, lists]) => Object.entries(lists).map(([name, lines]) => ({ book, name, lines })));

/** A season at its next meetup, with whatever `d` comes up with on the table. */
function dressed(S, d, caps) {
  S.phase = 'meetup';
  const some = (o) => d.pick(Object.keys(o));
  if (d.odds(0.6)) { const id = some(REALS), b = REALS[id]; if (!S.owned.some((g) => g.id === id)) S.owned.push({ id, colour: b.colours[0].name, switch: some(SWITCHES), value: 100 }); S.layout = id; S.board = Array(G.scoreBoard({ ...S, board: [] }).zones.reduce((m, z) => Math.max(m, ...z.slots), 0) + 1).fill(null); }
  if (d.odds(0.6)) { const id = some(MATS); if (!S.owned.some((g) => g.id === id)) S.owned.push({ id, value: 20 }); S.mat = id; } else if (d.odds(0.2)) S.mat = null;
  if (d.odds(0.7)) { const uid = S.nextId++; S.keysets.push({ uid, id: some(KEYSETS) }); S.worn = uid; }
  const list = Object.keys(SCULPTS).filter((id) => colorwayOf({ sculpt: id, cw: { real: 0 } })), first = caps ? 0 : S.caps.length;
  for (let i = first; i < (caps ?? d.int(0, 16)); i++) S.caps.push({ uid: S.nextId++, sculpt: d.pick(list), cw: { real: 0 }, name: `Cap ${i}`, colour: d.pick(['Neutral', 'Red', 'Green', 'Blue', 'Pink']), edition: d.pick([25, 25, 10, 3, 1]), retail: 60, value: d.int(30, 500), presence: 20, tier: 'solid', hype: d.pick(['', '', 'Hyped', 'Unloved']), week: S.week, raffle: d.odds(0.4) });
  S.board.fill(null);
  S.caps.slice(-16).forEach((c, i) => { S.board[i] = c.uid; });
  G.arrange(S);
  const { flex } = G.scoreBoard(S), target = G.target(S);
  S.result = { flex, target, passed: flex >= target, told: true };
  return S;
}

test('the lines can be read, are short enough, and are all different', () => {
  const seen = new Map();
  for (const { book, name, lines } of all) {
    assert.ok(lines.length >= (/ and |:/.test(name) || book === 'regulars' || book === 'visitors' ? 1 : 2), `${book}/${name} has only ${lines.length}`);
    for (const { parts, id } of lines) for (const part of parts) {
      assert.ok(part && part.length <= ONLOOKERS.long, part);
      assert.ok(!/\.\.\.$|[“”‘’…—]/.test(part), part);
      if (parts.length === 1) { assert.ok(!seen.has(part), `twice: ${part}`); seen.set(part, id); }
      for (const [, what] of part.matchAll(/\{(\w+)\}/g)) assert.ok(['cap', 'sculpt', 'maker', 'colour', 'key', 'zone', 'set', 'about', 'designer', 'year', 'mat', 'shows', 'switch', 'sound', 'board', 'note', 'hue', 'kg', 'case', 'was', 'n', 'at', 'friend'].includes(what), part);
    }
  }
  assert.ok(seen.size > 750, `${seen.size} lines`);
});

test('every list can be used', () => {
  const src = Object.keys(BOOK.seen).concat(Object.keys(BOOK.themes));
  for (const name of [...Object.keys(BOOK.regulars), ...Object.keys(BOOK.visitors)]) { const [who, list] = name.split(': '); assert.ok([...FORUM, ...LOCALS, ...Object.keys(KINDS), 'hhkb_henrik', 'shift_shirley', 'plateless_petra', 'keywell_kofi'].includes(who), who); if (list) assert.ok(src.includes(list), name); }
  for (const kind of Object.keys(KINDS)) assert.ok(BOOK.visitors[kind], `${kind} has nothing to say`);
  for (const kind of Object.keys(KINDS_OF)) assert.ok(BOOK.themes[kind], kind);
  for (const name of Object.keys(BOOK.themes)) for (const kind of name.split(' and ')) assert.ok(KINDS_OF[kind], name);
});

test('a line is only said when there is something to fill in', () => {
  assert.equal(filled('{cap} on {key}.', { cap: 'Milk', key: 'W' }), 'Milk on W.');
  assert.equal(filled('{cap} on {key}.', { cap: 'Milk', key: null }), null);
  assert.equal(filled('{colour}, {colour}. {n} of them.', { colour: 'red', n: 'two' }), 'Red, red. Two of them.');
  assert.deepEqual(read('# a\none | two\n').a[0].parts, ['one', 'two']);
  assert.equal(kindOf('Trash Panda v2'), null);
  assert.equal(kindOf('Bongo Cat v2'), 'cat');
  assert.equal(kindOf('Catacomb'), null);
});

test('what they say is so, whatever is on the table', () => {
  const d = dice(5), used = new Set();
  let crowd = null;
  for (let i = 0; i < 90; i++) {
    const S = G.newSeason(900 + i);
    S.week = d.int(1, 8);
    dressed(S, d);
    const tags = new Map(sights(S).map((s) => [s.list, s])), n = S.board.filter(Boolean).length;
    assert.equal(tags.has('bare'), n === 0);
    assert.ok(!(tags.has('esc') && tags.has('esc empty')));
    assert.equal(tags.has('plain set'), !S.worn || !!KEYSETS[S.keysets.find((k) => k.uid === S.worn).id].plain);
    assert.equal(tags.has('no mat'), !S.mat);
    if (i % 15 === 0) crowd = crowdOf(S, KITS[0], 27, 14);
    const people = crowd, { zones, after } = commentary(S, { lit: LIT, people });
    assert.equal(people.length, 27);
    assert.ok(people.every((p) => p.look));
    assert.ok(after.length >= 8, `${after.length} remarks`);
    for (const [zone, r] of Object.entries(zones)) { assert.ok(LIT.includes(zone)); assert.equal(r.parts.length, 1); assert.ok(r.parts[0].length <= ONLOOKERS.quick); }
    const ids = [...Object.values(zones), ...after].map((r) => { used.add(r.list); for (const p of r.parts) assert.ok(!/[{}]|undefined|null/.test(p), p); return r.id; });
    assert.equal(new Set(ids).size, ids.length, 'the same line twice in one evening');
    assert.deepEqual(commentary(S, { lit: LIT, people }), { zones, after }, 'a reload changes what they say');
  }
  assert.ok(used.size > 120, `only ${used.size} kinds of remark came up`);
});

test('people notice what has changed', () => {
  const S = dressed(G.newSeason(31), dice(3), 6), lists = () => sights(S).map((s) => s.list);
  assert.ok(lists().includes('first time'));
  remember(S);
  assert.ok(lists().includes('first time'), 'tonight is not the last time');
  S.week++;
  assert.ok(lists().includes('same again'));
  const uid = S.nextId++;
  S.keysets.push({ uid, id: 'gmk-terminal-r2' in KEYSETS ? 'gmk-terminal-r2' : Object.keys(KEYSETS).find((id) => !KEYSETS[id].plain && !S.keysets.some((k) => k.id === id)) });
  S.worn = uid;
  assert.ok(lists().includes('new set') && !lists().includes('same again'));
  for (let i = 0; i < 9; i++) { S.week++; remember(S); }
  assert.ok(S.shown.length <= ONLOOKERS.shown);
});

test('it stays fresh over three seasons, on a loadout that changes slowly', () => {
  const heard = [], d = dice(8), left = [];
  for (let season = 1; season <= 3; season++) {
    const S = G.newSeason(season * 77), people = crowdOf(Object.assign(S, { phase: 'meetup' }), KITS[0], 27, 14);
    let again = 0, total = 0;
    Object.assign(S, { season });
    for (let week = 1; week <= 8; week++) {
      S.week = week;
      const { layout, mat, worn, board } = S;
      dressed(S, d, min(16, 1 + week * 2));
      if (![3, 6].includes(week)) { Object.assign(S, { layout, mat, worn }); if (S.board.length !== board.length) S.board = Array(board.length).fill(null); G.arrange(S); }
      const { zones, after } = commentary(S, { lit: LIT, people, heard });
      remember(S);
      for (const { id } of [...Object.values(zones), ...after]) { total++; if (heard.includes(id)) again++; hear(heard, id); }
    }
    left.push(again / total);
  }
  assert.ok(left[0] < 0.02 && left[1] < 0.08 && left[2] < 0.12, `heard before, by season: ${left.map((n) => n.toFixed(2))}`);
});
const { min } = Math;
