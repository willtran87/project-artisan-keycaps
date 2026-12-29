// The price check thread on r/mechmarket. You show one thing of yours, and three people
// say what it would fetch this week. Real threads like it have run for years, with one
// rule: price checks only, no deals. The people here are made up.
//
// Every post on r/mechmarket has a most that anybody would pay, which nobody tells you
// (topOf in mechmarket.js). The replies are about that figure. One or two of the three
// have it right, and the others are far off, always in the same way: each of the five has an eye that
// lasts all season. So who to believe is something you find out, a week at a time.
//
// season.js says when it can happen. `S` is its season, and there is no DOM here.

import { dice, hash } from './chance.js';
import { as, idOf, topOf } from './mechmarket.js';
import { PRICED } from '../meetup/talk/sayings.js';

export const PC = {
  dear: 120,             // some only know what costs this much or more, and some only what costs less
  right: [0.96, 1],      // what somebody who knows says, against the most that anybody would pay. Never too much
  high: [1.2, 1.5],      // and somebody who hopes
  low: [0.6, 0.8],       // and somebody who would like it cheap
  near: 0.1,             // closer than this counts as right
};

const NAMES = ['oatmealswitch', 'quietspacebar', 'lastlayer', 'percentkey', 'thirdshiftclack'];
// sharp    follows every sale            dreamer  always says too much      bargain  always too little
// dear     knows dear things only, and thinks cheap ones cost more           cheap    the other way round
const EYES = ['sharp', 'dreamer', 'bargain', 'dear', 'cheap'];

function shuffled(list, d) {
  const all = [...list];
  for (let i = all.length - 1; i > 0; i--) { const j = d.int(0, i); [all[i], all[j]] = [all[j], all[i]]; }
  return all;
}

/** Who has which eye this season. It is for the rules: the player has to find out. */
export function eyesOf(S) {
  const who = shuffled(NAMES, dice(hash(`pricecheck/${S.seed}`)));
  return Object.fromEntries(EYES.map((eye, i) => [eye, who[i]]));
}

/** A price as people say it: in fives once it is more than a hundred. */
const neat = (v, round) => (v >= 100 ? round(v / 5) * 5 : round(v));

/** Three replies about something that is worth `value`, when `top` is the most anybody would pay. */
function repliesFor(S, value, top) {
  const d = dice(hash(`pricecheck/${S.seed}/${S.week}`)), eyes = eyesOf(S), dear = value >= PC.dear;
  const know = ['sharp', dear ? 'dear' : 'cheap'], [side, other] = dear ? [['bargain', 'cheap'], 'dreamer'] : [['dreamer', 'dear'], 'bargain'];
  // Two who are wrong the same way look as if they agree, so the one in the middle isn't always right.
  const r = d.next(), said = r < 0.25 ? [...know, d.pick([...side, other])] : r < 0.6 ? [d.pick(know), ...side] : [d.pick(know), d.pick(side), other];
  const used = new Set();
  return shuffled(said, d).map((eye) => {
    const price = know.includes(eye) ? neat(top * d.in(...PC.right), Math.floor) : eye === 'dreamer' || eye === 'dear' ? neat(top * d.in(...PC.high), Math.ceil) : neat(top * d.in(...PC.low), Math.floor);
    const line = d.pick([...PRICED[eye], ...(d.odds(0.4) ? PRICED.any : [])].filter((l) => !used.has(l)));
    used.add(line);
    return { who: eyes[eye], price: Math.max(1, price), line };
  });
}

/** What you asked about this week, if you did. */
export const askedNow = (S) => S.checks.find((c) => c.week === S.week) ?? null;
/** The one before that, whose answer is known by now. */
export const askedLast = (S) => S.checks.filter((c) => c.week >= 1 && c.week < S.week).at(-1) ?? null;

/** Show something of yours in the thread. It costs nothing, but one a week is polite. */
export function askThread(S, it) {
  if (!it || askedNow(S)) return false;
  const top = topOf(S, it);
  S.checks.push({ week: S.week, id: idOf(it), top, it: structuredClone(as(it)), said: repliesFor(S, it.value, top) });
  return true;
}

/** Did anybody name this price for it this week? Then you can ask it. */
export const wasNamed = (S, id, price) => { const c = askedNow(S); return c?.id === id && c.said.some((r) => r.price === price); };

export const wasRight = (c, r) => Math.abs(r.price - c.top) <= c.top * PC.near;

/** How often somebody has been right so far. This week's answer isn't known yet. */
export function recordOf(S, who) {
  const past = S.checks.filter((c) => c.week >= 1 && c.week < S.week).flatMap((c) => c.said.filter((r) => r.who === who).map((r) => wasRight(c, r)));
  return { right: past.filter(Boolean).length, of: past.length };
}

/** Everybody who has answered you, the best first. */
export const regulars = (S) => NAMES.map((who) => ({ who, ...recordOf(S, who) })).filter((r) => r.of).sort((a, b) => b.right / b.of - a.right / a.of || b.of - a.of);
