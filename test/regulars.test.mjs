// The people you keep meeting: that you can tell who it is, and that what they have is theirs all season.

import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { stops } from '../src/meetup/meetup.js';
import { CREW, FROM_AFAR, PEOPLE, isRegular, regularLook } from '../src/meetup/regulars.js';
import { LOCALS, REGULARS } from '../src/season/community.js';
import { INTROS } from '../src/meetup/talk/sayings.js';
import { PARTS, readLook } from '../src/room/looks.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { SWITCHES } from '../src/gear/switches/switches.js';

/** A season that has just got to a meetup, or the one of a later week in the same season. */
function meetup(seed, week, S = G.newSeason(seed)) {
  G.openBag(S);
  while (S.week < week) { S.phase = 'meetup'; G.nextWeek(S); }
  S.phase = 'market';
  G.goToMeetup(S);
  return S;
}
const tables = (S) => stops(S).filter((s) => s.kind === 'board' && s.id !== 'you');

test('everybody who comes back has a face, a taste and something to say when you meet', () => {
  const all = [...REGULARS, ...LOCALS, ...FROM_AFAR].filter((n) => n !== 'switchtester').sort();
  assert.deepEqual([...CREW, ...FROM_AFAR].sort(), all);
  assert.deepEqual(Object.keys(PEOPLE).sort(), all);
  assert.deepEqual(Object.keys(INTROS).sort(), all);
  assert.ok(isRegular('tactile_tina') && !isRegular('switchtester'));
  for (const name of all) {
    assert.ok(INTROS[name].length <= 80, INTROS[name]);
    assert.ok(Object.values(REALS).filter(PEOPLE[name].board).length >= 3, `${name} would have hardly any keyboard`);
  }
});

test('somebody who comes back has the same face every week, and other clothes', () => {
  for (const name of Object.keys(PEOPLE)) {
    const weeks = Array.from({ length: 12 }, (_, w) => regularLook(name, w).wear), face = ({ skin, hair, cut, beard, head, eyes }) => JSON.stringify([skin, hair, cut, beard, head, eyes]);
    assert.equal(new Set(weeks.map(face)).size, 1, name);
    assert.ok(new Set(weeks.map(({ shirt }) => shirt.join())).size > 1, name);
    // Nothing that doesn't exist, or that the player couldn't have on.
    for (const wear of weeks) { const same = readLook(JSON.stringify(wear)); for (const part of ['skin', 'hair', 'cut', 'beard', ...PARTS]) assert.deepEqual(same[part], wear[part], `${name}: ${part}`); }
  }
});

test('no two of them could be taken for each other', () => {
  const all = Object.entries(PEOPLE).map(([name, { look }]) => ({ name, parts: [look.skin, look.hair, look.cut, look.beard, look.head?.[0] ?? 'bare', look.eyes?.[0] ?? 'none'] }));
  for (const a of all) for (const b of all) if (a.name < b.name) assert.ok(a.parts.filter((p, i) => p !== b.parts[i]).length >= 3, `${a.name} and ${b.name}`);
});

test('a regular has one keyboard that suits them all season, keeps their caps and gets more', () => {
  for (const seed of [4, 52]) {
    const S = G.newSeason(seed), last = {};
    let back = 0, kept = 0, had = 0;
    for (let week = 1; week <= 8; week++) {
      const here = tables(meetup(seed, week, S));
      assert.equal(new Set(here.map((s) => s.own.built.id)).size, here.length, 'no two the same');
      for (const { name, own } of here) {
        const { board, switches } = PEOPLE[name], caps = own.board.filter(Boolean), was = last[name];
        assert.ok(board(own.built), `${own.built.name} is not for ${name}`);
        if (switches) assert.equal(SWITCHES[own.switch].kind, switches, name);
        if (was) { back++; had += was.caps.length; kept += was.caps.filter((uid) => own.caps.some((c) => c.uid === uid)).length; assert.deepEqual([own.built.id, own.switch, own.colour], was.rig, name); }
        last[name] = { caps, rig: [own.built.id, own.switch, own.colour] };
      }
    }
    assert.ok(back > 25 && kept / had > 0.8, `${kept} of ${had} caps`);
  }
});

