// Your loadout: the page of the drawer over your board where you choose which of your things are in
// use. There is a row of four, the keyboard, its keycaps, its switches and the mat, and below it
// everything of yours that could go in the one you have picked, with what each would do for your Clout.
//
// The rules are in deskgear.js and setmarket.js. play.js lends its own building blocks through `play`,
// and the pictures are the ones that gearshop.js, deskshop.js and setshop.js use.

import * as G from '../season/season.js';
import { LAYOUTS, layoutOf } from '../gear/boards/boards.js';
import { roomOn } from '../caps/fit.js';
import { KEYSETS, MATERIALS, PROFILES, STARTER } from '../gear/keysets/keysets.js';
import { KINDS, SWITCHES } from '../gear/switches/switches.js';
import { DESK, about, cameWith, goesIn, goesUnder, inside, isBoard, isMat, isSwitch, ownedMats, ownedSwitches } from '../gear/deskgear.js';
import { matLine } from '../gear/mats/deskmats.js';
import { facts, keysOn, partOn, wornSet } from '../season/setmarket.js';

const PLACES = [['board', 'Keyboard'], ['keys', 'Keycaps'], ['switch', 'Switches'], ['mat', 'Mat']];
const PARTS = [['all', 'All'], ['alpha', 'Letters'], ['mod', 'Modifiers'], ['accent', 'Accents']];
const lower = (s) => s.toLowerCase();
const some = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;

