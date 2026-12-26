// A closer look at one thing at the meetup: a keyboard with its owner behind it, a
// maker's caps, the switch tester, the raffle, the casting bench or what you have in your own hand. It opens over the hall, which
// carries on behind it. Only the raffle, the bench, dealing, asking and talking change the season, and those
// parts are in rafflestand.js, pourstand.js, straystand.js, poststand.js, fairstand.js, dealing.js, notes.js and chatview.js.

import { kitFor } from '../season/kits.js';
import { enlarge } from '../ui/frame.js';
import { calm } from '../ui/motion.js';
import { portraitOf } from './crowd.js';
import { facts, wornSet } from '../season/setmarket.js';
import { LEGENDS, MATERIALS, PROFILES } from '../gear/keysets/keysets.js';
import { hushVoices, speak } from '../sound/voices.js';
import { SIZES, layoutOf } from '../gear/boards/boards.js';
import { filledOn } from '../caps/fit.js';
import { broughtBy, lighter, shownOn } from './meetup.js';
import { aboutCap, aboutPress, aboutWork } from './talk/talk.js';
import { SWITCHES, playOf } from '../gear/switches/switches.js';
import { MATS, matStyle } from '../gear/mats/deskmats.js';
import { TABS, drawSwitch, gearCards, dealCard } from '../gear/gearcards.js';
import { rigOf, stockWorks } from '../gear/boards/realboards.js';
import { canAdjust, canDeal, capById, fitsOn, inCase, seatedOn, target } from '../season/season.js';
import { dealtWith, offersOf, theirs } from './tables.js';
import { inside as switchesIn } from '../gear/deskgear.js';
import { tap, turnable } from '../ui/turnboard.js';
import { raffleTable } from './stands/rafflestand.js';
import { pourTable } from './stands/pourstand.js';
import { strayTable } from './stands/straystand.js';
import { parcelShelf, postCounter } from './stands/poststand.js';
import { clawTable, feelTable, prizeTable, weighTable } from './stands/fairstand.js';
import { spotUnder } from '../ui/reach.js';
import { dealing } from './dealing.js';
import { asking, notesTable } from './notes.js';
import { talking } from './talk/chatview.js';

const { floor, round, sin, random } = Math;
/** The stands with something to do, by the kind of stop. */
const STANDS = { raffle: raffleTable, pour: pourTable, notes: notesTable, strays: strayTable, counter: postCounter, parcels: parcelShelf, claw: clawTable, weigh: weighTable, feel: feelTable, prizes: prizeTable };
const any = (list) => list[floor(random() * list.length)];
const NAMES = { 40: '40%', 60: '60%', 65: '65%', 75: '75%', alice: 'Alice', tkl: 'Tenkeyless' };

/**
 * The people behind the table: whoever brought it in the middle, and anyone else who is
 * looking. `mood` is what the owner is up to, and can be set at any time. `alone` says that it is only
 * them, close by, and where: 0.5 is in the middle.
 */
