// The card that you get at the door on some evenings: a few things to find, each on somebody's
// table. Whoever has one can sign for it, and everybody signs once, so you have to look before you
// ask. Signatures get you more tickets for the raffle.
//
// `people` are the keyboards at the meetup, as meetup.js makes them, without your own. season.js
// calls `sign` at the right moment. No DOM in here.

import { dice, hash } from '../season/chance.js';
import { beforeIt } from './evening.js';
import { SCULPTS } from '../caps/sculpts.js';
import { SWITCHES } from '../gear/switches/switches.js';
import { MATS } from '../gear/mats/deskmats.js';
import { CASES } from '../gear/cases.js';
import { MATERIALS, PROFILES } from '../gear/keysets/keysets.js';
import { facts, wornSet } from '../season/setmarket.js';
import { goesUnder } from '../gear/deskgear.js';

const { ceil, min, max, round } = Math;

/** How many things are on the card, by how many keyboards there are. */
const squares = (people) => min(people, people < 7 ? 3 : people < 11 ? 4 : 5);
/** This many signatures get you a ticket. The whole card gets you another, if it is longer than that. */
export const FIRST = 3;

/**
 * What can be on a card. `page` is where you see it: a tab of the card beside a keyboard, or 'under' for what you only see when it's
 * flipped over. `is` is whether somebody has it, and `unsure` whether nobody knows or it could be argued about. Then it isn't asked that
 * evening. Hardly any switch has a year, so there is nothing about that.
 */