export function loadoutScreen(play) {
  const { h, key, cx, act, leaf, ui, react, roll, desk, sets, gear } = play;
  const across = () => (play.wide() ? 92 : 78);            // how wide the pictures are
  const nameOf = (id) => LAYOUTS[id]?.name.concat(' keyboard') ?? about(id).name;
  /** Put something to use, with the sound of it. */
  const put = (rule, note) => act(() => { const ok = rule(); if (ok) { roll(6, 0.05); react('type'); } return ok; }, note);

  // What each would add takes some working out, so it is kept until something of yours changes.
  const sums = { of: '', seen: new Map() };
  function worth(id, sum) {
    const { S } = play, of = JSON.stringify([S.seed, S.week, S.phase, S.layout, S.mat, S.switch, keysOn(S), S.case, S.board, S.caps.map((c) => c.uid)]);
    if (sums.of !== of) Object.assign(sums, { of, seen: new Map() });
    if (!sums.seen.has(id)) sums.seen.set(id, sum());
    return sums.seen.get(id);
  }

  // --- what there is to choose from -----------------------------------------------------------------
  // Each is { id, name, shot, says, on, adds, use }. One that can't be used now has `not`, which says why, in place of `use`.

  function boards() {
    const { S } = play;
    return S.layouts.map((id) => {
      const own = S.owned.find((g) => g.id === id), l = own ? about(id).layout : LAYOUTS[id];
      return { id, name: nameOf(id), shot: () => gear.board(id, across()), says: [roomOn(l), l.topre && 'takes Topre caps', l.boost > 1 && `zones ×${l.boost}`].filter(Boolean).join(', '),
        on: S.layout === id, adds: () => (own ? G.tryGear : G.tryLayout)(S, id), use: () => gear.use(id) };
    });
  }

  function keys() {
    const { S } = play, part = ui.part, now = part === 'all' ? null : partOn(S, part), whole = part === 'all' && !wornSet(S).parts, shape = (own) => PROFILES[facts(own).profile].name;
    const part2 = PARTS.find(([id]) => id === part)[1], letters = partOn(S, 'alpha');
    return [{ uid: null, id: STARTER, shine: 1 }, ...S.keysets].map((own) => {
      const { uid } = own, k = KEYSETS[own.id], on = part === 'all' ? whole && letters.uid === uid : now.uid === uid, adds = () => G.tryKeys(S, part, uid), gain = on ? 0 : worth(`${part}${uid}`, adds);
      // What it would look like: with one part of it on, that is the mix.
      const trial = { ...S, phase: 'market' }, shown = !on && gain !== null && part !== 'all' && G.wearKeys(trial, part, uid) ? wornSet(trial) : part === 'all' || gain === null ? own : wornSet(S);
      return { id: `set${uid ?? 0}`, name: k.name, shot: () => sets.three(shown), says: k.plain ? 'Came with the keyboard, no Clout' : `${shape(own)} ${MATERIALS[k.material].name}, ${lower(sets.condition(own))}`, on, adds,
        ...(gain === null ? { not: `${shape(own)} shape: only goes on whole` } : { use: () => put(() => G.wearKeys(play.S, part, uid), part === 'all' ? (k.plain ? 'Back to the keys it came with.' : `${k.name} is on your keyboard.`) : `${part2} from ${k.name} are on your keyboard.`) }) };
    });
  }

  function switches() {
    const { S } = play, came = cameWith(S), now = inside(S), own = ownedSwitches(S), kind = (id) => KINDS[SWITCHES[id].kind].name;
    return [...(came ? [{ id: 'came', name: about(came).name, shot: () => desk.shot({ id: came }, across()), says: `${kind(came)}, came with the keyboard`, on: now === came && !S.switch, adds: () => G.tryGear(S, null, 'switch'), use: () => put(() => G.useSwitch(play.S, null), `Your keyboard has its own ${about(came).name} switches back.`) }] : []),
      ...own.map(({ id }) => ({ id, name: about(id).name, shot: () => desk.shot({ id }, across()), on: S.switch === id && now === id, adds: () => G.tryGear(S, id), says: ((left) => `${kind(id)}, ${left > 0 ? `${some(left, 'key')} keep${left === 1 ? 's its' : ' their'} old one${left === 1 ? '' : 's'}` : `bag of ${DESK.bag}`}`)(layoutOf(S).keys.length - DESK.bag), ...(goesIn(S.layout, id) ? { use: () => desk.use(id) } : { not: `Don't fit the ${nameOf(S.layout)}` }) }))];
  }

  function mats() {
    const { S } = play, k = facts(wornSet(S));
    return [...ownedMats(S).map(({ id, first }) => ({ id, name: about(id).name, shot: () => desk.shot({ id }, across()), says: first ? 'A basic one, no Clout' : goesUnder(id, k) ? 'Made for these keycaps: Clout ×2' : about(id).for ? `${play.wide() ? 'Clout ' : ''}×2 under ${about(id).for}` : matLine(about(id)).replace(/^./, (c) => c.toUpperCase()), on: S.mat === id, adds: () => G.tryGear(S, id), use: () => desk.use(id) })),
      { id: 'bare', name: 'No mat', shot: () => null, says: 'Only the table', on: !S.mat, adds: () => G.tryGear(S, null, 'mat'), use: () => put(() => G.useMat(play.S, null), 'Your keyboard is on the bare table.') }];
  }
  const LISTS = { board: boards, keys, switch: switches, mat: mats };

  /** What you have paid for and will be able to choose from soon. */
  function due(place) {
    const { S } = play, is = { board: (id) => isBoard(id) || LAYOUTS[id], switch: isSwitch, mat: isMat }[place];
    return place === 'keys' ? S.orders.map((o) => ({ id: `due${o.id}`, name: facts(o).name, shot: () => sets.three({ id: o.set, shine: 1 }), week: o.due }))
      : S.gear.filter((g) => is(g.id)).map((g) => ({ id: `due${g.id}`, name: nameOf(g.id), shot: () => (LAYOUTS[g.id] ? gear.board(g.id, across()) : desk.shot(g, across())), week: g.week }));
  }

  // --- the page ----------------------------------------------------------------------------------------

  const sign = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '±0');
  function row({ id, name, shot, says, on, adds, use, not, week }) {
    const n = on || not || week ? 0 : worth(`${ui.place}${id}${ui.place === 'keys' ? ui.part : ''}`, adds);
    const words = h('span', { class: 'words' }, h('b', {}, name), ((text) => h('span', { class: 'soft', title: text }, text))(not ?? (week ? 'Paid, and on its way' : says)));
    const tag = week ? h('span', { class: 'soft' }, G.weekName(week).split(' of ')[0].replace('w', 'W')) : on ? h('span', { class: 'flag' }, 'In use') : !not && h('span', { class: cx('num', n > 0 ? 'good' : n < 0 ? 'bad' : 'soft'), title: 'Clout, with your caps arranged as well as they can be' }, sign(n));
    return h('button', { class: cx('kit-row', on && 'on', (not || week) && 'shut'), type: 'button', 'data-key': `use-${id}`, 'aria-pressed': String(!!on), disabled: !use || undefined, onclick: () => { if (!on) use(); } }, h('span', { class: 'kit-pic', 'aria-hidden': 'true' }, shot()), words, tag);
  }

  /** What is in each of the four now. Press one to change it. */
  function places() {
    const { S } = play, now = { board: gear.board(S.layout, across()), keys: sets.three(wornSet(S)), switch: inside(S) && desk.shot({ id: inside(S) }, across()), mat: S.mat && desk.shot({ id: S.mat }, across()) };
    return h('div', { class: 'kit-places' }, PLACES.map(([id, name]) => h('button', { class: 'kit-place', type: 'button', 'data-key': `place-${id}`, 'aria-pressed': String(ui.place === id), onclick: () => { ui.place = id; play.redrawSide(); } }, h('span', { class: 'kit-pic', 'aria-hidden': 'true' }, now[id] || null), h('span', {}, name))));
  }

  function drawer() {
    const { place } = ui, mine = LISTS[place](), all = [...mine, ...due(place)], per = play.wide() ? 4 : 3, pages = Math.ceil(all.length / per), turned = `loadout-${place}`;
    const at = Math.min(ui.turned[turned] ?? Math.floor(Math.max(0, mine.findIndex((x) => x.on)) / per), pages - 1), real = mine.filter((x) => x.id !== 'bare').length;
    const title = place === 'keys' ? h('div', { class: 'keys kit-parts', role: 'group', 'aria-label': 'Which keys to change' }, PARTS.map(([id, name]) => key(name, () => { ui.part = id; play.redrawSide(); }, { id: `part-${id}`, mini: true, pressed: ui.part === id, title: id === 'all' ? 'Change every key' : `Change only the ${lower(name)}` })))
      : h('h3', {}, { board: `You have ${some(real, 'keyboard')}`, switch: `You have ${some(real, 'kind')} of switches`, mat: `You have ${some(real, 'mat')}` }[place]);
    return [places(), h('div', { class: 'heading' }, title, leaf(turned, at, pages, (n) => { ui.turned[turned] = n; play.redrawSide(); })), h('div', { class: 'kit-list' }, all.slice(at * per, (at + 1) * per).map(row))];
  }

  return { drawer };
}
