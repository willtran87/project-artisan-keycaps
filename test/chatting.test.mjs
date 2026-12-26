// Talking to people at a meetup: that there is a lot of it, that it fits and is true when it's said, that nothing
// comes back too soon, and that a reload or an old save changes nothing.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { BOOK, CHAT, TOPICS, levelOf, read, talkWith, tastesOf, visitors } from '../src/meetup/talk/chatting.js';
import { FOLK } from '../src/meetup/talk/chats-folk.js';
import { GOODBYE, HELLO, KINDS, NAMES } from '../src/meetup/talk/chats-guests.js';
import * as PLAY from '../src/meetup/talk/chats-play.js';
import { LOCALS, REGULARS } from '../src/season/community.js';
import { stops } from '../src/meetup/meetup.js';
import { FROM_AFAR } from '../src/meetup/regulars.js';
import { NEWS } from '../src/season/market.js';
import { offersOf, theirs } from '../src/meetup/tables.js';
import { VENUES, venueOf } from '../src/meetup/hall/venues.js';
import { remarks } from '../src/meetup/talk/talk.js';
import { dice, hash } from '../src/season/chance.js';

/** A season that has just got to a meetup. */
function meetup(seed, week, S = null) {
  if (!S) { S = G.newSeason(seed); G.openBag(S); }
  while (S.week < week) { Object.assign(S, { phase: 'meetup' }); G.nextWeek(S); }
  Object.assign(S, { phase: 'market' });
  G.goToMeetup(S);
  return S;
}
const tablesOf = (S, judged = false) => stops(S, { judged }).filter((s) => s.kind === 'board' && s.id !== 'you');
const flat = (all) => (typeof all === 'string' ? [all] : Object.values(all ?? {}).flatMap(flat));
/** Everything in a tree of answers. */
const under = (replies) => replies.flatMap((r) => [r, ...under(r.replies)]);
const PLAIN = /undefined|\s\s|\.\.\.|[“”‘’—–]/;

/** Talk until there is nothing left, giving `pick` the choices each time. */
function through(S, who, on, pick) {
  const talk = talkWith(S, who, on).begin(), heard = [talk.line];
  for (let i = 0; i < 60 && talk.choices.length; i++) { talk.choose(pick(talk.choices).id); heard.push(talk.line); }
  return { talk, heard };
}