export function behind(canvas, { kit, owner, others, by, alone }) {
  const ctx = canvas.getContext('2d'), w = canvas.width / by, h = canvas.height / by, narrow = !!alone || w < 300, middle = round(w * (alone ?? (narrow ? 0.22 : 0.5)) - 46);
  const sides = [middle - 74, middle + 78], people = [...(narrow ? [] : others).map((p, i) => ({ p: { ...p, art: null, back: true }, x: sides[i], y: 14, acts: ['watch', 'down', 'down', 'photo', 'point', 'smile', 'wow'], act: 'down', until: 1 + i })), ...(owner ? [{ p: { ...owner, art: null }, x: middle, y: 5, owner: true, acts: ['watch', 'smile', 'down', 'aside', 'watch'], act: 'smile', until: 2 }] : [])];
  const mine = people.find((q) => q.owner), scene = { say(seconds = 2.2) { if (mine) Object.assign(mine, { act: 'point', since: 0, until: seconds }); }, all(act) { for (const q of people) Object.assign(q, { act, since: 0, until: 1.2 }); } };
  let before = performance.now();
  (async function step() {
    const now = performance.now(), dt = Math.min(0.2, (now - before) / 1000), quiet = calm(), drawn = [];
    before = now;
    for (const q of people) {
      q.since = (q.since ?? 0) + dt;
      if (q.since > q.until && !quiet) Object.assign(q, { act: any(q.acts), since: 0, until: 1.1 + random() * 1.8 });
      drawn.push([q, await portraitOf(q.p, quiet ? 'watch' : q.act, kit)]);
    }
    if (!canvas.isConnected) return;
    ctx.imageSmoothingEnabled = false;
    ctx.setTransform(by, 0, 0, by, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (const [q, art] of drawn) {
      const y = q.y + (h - 86) + (quiet ? 0 : sin(now / 620 + q.x) > 0.4 ? 1 : 0) - (q.act === 'point' && q.owner && !quiet && floor(q.since * 7) % 2 ? 1 : 0);
      ctx.drawImage(art, q.x, y);
      if (q.act === 'photo' && !quiet && q.since > 0.5 && q.since < 0.64) { ctx.fillStyle = '#ffffff'; for (const [a, b] of [[17, 1], [1, 17], [9, 3], [3, 9], [5, 5]]) ctx.fillRect(q.x + 46 - floor(a / 2), y + 28 - floor(b / 2), a, b); }
    }
    setTimeout(() => requestAnimationFrame(step), quiet ? 400 : 75);
  })().catch((e) => console.warn('Nobody is behind the table.', e));
  return scene;
}

/**
 * Open it. `stop` is one of meetup.js's stops and `list` all of them. `at` keeps what was
 * chosen, so that it is still chosen when the page is drawn again.
 */
export function closeUp(play, { stop, list, at, owner, others, judged = null, onclose, onturn, onshow, onadjust, onpress, oncalled, onnotes, gathered }) {
  const { S, h, key, cx, wide, picture, badge, made, thock, wholeBoard, capFigure } = play, { id, kind, drops } = stop, { own, flex } = lighter(play.S, stop), yours = id === 'you', goal = target(S), kit = kitFor(S.week);
  const caps = own ? broughtBy(own) : (drops ?? []).map((d) => d.cap), i = list.indexOf(stop);
  if (!caps.some((c) => c.uid === at.cap)) at.cap = caps[0]?.uid ?? null;
  const rig = own && rigOf(own), built = rig?.built, inside = own && SWITCHES[switchesIn(own)], mat = own && MATS[own.mat], deals = kind === 'board' && !yours && canDeal(S), box = deals ? offersOf(S, stop).case : null;
  // Their case with their caps in it, or yours, or an empty one that somebody is selling.
  const boxed = own?.case ?? box?.id ?? null, stored = own?.case ? inCase(own) : [];
  // One of the game's own keyboards has nothing more to say, so there is no page for it.
  const pages = TABS.filter(([id]) => id === 'caps' || (id === 'set' ? own : id === 'case' ? boxed : id === 'mat' ? mat : id === 'switch' ? inside : built));
  if (!pages.some(([id]) => id === at.tab)) at.tab = 'caps';
  at.unpacked = !!boxed && (at.unpacked || at.tab === 'case');                         // whether the case lies on the table in place of the keyboard
  at.page = 0;                                         // of the card, when it takes more than one
  let under = false;                                   // whether it is upside down
  const away = onclose;
  onclose = () => { hushVoices(); away(); };
  const says = h('p', { class: 'says', 'aria-live': 'polite' }), card = h('aside', { class: 'closer-card' }), table = h('div', { class: 'closer-table' }), buttons = h('div', { class: 'keys closer-keys' });
  const say = (line) => { says.textContent = line ?? ''; says.hidden = !line; speak(line, stop.name); if (line) crew?.say(); };

  // --- the card: whose it is, what it is, and the cap you picked ---
  const line = (name, ...what) => h('div', {}, h('dt', {}, name), h('dd', {}, ...what)), gear = gearCards(play, line);
  /** Somebody else's keyboard has more to it than its caps. */
  const tabs = () => h('div', { class: 'closer-tabs', role: 'tablist' }, pages.map(([id, name]) => h('button', { type: 'button', role: 'tab', 'data-key': `tab-${id}`, 'aria-selected': String(at.tab === id), onclick: () => show(id) }, name)));
  function show(tab) {
    at.tab = tab; at.page = 0; at.deal = null; at.asking = at.talking = false; at.unpacked = tab === 'case';
    lie();
    fill(tab === 'caps');
    control();
    card.querySelector(`[data-key="tab-${tab}"]`)?.focus({ preventScroll: true });
  }
  /** What lies on the table: the keyboard, the whole mat, or the case, open, with its caps to look at one by one. */
  function lie() {
    table.classList.toggle('stepped-back', at.tab === 'mat');
    table.classList.toggle('case-open', !!at.unpacked);
    if (at.unpacked && !table.querySelector('.whole-case')) table.append(h('div', { class: 'whole-case' }, play.cases.box(boxed, stored, wide() ? 820 : 404, wide() ? 340 : 168, (cap, show) => {
      const it = deals && theirs(S, stop, cap.uid);
      return h('button', { type: 'button', class: 'kept', 'data-key': `cap${cap.uid}`, 'aria-pressed': String(cap.uid === at.cap), title: `${cap.name}, ${made(cap)}`, onclick: () => pick(cap, true) }, show(cap), it && h('span', { class: 'tagged' }, it.price ? `$${it.price}` : 'Swap'));
    })));
    table.querySelector('[data-key="their-case"]')?.setAttribute('aria-pressed', String(!!at.unpacked));
  }
  /** On a phone a tall keyboard and long names can leave the price no room. The picture of the cap is smaller then. */
  const trim = () => card.classList.toggle('tight', !wide() && card.scrollHeight > card.clientHeight + 1);
  function fill(spin) {
    card.classList.remove('tight');
    if (stand) {
      const [big, figure] = stand.about();
      stand.refresh();
      card.replaceChildren(h('header', {}, h('h2', {}, stop.name), h('p', { class: 'soft' }, stand.subtitle())), figure);
      if (spin) big?.spin();
      return;
    }
    const cap = caps.find((c) => c.uid === at.cap), offer = drops?.find((d) => d.cap === cap), set = own && facts(wornSet(own)), layout = own && layoutOf(own);
    const tab = at.tab, named = h('header', {}, h('h2', {}, stop.name), !at.deal && !at.asking && !at.talking && beside());
    card.dataset.tab = tab;
    over.toggleAttribute('data-dealing', !!at.deal || !!at.asking || !!at.talking);
    over.toggleAttribute('data-talking', !!at.talking);
    if (at.talking) { card.replaceChildren(h('header', {}, h('h2', {}, stop.name), chat.known()), ...chat.panel()); return; }
    if (at.asking) { dealCard(h, card, [named], ask.list(), at); return; }
    if (at.deal) { dealCard(h, card, [named], deal.list(), at); return; }
    if (tab !== 'caps') { const [name, ...more] = tab === 'board' ? gear.board({ ...own, ...rig }, under) : tab === 'switch' ? gear.switches(inside) : tab === 'set' ? play.sets.card(wornSet(own), line) : tab === 'case' ? play.cases.card(boxed, line, own.case && stored, !!box) : gear.mat(mat); dealCard(h, card, [named, tabs()], [name, deal?.line(tab), ...more], at); return; }
    if (kind === 'switches' && at.tried) { dealCard(h, card, [h('header', {}, h('h2', {}, stop.name))], gear.switches(SWITCHES[at.tried], { tester: true }), at); return; }
    const figure = cap && capFigure(cap, offer && h('span', {}, `$${offer.price}, ${round(offer.odds * 100)}% odds`));
    card.replaceChildren(...[
      h('header', {}, h('h2', {}, stop.name), beside(), kind === 'board' && h('p', { class: 'soft' }, yours ? `They hope for ${goal} Clout` : stop.star ? 'Best keyboard of the night' : flex >= goal ? 'More than they hope for from you' : 'Less than they hope for from you'),
        kind === 'maker' && h('p', { class: 'soft' }, drops.length ? stop.about : 'Nothing left to raffle')), pages.length > 1 && tabs(),
      own && h('dl', { class: 'closer-facts' }, line('Clout', h('b', { class: cx('num', yours && (flex >= goal ? 'good' : 'bad')) }, flex)),
        line('Keycaps', set.name, h('span', { class: 'soft' }, set.parts ? `with keys from ${[...new Set([set.parts.mod, set.parts.accent].map((k) => k.name))].filter((name) => name !== set.parts.alpha.name).join(' and ')}` : set.plain ? 'Came with the keyboard' : [set.designer && `by ${set.designer}`, set.year].filter(Boolean).join(', ')), h('span', { class: 'soft' }, `${PROFILES[set.profile].name} ${MATERIALS[set.material].name}, ${LEGENDS[set.legends]}`)),
        line('Layout', built?.kind ?? NAMES[SIZES.find((n) => layoutOf({ layout: n }) === layout)] ?? '', h('span', { class: 'soft' }, filledOn(own.board, layout)))),
      figure, cap && deal?.line(cap.uid),
      kind === 'board' && !cap && h('p', { class: 'soft' }, yours ? 'There\'s nothing on it yet.' : 'No artisans on it. They like it that way.'),
      kind === 'switches' && h('p', {}, 'Which one are you?'),
    ].filter(Boolean));
    if (card.isConnected) trim(); else requestAnimationFrame(trim);         // it can only be measured once it's on the page
    if (spin) figure?.spin();
    for (const b of table.querySelectorAll('[data-key^="cap"]')) b.setAttribute('aria-pressed', String(b.dataset.key === `cap${at.cap}`));
  }
  const pick = (cap, inside = false) => { at.cap = cap.uid; at.tab = 'caps'; at.deal = null; at.asking = at.talking = false; at.unpacked = inside; lie(); turner?.pick(cap.uid); fill(true); control(); if (!yours) say(kind === 'maker' ? aboutWork(S, stop, caps, cap) : aboutCap(S, stop, caps, cap, { yours: dealtWith(S, stop).got.includes(cap.uid), price: deal ? theirs(S, stop, cap.uid)?.price : undefined })); };

  // --- the table ---
  const redone = () => { const was = document.activeElement?.dataset.key; fill(); control(); refocus(was); };
  // And with whoever has the time you can have a talk.
  const chat = talking(play, { stop, list, at, judged, say, crowd: (act) => crew?.all(act), changed: redone });
  if (!chat) at.talking = false; else if (at.talking) chat.talk.begin();
  /** To your own table, with this cap in your hand if it can still go on your board. Null once they have seen that, or if you don't have the cap. Without one it is for anything else you got. */
  const wear = (uid) => { const { S } = play, cap = uid !== undefined && capById(S, uid); if (!onadjust || !canAdjust(S) || cap === undefined) return null; const on = !cap || S.board.includes(uid) || !fitsOn(S, cap); return key(on ? 'Adjust your board' : 'Put it on your board', () => onadjust(on ? null : uid), { id: 'closer-adjust', accent: true }); };
  const stand = chat?.stand ?? STANDS[kind]?.(play, { at, list, say, oncalled, wear, crew: () => crew, gather: () => over.join(gathered()), changed: (spin) => { const was = document.activeElement?.dataset.key; fill(spin); control(); refocus(was); } });
  const room = wide() ? 1052 : 412;
  const deal = dealing(play, { stop, at, say, wear, changed: () => { untag(); redone(); } });
  /** What has changed hands has no price on it any more. */
  const untag = () => { for (const b of table.querySelectorAll('.whole-case .kept')) if (!theirs(S, stop, +b.dataset.key.slice(3))) b.querySelector('.tagged')?.remove(); };
  if (!deal) at.deal = null;
  // On some evenings there is something to ask them. That key is with the ones that turn their keyboard.
  const ask = asking(play, { stop, list, at, say, crowd: (act) => crew?.all(act), onnotes, changed: () => { const was = document.activeElement?.dataset.key; fill(); control(); refocus(was); } });
  const asks = ask && key('', () => { at.talking = false; if (at.asking) ask.shut(); else ask.open(); }, { id: 'closer-ask', mini: true });
  const talks = chat && !chat.stand && key('Talk', () => (at.talking ? chat.shut() : chat.open()), { id: 'closer-talk', mini: true, title: 'Have a talk with them' });
  /** On your own table you can still change things, as long as nobody has seen it. On a wide page that key goes beside its name, like the one for selling at theirs. */
  const adjust = () => yours && onadjust && key('Adjust', () => onadjust(), { id: 'closer-adjust', mini: wide(), title: 'Move your caps, or put other keycaps, switches or a mat on' }), beside = () => (yours ? wide() && adjust() : deal?.beside());
  let turner = null, lay = null;
  if (own) {
    // A real one lies on its owner's own mat, so it leaves room for some of that to show.
    const board = wholeBoard(own, { width: room - 28 - (mat && wide() ? 64 : 0), onpick: (cap) => pick(cap), picked: at.cap }), plate = board.querySelector('.plate'), layout = layoutOf(own), { keys, w } = layout, worn = wornSet(own);
    if (mat) { table.classList.add('on-mat'); matStyle(table, mat, [room, wide() ? 560 : 290]); }
    let presses = 0;
    const sound = (k) => {
      if (inside) for (const hit of playOf(inside, k.w)) thock(hit); else tap(k);
      if (++presses % 6 === 3 && !yours) say(aboutPress(inside, built));
    };
    // Press any key you like. It goes down, and it sounds like one. A finger just beside an artisan is for the artisan.
    let meant = null;
    board.addEventListener('click', (e) => { if (!e.target.closest('button')) meant?.click(); });
    board.addEventListener('pointerdown', (e) => {
      meant = e.pointerType === 'touch' ? spotUnder(plate, e, true) : null;
      const box = plate.getBoundingClientRect(), one = box.width / w, x = (e.clientX - box.left) / one, y = (e.clientY - box.top) / one, k = keys.find((c) => x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + 1);
      if (!k || meant || e.target.closest('button')) return;
      sound(k);
      const css = parseFloat(plate.style.width) / w, down = h('i', { class: 'down', style: { left: `${k.x * css}px`, top: `${k.y * css}px`, width: `${k.w * css}px`, height: `${css}px` } });
      plate.append(down);
      setTimeout(() => down.remove(), 130);
    });
    table.append(board);
    // Drag it, or press the button, and it turns. Everybody watches what you do with it.
    turner = turnable(board, {
      board: { layout, set: facts(worn), shine: worn.shine, works: rig?.works ?? stockWorks(layout) }, gap: own.gap, picked: at.cap, room, head: wide() ? 150 : 130,
      caps: seatedOn(own),
      onkey: sound, oncap: (uid) => pick(caps.find((c) => c.uid === uid)), onlift: () => crew?.all('down'),
      // Turned over, the card says what you are looking at.
      onface(over) { under = over; if (!built) return; at.page = 0; if (over && at.tab === 'caps') at.tab = 'board'; if (at.tab === 'board') fill(); if (over) { const showy = built.weight && !built.weight.hidden; crew?.all(showy ? 'wow' : 'smile'); if (showy) say(built.says); } },
    });
    table.append(turner.canvas, turner.keys);
    turner.keys.prepend(...[talks, asks].filter(Boolean));
    // What they've brought along lies beside it: a case with their caps in it, or a few loose ones to sell or swap.
    const spare = own.case ? [] : (own.spare ?? []).map((uid) => caps.find((c) => c.uid === uid));
    if (spare.length || boxed) table.append(h('div', { class: 'spares' }, h('span', {}, 'Also here'), spare.map((c) => h('button', { type: 'button', 'data-key': `cap${c.uid}`, 'aria-pressed': String(c.uid === at.cap), title: `${c.name}, ${made(c)}`, onclick: () => pick(c) }, picture(c, wide() ? 76 : 48, 64))),
      // Press it again and the keyboard is back.
      boxed && h('button', { type: 'button', 'data-key': 'their-case', 'aria-pressed': 'false', title: play.cases.nameOf(boxed), onclick: () => show(at.unpacked ? 'caps' : 'case') }, play.cases.box(boxed, stored, wide() ? 116 : 64, wide() ? 72 : 46))));
    if (mat) table.append(gear.onMat(mat, (one) => wholeBoard(own, { one })));
    lie();
  } else if (kind === 'maker') {
    table.append(h('div', { class: 'closer-tray' }, drops.length ? drops.map((d) => h('button', { class: 'pedestal', 'data-key': `cap${d.cap.uid}`, 'aria-pressed': String(d.cap.uid === at.cap), title: `${d.cap.name}, ${made(d.cap)}`, onclick: () => pick(d.cap) }, picture(d.cap, wide() ? 200 : 88), badge(d.cap), h('span', { class: 'price' }, `$${d.price}`))) : h('p', {}, 'Sold out')));
  } else if (stand) table.append(stand.el);
  else {
    // One of each, on a block. Press one and it goes down, and the card says what it is.
    const one = (s) => {
      const art = h('canvas', { width: 34, height: 38, 'aria-hidden': 'true' }), ctx = art.getContext('2d');
      drawSwitch(ctx, s);
      return h('button', { type: 'button', class: cx('sample', s.name.length > 16 && 'long', s.name.length > 25 && 'longest'), 'data-key': `switch-${s.id}`, 'aria-pressed': String(at.tried === s.id), onclick: (e) => {
        for (const hit of playOf(s, 1)) thock({ ...hit, at: 0.02 + (hit.at ?? 0) });
        drawSwitch(ctx, s, 4);
        setTimeout(() => drawSwitch(ctx, s), 110);
        at.tried = s.id; at.page = 0;
        for (const b of e.currentTarget.parentElement.children) b.setAttribute('aria-pressed', String(b === e.currentTarget));
        fill();
        say(s.says);
        onpress(s.kind === 'clicky');
        crew?.all(s.kind === 'clicky' ? 'wow' : 'smile');
      } }, art, h('span', {}, s.name));
    };
    const tray = h('div', { class: 'closer-tray switches' });
    lay = (n) => { at.tray = n; tray.replaceChildren(...stop.trays[n].map((id) => one(SWITCHES[id]))); };
    lay(at.tray ?? 0);
    table.append(tray);
  }

  // Somebody you talk to stands closer than the people behind a table.
  const near = kind === 'chat' && (wide() ? 4 : 3), css = room, by = enlarge(css / (near || 2), css), alone = near ? (wide() ? 0.5 : 0.3) : undefined;
  let people = h('canvas', { class: cx('closer-crew', near && 'near'), width: Math.floor((css / (near || 2)) * by), height: 86 * by, 'aria-hidden': 'true' });
  const turn = (n) => onturn(list[(i + n + list.length) % list.length].id);
  /** The keys under the card. */
  function control() {
    if (talks) { talks.hidden = !chat.opener() && !at.talking; talks.firstChild.textContent = at.talking ? 'Enough talk' : 'Talk'; talks.setAttribute('aria-pressed', String(!!at.talking)); }
    if (asks) { const words = ask.opener(); asks.hidden = !words; asks.firstChild.textContent = words ?? ''; asks.setAttribute('aria-pressed', String(!!at.asking)); }
    if (at.talking) { buttons.replaceChildren(key(chat.leave() ?? 'Back', chat.stand ? onclose : chat.shut, { id: 'closer-close', accent: !!chat.leave() })); return; }
    if (at.asking) { buttons.replaceChildren(...ask.keys(), key('Back', ask.shut, { id: 'closer-close' })); return; }
    const deals = deal?.keys();
    if (deals) { buttons.replaceChildren(...[!at.deal && key('‹', () => turn(-1), { id: 'closer-back', mini: true, title: 'The one before' }), !at.deal && key('›', () => turn(1), { id: 'closer-on', mini: true, title: 'The next one' }), ...deals, key('Back', at.deal ? deal.shut : onclose, { id: 'closer-close', accent: !deals.length })].filter(Boolean)); return; }
    // There is more on the switch tester than fits on one tray.
    const next = lay && ((at.tray ?? 0) + 1) % stop.trays.length, main = stand ? stand.call() : lay ? key(`Tray ${(at.tray ?? 0) + 1} of ${stop.trays.length} ›`, () => { lay(next); at.tried = null; at.page = 0; fill(); control(); refocus('closer-tray'); play.met({ samples: stop.trays[next] }); }, { id: 'closer-tray', title: 'Show the next tray' }) : yours && onshow ? key(wide() ? 'Show your board' : 'Show it', onshow, { id: 'closer-show', accent: true }) : null;
    const along = kind !== 'notes';                  // that isn't on one of the tables
    buttons.replaceChildren(...[along && key('‹', () => turn(-1), { id: 'closer-back', mini: true, title: 'The one before' }), along && key('›', () => turn(1), { id: 'closer-on', mini: true, title: 'The next one' }), !wide() && adjust(), main, key('Back', onclose, { id: 'closer-close', accent: !main })].filter(Boolean));
  }
  /** A key can still be there and not be shown, and then it can't keep the focus. */
  const inSight = (k) => k.checkVisibility({ visibilityProperty: true });
  /** What you just pressed keeps the focus. If it has gone, the next thing to press gets it. */
  function refocus(was) {
    if (!was || (document.activeElement !== document.body && inSight(document.activeElement))) return;
    [over.querySelector(`[data-key="${was}"]:not(:disabled)`), over.querySelector('[data-key="say-0"], [data-key="closer-draw"]'), buttons.lastChild].find((k) => k && inSight(k))?.focus({ preventScroll: true });
  }
  /** Tab goes round in here, and not to what lies under it. */
  function round_(e) {
    const all = [...over.querySelectorAll('button, input, a[href], [tabindex]')].filter((k) => k.tabIndex >= 0 && !k.disabled && !k.closest('[inert]') && inSight(k)), at_ = all.indexOf(document.activeElement);
    if (!all.length || (at_ >= 0 && at_ !== (e.shiftKey ? 0 : all.length - 1))) return;
    e.preventDefault();
    all.at(e.shiftKey ? -1 : 0).focus({ preventScroll: true });
  }
  const over = h('section', { class: 'closer', role: 'dialog', 'aria-modal': 'true', 'aria-label': stop.name, 'data-kind': kind, onclick: (e) => { if (e.target === over) onclose(); } },
    h('div', { class: 'closer-stand' }, says, people, table), card, buttons);
  over.style.setProperty('--desk', kit.mat[0]);
  let crew = null;
  crew = behind(people, { kit, owner, others, by, alone });
  fill();
  control();
  say(yours ? '' : at.talking ? chat.talk.line : stand?.line() ?? stop.lines[(at.been?.[id] ?? 0) % stop.lines.length]);          // something else each time you come back
  // Esc closes this and not the game, and the arrows go from one table to the next.
  const keys_ = (e) => {
    if (!over.isConnected) { removeEventListener('keydown', keys_, true); return; }
    if (document.getElementById('menu')?.hidden === false || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Tab') { round_(e); return; }
    if (stand?.steer?.(e)) return;
    if (turner?.steer(e)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    const does = { Escape: at.talking ? (chat.stand ? onclose : chat.shut) : at.asking ? ask.shut : at.deal ? deal.shut : onclose, ...(kind !== 'notes' && kind !== 'chat' && !at.talking && { ArrowLeft: () => turn(-1), ArrowRight: () => turn(1) }), ...(at.talking && Object.fromEntries([1, 2, 3, 4].map((n) => [n, () => over.querySelector(`[data-key="say-${n - 1}"]`)?.click()]))) }[e.key];
    if (!does) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!e.repeat) does();
  };
  addEventListener('keydown', keys_, true);
  /** The hall may be ready later than this is. Then its people come and stand behind the table, and what is on it stays as it is. */
  over.join = (who) => { const old = people; people = old.cloneNode(); old.replaceWith(people); crew = behind(people, { kit, ...who, by, alone }); };
  return over;
}
