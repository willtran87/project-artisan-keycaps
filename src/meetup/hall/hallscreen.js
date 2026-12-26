// Looking round the meetup, before your board goes on show and after. The venue itself
// is drawn by hall.js, meetup.js knows what is on the tables, and closeup.js is for when
// you lean in, also to somebody who has no table. Only the raffle, dealing and what you ask and tell people change the season.

import { kitFor } from '../../season/kits.js';
import { enlarge } from '../../ui/frame.js';
import { still } from '../../ui/motion.js';
import { labelAt, planOf, SLAB, TOP } from './hall-map.js';
import { TIMES, VENUES, loudAt, venueOf } from './venues.js';
import { benchNote } from '../stands/pourstand.js';
import { STRAYS } from '../stands/strays.js';
import { strayNote } from '../stands/straystand.js';
import { canKeep } from '../stands/unclaimed.js';
import { nowFeeling, nowWeighing } from '../stands/fair.js';
import { counterNote, shelfNote } from '../stands/poststand.js';
import { FAIR_NOTES } from '../stands/fairstand.js';
import { openHall, readyHall } from './hall.js';
import { lighter, painted, readySome, shownOn, stops } from '../meetup.js';
import { another, overheard, remarks } from '../talk/talk.js';
import { levelOf, visitors } from '../talk/chatting.js';
import { CALLS, CALLS_FRIEND } from '../talk/chats-play.js';
import { behind, closeUp } from '../closeup.js';
import { MATS, matStyle } from '../../gear/mats/deskmats.js';
import { selling } from '../dealing.js';
import { handStop, inHand, pointedOut, tonightSays } from '../notes.js';
import { keysOn } from '../../season/setmarket.js';
import { canCollect, canDeal, hasBench, inCase, target, weeksIn } from '../../season/season.js';
import { isRegular, regularLook } from '../regulars.js';
import { speak } from '../../sound/voices.js';
import { unseen } from '../../ui/between.js';

const { abs, min, max, round } = Math;
/** What is under the name of a stand with something to do, by the kind of stop, and what there is to do that evening in a few words, as long as there is. */
const NOTES = { pour: benchNote, strays: strayNote, counter: counterNote, parcels: shelfNote, ...FAIR_NOTES };
const DOING = {
  strays: (S) => S.event.back.length < STRAYS.many && 'See what the cats have had, or click a keyboard.',
  post: (S) => (canCollect(S) ? 'Pick up your post at the counter, or click a keyboard.' : canKeep(S) && 'Pick a parcel that nobody came for, or click a keyboard.'),
  fair: (S) => (nowWeighing(S) || nowFeeling(S) || S.event.tokens > 0) && 'Win and spend some tokens, or click a keyboard.',
};
// How much of the venue a window shows, in art pixels. A venue too big for the wide one gives up some height
// (`long`), so that what there is to say about it goes in a bar below and covers nothing.
const WINDOWS = { wide: [700, 360], long: [700, 318], tall: [206, 272] };

