// The meetup a season opens with. opening.js needs a page, so this is about who and what is there.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../src/season/season.js';
import { escOf, firstMeetup, sample, standsOut } from '../src/meetup/firstmeetup.js';
import { facts, wornSet } from '../src/season/setmarket.js';
import { planOf } from '../src/meetup/hall/hall-map.js';
import { venueOf } from '../src/meetup/hall/venues.js';

const SEEDS = Array.from({ length: 60 }, (_, i) => i + 1);

test('the evening is the same every time you tell it, and leaves the season alone', () => {
  for (const seed of SEEDS.slice(0, 20)) {
    const S = G.newSeason(seed), before = JSON.stringify(S), once = JSON.stringify(firstMeetup(S));
    assert.equal(JSON.stringify(S), before);
    firstMeetup(G.newSeason(seed + 1000));                                // somebody else's evening in between
    assert.equal(JSON.stringify(firstMeetup(S)), once);
  }
});

test('the cap everybody looks at is the first on your list, alone on the board, on Esc', () => {
  for (const seed of SEEDS) {
    const S = G.newSeason(seed), { star, cap } = firstMeetup(S), { layout } = star.built;
    assert.ok(star.built.works.rim[1] <= 12, `season ${seed}: the picture shows the corner of a keyboard, and Esc has to be in it`);
    assert.notEqual(star.built.id, S.layout, `season ${seed}: that one is yours`);
    assert.deepEqual(cap, sample(S.makers[0]));
    assert.deepEqual(star.board.filter(Boolean), [cap.uid]);
    assert.equal(star.board[escOf(layout).slot], cap.uid);
    assert.equal(escOf(layout).legend, 'Esc');
  }
});

test('it does not get lost among the keys round it', () => {
  for (const seed of SEEDS) { const { star, cap } = firstMeetup(G.newSeason(seed)); assert.ok(standsOut(facts(wornSet(star)), cap) > 90, `season ${seed}`); }
});

test('it is where week 1 will be, and yours is the only empty table', () => {
  for (const seed of SEEDS) {
    const S = G.newSeason(seed), { venue, tables, ticket } = firstMeetup(S);
    assert.equal(venue, venueOf(S));
    planOf(venue).boards.forEach(({ id }, i) => assert.equal(tables[i] === null, id === 'you', id));
    assert.match(ticket, /^\d{3}$/);
  }
});
