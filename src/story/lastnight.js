// The last night of your first season, once the convention closes: who comes to say goodbye,
// what they say, and who is sitting by the door with their first keyboard. closing.js tells
// the story of it. None of it is in the season, and there is no DOM in here.

import { dice, hash } from '../season/chance.js';
import { LOCALS, REGULARS } from '../season/community.js';
import { STARTER } from '../gear/deskgear.js';
import { newSeason, peopleMet, seedAfter } from '../season/season.js';
import { layoutOf } from '../gear/boards/boards.js';
import { planOf } from '../meetup/hall/hall-map.js';
import { painted, readyStops } from '../meetup/meetup.js';
import { VENUES, tourOf, venueOf } from '../meetup/hall/venues.js';

/** Nobody you know is called any of these: it's their first meetup. */
export const FIRST_TIMERS = ['brand_new_bea', 'quietkeys_quinn', 'two_key_theo', 'lurker_lena', 'just_looking_jo', 'first_board_femi'];

/** Where that is, after "We met". */
const placed = (id) => VENUES[id].call ?? `at ${VENUES[id].name}`;

/** Supper, next to a keyboard: a bowl of noodles with an egg in it. */
const NOODLES = ['#c8402f', '#2f7f8a', '#5a4a8a'].map((bowl) => [{ x: 0, y: 0, r: 1, color: bowl }, { x: 0, y: 0, r: 0.76, color: '#e9b04c' }, { x: -0.28, y: 0.18, r: 0.34, color: '#fff4d8' }, { x: 0.32, y: -0.26, r: 0.24, color: '#5fae4a' }]);

const GOODBYES = ['Text me when you\'re home. I mean it.', 'Same table next year? I\'ll bring the biscuits.', 'You still owe me a go on that keyboard.'];

/**
 * venue    where the convention is                   strangers   have you never been to anybody's table?
 * friends  three people, those you know best first, as { name, says, where }. If you know fewer, the rest are from the forum
 * fresh    whoever is by the door, as { name }, and `theirs` is the keyboard they have brought, as season.js would have it
 * opened   the same keyboard with a cap from the bag you gave them where Esc was
 * people   the ones to remember, the new one first, as { name, where }
 * next     where the next season begins: its `seed`, its `tour` and whoever is there for the first time
 */
export function lastNight(S) {
  const d = dice(hash(`${S.seed}/last`)), venue = venueOf(S), known = peopleMet(S), left = [...REGULARS, ...LOCALS].filter((name) => name !== 'switchtester' && !known.includes(name)), all = [...known];
  while (all.length < 5) all.push(left.splice(d.int(0, left.length - 1), 1)[0]);
  const where = (name) => { const met = S.met[name]; return !met ? 'On the forum' : !met.at ? 'At a meetup' : met.at === venue ? 'At the convention' : placed(met.at).replace(/^./, (c) => c.toUpperCase()); };
  // One of them remembers where you met, if it was somewhere else.
  const before = all.slice(0, 3).find((name) => S.met[name]?.at && S.met[name].at !== venue), bye = [...GOODBYES];
  const friends = all.slice(0, 3).map((name) => ({ name, where: where(name), says: name === before ? `We met ${placed(S.met[name].at)}, remember? You leaned in so far I nearly caught you.` : bye.shift() }));
  const fresh = { name: d.pick(FIRST_TIMERS) }, own = newSeason(S.seed), theirs = { ...own, layout: STARTER.id, board: own.board.map(() => null) };
  // What was in the bag isn't what was in yours. The better of the two goes where Esc was, and everybody finds that out by themselves.
  const bag = newSeason(1 + (hash(`${S.seed}/bag`) % 999999)), [gift] = [...bag.caps].sort((a, b) => b.value - a.value), esc = layoutOf(theirs).zones.find((z) => z.id === 'esc').slots[0], seed = seedAfter(S);
  return {
    venue, strangers: !known.length, friends, fresh, theirs, gift, opened: { ...theirs, caps: [gift], board: theirs.board.map((_, slot) => (slot === esc ? gift.uid : null)) },
    next: { seed, tour: tourOf(seed), makers: S.makers },
    people: [{ name: fresh.name, where: 'By the door' }, ...all.slice(0, 5).map((name) => ({ name, where: where(name) }))],
  };
}

/**
 * What is on the tables at `venue` once everybody has gone for noodles, as hall-boards.js paints it: your keyboard, the one with
 * the new cap on Esc, and those of the people who were at the convention, with a bowl beside each one that leaves room for it.
 */
export function supper(S, venue, kit) {
  const { theirs } = lastNight(S), others = readyStops(S).filter((o) => o.own), tables = [{ own: S, shell: kit.panel }, { own: theirs, shell: '#34343c' }, ...others];
  const rest = tables.slice(1);
  return planOf(venue).boards.map(({ id }, i) => { const { own, shell } = id === 'you' ? tables[0] : rest.shift() ?? tables[1]; return { ...painted(own, shell, kit.mat[i % 3]), beside: NOODLES[i % NOODLES.length] }; });
}
