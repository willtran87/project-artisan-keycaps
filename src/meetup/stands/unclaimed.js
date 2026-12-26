// The shelf at The Sorting Office: five parcels that nobody has come for. The labels have come off, but
// the ledger still says what was sent, how it was packed and where from. So you weigh them, shake
// them and read the postmarks, and keep the one that you think has the cap you want.
//
// What is in them is in the season, as `S.event`, and season.js deals it. No DOM in here.

import { dice, hash } from '../../season/chance.js';

/** How big a run each cap is from, and the most that it's worth. One of them is worth finding. */
export const SENT = [{ run: 25, most: 45 }, { run: 25, most: 60 }, { run: 25, most: 80 }, { run: 10, most: 100 }, { run: 10, most: 180, least: 115 }];

/** How somebody packed it: what the ledger says, in full and on a phone, and what you hear when you shake it. */
export const PACKED = [
  { id: 'tin', says: 'in a tin', short: 'Tin', hear: 'It rattles, like something small in a tin.' },
  { id: 'wrap', says: 'in bubble wrap', short: 'Bubble wrap', hear: 'Nothing moves. Something squeaks a bit.' },
  { id: 'sweets', says: 'with a bag of sweets', short: 'Sweets', hear: 'It rustles. There are sweets in there.' },
];
/** How much postage they paid, by what it weighs. The scales say it in grams. */
export const POSTAGE = [{ upTo: 50, from: 24, says: 'up to 50 g' }, { upTo: 100, from: 56, says: 'up to 100 g' }, { upTo: 250, from: 118, says: 'up to 250 g' }];
const TOWNS = ['Leeds', 'Utrecht', 'Porto', 'Busan', 'Oslo', 'Tucson', 'Taipei', 'Ghent', 'Perth', 'Krakow', 'Osaka', 'Quebec'];
/** What you can do with a parcel. */
export const LOOKS = ['weigh', 'shake', 'read'];

const FACTS = ['packed', 'post', 'town'], N = SENT.length;
/**
 * How each of them was sent: [{ packed, post, town, grams }], by the places in the lists above, with the names of the `towns`. No two were sent
 * the same way, and for the best one it takes more than one look.
 */
export function dealt(S) {
  const d = dice(hash(`${S.seed}/${S.week}/parcels`)), left = [...TOWNS], towns = Array.from({ length: 3 }, () => left.splice(d.int(0, left.length - 1), 1)[0]);
  const alike = (list, i) => FACTS.map((f) => list.filter((o) => o[f] === list[i][f]).length - 1);
  for (;;) {
    const sent = Array.from({ length: N }, () => ({ packed: d.int(0, 2), post: d.int(0, 2), town: d.int(0, 2) }));
    if (new Set(sent.map((o) => FACTS.map((f) => o[f]).join())).size < N || alike(sent, N - 1).some((n) => n < 1)) continue;
    const order = sent.map((_, i) => [d.next(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);          // which of them is in the first parcel on the shelf, the second and so on
    return { towns, sent: sent.map((o) => ({ ...o, grams: d.int(POSTAGE[o.post].from, POSTAGE[o.post].upTo - 1) })), order };
  }
}

/** What you have found out about the parcel that is `nth` on the shelf: { weigh, shake, read }, each with a few words or undefined. */
export function known(S, nth) {
  const { sent, order, towns, looked } = S.event, it = sent[order[nth]], did = looked[nth] ?? [];
  return { weigh: did.includes('weigh') ? `${it.grams} g` : undefined, shake: did.includes('shake') ? PACKED[it.packed].hear : undefined, read: did.includes('read') ? towns[it.town] : undefined };
}
/** Is what you know of a parcel true of something in the ledger? */
export function couldBe(S, nth, i) {
  const { sent, order, looked } = S.event, it = sent[order[nth]], did = looked[nth] ?? [], o = sent[i];
  return (!did.includes('weigh') || o.post === it.post) && (!did.includes('shake') || o.packed === it.packed) && (!did.includes('read') || o.town === it.town);
}
/** Is there still one to be had? */
export const canKeep = (S) => S.phase === 'meetup' && S.event?.what === 'post' && S.event.kept === undefined;
/** Weigh, shake or read one. */
export function handle(S, nth, what) {
  if (!canKeep(S) || !LOOKS.includes(what) || S.event.order[nth] === undefined || S.event.looked[nth]?.includes(what)) return false;
  (S.event.looked[nth] ??= []).push(what);
  return true;
}