/** `play` gives it play.js's building blocks. `look()` is how the player looks. */
export function hallScreens(play) {
  const { h, key, cx, wide, ui } = play;
  const at = { week: '', open: null, seen: new Set(), been: {}, cap: null, prize: null, tried: null, deal: null, unpacked: false, asking: false, talking: false, from: null, gathered: null, stand: null };           // what you are looking at, and what you have been to
  let hall = null, leaving = false, calling = false;                               // `calling`: show your board as soon as you're back in the hall

  /** Your board goes on show. Everybody comes over first. */
  async function show(scene) {
    if (leaving) { done(scene); return; }                                        // pressed twice: get on with it
    leaving = true;
    at.open = null;
    scene.querySelector('.closer')?.remove();
    scene.classList.remove('looking');
    scene.classList.add('called');
    scene.querySelector('h1').textContent = 'Everyone\'s coming over';
    scene.querySelector('.banner p').textContent = 'They\'ve seen you unwrap it.';
    if (hall && !still()) await hall.gather();
    done(scene);
  }
  function done(scene) {
    if (!scene.isConnected || ui.hall !== 'before') return;
    leaving = false;
    ui.hall = 'judge';
    if (still()) { play.over('dusk'); return; }
    // What lies over the room gets out of the way, and then you go in on your keyboard, until it is as big as they see it.
    scene.classList.add('leaning');
    setTimeout(() => { if (scene.isConnected) { const from = closer(scene); play.over(from ? 'lean' : 'dusk', from ? { from } : undefined); } }, 170);
  }
  /** Where your keyboard is in the room, and where it is going to be. Null if you can't see it from here. */
  function closer(scene) {
    const on = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }, room = scene.querySelector('.floor canvas'), frame = on(room), at_ = on(scene.querySelector('[data-key="stop-you"]')), all = on(document.getElementById('scene'));
    const [x, y] = [at_[0] + at_[2] / 2, at_[1] + at_[3] / 2], [cx, cy, wide_, across] = wide() ? [526, 493, 953, 1400] : [206, 327, 361, 412], k = all[2] / across;
    if (room.matches('[data-coming]') || x < frame[0] || x > frame[0] + frame[2] || y < frame[1] || y > frame[1] + frame[3]) return null;
    return { room, behind: document.getElementById('mat'), frame, at: at_, to: [all[0] + (cx - wide_ / 2) * k, all[1] + cy * k, wide_ * k, 0], keep: [on(document.getElementById('hud'))] };
  }

  /** The box round something, in art pixels of the whole picture. */
  function boxOf(plan, s) {
    const t = plan.tables.find((o) => o.id === s.table), [w, d, tall] = s.kind === 'board' ? [SLAB.w * s.size, SLAB.d * s.size * 0.44, 0.27 * s.size] : [t.w, t.d, 0.3], z = s.kind === 'board' ? s.at[2] : TOP, all = [];
    for (const a of [-w, w]) for (const [b, c] of [[-d, 0], [d, 0], [d, tall], [-d, 0.05]]) all.push(plan.project(s.at[0] + a, s.at[1] + b, z + c));
    const xs = all.map(([x]) => x), ys = all.map(([, y]) => y);
    return [min(...xs), min(...ys), max(...xs), max(...ys)].map(round);
  }

  /** A plan of the venue, seen from above. */
  function mapOf(plan, list, onpick) {
    const { grid: { wide: gw, long: gl }, hall: { x: X, y: Y } } = plan, by = 3, c = h('canvas', { width: gw * by, height: gl * by, role: 'img', 'aria-label': 'A plan of the place, with you on it' }), ctx = c.getContext('2d'), px = (x, y) => [((x + X + 0.3) / (2 * X + 0.3)) * c.width, ((Y - y) / (2 * Y)) * c.height], k = c.width / (2 * X + 0.3);
    const css = getComputedStyle(document.body), ink = css.getPropertyValue('--panel-ink') || '#fff', accent = css.getPropertyValue('--accent') || '#fc6';
    c.onclick = (e) => { const b = c.getBoundingClientRect(); onpick(((e.clientX - b.left) / b.width) * (2 * X + 0.3) - X - 0.3, Y - ((e.clientY - b.top) / b.height) * 2 * Y); };
    c.show = ([x, y]) => {
      const rect = (o, w, d, grow = 0) => { const [a, b] = px(o.x, o.y); ctx.fillRect(round(a - w * k - grow), round(b - d * k - grow), round(2 * w * k + 2 * grow), round(2 * d * k + 2 * grow)); };
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = ink;
      ctx.globalAlpha = 0.16;
      // Rooms that are round or go round a corner are filled in a square of the grid at a time.
      if (plan.shape.plain) ctx.fillRect(round(0.3 * k), 0, c.width, c.height);
      else for (let j = 0; j < gl; j++) for (let i = 0; i < gw; i++) if (plan.shape.past(((i + 0.5) / gw) * (2 * X + 0.3) - X - 0.3, Y - ((j + 0.5) / gl) * 2 * Y) < 0) ctx.fillRect(i * by, j * by, by, by);
      ctx.globalAlpha = 0.3; for (const p of plan.props) rect(p, p.w ?? 0.2, p.d ?? 0.2);
      ctx.globalAlpha = 0.55; for (const t of plan.tables) rect(t, t.w, t.d);
      ctx.globalAlpha = 1;
      ctx.fillStyle = accent; for (const s of plan.stops) if (!at.seen.has(s.id)) { const [a, b] = px(s.at[0], s.at[1]); ctx.fillRect(round(a) - 3, round(b) - 3, 6, 6); }
      const [a, b] = px(x, y);
      ctx.fillStyle = '#1b1430'; ctx.fillRect(round(a) - 6, round(b) - 6, 12, 12);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(round(a) - 4, round(b) - 4, 8, 8);
    };
    return c;
  }

  /** Go and change something on your own table, with one of your caps in your hand if you say which. Everything else waits. */
  function adjust(held = null) {
    if (leaving) return;
    Object.assign(ui, { hall: 'adjust', held, drawer: null, inside: false, panel: 'side' });
    play.over('dusk');
  }
  /**
   * Your table before anybody has seen it, as they are going to. play.js has your board and its drawers beside it,
   * and what you change there lies here at once. A phone only has room for the keys.
   */
  function setUp() {
    const { S } = play, { flex, target: goal } = S.result, kit = kitFor(S.week), mat = MATS[S.mat], room = 920, by = enlarge(room / 2, room);
    const back = (shows) => () => { calling = shows; Object.assign(ui, { hall: 'before', held: null, drawer: null, inside: false, panel: 'page' }); play.over('dusk'); };
    const banner = h('div', { class: 'banner' }, h('div', {}, h('h1', {}, 'Set up your table'), h('p', {}, `They hope for ${goal} Clout and your board has `, h('b', { class: flex >= goal ? 'good' : 'bad' }, flex), '. Nobody has seen it yet.')),
      h('div', { class: 'keys' }, key('Show your board', back(true), { id: 'go', accent: true }), key('Look around', back(false), { id: 'set-up' })));
    if (!wide()) return h('section', { class: 'meetup setting' }, banner);
    const people = h('canvas', { class: 'closer-crew', width: (room / 2) * by, height: 86 * by, 'aria-hidden': 'true' }), table = h('div', { class: cx('set-table', mat && 'on-mat') }, 
      S.case && h('div', { class: 'spares' }, h('span', {}, 'Also here'), h('button', { type: 'button', 'data-key': 'my-case', title: play.cases.nameOf(S.case), onclick: () => { ui.drawer = 'case'; play.redrawSide(); } }, play.cases.box(S.case, inCase(S), 116, 72))));
    if (mat) matStyle(table, mat, [room, 480]);
    const scene = h('section', { class: 'meetup setting' }, h('div', { class: 'showing' }, people, table), banner);
    queueMicrotask(() => behind(people, { kit, owner: { look: play.look() }, others: [], by }));
    return scene;
  }

  function draw(next) {
    const { S } = play, id = venueOf(S), venue = VENUES[id], plan = planOf(id), evening = `${S.seed}/${S.week}`, after = ui.hall === 'after', { passed, flex } = S.result, list = stops(S, { judged: after }), kit = kitFor(S.week);
    if (at.week !== `${evening}/${after}`) Object.assign(at, { week: `${evening}/${after}`, open: null, seen: new Set(after ? ['you'] : []), been: {}, cap: null, prize: null, tried: null, deal: null, unpacked: false, pour: null, asking: false, talking: false, from: null, gathered: null, picks: [], without: null, stand: null });
    leaving = false;
    const long = wide() && plan.view.w > WINDOWS.wide[0] + 10, [w, tall] = WINDOWS[long ? 'long' : wide() ? 'wide' : 'tall'], by = enlarge(w, w * 2), canvas = h('canvas', { 'data-coming': '', width: w * by, height: tall * by, role: 'img', 'aria-label': `The meetup ${venue.at}, with people looking round the tables` });
    const scene = h('section', { class: cx('meetup', 'hall', long && 'long', after && (passed ? 'passed' : 'failed')) }), roomy = plan.view.w > w + 10;

    const drawn = () => S.door.drawn === S.door.prizes.length;
    // A button over everything there is to look at. They move with the picture.
    const spots = h('nav', { class: 'spots', 'aria-label': 'What there is to see' }, list.map((s) => {
      const [x0, y0, x1, y1] = boxOf(plan, plan.stopAt(s.id)), over = (on) => () => { if (!leaving) hall?.peek(on ? s.id : null); };
      return h('button', { class: 'spot-on', 'data-key': `stop-${s.id}`, 'aria-label': s.kind === 'board' && s.id !== 'you' ? `${s.name}'s keyboard` : s.kind === 'pour' ? `Casting bench, ${s.name}` : s.name, style: { left: `${x0 * 2}px`, top: `${y0 * 2}px`, width: `${(x1 - x0) * 2}px`, height: `${(y1 - y0) * 2}px` }, onpointerenter: over(true), onpointerleave: over(false), onfocus: over(true), onblur: over(false), onclick: () => visit(s.id) }, h('span', { class: 'whose' }, s.name, s.star && h('i', {}, 'Best of the night'), h('i', { class: 'seeking', hidden: !pointedOut(S, s) }, 'After a swap'), ((what) => what && h('i', {}, what))(selling(S, s)), s.kind === 'raffle' && h('i', {}, drawn() ? 'All drawn' : 'You have a ticket'), NOTES[s.kind] && h('i', {}, NOTES[s.kind](S, s))));
    }));
    const map = roomy ? mapOf(plan, list, (x, y) => hall?.walkTo(x, y)) : null;
    let you = plan.inside, seen = [0, 0];
    // What lies over the picture.
    const covers = () => [...scene.querySelectorAll('.plan, .banner, .in-hand')].map((el) => [el.offsetLeft, el.offsetTop, el.offsetLeft + el.offsetWidth, el.offsetTop + el.offsetHeight]);

    // What somebody says to somebody else, over their head. It is only there to be overheard, so a screen reader skips it.
    // If it is for you, you can click it. And whoever the pointer is on has a label.
    const words = h('p', { class: 'heard', hidden: true, 'aria-hidden': 'true', onclick: () => calling_ && meet(calling_) }), tag = h('span', { class: 'whose who-is', hidden: true }), air = h('div', { class: 'air' }, words, tag);
    let calling_ = null;
    const hear = (said) => {
      if (!said?.ask) { calling_ = said?.call ?? null; words.classList.toggle('for-you', !!calling_); talkTo(); }
      words.hidden = !said || !!at.open || leaving;
      if (!said || words.hidden) return !said;
      words.textContent = said.text;
      const [x, y] = said.at.map((v, i) => (v - seen[i]) * 2), half = words.offsetWidth / 2, high = words.offsetHeight, top = y - high - 11, over = covers().filter(([, t, , u]) => top + high > t && top < u);
      // Straight over their head if it can be, and otherwise beside the map, with the point still at who is talking.
      const to = top < 4 ? undefined : [max(half + 6, min(w * 2 - half - 6, x)), ...over.flatMap(([l, , r]) => [l - half - 4, r + half + 4])].find((to) => abs(x - to) < half - 8 && to > half && to < w * 2 - half && !over.some(([l, , r]) => to + half > l && to - half < r));
      if (to === undefined) { words.hidden = true; return false; }
      if (said.ask) return words.hidden = true;
      Object.assign(words.style, { left: `${round(to + seen[0] * 2)}px`, top: `${round(top + seen[1] * 2)}px` });
      words.style.setProperty('--to', `${round(max(12 - half, min(half - 12, x - to)))}px`);
      speak(said.text, list.find((s) => s.id === said.who)?.name ?? said.who, { far: !said.call });
      return true;
    };

    // The names stay whole: near an edge, the map or the banner they move over.
    const label = (x, y) => {
      const W = w * 2, H = tall * 2, taken = covers();
      for (const b of spots.children) {
        const name = b.firstChild, size = [name.wide ??= name.offsetWidth, name.high ??= name.offsetHeight], cx = b.offsetLeft + b.offsetWidth / 2 - x * 2, below = b.offsetTop + b.offsetHeight + 8 - y * 2;
        const [to, top] = labelAt([cx, below, b.offsetTop - size[1] - 8 - y * 2], size, [W, H], taken);
        name.style.translate = `calc(-50% + ${round(to - cx)}px) ${round(top - below)}px`;
      }
    };

    // A deal can change your own table at once, and theirs, and those are painted with the rest of the hall.
    const laid = () => [S.board, S.layout, keysOn(S), S.mat, S.tables?.had?.length ?? 0].join(), asDrawn = `${laid()}/${flex}`;
    /** What the stands say under their names goes by what you've done there. */
    const noted = () => { for (const s of list) { const words = s.kind === 'raffle' ? drawn() && 'All drawn' : NOTES[s.kind]?.(S, s), name = words && spots.querySelector(`[data-key="stop-${s.id}"] .whose`); if (!words || name.lastChild.textContent === words) continue; name.lastChild.textContent = words; name.wide = name.high = undefined; } scene.querySelector('.banner p').textContent = title()[1]; };
    const close = () => { const was = at.open; at.deal = null; at.asking = at.talking = false; if (was === 'chat') hall?.part(); hall?.busy(false); refresh(); if (was === 'notes' && at.from) { const back = at.from; at.from = null; look(back); return; } noted(); at.open = null; if (`${laid()}/${S.result.flex}` !== asDrawn) { play.redraw(); return; } scene.classList.remove('looking'); scene.querySelector('.closer')?.remove(); lock(false); ({ chat: chatKey, notes: hand }[was] ?? spots.querySelector(`[data-key="stop-${was}"]`))?.focus({ preventScroll: true }); hall?.peek(null); };
    // What you have in your hand tonight, and what you have been told about whom.
    const hand = key('', () => look('notes'), { id: 'hand', title: 'Look at what you have in your hand' });
    const refresh = () => {
      const words = inHand(S, list, !(wide() && long));
      hand.hidden = !words;
      hand.firstChild.textContent = words ?? '';
      for (const s of list) if (s.swap) { const name = spots.querySelector(`[data-key="stop-${s.id}"] .whose`); name.querySelector('.seeking').hidden = !pointedOut(S, s); name.wide = name.high = undefined; }
    };
    refresh();
    // Everybody who walks round can be talked to: click them, or press this.
    const people = visitors(S, plan.venue.guests + plan.seats.length + plan.staff.length), workers = people.splice(plan.venue.guests + plan.seats.length).map(({ name }) => ({ name, staff: true, is: 'Works here' }));
    const left = (face) => !S.chats?.with[face.name]?.over, chatKey = key('', () => { const p = hall?.someone(calling_) ?? hall?.nearest(left) ?? hall?.nearest(() => true); if (p) hall.meet(p); }, { id: 'chat', title: 'Have a talk with somebody who is walking round' });
    const talkTo = () => { chatKey.firstChild.textContent = calling_ && !long ? `Talk to ${calling_}` : wide() && !long ? 'Talk to someone' : 'Talk'; chatKey.toggleAttribute('data-calling', !!calling_); };
    const meet = (name) => { const p = hall?.someone(name); if (p && !leaving) hall.meet(p); };
    talkTo();
    const lock = (on) => { for (const el of scene.children) if (!el.matches('.closer')) el.inert = on; };
    /** The three you introduced, with the first of them in the middle. */
    const broughtOver = (names) => { const [owner, ...others] = names.map((name) => hall?.hostOf(list.find((s) => s.name === name)?.id)).filter(Boolean); return { owner, others }; };
    /** Who stands behind it: whoever brought it, and anyone else who is looking. */
    const peopleAt = (stop) => (stop === 'chat' ? { owner: at.with ? { look: at.with.look } : null, others: [] } : stop === 'notes' ? broughtOver(at.gathered ?? S.tonight?.done ?? []) : { owner: stop === 'you' ? { look: play.look() } : hall?.hostOf(stop), others: hall?.onlookers(stop, stop === 'you' && !after ? 0 : 2) ?? [] });
    /** Lean in. */
    const look = (stop, focus = true) => {
      if (leaving) return;
      if (at.open !== stop) { Object.assign(at, { cap: null, tried: null, deal: null, unpacked: false, asking: false, talking: false, stand: null }); at.been[stop] = (at.been[stop] ?? -1) + 1; }
      at.open = stop;
      at.seen.add(stop);
      map?.show(you);
      const list = stops(S, { judged: after }), s = stop === 'chat' ? { id: 'chat', kind: 'chat', name: at.with.name, who: at.with, lines: [''] } : list.find((o) => o.id === stop) ?? handStop(S);
      if (s.kind !== 'notes' && s.kind !== 'chat') play.met(s);
      hall?.busy(true);
      const over = closeUp(play, { stop: s, list, at, judged: after ? (passed ? 'passed' : 'failed') : null, ...peopleAt(stop), onclose: close, onturn: (to) => { hall?.peek(null); if (hall && still()) hall.goTo(to); else look(to); }, onshow: after ? null : () => show(scene), onadjust: after ? null : adjust, onpress: (loud) => hall?.press(loud), oncalled: (yours) => hall?.called(yours), onnotes: () => { at.from = stop; look('notes'); }, gathered: () => peopleAt('notes') });
      const old = scene.querySelector('.closer');
      if (old) { over.classList.add('turned'); old.replaceWith(over); } else scene.append(over);
      scene.classList.add('looking');
      lock(true);
      if (focus) over.querySelector('[data-key="closer-close"]').focus({ preventScroll: true });
    };
    const going = (stop) => { for (const b of spots.children) b.toggleAttribute('data-going', b.dataset.key === `stop-${stop}`); };
    const visit = (stop) => { if (leaving) return; if (hall) hall.goTo(stop); else look(stop); };

    const title = () => (after ? [passed ? 'Your table is the busy one' : 'There\'s always room at your table', !drawn() ? 'The raffle hasn\'t been drawn yet. Have a look round before you go.' : 'Have another look round before you go.']
      : [venue.name, `They hope for ${target(S)} Clout and your board has ${flex}. ${loudAt(S) > 1 ? `Switches count ${TIMES[loudAt(S)]} tonight.` : hasBench(S) ? 'Cast a cap at the bench, or click a keyboard.' : (S.event && DOING[S.event.what](S)) || (tonightSays(S, !wide()) ?? (canDeal(S) ? 'Click a keyboard to look or to deal, or try the raffle.' : 'Click a keyboard, or try the raffle.'))}`]), [head, about] = title();
    scene.append(
      h('div', { class: 'floor' }, canvas, h('div', { class: 'layer' }, air, spots)),
      ...(map ? [h('div', { class: 'plan' }, map)] : []),
      h('div', { class: 'banner' }, h('div', {}, h('h1', {}, head), h('p', {}, about)),
        h('div', { class: 'keys' }, after ? [next(), key(wide() && !long && S.tonight ? 'Your board' : 'Back to your board', () => { ui.hall = null; play.over('dusk'); }, { id: 'back', title: 'Back to your board' }), long && chatKey, wide() && hand] : [key('Show your board', () => show(scene), { id: 'go', accent: true }), key('Adjust it', () => adjust(), { id: 'adjust', title: 'Move your caps, or put other keycaps, switches or a mat on' }), long && chatKey, wide() && hand]), wide() && !long && h('div', { class: 'keys' }, chatKey)),
      // There's no room for it there on a phone, so it's above.
      ...(wide() ? [] : [h('div', { class: 'in-hand' }, chatKey, hand)]));
    hall = null;
    const called = () => { if (calling) { calling = false; show(scene); } };
    const boards = plan.boards.map((b, i) => { const s = list.find((o) => o.id === b.id); return painted(lighter(S, s).own, s.shell ?? kit.panel, kit.mat[i % 3]); });
    const judged = after ? (passed ? 'passed' : 'failed') : null, tables = list.filter((s) => s.kind === 'board' && s.id !== 'you' && !s.star);
    const talks = overheard(S, { judged, star: list.find((s) => s.star)?.name, who: tables[(S.seed + S.week) % tables.length]?.name, maker: list.find((s) => s.drops?.length)?.name, cap: shownOn(S)[0]?.name });
    openHall(canvas, {
      key: `${evening}/${after}/${kit.name}`, venue: id, w, h: tall, by, kit, seed: evening, look: play.look(), boards, seen: at.seen, laid: laid(), result: judged, wait: unseen() / 1000, talks, faces: people, workers, hosts: Object.fromEntries(list.filter((s) => isRegular(s.name)).map((s) => [s.id, regularLook(s.name, weeksIn(S))])), onSay: hear, remark: remarks(list, { judged, look: play.look(), friends: (name) => levelOf(S, name) > 1 }),
      callOut: (face, ask) => (ask ? !S.chats?.with[face.name] && !at.open && !leaving : another(levelOf(S, face.name) > 1 ? CALLS_FRIEND : CALLS)),
      onTalk: (face, p) => { if (!scene.isConnected || leaving) return; at.with = { ...face, look: p.look }; at.open = null; look('chat'); },
      onNear: (near) => { tag.hidden = !near || !!at.open || leaving; if (tag.hidden) return; if (tag.dataset.who !== near.face.name) { tag.dataset.who = near.face.name; tag.replaceChildren(near.face.name, h('i', {}, S.chats?.with[near.face.name] || levelOf(S, near.face.name) || near.face.staff ? near.face.is : 'Click to talk')); } Object.assign(tag.style, { left: `${near.at[0] * 2}px`, top: `${near.at[1] * 2 - 8}px` }); },
      onStop: (stop) => { going(null); if (scene.isConnected && !leaving) look(stop); }, onGo: going,
      onOver: (id) => { hall?.peek(id); for (const b of spots.children) b.toggleAttribute('data-over', b.dataset.key === `stop-${id}`); if (id) canvas.style.cursor = 'pointer'; },
      onView: (x, y, where) => { you = where; seen = [x, y]; air.style.transform = spots.style.transform = `translate(${-x * 2}px, ${-y * 2}px)`; label(x, y); map?.show(where); },
    }).then((open) => { canvas.removeAttribute('data-coming'); if (!scene.isConnected) return; hall = open; const near = scene.querySelector('.closer'); if (near) near.join(peopleAt(at.open)); else if (at.open) look(at.open, false); called(); })
      .catch((e) => { canvas.removeAttribute('data-coming'); console.warn('The meetup could not be drawn, so there is only a list of what is there.', e); scene.classList.add('bare'); if (at.open && !scene.querySelector('.closer')) look(at.open, false); called(); });
    return scene;
  }

  /** Your keyboard on that table, as it is now. It works like the small one beside it, with more room for your hands. */
  function lay() {
    const table = document.querySelector('.set-table');
    table?.querySelector('.case')?.remove();
    table?.prepend(play.wholeBoard(play.S, { width: 828, seat: play.bigSeat }));
  }

  return { draw, setUp, lay, ready: () => { const { S } = play; readyHall(venueOf(S)).catch(() => {}); const idle = window.requestIdleCallback ?? setTimeout, { week } = S, some = () => { if (play.S === S && S.week === week && readySome(S)) idle(some); }; idle(some); } };
}
