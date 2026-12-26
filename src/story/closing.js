// How your first season ends, which is the way it began, seen from the other side of the table.
// The convention closes, and the people you have met come to say goodbye. By the door somebody
// has a Keychron that nobody looks at twice, so you sit down with them and give them a blind bag.
// Then there are noodles, and at 2:11 am, when you were looking up keycaps eight weeks ago, they
// write that the bag is open. On Sunday morning there is a list of people where there was one of
// keycaps. The last scene is the first one of the opening again: a Saturday, 8 pm, and a door. This
// time you say hello. lastnight.js knows who they are, and the game goes on with the next season.

import { kitFor } from '../season/kits.js';
import { still } from '../ui/motion.js';
import { enlarge } from '../ui/frame.js';
import { CROWD, portraitOf } from '../meetup/crowd.js';
import { cast } from '../room/looks.js';
import { weeksIn } from '../season/season.js';
import { isRegular, regularLook } from '../meetup/regulars.js';
import { readyHall } from '../meetup/hall/hall.js';
import { VENUES } from '../meetup/hall/venues.js';
import { planOf } from '../meetup/hall/hall-map.js';
import { painted, readyStops } from '../meetup/meetup.js';
import { firstMeetup } from '../meetup/firstmeetup.js';
import { bag } from './opening.js';
import { bookmark, onStage, storyteller } from './story.js';
import { PACES } from './pace.js';
import { lastNight, supper } from './lastnight.js';

const { floor, round, sin } = Math;
const AFTER = 'noodles';                               // where everybody goes once it is over

