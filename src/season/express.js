// The week of the convention, when nothing that comes by post is late for it.
//
// The whole hobby is packing for the big show, so makers, shops and collectors all send by
// express. What was on its way comes on that week's Mail Day, group buys too, and what you
// pay for after that is at your door the same day. Nothing runs late, no shop closes with your
// money and nobody forgets to post it. So you show the board you were saving up for.
//
// season.js, setmarket.js, mechmarket.js, deskgear.js and cases.js have the one rule from here,
// and the screens say why in the same words. No DOM here.

import { eventAt } from '../meetup/hall/venues.js';

/** The week of the convention, which is the last of a season. */
export const SHOW = 8;
export const isShow = (S) => S.week >= SHOW;
/** The Mail Day that something comes on, if it would otherwise be the one of `week`. */
export const inTime = (week) => Math.min(week, SHOW);
/** Will what you buy at this week's market come for certain? Sellers may only let you down on the other Mail Days. */
export const isSure = (S) => S.week + 1 >= SHOW;

// --- how the screens say it -------------------------------------------------------------------

/** What pops up at the start of the week: what happens, why, and what it means for you. */
export const WHY = {
  title: 'Convention week',
  big: 'Everything gets here before the convention.',
  why: 'The whole hobby is packing for the big show, so makers, shops and sellers all send by express this week.',
  you: 'Whatever you\'re waiting for comes this Mail Day, group buys too. What you buy at the market is yours the same day. So put it all on your board for the big night.',
};
/** Under the market, in a long line or a short one. */
export const HINT = ['Everybody sends by express for the convention, so what you get is yours at once.', 'It all comes by express, so it\'s yours at once.'];

/** Is this the week that everybody meets where the post is sorted? Then what comes next Mail Day waits at the counter there, until you have shown your board. */
export const early = (S) => eventAt(S) === 'post' && !(S.phase === 'meetup' && S.result?.told);
/** Beside a price at the market. */
export const comes = (S) => (isShow(S) ? 'here today, by express' : early(S) ? 'at the counter tonight' : 'comes next Mail Day');
/** The same for what you point at. */
export const Comes = (S) => comes(S).replace(/^./, (c) => c.toUpperCase());
/** Once you have paid for `what`. It only `should` come if the seller could still let you down. */
export const paid = (S, what, should = false) => (isShow(S) ? `Paid. ${what} came by express, so it's yours already.` : `Paid. ${what} ${early(S) ? `${should && !isSure(S) ? 'should be' : 'is'} at the counter tonight` : `${should && !isSure(S) ? 'should come' : 'comes'} next Mail Day`}.`);
/** Once you have shaken on a swap for `what`. `Yours is`, or are, on the way to them. */
export const swapped = (S, what, yours = 'Yours is') => (isShow(S) ? `Swapped. ${what} came by express, so it's yours already.` : `${yours} in the post. ${what} ${early(S) ? 'is at the counter tonight' : 'comes next Mail Day'}.`);
/** The same for when you point at it. */
export const Swaps = (S) => (isShow(S) ? 'You both send by express, so theirs is here today' : `You both post today, and theirs ${early(S) ? 'is at the counter tonight' : 'comes next Mail Day'}`);
/** When something comes that you have paid for, by its `week` and the `name` of that. */
export const due = (S, week, name) => (early(S) && week === S.week + 1 ? 'is at the counter tonight' : `arrives in ${name}`);
/** Where something is that you have bought. */
export const bought = (S) => (isShow(S) ? 'Bought' : 'In the post');
/** The letter that comes with it. */
export const arrived = (S, what) => (isShow(S) ? `${what}, in time for the convention.` : `${what}.`);
/** What a group buy says of its week, by the `name` of that. */
export const dueIn = (week, name) => (week === SHOW ? `${name}, in time for the convention` : name);
/** When the answers to your post are in. Nobody has time for those in the last week. */
export const hear = (S) => (isShow(S) ? 'You\'ll hear back next season.' : 'You\'ll hear back on Mail Day.');
