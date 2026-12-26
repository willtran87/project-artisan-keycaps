// What people say: that there is enough of it, that it fits, and that it stays what it was after a reload.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import * as W from '../src/meetup/talk/sayings.js';
import { LOCALS, REGULARS, chatter, threadFor } from '../src/season/community.js';
import { stops } from '../src/meetup/meetup.js';
import { FROM_AFAR } from '../src/meetup/regulars.js';
import { NEWS } from '../src/season/market.js';
import { LAYOUTS } from '../src/gear/boards/boards.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { SCULPTS } from '../src/caps/sculpts.js';
import { THREADS } from '../src/season/threads.js';
import { VENUES, venueOf } from '../src/meetup/hall/venues.js';
import { aboutCap, aboutTheirs, another, atTables, chatLines, fill, overheard, readingTime } from '../src/meetup/talk/talk.js';
import { dice } from '../src/season/chance.js';

/** A season that has just got to a meetup. */
function meetup(seed, week) {
  const S = G.newSeason(seed);
  G.openBag(S);
  while (S.week < week) { S.phase = 'meetup'; G.nextWeek(S); }
  S.phase = 'market';
  G.goToMeetup(S);
  return S;
}
/** Every line in a list of lists, or in an object of them. */
const flat = (all) => (typeof all === 'string' ? [all] : Object.values(all).flatMap(flat));
const twice = (list) => list.filter((l, i) => list.indexOf(l) !== i);