const THINGS = [
  { id: 'old board', page: 'board', says: 'A keyboard from before 2015', is: ({ b }) => !!b.year && b.year < 2015, unsure: ({ b }) => !b.year },
  { id: 'plastic', page: 'board', says: 'A keyboard in a plastic case', is: ({ b }) => /^plastic/i.test(b.made), unsure: ({ b }) => !/^plastic/i.test(b.made) && /plastic/i.test(b.made) },
  { id: 'heavy', page: 'board', says: 'A keyboard of 2 kg or more', is: ({ b }) => b.kg >= 2, unsure: ({ b }) => !b.kg },
  { id: 'light', page: 'board', says: 'A keyboard lighter than 1 kg', is: ({ b }) => !!b.kg && b.kg < 1, unsure: ({ b }) => !b.kg },
  { id: 'gasket', page: 'board', says: 'A keyboard with a gasket mount', is: ({ b }) => /gasket/i.test(b.mount), unsure: ({ b }) => !b.mount },
  { id: 'top mount', page: 'board', says: 'A keyboard with a top mount', is: ({ b }) => /top mount/i.test(b.mount), unsure: ({ b }) => !b.mount },
  { id: 'topre', page: 'board', says: 'A keyboard that takes Topre artisans', is: ({ b }) => !!b.layout.topre },
  { id: 'alice', page: 'board', says: 'An Alice keyboard', is: ({ b }) => /alice/i.test(b.kind), unsure: ({ b }) => b.size === 'alice' && !/alice/i.test(b.kind) },
  { id: 'forty', page: 'board', says: 'A 40% keyboard', is: ({ b }) => /\b40%/.test(b.kind), unsure: ({ b }) => b.size === '40' && !/\b40%/.test(b.kind) },
  { id: 'winkeyless', page: 'board', says: 'A winkeyless keyboard', is: ({ b }) => /winkeyless|WKL/i.test(b.kind), unsure: ({ b }) => /HHKB/i.test(b.kind) },
  { id: 'dear', page: 'board', says: 'A keyboard that cost $500 or more', is: ({ b }) => b.price >= 500 },
  { id: 'cheap', page: 'board', says: 'A keyboard that cost less than $100', is: ({ b }) => !!b.price && b.price < 100, unsure: ({ b }) => !b.price },
  { id: 'steep', page: 'board', says: 'A keyboard with a slope of 9° or more', is: ({ b }) => !!b.mount && b.angle >= 9, unsure: ({ b }) => !b.mount || !b.angle },
  { id: 'brass', page: 'under', says: 'A brass weight', is: ({ b }) => metal(b, 'brass'), unsure: ({ b }) => !metal(b, 'brass') && below(b, 'brass') },
  { id: 'copper', page: 'under', says: 'A copper weight', is: ({ b }) => metal(b, 'copper'), unsure: ({ b }) => !metal(b, 'copper') && below(b, 'copper') },
  { id: 'steel', page: 'under', says: 'A steel weight', is: ({ b }) => metal(b, 'steel'), unsure: ({ b }) => !metal(b, 'steel') && below(b, 'steel') },
  { id: 'hidden', page: 'under', says: 'A keyboard that hides its weight inside', is: ({ b }) => !!b.weight?.hidden, unsure: ({ b }) => !b.weight?.hidden && below(b, 'inside') },
  { id: 'clicky', page: 'switch', says: 'Clicky switches', is: ({ s }) => s.kind === 'clicky' },
  { id: 'silent', page: 'switch', says: 'Silent switches', is: ({ s }) => s.kind === 'silent' },
  { id: 'tactile', page: 'switch', says: 'Tactile switches', is: ({ s }) => s.kind === 'tactile', unsure: ({ s }) => s.kind === 'silent' && s.bump },
  { id: 'hard', page: 'switch', says: 'Switches that need 70 g or more at the bottom', is: ({ s }) => round(s.force.bottom) >= 70, unsure: ({ s }) => !s.force.bottom },
  { id: 'soft', page: 'switch', says: 'Switches that need 50 g or less at the bottom', is: ({ s }) => !!s.force.bottom && round(s.force.bottom) <= 50, unsure: ({ s }) => !s.force.bottom },
  { id: 'its mat', page: 'mat', says: 'A deskmat under the keyset it goes with', is: ({ own, k }) => goesUnder(own.mat, k) },
  { id: 'made for', page: 'mat', says: 'A deskmat that goes with a keyset', is: ({ m }) => !!m.for },
  { id: 'short mat', page: 'mat', says: 'A deskmat less than 90 cm wide', is: ({ m }) => m.size?.[0] < 900, unsure: ({ m }) => !m.size },
  { id: 'old picture', page: 'mat', says: 'A deskmat with a picture from before 1950', is: ({ m }) => !!m.art && parseInt(m.art.year, 10) < 1950, unsure: ({ m }) => !!m.art && !/^\d{4}/.test(m.art.year) },
  { id: 'pbt', page: 'set', says: 'A keyset made of PBT', is: ({ k }) => MATERIALS[k.material].name === 'PBT' },
  { id: 'old set', page: 'set', says: 'A keyset from before 2016', is: ({ k }) => !k.plain && !!k.year && k.year < 2016, unsure: ({ k }) => !k.plain && !k.year },
  { id: 'plain set', page: 'set', says: 'Keycaps that came with the keyboard', is: ({ k }) => !!k.plain },
  ...['SA', 'KAT', 'DSA', 'MT3', 'DCS', 'MTNU', 'KAM', 'DSS'].map((name) => ({ id: `profile ${name}`, page: 'set', says: `Keycaps in ${name} profile`, is: ({ k }) => new RegExp(`\\b${name}\\b`).test(PROFILES[k.profile].name) })),
  { id: 'one', page: 'caps', says: 'A one of one', is: ({ caps }) => caps.some((c) => c.edition === 1) },
  { id: 'three', page: 'caps', says: 'A cap from a run of three', is: ({ caps }) => caps.some((c) => c.edition === 3) },
  { id: 'lonely', page: 'caps', says: 'A keyboard with only one artisan on it', is: ({ on }) => on.length === 1 },
  { id: 'full case', page: 'case', says: 'A case with a cap in every place', is: ({ own, caps, on }) => !!own.case && caps.length - on.length >= CASES[own.case].places },
  { id: 'big case', page: 'case', says: 'A case that holds 30 caps or more', is: ({ own }) => !!own.case && CASES[own.case].places >= 30 },
];
const metal = ({ weight }, what) => !!weight && !weight.hidden && new RegExp(what, 'i').test(weight.name) && !/ or /i.test(weight.name);
const below = ({ weight, below: says }, what) => new RegExp(what, 'i').test(`${weight?.name} ${weight?.about} ${says}`);

/** What `is` looks at: the keyboard, its switches, its mat, its keyset, and the caps on it and beside it. */
function lookAt({ own }) {
  return { own, b: own.built, s: SWITCHES[own.switch], m: MATS[own.mat], k: facts(wornSet(own)), caps: own.caps, on: own.board.filter(Boolean) };
}
/** Things that depend on who has come: somebody with a cap by one maker, and with more on their keyboard than the others. */
function here(all) {
  const makers = [...new Set(all.flatMap(({ caps }) => caps.map((c) => SCULPTS[c.sculpt].maker)))].filter((maker) => !/ x | & |,/.test(maker));
  const counts = all.map(({ on }) => on.length).sort((a, b) => b - a), many = counts[min(1, counts.length - 1)];
  return [...makers.map((maker) => ({ id: `by ${maker}`, page: 'caps', says: `A cap by ${maker}`, is: ({ caps }) => caps.some((c) => SCULPTS[c.sculpt].maker === maker), unsure: ({ caps }) => caps.some((c) => { const by = SCULPTS[c.sculpt].maker; return by !== maker && by.includes(maker); }) })),
    ...(many > 3 ? [{ id: `many ${many}`, page: 'caps', says: `A keyboard with ${many} artisans or more`, is: ({ on }) => on.length >= many }] : [])];
}

