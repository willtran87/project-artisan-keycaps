// How a story is told: one scene after another over the whole stage. What happens is shown
// above, sometimes with your room beside it, and a few words and a key are in the band below.
// opening.js has the story that a game begins with, and closing.js the one that ends its first season.

import { kitFor } from '../season/kits.js';
import { still } from '../ui/motion.js';
import { enlarge } from '../ui/frame.js';
import { CROWD, gather } from '../meetup/crowd.js';
import { openHall } from '../meetup/hall/hall.js';
import { planOf } from '../meetup/hall/hall-map.js';
import { hushVoices, speak } from '../sound/voices.js';
import { unseen } from '../ui/between.js';
import { LONGEST, PACES, spoken, TEMPO } from './pace.js';

const WALK = 5;                                         // seconds: how long you take to cross a hall. Nobody is waiting for you

/**
 * Where a story is.
 * at, shown  the scene it is on, and the last one drawn, or null       visit   how many times it has been told
 * place      the venue on show, once it has loaded                     stroll() takes you to your table there
 * reached    what happens when you get to it
 * turn(step) goes to another step of the scene                         until   when the last words on the scene appear
 * walking    are you on your way to a table?                           ahead   how many steps are still to come
 * settled    is all of it told, so that you can go on?
 */
export const bookmark = () => ({ at: null, shown: null, visit: 0, place: null, stroll: null, reached: null, turn: null, until: 0, walking: false, ahead: 0, settled: false });

/** Something is said `ms` after the scene can be seen, or after now if it can be, and the key doesn't come before that. */
const busy = (now, ms) => { if (!still()) now.until = Math.max(now.until, performance.now() + unseen() + ms * TEMPO); };

/** What both stories have to show at a meetup. `now` is a bookmark. */
export function onStage(play, now) {
  const { h, wide, later } = play;
  return {
    /** Something `who` says, a moment after you see them. You hear it once, and not again when the scene is only drawn again. */
    quip(text, wait = 0, cls = '', who = cls || 'somebody') {
      if (now.at !== now.shown) { later(wait, () => speak(text, who, { most: 1.9, along: true })); busy(now, wait); }
      return h('p', { class: `quip ${cls}`, style: { '--wait': `${wait}ms` } }, text);
    },

    /** Whoever turned up, `across` stage pixels of them. The same `seed` brings the same people. */
    people(seed, across, zoom, mood, arriving = false) {
      const w = across / zoom, by = enlarge(w, across), c = h('canvas', { class: 'crowd', width: w * by, height: CROWD.h * by, 'aria-hidden': 'true', style: { width: `${across}px` } });
      gather(c, { kit: kitFor(play.S.week), seed, mood, by, arriving });
      return c;
    },

    /** A whole venue, with you coming in at the door. With `walk` you go to your table, so many ms after it can be seen. */
    hall({ key, venue, seed, boards, label, walk = null }) {
      const kit = kitFor(play.S.week), [w, tall] = wide() ? [700, 310] : [206, 246], by = enlarge(w, w * 2);
      const canvas = h('canvas', { 'data-coming': '', class: 'place', width: w * by, height: tall * by, role: 'img', 'aria-label': label });
      now.place = null;
      now.walking = true;                               // until you are there, or only until there is something to see
      const rest = () => { now.walking = false; };
      openHall(canvas, {
        key: `${key}/${now.visit}/${kit.name}`, venue, w, h: tall, by, kit, seed, look: play.look(), boards, seen: new Set(planOf(venue).stops.map((s) => s.id)), result: null,
        onStop: () => { rest(); now.reached?.(); }, onGo() {}, onOver() {}, onView() {},
      }).then((place) => { canvas.removeAttribute('data-coming'); if (!canvas.isConnected) return; now.place = place; now.stroll = () => place.goTo('you', WALK * TEMPO); canvas.classList.add('there'); if (walk === null) rest(); else later(still() ? 0 : walk, now.stroll); }).catch((e) => { canvas.removeAttribute('data-coming'); if (canvas.isConnected) rest(); console.warn('The meetup could not be drawn.', e); });
      return canvas;
    },
  };
}

/**
 * Tell it. A scene has:
 * id             for the style sheet                     head(step), text(step)   the time or place, and what is told
 * show(fresh)    what to look at                         go        what the key says
 * out            is it away from home?                   room(step), enter()      what is in your room, and what to do at the start
 * steps, every   how many it has, and how long each takes, if it goes on by itself       leave(on)   a way out of it
 * hold           how long before the first word
 * The key to the next scene comes up with the last word on it, whether that is told or somebody says it. So what moves on a
 * scene should have stopped by then, see the test. `pace` is one of PACES in pace.js.
 * `label` is for screen readers, `done` is called at the end, and `ready` fetches what it needs ahead of time. In a `soft`
 * story, one scene fades into the next.
 */