/** `play` has the same as for the opening. done() goes on to how the season went. */
export function closingScreens(play) {
  const { h, cx, wide, plain, react, thock, roll, burst, later, wholeBoard } = play;
  const now = bookmark(), { quip, hall } = onStage(play, now);

  let made = { key: null };
  const night = () => { const { S } = play, key = `${S.seed}/${S.season}`; return made.key === key ? made : (made = { key, ...lastNight(S) }); };
  /** Your best caps, on the shelf over your desk. */
  const shelf = () => [...play.S.caps].sort((a, b) => b.value - a.value).slice(0, 6).map(plain);
  /** Somebody looks the same whenever you see them. */
  const lookOf = (name) => (isRegular(name) ? regularLook(name, weeksIn(play.S)) : cast(kitFor(play.S.week), `person/${name}`, 1)[0].look);

  /** A few people you know by name, `across` stage pixels wide. `x` is where they are, from 0 to 1, and `acts` what they do in turn. */
  function figures(who, across, zoom, cls = 'crowd') {
    const w = round(across / zoom), by = enlarge(w, across), c = h('canvas', { class: cls, width: w * by, height: CROWD.h * by, 'aria-hidden': 'true', style: { width: `${across}px` } }), ctx = c.getContext('2d');
    const kit = kitFor(play.S.week), people = who.map((one, i) => ({ ...one, person: { look: lookOf(one.name), art: null }, beat: i * 0.7 })), from = performance.now();
    (async function step() {
      const t = still() ? 0 : (performance.now() - from) / 1000, drawn = [];
      for (const p of people) { const acts = typeof p.acts === 'function' ? p.acts() : p.acts, act = acts[floor((t + p.beat) / 1.7) % acts.length]; drawn.push([p, await portraitOf(p.person, act === 'clap' ? `clap${'AB'[floor(t * 7) % 2]}` : act, kit)]); }
      if (!c.isConnected) return;
      ctx.imageSmoothingEnabled = false;
      ctx.setTransform(by, 0, 0, by, 0, 0);
      ctx.clearRect(0, 0, w, CROWD.h);
      for (const [p, art] of drawn) ctx.drawImage(art, round(w * p.x - 46), 5 + (!still() && sin(t * 1.6 + p.beat * 3) > 0.4 ? 1 : 0));
      setTimeout(() => requestAnimationFrame(step), still() ? 400 : 80);
    })().catch((e) => console.warn('Nobody came to say goodbye.', e));
    return c;
  }

  /** The convention, as you walk back to your table and they turn the lights off, a row at a time. */
  function lightsOut() {
    const { S } = play, { venue } = night(), kit = kitFor(S.week), others = readyStops(S);
    const boards = planOf(venue).boards.map(({ id }, i) => { const own = id === 'you' ? { own: S, shell: kit.panel } : others.find((o) => o.id === id); return own ? painted(own.own, own.shell, kit.mat[i % 3]) : null; });
    return hall({ key: `${S.seed}/last`, venue, seed: `${S.seed}/${S.week}`, boards, label: `${VENUES[venue].name}. The lights are going out and people are packing up`, walk: 1300 });
  }

  /** Your table, with three of them on the other side of it. */
  function goodbyes() {
    const { friends } = night(), size = wide() ? 1052 : 390;
    return h('div', { class: 'showing' },
      h('div', { class: 'byes' }, friends.map(({ name, says }, i) => { const p = quip(says, 2400 + i * 2600, '', name); p.prepend(h('b', {}, name)); return p; })),
      figures(friends.map(({ name }, i) => ({ name, x: [0.165, 0.5, 0.835][i], acts: [['smile', 'watch', 'smile', 'clap'], ['watch', 'smile', 'photo', 'smile'], ['smile', 'aside', 'smile', 'watch']][i] })), size, 2),
      wholeBoard(play.S, { width: wide() ? 830 : 370 }));
  }

  /** The table by the door. It's yours from eight weeks ago, with somebody else at it. */
  function byTheDoor(fresh) {
    const { fresh: { name }, theirs } = night();
    let spoken = !fresh || still();
    if (!spoken) later(7400, () => { spoken = true; });
    return h('div', { class: 'showing alone' }, figures([{ name, x: 0.5, acts: () => (spoken ? ['smile', 'wow', 'smile', 'watch'] : ['down', 'aside', 'down', 'bored']) }], wide() ? 920 : 390, 2),
      wholeBoard(theirs, { width: wide() ? 900 : 370 }), quip('Oh, a Keychron! That was my first one, too.', 6600, 'yours'));
  }

  /** And what was in your pocket. */
  function theBag(fresh) {
    const { fresh: { name }, theirs } = night(), kit = kitFor(play.S.week), pouch = h('div', { class: 'pouch given', 'aria-hidden': 'true' }, bag(kit));
    if (fresh) later(still() ? 0 : 1900, () => burst(pouch, ['#ffd23f', kit.accent, kit.alpha], 40));
    return h('div', { class: 'showing alone' }, quip('For me? What do I owe you?', 3400, '', name), figures([{ name, x: 0.5, acts: ['wow', 'smile', 'down', 'wow'] }], wide() ? 920 : 390, 2),
      h('div', { class: 'giving' }, wholeBoard(theirs, { width: wide() ? 900 : 370 }), pouch));
  }

  /** Noodles, with everybody. The keyboards have come along, and each of them has a bowl next to it. */
  function noodles() {
    const { S } = play, { friends } = night();
    return h('div', { class: 'supper' }, hall({ key: `${S.seed}/after`, venue: AFTER, seed: `${S.seed}/after`, boards: supper(S, AFTER, kitFor(S.week)), label: `${VENUES[AFTER].name}, late at night and full of people you know`, walk: 700 }),
      quip('It isn\'t lost. It\'s in the post.', 4000, '', friends[0].name), quip('It\'s been in the post since March!', 6600, '', friends[1].name));
  }

  /** The list on your desk. In week 1 there was one just like it, with keycaps on it. */
  function people() {
    return h('div', { class: 'wants met' }, h('h2', {}, 'Met'), h('ul', {}, night().people.map(({ name, where }, i) => h('li', { class: i ? undefined : 'theone', style: { '--n': i } },
      figures([{ name, x: 0.5, acts: [['smile', 'watch', 'smile', 'wow'], ['watch', 'smile'], ['smile', 'watch']][i % 3] }], wide() ? 138 : 92, wide() ? 1.5 : 1, 'face'), h('b', { class: cx(name.length > 14 && 'long') }, name), h('span', {}, where)))));
  }

  /** It's 2:11 am, and they have found out where it goes. */
  function theirEsc() {
    const { fresh: { name }, opened } = night(), said = quip('I put it where Esc was. ARE THERE MORE??', 4200, '', name);
    said.prepend(h('b', {}, name));
    return h('div', { class: 'showing late' }, said, figures([{ name, x: 0.5, acts: ['wow', 'smile', 'photo', 'wow', 'cheer'] }], wide() ? 640 : 390, wide() ? 2 : 1.5), wholeBoard(opened, { width: wide() ? 660 : 310 }));
  }

  /** The first meetup of the next season. You come in at the door, as you did the first time. */
  function nextDoor() {
    const { S } = play, { next } = night(), { venue, tables } = firstMeetup(next), kit = kitFor(S.week), boards = tables.map((b) => b ?? painted(S, kit.panel, kit.mat[0]));       // this time yours is on your table
    return h('div', { class: 'supper again' }, hall({ key: `${next.seed}/first`, venue, seed: `${next.seed}/first`, boards, label: `${VENUES[venue].name}, with the lights on and somebody new by the door`, walk: 1800 }),
      quip('Is anybody sitting here?', 6000, '', 'somebody new'), quip('You are. What have you brought?', 8400, 'yours'));
  }

  const SCENES = [
    { id: 'lights', out: true, go: 'Pack up slowly', hold: 2800,                            // the last lights go out at 7.8 seconds, see opening.css, and the last word comes after that
      head: () => 'Saturday, 10 pm',
      text: () => `They're turning the lights off, a row at a time. Your board had ${play.S.result?.flex ?? 0} Clout tonight. By Tuesday nobody will remember the number, and that includes you.`,
      enter: () => { for (let i = 0; i < 4; i++) later(3000 + i * 1600, () => thock({ pitch: 0.55 - i * 0.04, deep: 1, gain: 0.5 })); },
      show: lightsOut },
    { id: 'bye', out: true, go: 'Find your coat', hold: 900,
      head: () => 'Your table',
      text: () => (night().strangers ? 'You\'ve talked to them on the forum for eight weeks. It turns out they have faces, and they\'re nice ones.' : 'Eight weeks ago you didn\'t know anybody in this room. Now it takes you forty minutes to get to the door.'),
      show: goodbyes },
    { id: 'newcomer', out: true, go: 'Feel in your pocket',
      head: () => 'By the door',
      text: () => 'It\'s somebody\'s first meetup. Everybody has said something nice about their keyboard and moved on. You know that chair. You take the other one.',
      hold: 1000,                                         // you sit down before you say anything
      show: byTheDoor },
    { id: 'given', out: true, go: 'Ask if they\'re hungry', hold: 1000,
      head: () => 'One blind bag',
      text: () => 'You\'ve carried a spare one all evening without knowing why. It rattles. You tell them it costs nothing, but they have to come back next time.',
      enter: () => { for (let i = 0; i < 5; i++) later(1200 + i * 120, () => thock({ pitch: 1.4 - i * 0.08, gain: 0.3 })); },
      show: theBag },
    { id: 'supper', out: true, go: 'Stay a bit longer', hold: 1200,
      head: () => 'Noodles, 11:40 pm',
      text: () => 'There are nine of you at a table for six. Nobody has said the word Clout since the door, and your face hurts from laughing.',
      enter: () => { for (let i = 0; i < 32; i++) later(400 + i * 270 + (i % 3) * 70, () => thock({ pitch: 1.7 + ((i * 5) % 7) * 0.08, gain: 0.08 })); },
      show: noodles },
    { id: 'late', go: 'Tell them everything', hold: 1000,
      head: () => '2:11 am',
      text: () => 'You only meant to check that everybody got home. Somebody has opened a blind bag, and has questions. You remember having those.',
      room: () => play.setRoom({ site: 'thockboard', caps: shelf(), time: 1, clock: 2.2 }),
      enter: () => { later(1200, () => react('wow', '!')); later(5600, () => react('type')); },
      show: theirEsc },
    { id: 'after', go: 'See you at the next one', hold: 1400,
      head: () => 'Sunday, 9 am',
      text: () => 'You came for the keycaps, and they\'re lovely. But when somebody asks you what the best part was, you find that you\'re telling them about people.',
      room: () => play.setRoom({ site: 'title', caps: shelf(), time: 0.05, clock: 9 }),
      enter: () => { roll(5, 0.5); react('sip'); later(5200, () => react('wave')); },
      show: people },
    { id: 'again', out: true, go: 'Say hello', hold: 1400,
      head: () => 'Saturday, 8 pm',
      text: () => 'Another room, another table, and somebody who doesn\'t know anybody yet. Pull out a chair. The best part hasn\'t happened yet.',
      enter: () => { for (let i = 0; i < 48; i++) later(300 + i * 190 + (i % 5) * 50, () => thock({ pitch: 0.8 + ((i * 7) % 9) * 0.09, gain: 0.1 + ((i * 5) % 4) * 0.03 })); },
      show: nextDoor },
  ];

  /** All three places, and everybody in them, so that nothing has to load once the lights go out. */
  const ready = () => Promise.all([readyHall(night().venue), readyHall(AFTER), readyHall(firstMeetup(night().next).venue)]).catch(() => {});
  return storyteller(play, now, { label: 'The last night of the season', pace: PACES.closing, soft: true, scenes: SCENES, done: play.done, ready });
}
