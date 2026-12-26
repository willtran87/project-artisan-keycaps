// The funfair. Everybody gets a few tokens at the gate. You win more by guessing what a keyboard weighs and by feeling
// for the heaviest switch, and you spend them on the claw machine, which is full of caps, or on the shelf with
// prizes. What you catch or buy is yours, and what is left in your pocket at the end is changed for money.
//
// What there is and how it went is in the season, as `S.event`, and season.js deals the caps. No DOM in here.

import { dice, hash } from '../../season/chance.js';
import { REALS } from '../../gear/boards/realboards.js';
import { SWITCHES } from '../../gear/switches/switches.js';

const { abs, round } = Math;

export const FAIR = {
  tokens: 3,             // at the gate
  go: 2,                 // what a go on the claw machine costs
  back: 1,               // and what it gives back when it drops something
  grip: 0.036,           // how far beside the middle of a cap the claw still holds it, with the width of the machine as 1
  change: 2,             // dollars for each token that is left when you go home
  guess: [[0.05, 4], [0.15, 3], [0.3, 2], [Infinity, 1]],            // tokens for how far you were off, as a part of the weight
  feel: [4, 2, 1, 1, 1], // and for the heaviest switch, the next heaviest and so on
  weights: 3, rounds: 2, // how many keyboards there are to guess, and trays of switches
  scale: [0.2, 4],       // the lightest and the heaviest that you can say, in kilos
};
/** The caps in the claw machine: how big a run each is from, and the most that it's worth. */
export const CAUGHT = [{ run: 25, most: 45 }, { run: 25, most: 60 }, { run: 25, most: 60 }, { run: 25, most: 80 }, { run: 10, most: 100 }, { run: 10, most: 160, least: 100 }];
/** The shelf, and what each thing costs in tokens. */
export const SHELF = [{ kind: 'cap', run: 25, most: 90, tokens: 6 }, { kind: 'mat', tokens: 7 }, { kind: 'set', most: 170, tokens: 9 }, { kind: 'cap', run: 10, most: 190, least: 120, tokens: 12 }];

/** Where the caps lie, from one side of the machine to the other: spread out, but not evenly. */
export const pitOf = (S) => { const d = dice(hash(`${S.seed}/${S.week}/pit`)); return CAUGHT.map((_, i) => 0.13 + (0.78 * (i + 0.5 + d.in(-0.22, 0.22))) / CAUGHT.length); };

/** A keyboard whose weight somebody has written down, light enough for the scale. */
const WEIGHED = Object.values(REALS).filter((b) => b.kg >= 0.4 && b.kg <= 3.6);
/** The keyboards on the scale, one after another: a light one, a heavy one and one in between, in some order. */
export function onScale(S) {
  const d = dice(hash(`${S.seed}/${S.week}/scale`)), all = [...WEIGHED].sort((a, b) => a.kg - b.kg || (a.id < b.id ? -1 : 1)), third = all.length / 3;
  return [0, 1, 2].map((i) => [d.next(), d.pick(all.slice(Math.floor(i * third), Math.floor((i + 1) * third))).id]).sort((a, b) => a[0] - b[0]).map(([, id]) => id);
}

/** Switches that somebody has measured, with how hard you have to push to get to the bottom. */
const FELT = Object.values(SWITCHES).filter((s) => s.mx && s.measured && s.curve?.length > 3 && s.force.bottom >= 38 && s.force.bottom <= 95);
export const pushOf = (id) => SWITCHES[id].force.bottom;
/** Two trays of five, in no order. On the first one they are further apart. */
export function trays(S) {
  const d = dice(hash(`${S.seed}/${S.week}/feel`)), used = new Set();
  return [9, 6].map((gap) => {
    let low = d.in(40, gap > 8 ? 46 : 52);
    const tray = [];
    while (tray.length < 5) {
      const near = FELT.filter((s) => !used.has(s.id) && s.force.bottom >= low && s.force.bottom < low + 3), it = near.length ? d.pick(near) : null;
      if (it) { tray.push(it.id); used.add(it.id); low = it.force.bottom + gap; } else low += 1;
      if (low > 95) { low = 40; tray.length = 0; }
    }
    return tray.map((id) => [d.next(), id]).sort((a, b) => a[0] - b[0]).map(([, id]) => id);
  });
}
/** How far down a switch is, from 0 to 1, when you push it with so many grams. */
export function depthAt(id, grams) {
  const { curve } = SWITCHES[id], end = curve.at(-1)[0];
  if (grams >= pushOf(id)) return 1;
  // It stops at the first place that is too much.
  const at = curve.findIndex(([, g]) => g > grams), [mm, g] = curve[at] ?? curve.at(-1), [from, less] = curve[at - 1] ?? [0, 0];
  return Math.min(0.97, (at < 0 ? end : from + ((mm - from) * Math.max(0, grams - less)) / Math.max(1, g - less)) / end);
}

const on = (S) => S.phase === 'meetup' && S.event?.what === 'fair';
/** The keyboard you are to guess now, by its id, or null when you've done them all. */
export const nowWeighing = (S) => S.event.scale[S.event.guesses.length] ?? null;
/** And the tray of switches. */
export const nowFeeling = (S) => S.event.trays[S.event.felt.length] ?? null;
/** What a guess is worth. */
export const forGuess = (kg, said) => FAIR.guess.find(([off]) => abs(said - kg) / kg <= off + 1e-9)[1];

/** Say what the keyboard on the scale weighs. Gives { kg, tokens }, or null. */
export function guess(S, said) {
  const id = on(S) && nowWeighing(S);
  if (!id || !(said > 0)) return null;
  const { kg } = REALS[id], tokens = forGuess(kg, said);
  S.event.guesses.push({ said: round(said * 100) / 100, tokens });
  S.event.tokens += tokens;
  return { kg, tokens };
}
/** Say which switch on the tray is the heaviest. Gives { best, tokens }, or null. */
export function feel(S, id) {
  const tray = on(S) && nowFeeling(S);
  if (!tray?.includes(id)) return null;
  const order = [...tray].sort((a, b) => pushOf(b) - pushOf(a)), tokens = FAIR.feel[order.indexOf(id)];
  S.event.felt.push({ id, tokens });
  S.event.tokens += tokens;
  return { best: order[0], tokens };
}
export const canGrab = (S) => on(S) && S.event.tokens >= FAIR.go && S.event.caught.length < S.event.pit.length;
/** Let the claw down at `x`. Gives the number of the cap that it brings up, -1 for none, or null if you can't. */
export function grab(S, x) {
  if (!canGrab(S)) return null;
  const at = S.event.pit.findIndex((p, i) => !S.event.caught.includes(i) && abs(p - x) <= FAIR.grip);
  S.event.tokens -= at < 0 ? FAIR.go - FAIR.back : FAIR.go;
  if (at >= 0) S.event.caught.push(at);
  return at;
}
export const canBuy = (S, i) => on(S) && !!S.event.shelf[i] && !S.event.shelf[i].sold && S.event.tokens >= S.event.shelf[i].tokens;
