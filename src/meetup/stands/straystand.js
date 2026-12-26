// The basket at the cat café, close up: the caps that the cats have had, and the three people who miss one.
// closeup.js has the people behind it and the card beside it, and strays.js the rules.

import { burst } from '../../ui/motion.js';
import { SCULPTS } from '../../caps/sculpts.js';
import { canAdjust, capById, giveBack } from '../../season/season.js';
import { lighter, shownOn } from '../meetup.js';
import { EVENTS, STRAY } from '../talk/sayings.js';
import { STRAYS, basket, isBack, notTheirs } from './strays.js';
import { capCard } from './standparts.js';
import { another, fill, lineFor } from '../talk/talk.js';

const lower = (word) => word.toLowerCase();

/** The basket. `list` has everything there is at the meetup, and `at.stand` what you picked. `wear(uid)` is the key that takes a cap to your own table, or null. */
export function strayTable(play, { at, list, say, crew, changed, wear }) {
  const { S, h, key, cx, wide, picture, badge, made, roll, thock, kept, wholeBoard } = play;
  const owners = list.filter((s) => s.lost), found = basket(owners), left = () => found.filter((f) => !isBack(S, f.name)), size = wide() ? 116 : 62;
  const my = (at.stand ??= { nth: found[0]?.nth, cap: null, last: null });
  const tray = h('div', { class: 'closer-tray strays' }), rows = h('div', { class: 'recipe owners' }), el = h('div', { class: 'pour-table' }, tray, rows);
  const theirs = (s) => shownOn(lighter(S, s).own);

  /** Hold the cap out to one of them. */
  function give(s) {
    const it = giveBack(S, owners, my.nth, s.name);
    if (!it) return;
    kept();
    if (!it.yes) {
      thock({ pitch: 0.7, gain: 0.5 });
      say(fill(another(STRAY[s.lost.by]), { colour: lower(s.lost.cap.colour), maker: SCULPTS[s.lost.cap.sculpt].maker }));
      crew()?.say();
    } else {
      const done = !left().length;
      my.last = it.gives === 'cap' ? S.event.cap.uid : my.last;
      my.ticket ||= it.ticket;
      my.nth = left()[0]?.nth ?? my.nth;
      my.cap = null;
      roll(done ? 8 : 4);
      say(another(done ? STRAY.all : STRAY[it.gives]));
      crew()?.all(done ? 'cheer' : 'smile');
      if (done) burst(tray, ['#ffd23f', '#3fe08a', '#35b7ff', '#ff7ab8', '#ffffff'], 110);
    }
    changed(true);
  }
  const thanks = (name) => ({ cash: () => `Gave you $${STRAYS.cash(S.week)}.`, cap: () => `Gave you ${S.event.cap.name}.`, word: () => 'Put in a good word for you.' })[S.event.thanks?.[name]]?.() ?? 'Has it back.';

  function refresh() {
    if (!found.length) {
      tray.replaceChildren(h('p', {}, 'An empty basket'));
      rows.replaceChildren(h('p', {}, h('b', {}, 'The cats behaved themselves this week.'), ' Nobody is missing a cap. They\'re all a bit suspicious.'));
      return;
    }
    tray.replaceChildren(...found.map(({ cap, nth, name }) => { const back = isBack(S, name), no = notTheirs(S, nth); return h('button', { type: 'button', class: cx('pedestal', back && 'back'), 'data-key': `stray-${nth}`, 'aria-pressed': String(!my.cap && nth === my.nth), title: `${cap.name}, ${made(cap)}`, onclick: () => { my.nth = nth; my.cap = null; thock({ pitch: 1, gain: 0.3 }); changed(true); } },
      picture(cap, size), badge(cap), h('span', { class: 'price' }, back ? `Back with ${name}` : no.length ? `Not ${no.join('\'s, not ')}'s` : 'Whose is it?')); }));
    rows.replaceChildren(...owners.map((s) => {
      const { own } = lighter(S, s), back = isBack(S, s.name), asked = notTheirs(S, my.nth).includes(s.name), open = !isBack(S, found.find((f) => f.nth === my.nth).name);
      return h('div', { class: cx('owner', back && 'back') }, h('h3', {}, s.name, h('span', {}, back ? ` ${thanks(s.name)}` : ' is missing one')),
        wide() && wholeBoard(own, { width: 296 }),
        h('div', { class: 'theirs' }, theirs(s).map((cap) => h('button', { type: 'button', 'data-key': `on-${cap.uid}`, 'aria-pressed': String(my.cap === cap.uid), title: `${cap.name}, ${made(cap)}`, onclick: () => { my.cap = cap.uid; changed(true); } }, picture(cap, wide() ? 60 : 44, 64)))),
        !back && key(asked ? 'It isn\'t theirs' : 'Give it back', () => give(s), { id: `give-${s.id}`, mini: true, disabled: asked || !open || !!my.cap, title: my.cap ? 'Pick a cap from the basket first' : undefined }));
    }));
  }
  function about() {
    if (!found.length) return [null, h('p', { class: 'soft' }, 'Try the café. The coffee is good, and mostly hair free.')];
    const on = my.cap && owners.flatMap(theirs).find((c) => c.uid === my.cap), cap = on ?? found.find((f) => f.nth === my.nth).cap, got = !left().length && my.last && (capById(S, my.last) ?? S.event.cap);
    return got && !on ? capCard(play, got, h('span', { class: 'good' }, canAdjust(S) ? 'Yours, for your help' : 'It comes home with you')) : capCard(play, cap, on ? h('span', { class: 'soft' }, `On ${owners.find((s) => theirs(s).includes(on)).name}'s keyboard`) : null);
  }
  const subtitle = () => { const n = left().length; return !found.length ? 'Nothing in the basket' : n ? 'Each one belongs with another by the same maker. If there isn\'t one, go by the colour.' : my.ticket ? 'All right first time. That got you another raffle ticket.' : 'Everybody has theirs back.'; };
  const call = () => (my.last && capById(S, my.last) ? wear(my.last) : null);
  return { el, refresh, about, call, subtitle, line: () => (found.length && !left().length ? lineFor(`${S.seed}/${S.week}/strays`, EVENTS.strays.done) : null) };
}

/** What to say of it in the hall. */
export const strayNote = (S, stop) => { const n = stop.found.filter((f) => !isBack(S, f.name)).length; return !stop.found.length ? 'An empty basket' : n ? `${n} cap${n > 1 ? 's' : ''} to give back` : 'All given back'; };
