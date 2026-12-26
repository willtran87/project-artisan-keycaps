// Taking part in the hobby. The places are invented and stand for kinds of site,
// not for real ones, and so are the people who post there. Like season.js, this
// file has no DOM and never calls Math.random.

import { RULES } from './season.js';
import { dice, hash } from './chance.js';
import { THREADS } from './threads.js';
import { chatLines } from '../meetup/talk/talk.js';

export { THREADS };

/** The sites on the player's monitor, and which drops each one carries. */
export const SITES = [
  { id: 'capfeed', name: 'Capfeed', about: 'Raffles', holds: (d) => d.kind === 'raffle' && !d.private },
  { id: 'clacker', name: 'Clacker', about: 'Chat server', holds: (d) => d.private || d.kind === 'flash' },
  { id: 'thockboard', name: 'Thockboard', about: 'Forum', holds: (d) => d.kind === 'group' },
  { id: 'luckydip', name: 'Lucky Dip', about: 'Blind boxes', holds: (d) => d.kind === 'box' },
];

function shuffle(list, seed) {
  const all = [...list], d = dice(hash(seed));
  for (let i = all.length - 1; i > 0; i--) { const j = d.int(0, i); [all[i], all[j]] = [all[j], all[i]]; }
  return all;
}

/** This week's thread, with its answers in a random order. The same season always asks the same things, also when there are more of them by now. */
export function threadFor(S) {
  const order = shuffle(THREADS.slice(0, S.threads).keys(), `${S.seed}/threads`);
  const thread = THREADS[order[(S.week - 1) % order.length]];
  const answers = shuffle(thread.answers.map((text, i) => ({ text, right: i === 0 })), `${S.seed}/${S.week}/answers`);
  return { ...thread, answers };
}

/** What you replied this week: { week, pick, right }, or null. */
export const replied = (S) => (S.helped?.week === S.week ? S.helped : null);

/** Spend an hour answering this week's thread. Good advice earns Rep. */
export function reply(S, pick) {
  const answer = threadFor(S).answers[pick];
  if (S.phase !== 'drops' || !answer || replied(S) || S.hours < 1) return false;
  S.hours--;
  if (answer.right) S.rep = Math.min(RULES.maxRep, S.rep + 1);
  S.helped = { week: S.week, pick, right: answer.right };
  return true;
}

export const REGULARS = ['clackmaster9k', 'tactile_tina', 'sixtypercent', 'moundsofcaps', 'budgetkeeb', 'onemorecap', 'linear_larry', 'switchtester'];
/** Others who are often about, in the chat and at meetups. */
export const LOCALS = ['ortho_otto', 'spacebarbara', 'numlock_ness', 'wristrest_wren', 'barebones_bo', 'capslock_carl', 'fkey_faye', 'homerow_hana', 'gasket_gus', 'pcb_priya', 'lube_station_lou', 'stab_rattle_ray', 'tilde_tomas', 'numpad_nadia', 'backlit_bea'];

/** What people are saying about this week's drops, and about nothing much, as { who, text }. An answer to the line before it has `to`. */
export function chatter(S) {
  const raffles = S.drops.filter((d) => d.kind === 'raffle' && !d.private), flash = S.drops.find((d) => d.kind === 'flash');
  const rare = [...raffles].sort((a, b) => a.cap.edition - b.cap.edition || a.odds - b.odds)[0], easy = [...raffles].sort((a, b) => b.odds - a.odds)[0];
  const about = ({ cap, odds }) => ({ name: cap.name, odds: `${Math.round(odds * 100)}%`, pieces: cap.edition === 1 ? 'a one of one' : `only ${cap.edition} pieces` });
  const lines = chatLines(S, { rare: rare && about(rare), easy: easy && easy !== rare && about(easy), flash: flash && !flash.done, private: S.drops.some((d) => d.private) }, S.week >= RULES.weeks);
  const who = shuffle([...REGULARS, ...LOCALS], `${S.seed}/${S.week}/who`);
  return lines.map((line, i) => ({ who: who[i], ...line }));
}
