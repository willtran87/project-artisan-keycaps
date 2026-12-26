import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { SITES, THREADS, replied, reply, threadFor } from '../src/season/community.js';

const rightAnswer = (S) => threadFor(S).answers.findIndex((a) => a.right);

/** Play on to the next week without entering anything. */
function skipWeek(S) {
  G.closeDrops(S);
  G.finishMail(S);
  G.goToMeetup(S);
  G.nextWeek(S);
}

test('good advice costs an hour and earns one Rep, once a week', () => {
  const S = G.newSeason(31), { rep, hours } = S;
  assert.equal(reply(S, rightAnswer(S)), true);
  assert.deepEqual([S.rep, S.hours, replied(S).right], [rep + 1, hours - 1, true]);
  assert.equal(reply(S, rightAnswer(S)), false);
  assert.deepEqual([S.rep, S.hours], [rep + 1, hours - 1]);
  skipWeek(S);
  assert.equal(S.week, 2);
  assert.equal(replied(S), null);
  assert.equal(reply(S, rightAnswer(S)), true);
});

test('bad advice costs the hour and earns nothing', () => {
  const S = G.newSeason(31), { rep, hours } = S;
  assert.equal(reply(S, (rightAnswer(S) + 1) % 3), true);
  assert.deepEqual([S.rep, S.hours, replied(S).right], [rep, hours - 1, false]);
});

test('no reply without an hour, outside the drops, past full Rep, or to an answer that is not there', () => {
  const S = G.newSeason(5);
  assert.equal(reply(S, 3), false);
  S.hours = 0;
  assert.equal(reply(S, rightAnswer(S)), false);
  S.hours = 2;
  S.rep = G.RULES.maxRep;
  assert.equal(reply(S, rightAnswer(S)), true);
  assert.equal(S.rep, G.RULES.maxRep);
  const T = G.newSeason(5);
  G.closeDrops(T);
  assert.equal(reply(T, rightAnswer(T)), false);
});

test('replying leaves the season\'s luck alone', () => {
  const a = G.newSeason(77), b = G.newSeason(77);
  reply(a, 0);
  assert.equal(a.rng, b.rng);
  for (const S of [a, b]) skipWeek(S);
  assert.deepEqual(a.drops.filter((d) => !d.private), b.drops.filter((d) => !d.private));
});

test('a season never asks the same thing twice, and asks it the same way after a reload', () => {
  assert.ok(THREADS.length >= G.RULES.weeks);
  const S = G.newSeason(9), asked = [];
  for (let week = 1; week <= G.RULES.weeks; week++) { S.week = week; asked.push(threadFor(S).title); }
  assert.equal(new Set(asked).size, G.RULES.weeks);
  assert.deepEqual(threadFor(S), threadFor(JSON.parse(JSON.stringify(S))));
});

test('every thread has three answers with one right, and it is not always in the same place', () => {
  const places = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const { answers } = threadFor({ seed, week: 1 });
    assert.equal(answers.length, 3);
    assert.equal(answers.filter((a) => a.right).length, 1);
    places.add(answers.findIndex((a) => a.right));
  }
  assert.equal(places.size, 3);
});

test('every drop is on exactly one site', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const S = G.newSeason(seed);
    S.rep = 9;                                        // high enough for private raffles
    for (let w = 0; w < 7; w++) {
      for (const d of S.drops) assert.equal(SITES.filter((s) => s.holds(d)).length, 1, `${d.kind} in week ${S.week}`);
      skipWeek(S);
    }
  }
});
