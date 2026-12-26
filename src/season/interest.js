// Interest checks on Thockboard. Before a keycap set is sold, somebody asks who would
// buy it: the [IC] thread. People say yes, ask for a cheaper base kit, or point out a set
// that looks the same. If enough of them say yes, the group buy opens two weeks later on
// Setlist and the thread is locked with a link to it. If not, nothing is ever made.
//
// The sets are real, and every one of them has been sold before, so these threads ask about
// another run. Whoever posts them is made up, like everyone on the forum.
//
// season.js says when it can happen. `S` is its season, and there is no DOM here.

import { dice, hash } from './chance.js';
import { KEYSETS, RUNNING } from '../gear/keysets/keysets.js';
import { goesWith, owns } from './setmarket.js';

export const IC = {
  hours: 1,              // to fill in the form
  wait: 2,               // weeks until the group buy opens
  arrives: 2,            // and the soonest it can be here after that
  odds: [0.45, 0.7],     // how likely a set is to open if you say nothing
  yes: 0.2,              // how much a yes adds to that. You tell your friends as well
  cut: 0.2,              // what a smaller base kit takes off the price, and off what the set sells for later
  same: 0.35,            // how much less likely it is once people agree that there is one like it
  near: 12,              // two sets with colours closer than this look the same,
  far: [22, 36],         // and with these nobody would mix them up
};

const WHO = ['kitcount_kit', 'novelty_nell', 'rowfourrob', 'swatchbook_sue', 'basekit_bo', 'moq_morgan'];

// --- which sets look alike ----------------------------------------------------------------

/** A colour as the eye takes it: how light it is, how red or green, and how yellow or blue (CIELAB). */
function look(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92));
  const [x, y, z] = [(0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047, 0.2126 * r + 0.7152 * g + 0.0722 * b, (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883].map((t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116));
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const looks = new Map();
/** The same few hundred colours are compared all the time, so each is worked out once. */
const seen = (hex) => { if (!looks.has(hex)) looks.set(hex, look(hex)); return looks.get(hex); };
const apart = (a, b) => { const [p, q] = [seen(a), seen(b)]; return Math.hypot(...p.map((v, i) => v - q[i])); };
/** How different two sets look. The letters count most, because they are most of the keyboard. */
export const gapOf = (a, b) => 0.35 * apart(a.alpha[0], b.alpha[0]) + 0.3 * apart(a.mod[0], b.mod[0]) + 0.15 * apart(a.accent[0], b.accent[0]) + 0.1 * apart(a.alpha[1], b.alpha[1]) + 0.1 * apart(a.mod[1], b.mod[1]);

const REAL = Object.values(KEYSETS).filter((k) => !k.generic);
/** The set that somebody in the thread says it looks like. Now and then they are right. */
function likeness(k, d) {
  const all = REAL.filter((x) => x !== k).map((x) => ({ id: x.id, gap: gapOf(k, x) })).sort((a, b) => a.gap - b.gap);
  const near = all.filter((x) => x.gap < IC.near).slice(0, 3), far = all.filter((x) => x.gap >= IC.far[0] && x.gap <= IC.far[1]).slice(0, 8);
  const same = near.length > 0 && (d.odds(0.75) || !far.length);
  return { like: d.pick(same ? near : far.length ? far : all.slice(-3)).id, same };
}

// --- a season's threads -------------------------------------------------------------------------

/** What another run would cost. A set that everybody wants costs more than it did the first time, so it is never a bargain to resell. */
export const plannedPrice = (k) => Math.max(k.buy, Math.round(k.resale / 1.35));
const POOL = [...new Set([...RUNNING, ...REAL.filter((k) => k.buy >= 90).map((k) => k.id)])];

const live = (S) => S.ics.filter((c) => c.state === 'open');
/** Sets that nobody else sells, because they are still being asked about. */
export const askedAbout = (S) => live(S).map((c) => c.set);

/** This week's thread, if there is one. */
export const checkNow = (S) => S.ics.find((c) => c.week === S.week) ?? null;
/** The one that was to open this week, and either did or didn't. */
export const checkDone = (S) => S.ics.find((c) => c.opens === S.week) ?? null;

/** Post this week's thread. It favours sets that suit your caps, as the shops do. */
export function startCheck(S) {
  const opens = S.week + IC.wait;
  const d = dice(hash(`interest/${S.seed}/${S.week}`)), taken = [...S.shop.map((o) => o.set), ...S.ics.map((c) => c.set)];
  const free = POOL.filter((id) => !taken.includes(id) && !owns(S, id)).map((id) => ({ id, weight: S.caps.some((c) => goesWith(KEYSETS[id], c) === 'name') ? 8 : 1 }));
  if (!free.length) return;
  let ticket = d.next() * free.reduce((sum, x) => sum + x.weight, 0);
  const { id } = free.find((x) => (ticket -= x.weight) < 0) ?? free[0];
  S.ics.push({ week: S.week, opens, set: id, who: WHO[(S.seed + S.week) % WHO.length], price: plannedPrice(KEYSETS[id]), odds: Math.round(d.in(...IC.odds) * 20) / 20, ...likeness(KEYSETS[id], d), state: 'open' });
}

/** Two weeks on, the group buy opens or it doesn't. Gives back the one that does. */
export function settleCheck(S) {
  const c = checkDone(S);
  if (!c || c.state !== 'open') return null;
  c.state = dice(hash(`interest/${S.seed}/${c.week}/opens`)).next() < c.odds ? 'made' : 'dropped';
  return c.state === 'made' ? c : null;
}

export const SAYS = ['yes', 'small', 'same'];
/**
 * Fill in the form: 'yes', a 'small'er base kit, or that it's the 'same' as the other set. Gives back
 * whether you could, and `earn` is called when people thank you for it.
 */
export function fillIn(S, say, earn) {
  const c = checkNow(S);
  if (!c || c.said || !SAYS.includes(say) || S.hours < IC.hours) return false;
  S.hours -= IC.hours;
  c.said = say;
  if (say === 'yes') c.odds = Math.min(0.95, Math.round((c.odds + IC.yes) * 100) / 100);
  if (say === 'small') { c.price = Math.round(c.price * (1 - IC.cut)); c.small = true; }
  if (say === 'same' && c.same) { c.odds = Math.max(0.05, Math.round((c.odds - IC.same) * 100) / 100); earn(); }
  return true;
}