/** Can everything be signed for by somebody else? `whos` has the names for each. */
function solvable(whos) {
  const with_ = new Map();
  const seat = (i, tried) => whos[i].some((name) => { if (tried.has(name)) return false; tried.add(name); if (with_.has(name) && !seat(with_.get(name), tried)) return false; with_.set(name, i); return true; });
  return whos.every((_, i) => seat(i, new Set()));
}

let made = { key: '' };
/** The card for tonight: [{ id, says, page, who }], where `who` has the names of everybody who could sign for it. */
export function cardOf(S, people) {
  const key = `${S.seed}/${S.week}/${people.length}`;
  if (made.key === key) return made.card;
  const all = people.map((one) => ({ name: one.name, ...lookAt(one) })), nth = beforeIt(S), most = max(1, ceil(people.length / 4)), d = dice(hash(`${S.seed}/${S.week}/card`));
  // There is less to ask about a mat or a case, so those don't come up as often.
  const seldom = { mat: 0.35, case: 0.35, under: -1 };
  // Few enough have it that you have to look for it. In a small place there may not be enough of those. Each card of a season has things of its own, as far as they go round.
  const fresh = ({ id }) => hash(`${S.seed}/${id}`) % 3 === nth % 3, luck = new Map();
  const able = [...THINGS, ...here(all)].filter(({ is, unsure }) => !all.some((x) => unsure?.(x) && !is(x))).map((t) => ({ id: t.id, says: t.says, page: t.page, who: all.filter((x) => t.is(x)).map((x) => x.name) })).filter(({ who }) => who.length);
  for (const t of able) luck.set(t, d.next() + (fresh(t) ? 0 : 1));
  able.sort((a, b) => luck.get(a) - luck.get(b));
  // One from each page before a second from any of them, and something to flip a keyboard over for first.
  const card = [], pages = ['under', 'board', 'caps', 'switch', 'mat', 'set', 'case'].map((page) => [page, d.next() + (seldom[page] ?? 0)]).sort((a, b) => a[1] - b[1]).map(([page]) => page), size = squares(people.length);
  for (let round = 0; round < 9 && card.length < size; round++) for (const page of pages) {
    if (card.length >= size) break;
    const next = able.find((t) => t.page === page && t.who.length <= most + max(0, round - 2) && !card.includes(t) && solvable([...card, t].map((x) => x.who)));
    if (next) card.push(next);
  }
  made = { key, card };
  return card;
}

/** What somebody said when you asked them: { thing, yes }, or undefined if you haven't. */
export const askedOf = (S, name) => S.tonight?.asked?.[name];
/** Everything that has been signed for, by its id, with who did. */
export const signed = (S) => new Map(Object.entries(S.tonight?.asked ?? {}).filter(([, a]) => a.yes).map(([name, a]) => [a.thing, name]));
/** How many tickets so many signatures are worth on a card of `size`. A card that is shorter than usual has to be full. */
export const ticketsFor = (n, size) => (n >= min(FIRST, size) ? 1 : 0) + (size > FIRST && n >= size ? 1 : 0);
/** Once the draw has started, more tickets are no use. */
export const isOpen = (S) => S.phase === 'meetup' && S.tonight?.what === 'card' && !S.door.drawn;

/** Is there still a ticket to be had with it? `S.tonight.full` says that there isn't. */
export const earning = (S) => isOpen(S) && !S.tonight.full;

/** Ask somebody to sign for something. They have it or they don't, and either way that was their turn. Null if you can't ask. */
export function sign(S, people, who, id) {
  if (!isOpen(S) || askedOf(S, who.name)) return null;
  const card = cardOf(S, people), thing = card.find((t) => t.id === id), before = signed(S);
  if (!thing || before.has(id)) return null;
  const yes = thing.who.includes(who.name);
  S.tonight.asked[who.name] = { thing: id, yes };
  // It's over once it's full.
  if (before.size + (yes ? 1 : 0) >= card.length) S.tonight.full = true;
  return { yes, tickets: ticketsFor(before.size + (yes ? 1 : 0), card.length) - ticketsFor(before.size, card.length) };
}