export function storyteller(play, now, { label, scenes, done, pace = PACES.opening, soft = false, ready = () => {} }) {
  const { h, key, cx, react, thock, later } = play;
  let settling = null;

  // Said a word at a time, with all of it there from the start for screen readers.
  function telling(text, fresh, hold = 0) {
    const { starts, last } = spoken(text, pace), seen = h('span', { 'aria-hidden': 'true' }, text.split(' ').map((w, i) => h('span', { class: fresh && !still() ? 'word' : '', style: { '--at': `${hold + starts[i]}ms` } }, `${w} `)));
    if (fresh) busy(now, hold + last);
    return h('p', { class: 'big', id: 'telling' }, h('span', { class: 'hush' }, text), seen);
  }

  /** On to the next scene, but not before this one has been told. Skip is the way out for whoever has seen it. */
  function next() {
    if (now.at === null || !now.settled) return;
    if (now.at === scenes.length - 1) { stop(); return; }
    const from = now.at, on = () => play.over(() => {
      if (now.at !== from) return;
      now.at++;
      play.redraw();
    }, !!scenes[from + 1].out);
    now.settled = false;                                // once is enough
    document.querySelector('.telling .key.accent').disabled = true;
    // Some scenes have a way out of them.
    if (!scenes[now.at].leave || still()) { on(); return; }
    later(WALK * 1000 + 2500, on);                      // in case you never get there
    scenes[now.at].leave(on);
  }

  /** The key comes up as the last word does, but not while you walk or while there is another step to come. Then it is under your finger, unless you are busy elsewhere. */
  function settle(go, latest) {
    clearTimeout(settling);
    const time = performance.now(), left = now.until - time;
    if (!now.settled && time < latest && (now.walking || now.ahead > 0 || left > 0)) { settling = setTimeout(() => { if (go.isConnected) settle(go, latest); }, Math.max(30, Math.min(left, 400))); return; }
    now.settled = true;
    go.disabled = false;
    if (document.activeElement?.contains(go) ?? true) go.focus({ preventScroll: true });          // the page itself, or the stage that you clicked on
  }
  function stop() {
    if (now.at === null) return;
    leave();
    done();
  }
  function leave() { hushVoices(); clearTimeout(settling); Object.assign(now, { ...bookmark(), visit: now.visit }); }

  function draw() {
    const scene = scenes[now.at], fresh = now.at !== now.shown, last = (scene.steps ?? 1) - 1, first = fresh && !still() ? 0 : last;
    if (fresh) Object.assign(now, { until: 0, settled: false });
    now.walking = false;
    now.ahead = last - first;
    const head = h('h1', { class: 'num' }, scene.head(first)), tale = h('div', { class: 'tale', 'aria-live': last ? 'polite' : undefined }, head, telling(scene.text(first), fresh, scene.hold)), go = key(scene.go, next, { id: 'go', accent: true, disabled: !now.settled });
    go.ariaDescription = scene.text(first);
    now.place = now.stroll = now.reached = null;
    if (fresh) hushVoices();
    now.turn = (step) => {
      now.ahead = last - step;
      head.textContent = scene.head(step);
      scene.room?.(step);
      if (scene.text(step) === scene.text(step - 1)) return;
      tale.lastChild.replaceWith(telling(scene.text(step), true));
      go.ariaDescription = scene.text(step);
    };
    document.body.dataset.scene = scene.id;
    document.body.toggleAttribute('data-out', !!scene.out);
    scene.room?.(first);
    if (fresh) scene.enter?.();
    // Reading goes on by itself: a page opens, and it is suddenly much later.
    if (scene.every) for (let step = first + 1; step <= last; step++) later(step * scene.every, () => { now.turn(step); react('type'); thock({ pitch: 1.2, gain: 0.6 }); });
    // Each scene puts its own key under your finger, so holding Enter would run through all of them.
    const held = (e) => { if (e.repeat && e.key === 'Enter') e.preventDefault(); };
    const page = h('section', { class: cx('story', fresh && 'fresh', soft && 'soft'), 'aria-label': label, onkeydown: held, style: { '--every': `${scene.every ?? 0}ms`, '--tempo': TEMPO } },
      h('div', { class: 'exhibit' }, scene.show(fresh)),
      h('div', { class: 'telling' }, tale,
        h('div', { class: 'keys' }, go, key('Skip', stop, { id: 'skip', mini: true, title: 'Or press Esc' })),
        h('span', { class: 'pips', role: 'img', 'aria-label': `Part ${now.at + 1} of ${scenes.length}` }, scenes.map((_, i) => h('i', { class: i <= now.at ? 'on' : '' })))));
    now.shown = now.at;
    clearTimeout(settling);
    settling = setTimeout(() => { if (go.isConnected) settle(go, performance.now() + LONGEST); });          // once it is on the stage
    return { scene: [page] };
  }

  return { draw, stop, next, leave, ready, on: () => now.at !== null, away: () => now.at !== null && !!scenes[now.at].out, begin: () => { leave(); now.at = 0; now.visit++; ready(); } };
}