test('what you bought from somebody they do not have any more, and the week before stays as it was', () => {
  const S = meetup(9, 7), T = structuredClone(S);
  S.cash = 50000;
  const who = tables(S).filter((s) => s.own.spare.some((uid) => s.own.caps.find((c) => c.uid === uid))), bought = [];
  for (const s of who) for (const uid of s.own.spare) if (G.buyFrom(S, s, uid)) { bought.push([s.name, uid]); break; }
  assert.ok(bought.length > 3);
  const [first] = bought, before = structuredClone(tables(S).map((s) => s.own.caps.map((c) => c.uid)));
  G.nextWeek(S); G.nextWeek(T);
  assert.equal(S.parted[first[0]][0][1], first[1]);
  for (const V of [S, T]) meetup(9, 8, V);
  const now = tables(S);
  for (const [name, uid] of bought) assert.ok(!now.find((s) => s.name === name)?.own.caps.some((c) => c.uid === uid), `${name} still has it`);
  assert.ok(before.length);
  // Somebody who sold nothing doesn't change because of it.
  const dealt = bought.map(([name]) => name), others = (V) => tables(V).filter((s) => !dealt.includes(s.name)).map((s) => [s.name, s.own.caps.map((c) => c.uid)]);
  assert.deepEqual(others(S), others(T));
  assert.deepEqual(structuredClone(JSON.parse(JSON.stringify(S))).parted, S.parted, 'it can be saved');
});

test('somebody you have never met says who they are first, that evening and never again', () => {
  const S = meetup(21, 3), [one] = tables(S);
  for (const s of tables(S)) assert.equal(s.line, INTROS[s.name]);
  G.meet(S, one.name);
  const again = JSON.parse(JSON.stringify(S));
  assert.equal(tables(again).find((s) => s.name === one.name).line, INTROS[one.name], 'the same after a reload');
  for (let week = 4; week <= 8; week++) {
    meetup(21, week, S);
    for (const s of tables(S)) assert.equal(s.lines.includes(INTROS[s.name]), s.name !== one.name, `${week}: ${s.name}`);
  }
});

test('a season from before this goes on, and an evening that had begun begins again', () => {
  for (let seed = 1, n = 0; n < 2 && seed < 60; seed++) {
    const S = meetup(seed, 4);
    if (!S.tonight) continue;
    n++;
    delete S.crew;
    if (S.tonight.what === 'swap') S.tonight.heard = { nobody: 3 }; else S.tonight.asked = { nobody: 1 };
    G.upgrade(S);
    assert.deepEqual(S.parted, {});
    assert.ok(!JSON.stringify(S.tonight).includes('nobody'));
    assert.ok(tables(S).length > 3);
  }
});

test('it is not always the same person who is best, and the same sculpt is not on every table', () => {
  const best = {};
  for (let seed = 1; seed <= 6; seed++) for (let S, week = 3; week <= 8; week++) {
    S = meetup(seed, week, S);
    const all = tables(S), star = all.find((s) => s.id === 'star'), many = {};
    best[star.name] = (best[star.name] ?? 0) + 1;
    for (const { own } of all) for (const uid of own.board.filter(Boolean)) { const { sculpt } = own.caps.find((c) => c.uid === uid); many[sculpt] = (many[sculpt] ?? 0) + 1; }
    for (const [sculpt, n] of Object.entries(many)) assert.ok(n < 4, `season ${seed}, week ${week}: ${n} of ${sculpt}`);
  }
  const nights = Object.values(best).reduce((a, b) => a + b);
  assert.ok(Object.keys(best).length >= 6 && Math.max(...Object.values(best)) <= nights / 3, JSON.stringify(best));
});

test('all of those who live far away come to a convention sooner or later, and to nothing else', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 8; seed++) {
    let S;
    for (const week of [3, 6]) { S = meetup(seed, week, S); assert.ok(!tables(S).some((s) => FROM_AFAR.includes(s.name)), `season ${seed}, week ${week}`); }
    const here = tables(meetup(seed, 8, S)).filter((s) => FROM_AFAR.includes(s.name));
    assert.ok(here.length >= 2, `season ${seed}`);
    for (const s of here) { seen.add(s.name); if (s.name === 'hhkb_henrik') assert.equal(s.own.built.name, 'HHKB Professional'); }
  }
  assert.equal(seen.size, FROM_AFAR.length);
});