test('no list says the same thing twice, and every line ends properly and fits where it goes', () => {
  for (const [name, all] of Object.entries(W)) {
    const lines = flat(all), most = /^OVERHEARD/.test(name) ? 48 : name === 'PRICED' ? 55 : 86;
    assert.ok(lines.length, name);
    // Two people who talk may say the same short thing in two different conversations.
    if (!/^(OVERHEARD|REPLIES)/.test(name)) assert.deepEqual(twice(lines), [], name);
    for (const l of lines) {
      assert.equal(l, l.trim());
      assert.ok(l.length <= most, `${name}: ${l}`);
      assert.doesNotMatch(l, /undefined|\s\s|\.\.\.|[“”‘’—–]/, `${name}: ${l}`);
      if (/^(COLLECTORS|SELVES|STAR|AFTER|MAKERS|ASKED|THEIR|TAPPED|TESTER|RAFFLER|CASTERS|OVERHEARD)/.test(name)) assert.match(l, /[.?!]["']?$/, `${name}: ${l}`);
    }
  }
  const talks = [...W.OVERHEARD, ...Object.values(W.OVERHEARD_ABOUT).flat(), ...Object.values(W.OVERHEARD_AT).flat()];
  for (const t of talks) assert.ok(t.length >= 2 && t.length <= 5, t.join(' | '));
  assert.deepEqual(twice(talks.map((t) => t.join('|'))), []);
});

test('everybody and everything there is something to say about has lines', () => {
  assert.deepEqual(Object.keys(W.SELVES).sort(), [...new Set([...REGULARS, ...LOCALS, ...FROM_AFAR])].filter((n) => W.SELVES[n]).sort());
  for (const name of LOCALS) assert.ok(W.SELVES[name]?.length >= 6, name);
  for (const id of Object.keys(NEWS)) assert.ok(W.NEWS_TALK[id]?.length, id);
  for (const id of Object.keys(VENUES)) assert.ok(W.OVERHEARD_AT[id]?.length >= 2 && VENUES[id].says.length >= 8, id);
  for (const id of Object.keys(W.SIZED)) assert.ok(LAYOUTS[id], id);
  for (const { title, answers } of THREADS) assert.ok(title && answers.length >= 3, title);
});

test('a whole season goes by with hardly a line said twice', () => {
  for (const seed of [3, 42, 777]) {
    const said = [], chat = [];
    for (let week = 1; week <= 8; week++) {
      const S = meetup(seed, week), here = stops(S).filter((s) => s.lines), own = here.filter((s) => s.own);
      assert.equal(new Set(own.map((s) => s.line)).size, own.length, `${seed}/${week}`);
      for (const s of here) { assert.equal(s.lines[0], s.line); assert.equal(new Set(s.lines).size, s.lines.length, `${seed}/${week}/${s.id}`); assert.ok(s.lines.length >= 2, `${seed}/${week}/${s.id}`); }
      said.push(...here.map((s) => s.lines.find((l) => l !== W.INTROS[s.name])));          // everybody here is new to you every week
      chat.push(...chatter(S).map((c) => c.text));
    }
    assert.ok(new Set(said).size > said.length * 0.9, `${seed}: ${new Set(said).size} of ${said.length} lines at the tables`);
    assert.ok(new Set(chat).size > chat.length * 0.95, `${seed}: ${new Set(chat).size} of ${chat.length} lines in the chat`);
  }
});

test('talk leaves the season alone, and is the same after a reload', () => {
  for (const seed of [5, 99]) for (const week of [1, 5, 8]) {
    const S = meetup(seed, week), before = JSON.stringify(S), about = { star: 'a', who: 'b', maker: 'c', cap: 'd' };
    const all = () => JSON.stringify([stops(S), stops(S, { judged: true }), chatter(S), overheard(S, about), overheard(S, { ...about, judged: 'passed' })]), first = all();
    assert.equal(JSON.stringify(S), before);
    const again = JSON.parse(before);
    assert.equal(JSON.stringify([stops(again), stops(again, { judged: true }), chatter(again), overheard(again, about), overheard(again, { ...about, judged: 'passed' })]), first);
  }
});

test('what people say about their keyboard is true', () => {
  const says = (own) => [1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) => aboutTheirs(own, dice(n)));
  const forms = (list, about) => list.map((l) => fill(l, about));
  for (const seed of [2, 8, 31]) for (const week of [1, 6]) for (const s of stops(meetup(seed, week)).filter((s) => s.own && s.id !== 'you')) {
    const said = says(s.own), on = s.own.board.filter(Boolean).map((uid) => s.own.caps.find((c) => c.uid === uid)), has = (list) => list.some((l) => said.includes(l));
    if (!on.some((c) => c.edition === 1)) assert.ok(!has(W.HAS_ONE), s.name);
    if (on.length) assert.ok(!has(W.NO_CAPS), s.name);
    if (s.own.case || !(s.own.spare?.length > 1)) assert.ok(!has(W.SPARES), s.name);
    if (!s.own.case) assert.ok(!has(W.IN_CASE), s.name);
    if (!KEYSETS[s.own.keysets.find((k) => k.uid === s.own.worn)?.id]?.plain) assert.ok(!has(W.PLAIN_KEYS), s.name);
    for (const [layout, lines] of Object.entries(W.SIZED)) if (layout !== s.own.layout) assert.ok(!has(lines), `${s.name} has no ${layout}`);
    for (const maker of new Set(Object.values(SCULPTS).map((x) => x.maker))) if (!on.some((c) => SCULPTS[c.sculpt].maker === maker)) assert.ok(!has(forms(W.ONE_MAKER, { maker })), `${s.name} and ${maker}`);
  }
});

test('people greet you as somebody they know only once they do, and talk about your board only once it has been seen', () => {
  for (const seed of [4, 17, 60]) {
    const S = meetup(seed, 5), after = [...W.AFTER.passed, ...W.AFTER.failed];
    S.known = [];
    assert.ok(stops(S).every((s) => (s.lines ?? []).every((l) => !W.KNOWN.includes(l) && !after.includes(l))), `${seed}`);
    S.result = { ...S.result, passed: false };
    const lost = stops(S, { judged: true }).flatMap((s) => s.lines ?? []);
    assert.ok(lost.some((l) => W.AFTER.failed.includes(l)) && !lost.some((l) => W.AFTER.passed.includes(l)), `${seed}`);
  }
});

test('a cap that is not for sale is never offered, and one you have just bought is yours', () => {
  const S = meetup(12, 4), stop = stops(S).find((s) => s.own?.caps.length > 2 && s.id !== 'you'), caps = stop.own.caps;
  const all = (deal) => caps.map((c) => aboutCap(S, stop, caps, c, deal));
  assert.ok(all({}).every((l) => !W.ASKED_SELL.includes(l) && !W.ASKED_SWAP.includes(l)));
  assert.ok(all({ price: null }).every((l) => !W.ASKED_SELL.includes(l) && !W.ASKED_KEPT.includes(l)));
  assert.ok(all({ price: 40 }).every((l) => !W.ASKED_KEPT.includes(l) && !W.ASKED_SWAP.includes(l)));
  assert.ok(all({ yours: true }).every((l) => W.ASKED_YOURS.includes(l)));
  // One in a case isn't on the list that the others come from, and has something to be said about it too.
  for (const c of caps) assert.ok(aboutCap(S, stop, [], c), c.name);
});

test('nothing with a gap in it is ever shown', () => {
  for (const seed of [6, 21]) for (const week of [1, 3, 8]) {
    const S = meetup(seed, week), here = stops(S);
    const all = [...here.flatMap((s) => s.lines ?? []), ...chatter(S).map((c) => c.text), ...overheard(S, { star: 'a', who: 'b', maker: 'c', cap: 'd' }).flat(), ...overheard(S, { judged: 'passed' }).flat()];
    for (const l of all) assert.doesNotMatch(l, /[{}]|undefined|null/, l);
  }
});

test('an answer in the chat follows its question', () => {
  for (let week = 1; week <= 8; week++) {
    const S = meetup(9, week), lines = chatLines(S, {}, week === 8), i = lines.findIndex((l) => l.to), [asks, says] = [lines[i - 1].text, lines[i].text];
    assert.ok(W.REPLIES.some(([a, b]) => a === asks && b === says));
    const who = chatter(S).map((c) => c.who);
    assert.equal(new Set(who).size, who.length);
  }
});

test('nothing comes twice until everything has been said', () => {
  const list = ['a', 'b', 'c', 'd'];
  let last;
  for (let round = 0; round < 50; round++) {
    const said = list.map(() => another(list));
    assert.deepEqual([...said].sort(), list);
    assert.notEqual(said[0], last);
    last = said.at(-1);
  }
  assert.ok(readingTime('A line of about this length.') > 2);
});

test('a season from before there were more questions keeps the ones it has', () => {
  const S = meetup(42, 3);
  assert.equal(S.threads, THREADS.length);
  delete S.threads;
  const old = G.upgrade(S);
  assert.equal(old.threads, 10);
  const asked = [1, 2, 3, 4, 5, 6, 7, 8].map((week) => threadFor({ ...old, week }).title);
  assert.equal(new Set(asked).size, 8);
  assert.ok(asked.every((title) => THREADS.slice(0, 10).some((t) => t.title === title)));
});
