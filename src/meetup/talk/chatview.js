// Talking to somebody at the meetup, as you see it: what you said, what it is about, and what you can say
// next. At a table that is on the card beside it, and with somebody who walks round it lies in front of them.
// closeup.js shows both. The rules are in chatting.js.

import { LEVELS, levelOf, talkWith, tastesOf } from './chatting.js';
import { SWITCHES, playOf } from '../../gear/switches/switches.js';
import { drawSwitch } from '../../gear/gearcards.js';
import { volume } from '../../sound/sound.js';
import { TABLE } from '../tables.js';

/** Whether there is anybody at a stop who has time to talk. */
export const canTalk = ({ kind, id }) => kind === 'chat' || (kind === 'board' && id !== 'you');

/**
 * `at.talking` is whether you are. `changed()` draws the card and its keys again, `say` is them, and `crowd` what everybody there does.
 * `judged` is null, 'passed' or 'failed'. Null if there is nobody to talk to.
 */
export function talking(play, { stop, list, at, judged, say, crowd, changed }) {
  if (!canTalk(stop)) return null;
  const { S, h, key, cx, wide, picture, thock, roll, kept, talked } = play, walks = stop.kind === 'chat', { name } = stop;
  const who = walks ? stop.who : { name, table: stop }, tables = list.filter((s) => s.kind === 'board' && s.id !== 'you' && s.name !== name);
  const talk = talkWith(S, who, { tables, memory: talked.list, judged, sound: volume() > 0 });
  const note = () => { talked.save(); kept(); };
  let news = null;                                     // what you have just found out about them

  const open = () => { Object.assign(at, { talking: true, deal: null, asking: false, page: 0 }); talk.begin(); note(); thock({ gain: 0.6 }); changed(); say(talk.line); };
  const shut = () => { at.talking = false; changed(); say(''); };
  function choose(id) {
    const went = talk.choose(id);
    if (!went) return;
    news = went.closer ? LEVELS[went.closer] : went.learnt;
    note();
    if (went.closer) roll(6, 0.05); else if (went.right || went.mood === 'good') roll(3, 0.05); else thock({ pitch: went.mood === 'bad' ? 0.7 : 1, gain: 0.7 });
    changed();
    say(talk.line);
    crowd(went.closer || went.right ? 'wow' : { good: 'smile', bad: 'aside' }[went.mood] ?? 'watch');
  }

  /** How well you know each other, and what you know about how to talk to them. */
  const known = () => { const level = levelOf(S, name), tastes = tastesOf(S, name); return h('div', { class: 'known' }, h('span', { class: 'hearts', role: 'img', 'aria-label': LEVELS[level] }, [1, 2, 3].map((n) => h('i', { class: cx(n <= level && 'on') }))), h('span', {}, LEVELS[level]), !!tastes.length && h('span', { class: 'tastes' }, tastes.map((t) => h('i', { class: cx(t === news && 'fresh') }, t))), level === 3 && !walks && h('span', { class: 'soft' }, friendNote)); };
  /** Two switches to listen to. */
  const sample = (id, i) => { const s = SWITCHES[id], art = h('canvas', { width: 34, height: 38, 'aria-hidden': 'true' }), ctx = art.getContext('2d'); drawSwitch(ctx, s); return h('button', { type: 'button', class: 'listen', 'data-key': `listen-${i}`, onclick: () => { for (const hit of playOf(s, 1)) thock({ ...hit, at: 0.02 + (hit.at ?? 0) }); drawSwitch(ctx, s, 4); setTimeout(() => drawSwitch(ctx, s), 110); } }, art, h('span', {}, i ? 'Second' : 'First')); };
  const about = () => { const { prop } = talk; return prop && h('div', { class: 'about-it' }, prop.cap ? [picture(prop.cap, wide() ? (walks ? 150 : 120) : 76, 64), h('b', {}, prop.cap.name)] : prop.switches.map(sample)); };
  const replies = () => { const { choices } = talk; return h('div', { class: cx('talk-replies', choices.some((c) => c.cap) && 'with-caps') }, choices.map((c) => h('button', { type: 'button', class: 'reply', 'data-key': `say-${choices.indexOf(c)}`, onclick: () => choose(c.id) }, c.cap && picture(c.cap, wide() ? 76 : 52, 64), h('span', {}, c.text)))); };
  const said = () => h('p', { class: 'you-said', hidden: !talk.you }, h('span', { class: 'soft' }, 'You'), ` ${talk.you ?? ''}`);
  /** Everything but who it is. */
  const panel = () => [said(), about(), talk.over ? h('span', { class: 'soft' }, 'That\'s all they have to say tonight.') : replies()].filter(Boolean);

  const me = { open, shut, talk, panel, known, opener: () => (talk.over ? null : 'Talk'), leave: () => (talk.over || !talk.choices.length ? talk.goodbye : null) };
  if (!walks) return me;

  // Somebody who has no table of their own: what you can say lies in front of them.
  const el = h('div', { class: 'closer-tray talk-tray' });
  if (at.talking !== true) { at.talking = true; talk.begin(); note(); }
  me.stand = { el, refresh: () => el.replaceChildren(...panel()), line: () => talk.line, call: () => null, subtitle: () => who.is ?? '',
    about: () => [null, h('div', { class: 'notes-about' }, known(), h('p', { class: 'soft' }, levelOf(S, name) === 3 ? (who.staff ? 'They put a chair aside for you.' : 'You might see them again at another one of these.') : 'Say what you like. Some people love a joke, and others want you to ask about them.'))] };
  return me;
}
/** What it is worth to be friends with somebody who has a table. */
export const friendNote = `Friends take ${TABLE.friend.off * 100}% off at their table.`;