test('every conversation can be read, has answers, and fits where it goes', () => {
  assert.ok(TOPICS.size >= 440, String(TOPICS.size));
  const openings = [];
  for (const t of TOPICS.values()) {
    const all = under(t.replies);
    openings.push(t.says);
    assert.ok(t.replies.length === 3 || t.replies.length === 4, `${t.id} has ${t.replies.length} answers`);
    // Each kind of answer once, so that there is always something else to try.
    assert.equal(new Set(t.replies.map((r) => r.tone)).size, t.replies.length, t.id);
    for (const line of [t.says, ...all.map((r) => r.says)]) { assert.ok(line.length <= 120, `${t.id}: ${line}`); assert.doesNotMatch(line, PLAIN, t.id); assert.match(line, /[.?!]["']?$/, `${t.id}: ${line}`); }
    for (const line of [t.ask, ...all.map((r) => r.text)].filter(Boolean)) { assert.ok(line.length <= 54, `${t.id}: ${line}`); assert.doesNotMatch(line, PLAIN, t.id); assert.match(line, /[.?!]["']?$/, `${t.id}: ${line}`); }
  }
  assert.equal(new Set(openings).size, openings.length);
  for (const line of flat(PLAY).filter((l) => typeof l === 'string')) assert.doesNotMatch(line, PLAIN, line);
  assert.throws(() => read('# a\nHello.\n- x: No > Such kind.'));
});

test('every regular has a story and opinions, and every place, news item and kind of visitor something of its own', () => {
  const regulars = [...REGULARS, ...LOCALS, ...FROM_AFAR].filter((n) => n !== 'switchtester');
  assert.deepEqual(Object.keys(FOLK).sort(), [...regulars].sort());
  for (const [name, f] of Object.entries(FOLK)) {
    assert.ok(BOOK.story[name].length >= (FROM_AFAR.includes(name) ? 2 : 4), name);
    assert.ok(BOOK.story[name].every((t) => t.ask), name);
    assert.ok(Object.keys(f.of).length >= 3 && Object.keys(f.of).every((other) => FOLK[other] && other !== name), name);
  }
  for (const { likes, cool } of [...Object.values(FOLK), ...Object.values(KINDS)]) { assert.match(likes, /^[jksn]{2}$/); assert.match(cool, /^[jksn]$/); assert.ok(!likes.includes(cool)); }
  assert.deepEqual(BOOK.place.map((t) => t.tags[0].slice(3)).sort(), Object.keys(VENUES).sort());
  for (const id of Object.keys(NEWS)) assert.ok(BOOK.news.some((t) => t.tags.includes(`news:${id}`)), id);
  assert.ok(Object.keys(KINDS).length >= 20 && Object.values(BOOK.kinds).every((list) => list.length >= 2));
  assert.equal(new Set(NAMES).size, NAMES.length);
  // Whatever they repeat to others is something that you can have said.
  const facts = new Set([...TOPICS.values()].flatMap((t) => under(t.replies)).filter((r) => r.fact).map((r) => `${r.fact.key}=${r.fact.is}`));
  for (const t of BOOK.echoes) assert.ok(facts.has(t.tags[0].slice(5)), t.id);
  for (const t of BOOK.anybody) for (const tag of t.tags) assert.match(tag, /^!?(told:\w+|before|passed|failed|clear|again|week:1|late|last|known|yourcase|poor|rich)$/, t.id);
});

test('nothing comes back in a season, little in the next, and nothing is left to be filled in', () => {
  const memory = [];
  let old = 0, all = 0;
  for (let season = 0; season < 2; season++) {
    const S = meetup(300 + season, 1), d = dice(season), before = new Set(memory), here = [];
    for (let week = 1; week <= 8; week++) {
      meetup(0, week, S);
      const tables = tablesOf(S), list = [...tables.map((t) => ({ name: t.name, table: t })), ...visitors(S, 12)].sort((a, b) => hash(a.name + week) - hash(b.name + week)).slice(0, 5);
      for (const who of list) {
        const { heard } = through(S, who, { tables: tables.filter((t) => t.name !== who.name), memory, sound: true }, (c) => d.pick(c));
        assert.ok(heard.length > 4, `${who.name} had little to say`);
        for (const line of heard) { assert.doesNotMatch(line, /[{}]|undefined|null|NaN/, line); assert.ok(line.length <= 190, line); }
        here.push(...S.chats.with[who.name].said.filter((id) => !id.startsWith('play/')));
      }
    }
    assert.equal(new Set(here).size, here.length, 'something was said twice in a season');
    if (season) { old = here.filter((id) => before.has(id)).length; all = here.length; }
  }
  assert.ok(old / all < 0.35, `${old} of ${all}`);
});

test('a reload in the middle of a talk changes nothing, and neither does an old save', () => {
  for (const [seed, week] of [[4, 2], [19, 5], [71, 7]]) {
    const S = meetup(seed, week), memory = [], d = dice(seed), tables = tablesOf(S), keep = () => JSON.parse(JSON.stringify([S, memory]));
    for (const key of ['folk', 'told', 'chats']) assert.equal(S[key], undefined);
    for (const who of [{ name: tables[0].name, table: tables[0] }, visitors(S, 10)[2], { name: 'Ida', staff: true }]) {
      const on = { tables: tables.filter((t) => t.name !== who.name), sound: true }, talk = talkWith(S, who, { ...on, memory }).begin();
      for (let i = 0; i < 40 && talk.choices.length; i++) {
        const [S2, m2] = keep(), again = talkWith(S2, who, { ...on, memory: m2 }).begin();
        assert.deepEqual([again.line, again.you, again.choices, again.prop?.cap?.uid], [talk.line, talk.you, talk.choices, talk.prop?.cap?.uid]);
        talk.choose(d.pick(talk.choices).id);
      }
      assert.ok(talk.over);
    }
  }
});

test('talking leaves the season\'s own dice alone', () => {
  const S = meetup(12, 3), quiet = JSON.parse(JSON.stringify(S));
  for (const t of tablesOf(S).slice(0, 3)) through(S, { name: t.name, table: t }, { tables: tablesOf(S), memory: [] }, (c) => c[0]);
  for (const T of [S, quiet]) { T.folk = {}; T.told = {}; T.chats = null; G.nextWeek(T); }
  assert.deepEqual(S, quiet);
});

test('people like you for how you answer, and a friend asks less', () => {
  const S = meetup(23, 4), memory = [], tables = tablesOf(S), who = tables.find((t) => Object.values(offersOf(S, t).caps).some((p) => p > 40)), { name } = who, uid = +Object.entries(offersOf(S, who).caps).find(([, p]) => p > 40)[0];
  assert.equal(levelOf(S, name), 0);
  const { likes, cool } = FOLK[name], full = theirs(S, who, uid).price, talk = talkWith(S, { name, table: who }, { tables: tables.filter((t) => t !== who), memory }).begin();
  let good = 0, bad = 0;
  for (let i = 0; i < 40 && talk.choices.length; i++) {
    const { now } = S.chats.with[name], went = talk.choose(talk.choices[0].id);
    if (!now || went.right !== undefined) continue;
    good += went.mood === 'good'; bad += went.mood === 'bad';
  }
  assert.equal(levelOf(S, name) > 0, true);
  assert.equal(tastesOf(S, name).length, new Set([...S.folk[name].taste.toLowerCase()]).size);
  for (const t of S.folk[name].taste) assert.ok(t === t.toLowerCase() ? likes.includes(t) : cool === t.toLowerCase());
  S.folk[name].like = CHAT.friend - 1;
  assert.equal(theirs(S, who, uid).price, full);
  S.folk[name].like = CHAT.friend;
  assert.equal(levelOf(S, name), 3);
  assert.equal(theirs(S, who, uid).price, Math.round(full * 0.9));
});

test('what you tell one person gets round, but they don\'t tell you that you told them', () => {
  let round = 0;
  for (const seed of [5, 6, 7]) {
    const S = meetup(seed, 2), memory = [], tables = tablesOf(S), d = dice(seed), all = [...tables.map((t) => ({ name: t.name, table: t })), ...visitors(S, 14)];
    S.told = { pet: { is: 'cat', who: tables[0].name } };
    for (const who of all) through(S, who, { tables: tables.filter((t) => t.name !== who.name), memory }, (c) => d.pick(c));
    const told = Object.entries(S.chats.with).filter(([, t]) => t.said.includes('e-cat')).map(([name]) => name);
    assert.ok(told.length <= 1 && told[0] !== tables[0].name);
    round += told.length;
  }
  assert.ok(round > 0);
});

test('the visitors have a name and a story each, stay who they are all evening, and may come back', () => {
  let back = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const S = meetup(seed, 2), first = visitors(S, 16);
    assert.equal(new Set(first.map((v) => v.name)).size, 16);
    const [friend, other] = first;
    talkWith(S, { ...friend, look: { hair: '#fff' } }, { tables: tablesOf(S), memory: [] }).begin();
    talkWith(S, other, { tables: tablesOf(S), memory: [] }).begin();
    S.folk[friend.name].like = CHAT.back;
    assert.deepEqual(visitors(S, 16), first);
    meetup(0, 3, S);
    const next = visitors(S, 16), again = next.find((v) => v.name === friend.name);
    assert.ok(!next.some((v) => v.name === other.name));                          // who didn't take to you doesn't turn up under the same name
    if (again) { back++; assert.equal(again.kind, friend.kind); assert.deepEqual(again.look, { hair: '#fff' }); assert.deepEqual(visitors(S, 16), next); }
  }
  assert.ok(back > 8 && back < 28, String(back));
});

test('friends stay friends from one season to the next, and passers-by are forgotten', () => {
  const S = meetup(61, 8), memory = [], [table] = tablesOf(S), all = visitors(S, 16);
  through(S, { name: table.name, table }, { tables: [], memory }, (c) => c[0]);
  for (const v of all) talkWith(S, { ...v, look: { hair: '#fff' } }, { tables: [], memory }).begin();
  for (const [i, v] of all.entries()) S.folk[v.name].like = i < 5 ? CHAT.back + i : 0;
  S.folk[table.name].like = CHAT.friend;
  S.told = { pet: { is: 'cat', who: table.name } };
  G.nextWeek(S);
  assert.equal(S.phase, 'over');
  assert.ok(G.nextSeason(S));
  meetup(0, 1, S);
  const next = visitors(S, 16);
  assert.equal(new Set(next.map((v) => v.name)).size, 16);
  assert.deepEqual(Object.keys(S.folk).filter((n) => S.folk[n].kind).sort(), all.slice(0, 5).map((v) => v.name).sort());
  assert.ok(next.filter((v) => v.look).every((v) => all.slice(0, 5).some((o) => o.name === v.name)));
  assert.equal(levelOf(S, table.name), 3);
  assert.deepEqual([S.chats.all, S.folk[table.name].asked, S.told.pet.is], [[], [], 'cat']);
  // And however long you play, what is kept of it stays small.
  for (let i = 0; i < 60; i++) S.folk[`Somebody ${i}`] = { like: 5 + (i % 5), taste: '', asked: [], met: true, since: 1, kind: 'kid', look: {} };
  while (S.season < 3) { Object.assign(S, { phase: 'meetup' }); G.nextWeek(S); if (S.phase === 'over') G.nextSeason(S); }
  meetup(0, 1, S); visitors(S, 16);
  assert.equal(Object.values(S.folk).filter((f) => f.kind).length, CHAT.faces);
});

test('the games are fair: one right price, one right maker, one lie, and advice about your own board', () => {
  const seen = {};
  for (let seed = 1; seed <= 12; seed++) {
    const S = meetup(seed * 31, 1 + (seed % 7)), memory = [], tables = tablesOf(S);
    for (const who of tables.map((t) => ({ name: t.name, table: t }))) {
      const talk = talkWith(S, who, { tables: tables.filter((t) => t !== who.table), memory, sound: true }).begin(), d = dice(seed);
      for (let i = 0; i < 40 && talk.choices.length; i++) {
        const play = talk.choices.find((c) => c.id.startsWith('play/'));
        talk.choose((play ?? d.pick(talk.choices)).id);
        const { now } = S.chats.with[who.name];
        if (!now?.id.startsWith('play/') || now.path.length) continue;
        const what = now.id.slice(5), { choices, prop } = talk;
        seen[what] = (seen[what] ?? 0) + 1;
        if (what === 'price') { const right = choices.filter((c) => Math.abs(+c.text.slice(1) - prop.cap.value) <= 3); assert.equal(right.length, 1); }
        if (what === 'maker') assert.equal(choices.filter((c) => c.text === G.makerOf(prop.cap)).length, 1);
        if (what === 'lies') assert.equal(new Set(choices.map((c) => c.text)).size, 3);
        if (what === 'show') for (const c of choices) assert.ok(S.caps.some((o) => o.uid === c.cap.uid));
        if (what === 'next') assert.ok(prop.cap.name);
      }
    }
  }
  for (const what of ['show', 'price', 'maker', 'ear', 'esc', 'lies', 'quiz', 'advice', 'next', 'who', 'gear']) assert.ok(seen[what], `nobody ever did ${what}`);
  for (const [question, ...answers] of PLAY.QUIZ) { assert.equal(answers.length, 3, question); assert.equal(new Set(answers).size, 3, question); }
  assert.ok(PLAY.FACTS.every((f) => f.length === 2));
  assert.ok(flat(HELLO).length === 4 && flat(GOODBYE).length === 2);
});

test('what people say to themselves is about what they are looking at', () => {
  for (const seed of [2, 9, 40]) {
    const S = meetup(seed, 5), list = stops(S), say = remarks(list, { look: { head: ['wizard'] }, friends: () => true });
    assert.ok(VENUES[venueOf(S)]);
    for (const s of [...list, { id: undefined }]) for (let i = 0; i < 60; i++) {
      const line = say({ stop: s.id, near: i % 5 === 0, name: 'Ida' });
      if (line === null) continue;
      assert.doesNotMatch(line, /[{}]|undefined|null|false/, line);
      assert.ok(line.length <= 64, line);
      if (s.id === 'you') assert.doesNotMatch(line, /Your table/);
    }
  }
});
