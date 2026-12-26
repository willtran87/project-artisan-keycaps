// What people say about your board while you show it, in bubbles over their heads. onlookers.js decides who is there
// and what they say, and play.js when: something quick as a part of the score lights up, and the rest once it is over,
// one after another for as long as you stay.

import { ONLOOKERS, commentary, crowdOf, hear } from './onlookers.js';
import { speak } from '../../sound/voices.js';
import { unseen } from '../../ui/between.js';
import { still } from '../../ui/motion.js';

/** The lines that have ever been said, kept in the browser from one season to the next. */
export const REMARKS = 'resin-lyfe-remarks';
const { max, min, round, abs } = Math;
const PAUSE = { wide: 1000, tall: 1500 };              // how much longer a part of the score takes when somebody has something to say about it
const reading = (text) => max(2.3, 1.1 + text.length * 0.05) * 1000;
const readHeard = () => { try { const list = JSON.parse(localStorage.getItem(REMARKS)); return Array.isArray(list) ? list.filter((id) => typeof id === 'string') : []; } catch { return []; } };

/** `game` has S, h, wide(), kit(), whether to `keep` what has been said, and busy(), when something is in front of the people. */
export function remarksFor(game) {
  const { h, wide } = game;
  let night = { key: '' }, heard = null, turn = 0;

  /** What is said tonight. It stays the same when the page is drawn again, and goes on where it was. `lit` are the parts of the score. */
  function tonight(lit) {
    const { S } = game, key = `${S.seed}/${S.week}/${wide()}`, mine = ++turn;       // whoever is drawn last does the talking
    if (night.key !== key) night = { key, lit, people: null, plan: null, next: 0, last: [] };
    const now = night, plan = () => (now.plan ??= commentary(S, { lit: now.lit, people: now.people ?? [], heard: heard ??= readHeard(), many: ONLOOKERS.said[wide() ? 'wide' : 'tall'] }));
    let scene, air, canvas, talking = false;
    const on = () => mine === turn && scene?.isConnected;

    /** Somebody without a voice of their own, near `by` if somebody spoke before them, and otherwise away from whoever is talking. */
    function anybody(by) {
      const n = now.people.length, front = (n + 1) / 2, head = (i) => canvas.crowd.head(i), busy = [...air.children].filter((b) => !b.classList.contains('gone')).map((b) => b.at), from = by === undefined ? null : head(by);
      const open = now.people.map((p, i) => i).filter((i) => !now.people[i].voice && i !== by && head(i)), wide = canvas.crowd.wide;
      const score = (i) => { const { x } = head(i); return (from ? abs(x - from.x) * 1.4 : busy.length ? -min(...busy.map((b) => abs(b - x))) : 0) + (i < n - front ? 26 : 0) + (now.last.includes(i) ? 60 : 0) + ((i * 37 + now.next * 53) % 29) + (from || x > wide * 0.12 && x < wide * 0.88 ? 0 : 12); };
      return open.sort((a, b) => score(a) - score(b))[0];
    }

    /** Put one bubble up, and a light on the key it is about. It gives who said it, or undefined if they aren't there yet. */
    function say(text, by, ms, { far, uid } = {}) {
      const who = by ?? anybody(), head = who === undefined ? null : canvas.crowd.head(who);
      if (!head) return undefined;
      const { name } = now.people[who], bubble = h('p', { class: 'remark' }, name && h('b', {}, name), text), size = canvas.offsetWidth / canvas.crowd.wide;
      bubble.at = head.x;
      air.append(bubble);
      // As wide as its longest row, so it is measured in one row first.
      const most = wide() ? 400 : 330, edges = wide() ? 30 : 24;
      Object.assign(bubble.style, { whiteSpace: 'nowrap', maxWidth: 'none' });
      const row = bubble.offsetWidth - edges;
      Object.assign(bubble.style, { whiteSpace: '', maxWidth: '', width: row + edges <= most ? '' : `${Math.ceil(min(most, (row / Math.ceil(row / (most - edges))) * 1.16 + edges))}px` });
      const W = air.offsetWidth, half = bubble.offsetWidth / 2, high = bubble.offsetHeight, x = canvas.offsetLeft + head.x * size, to = max(half + 4, min(W - half - 4, x)), roof = scene.classList.contains('scoring') && wide() ? -96 : wide() ? 4 : -20;
      Object.assign(bubble.style, { left: `${round(to - half)}px`, top: `${round(max(roof, canvas.offsetTop + head.y * size - high - 11))}px` });
      bubble.style.setProperty('--to', `${round(max(14 - half, min(half - 14, x - to)))}px`);
      // There is room for two on a wide page, as long as they aren't over each other.
      const others = [...air.children].filter((b) => b !== bubble), clear = (b) => b.offsetLeft + b.offsetWidth + 8 < to - half || b.offsetLeft - 8 > to + half;
      others.forEach((b, i) => { if (!wide() || i < others.length - 1 || !clear(b)) b.remove(); });
      const key = uid && scene.querySelector(`.showing .spot[data-uid="${uid}"]`);
      scene.querySelectorAll('.looked-at').forEach((el) => el.classList.remove('looked-at'));
      key?.classList.add('looked-at');
      setTimeout(() => { bubble.classList.add('gone'); if (!air.querySelector('.remark:not(.gone)')) key?.classList.remove('looked-at'); setTimeout(() => bubble.remove(), 200); }, ms);
      now.last = [...now.last, who].slice(-4);
      canvas.crowd.talk(who, min(2.6, ms / 1000));
      speak(text, name ?? `onlooker ${who}`, { far });
      return who;
    }
    const said = (id) => { hear(heard, id); if (game.keep) try { localStorage.setItem(REMARKS, JSON.stringify(heard)); } catch { /* a private window: they may say it again */ } };

    /** One remark after another, each part of it by somebody else. */
    function next(part = 0, by) {
      if (!on()) return;
      const remark = plan().after[now.next], wait = (ms, ...more) => setTimeout(() => next(...more), ms);
      if (!remark) return;
      if (game.busy() || document.hidden || !canvas.crowd) { wait(700, part, by); return; }
      const text = remark.parts[part], who = say(text, part === 0 ? remark.by ?? undefined : part === 2 && by?.[0] !== undefined ? by[0] : anybody(by?.at(-1)), reading(text), { far: true, uid: remark.uid });
      if (who === undefined) { wait(500, part, by); return; }
      if (part + 1 < remark.parts.length) { wait(reading(text) * 0.8, part + 1, [...(by ?? []), who]); return; }
      now.next++;
      said(remark.id);
      wait(reading(text) + 900);
    }

    return {
      /** Who stands behind the board. */
      who: ({ n, front }) => (now.people ??= crowdOf(S, game.kit(), n, front)),
      over(el) { scene = el; canvas = el.querySelector('.crowd'); air = h('div', { class: 'remarks', role: 'log', 'aria-label': 'What people say' }); el.querySelector('.showing').append(air); },
      /** How much longer to stay with a part of the score. */
      pause: (id) => (plan().zones[id] ? PAUSE[wide() ? 'wide' : 'tall'] : 0),
      /** A part of the score lights up. */
      quick(id) {
        const remark = plan().zones[id];
        if (remark) setTimeout(() => { if (!on() || !canvas.crowd || talking) return; if (say(remark.parts[0], remark.by ?? undefined, reading(remark.parts[0]), { uid: remark.uid }) !== undefined) said(remark.id); }, 220);
      },
      /** The score is known, and they go on talking. */
      goOn() { if (talking) return; talking = true; setTimeout(next, still() ? 300 : unseen() + 900); },
    };
  }
  return { tonight };
}
