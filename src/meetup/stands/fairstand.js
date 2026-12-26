// The four stalls at the funfair, close up: the claw machine, guess the weight, find the heaviest switch, and the prizes.
// closeup.js has the people behind them and the card beside them, and fair.js the rules.

import { dice } from '../../season/chance.js';
import { about as gearFacts } from '../../gear/deskgear.js';
import { FAIR, canGrab, depthAt, feel, forGuess, guess, nowFeeling, nowWeighing, pushOf } from './fair.js';
import { drawSwitch } from '../../gear/gearcards.js';
import { KEYSETS } from '../../gear/keysets/keysets.js';
import { burst, calm } from '../../ui/motion.js';
import { REALS } from '../../gear/boards/realboards.js';
import { EVENTS, FAIRGROUND } from '../talk/sayings.js';
import { addsTonight, buyPrize, canAdjust, canBuyPrize, capById, grabCap, havePrize } from '../../season/season.js';
import { setArt } from './poststand.js';
import { adds, capCard, thingCard, tokens } from './standparts.js';
import { SWITCHES } from '../../gear/switches/switches.js';
import { another, lineFor } from '../talk/talk.js';

const { max, min, round, sin } = Math;
const CONFETTI = ['#ffd23f', '#3fe08a', '#35b7ff', '#ff7ab8', '#ffffff'];
const clamp = (v, a, b) => max(a, min(b, v)), some = (n) => `${n} token${n === 1 ? '' : 's'}`;
const purseLine = (S) => `You have ${some(S.event.tokens)}`;

/** The claw, 30 by 24 dots, open or shut. */
function drawClaw(c, shut) {
  const ctx = c.getContext('2d'), box = (colour, ...at) => { ctx.fillStyle = colour; ctx.fillRect(...at); };
  ctx.clearRect(0, 0, 30, 24);
  box('#5d6478', 11, 0, 8, 5); box('#aab2c4', 12, 0, 6, 4); box('#e6ebf5', 12, 0, 2, 4); box('#e2463f', 12, 5, 6, 3); box('#8f1f2b', 12, 7, 6, 1);
  for (const s of [-1, 1]) for (let i = 0; i < 15; i++) {
    const out = shut ? (i < 7 ? 2 + i * 1.1 : 9.7 - (i - 7) * 1.1) : i < 7 ? 2 + i * 1.6 : 13 - (i - 7) * 0.45, x = round(15 + s * out - 1);
    box('#5d6478', x - 1, 8 + i, 4, 1); box(i % 2 ? '#aab2c4' : '#cfd6e4', x, 8 + i, 2, 1);
  }
}

/** What the caps lie on: a heap of plain old keys, `w` dots wide. */
function heap(h, w) {
  const c = h('canvas', { class: 'heap', width: w, height: 22, 'aria-hidden': 'true' }), ctx = c.getContext('2d'), d = dice(7), box = (colour, ...at) => { ctx.fillStyle = colour; ctx.fillRect(...at); };
  for (const [y, tones] of [[3, ['#4a3a78', '#54438a', '#433570']], [9, ['#5b4a92', '#65529c', '#4f4086']], [15, ['#6b58a6', '#7763b4', '#5f4e98']]]) for (let x = -4; x < w; x += d.int(7, 10)) { const tone = d.pick(tones), at = y + d.int(-2, 2); box('#2c2148', x, at, 10, 9); box(tone, x + 1, at + 1, 8, 8); box('#8f7cc8', x + 2, at + 1, 6, 1); }
  return c;
}
/** The claw machine. The claw sways a little, and you steer it with the arrows or by pressing where it should go. `wear(uid)` is the key that takes a cap to your own table, or null. */
export function clawTable(play, { at, say, crew, changed, wear }) {
  const { S, h, key, wide, picture, badge, roll, thock, kept } = play, { event } = S, my = (at.stand ??= { x: 0.5, cap: null }), W = wide() ? 720 : 384, H = wide() ? 250 : 168, size = wide() ? 78 : 46, by = wide() ? 3 : 2;
  const claw = h('canvas', { width: 30, height: 24, style: { width: `${30 * by}px`, height: `${24 * by}px` } }), rope = h('i', {}), arm = h('div', { class: 'claw', 'aria-hidden': 'true' }, rope, claw), have = h('div', { class: 'have' });
  const pit = event.caps.map((cap, i) => h('span', { class: 'in-pit', title: cap.name, style: { left: `${event.pit[i] * 100}%`, bottom: `${[4, 14, 8][i % 3]}px`, width: `${size}px`, marginLeft: `${-size / 2}px` } }, picture(cap, size)));
  const box = h('div', { class: 'machine', role: 'img', 'aria-label': `A claw machine with ${event.caps.length - event.caught.length} caps in it`, style: { width: `${W}px`, height: `${H}px` } }, heap(h, W / 3), pit, arm), tray = h('div', { class: 'closer-tray fair clawing' }, have, box);
  const words = h('div', { class: 'recipe one' }), el = h('div', { class: 'pour-table' }, tray, words);
  let push = 0, run = null, before = performance.now(), holding = false;
  const born = before, sway = (t) => (calm() ? 0 : sin(t / 380) * 0.05), deep = H - 24 * by - (wide() ? 34 : 20);
  drawClaw(claw, false);
  function place(x, y) { arm.style.transform = `translate(${round(x * W)}px, 0)`; rope.style.height = `${round(10 + y)}px`; }
  (function step() {
    const now = performance.now(), dt = min(0.05, (now - before) / 1000);
    before = now;
    if (!run) { my.x = clamp(my.x + push * dt * 0.42, 0.06, 0.94); place(clamp(my.x + sway(now), 0.02, 0.98), 0); }
    else {
      const t = (now - run.from) / 1000, down = clamp(t / 0.9, 0, 1), up = clamp((t - 1.25) / 1.1, 0, 1);
      if (t > 1.05 && !run.shut) { run.shut = true; drawClaw(claw, true); thock({ pitch: 0.8, gain: 0.7 }); if (run.it) { run.it.style.zIndex = 2; } }
      const y = deep * (down * down) * (1 - up * up);
      place(run.x, y);
      if (run.it && run.shut) run.it.style.transform = `translate(${round(run.x * W - run.i0)}px, ${round(-(deep - y) )}px)`;
      if (t > 2.5) land();
    }
    if (el.isConnected || now - born < 1000) requestAnimationFrame(step);
  })();
  function land() {
    const { cap, it } = run;
    run = null;
    drawClaw(claw, false);
    it?.remove();
    if (cap) { my.cap = cap.uid; roll(8); burst(box, CONFETTI, 130); say(another(FAIRGROUND.got)); crew()?.all('cheer'); } else { say(another(FAIRGROUND.missed)); crew()?.all('smile'); }
    changed(true);
  }
  function drop() {
    if (run) { land(); return; }                                              // seen enough
    if (!canGrab(S)) return;
    const x = clamp(my.x + sway(performance.now()), 0.02, 0.98), cap = grabCap(S, x);
    if (cap === null) return;
    kept();                                                                    // it is yours already, whether you stay to see it or not
    play.save();
    const i = cap ? event.caps.indexOf(cap) : -1;
    run = { from: performance.now(), x, cap, it: pit[i], i0: i < 0 ? 0 : event.pit[i] * W };
    if (calm()) { land(); return; }
    say(another(FAIRGROUND.down));
    crew()?.all('down');
    changed();
  }
  const steerTo = (e) => { if (run) return; const r = box.getBoundingClientRect(); my.x = clamp((e.clientX - r.left) / r.width, 0.06, 0.94); };
  box.addEventListener('pointerdown', (e) => { holding = true; steerTo(e); box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', (e) => { if (holding) steerTo(e); });
  for (const what of ['pointerup', 'pointercancel']) box.addEventListener(what, () => { holding = false; });
  const go = (n, name, sign) => { const b = key(sign, () => {}, { id: `claw-${name}`, mini: true, title: `Move the claw ${name}` }); b.addEventListener('pointerdown', () => { push = n; }); for (const w of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(w, () => { push = 0; }); return b; }, sides = [go(-1, 'left', '‹ Left'), go(1, 'right', 'Right ›')];
  function refresh() {
    have.replaceChildren(tokens(h, event.tokens));
    pit.forEach((el, i) => { if (event.caught.includes(i) && run?.it !== el) el.remove(); });
    const left = event.caps.length - event.caught.length;
    const use = !run && my.cap && capById(S, my.cap) && wear(my.cap);
    if (!words.contains(sides[0])) words.replaceChildren(h('p', {}), h('div', { class: 'keys' }, sides, h('span', {})));
    words.lastChild.lastChild.replaceChildren(...(use ? [use] : []));
    words.firstChild.replaceChildren(...(!left ? [h('b', {}, 'You\'ve emptied it.'), ' They\'ve gone to look for more caps.'] : event.tokens < FAIR.go ? [h('b', {}, `A go costs ${some(FAIR.go)}.`), ' Guess a weight or find a heavy switch to win more.'] : [h('b', {}, 'Put the claw over a cap and let it down.'), use && !wide() ? '' : ` A go costs ${some(FAIR.go)}, and you get ${FAIR.back} back if it comes up empty.`]));
  }
  function about() {
    const cap = my.cap && (capById(S, my.cap) ?? event.caps.find((c) => c.uid === my.cap));            // before it is with your own it still waits for you at the machine
    if (!cap) return [null, h('p', { class: 'soft' }, 'Every cap in there is a real one, and what you catch is yours.')];
    return capCard(play, cap, canAdjust(S) ? !S.board.includes(cap.uid) && adds(h, addsTonight(S, cap)) : h('span', { class: 'good' }, 'It comes home with you'));
  }
  const call = () => (run ? key('Skip', drop, { id: 'closer-draw', accent: true }) : key(`Let it down, ${some(FAIR.go)}`, drop, { id: 'closer-draw', accent: true, disabled: !canGrab(S) }));
  /** The arrows are for the claw, as long as it's up. */
  function steer(e) {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!n) return false;
    e.preventDefault();
    e.stopImmediatePropagation();
    push = n;
    const stop = (u) => { if (u.key === e.key) { push = 0; removeEventListener('keyup', stop, true); } };
    if (!e.repeat) addEventListener('keyup', stop, true);
    return true;
  }
  return { el, refresh, about, steer, call, subtitle: () => purseLine(S), line: () => (S.event.caught.length === S.event.pit.length ? lineFor(`${S.seed}/${S.week}/claw`, EVENTS.claw.done) : null) };
}

const kilos = (kg) => `${kg.toFixed(2)} kg`, pounds = (kg) => `${(kg * 2.2046).toFixed(1)} lb`;
/** Guess what a keyboard weighs. */
export function weighTable(play, { at, say, crew, changed }) {
  const { S, h, key, wide, wholeBoard, roll, thock, kept } = play, { event } = S, [low, high] = FAIR.scale, my = (at.stand ??= { said: 1.5, after: null });
  const have = h('div', { class: 'have' }), dish = h('div', { class: 'dish' }), tray = h('div', { class: 'closer-tray fair weighing' }, have, dish), words = h('div', { class: 'recipe one' }), el = h('div', { class: 'pour-table' }, tray, words);
  const says = h('output', { class: 'said' }), slide = h('input', { type: 'range', min: low, max: high, step: 0.05, value: my.said, 'data-key': 'weight', 'aria-label': 'What you think it weighs, in kilos', oninput: () => { my.said = +slide.value; tell(); thock({ pitch: 0.8 + my.said * 0.1, gain: 0.12 }); } });
  const tell = () => { says.replaceChildren(h('b', {}, kilos(my.said)), h('span', {}, pounds(my.said))); slide.setAttribute('aria-valuetext', kilos(my.said)); };
  /** The one that is on the scale: the one you've just guessed, until you ask for the next. */
  const now = () => my.after?.id ?? nowWeighing(S);
  let shown = null;
  function refresh() {
    have.replaceChildren(tokens(h, event.tokens));
    const id = now();
    if (shown !== id) { shown = id; dish.replaceChildren(id ? wholeBoard({ ...S, layout: id, board: [], built: undefined }, { width: wide() ? 620 : 340 }) : h('p', {}, 'That was the last one')); }
    if (!id) { const got = event.guesses.reduce((n, g) => n + g.tokens, 0); words.replaceChildren(h('p', {}, h('b', {}, `You won ${some(got)} here.`), ' The claw machine and the prizes are that way.')); return; }
    if (my.after) { const { kg, said, tokens: n } = my.after, off = round((100 * Math.abs(said - kg)) / kg); words.replaceChildren(h('p', {}, h('b', {}, `It weighs ${kilos(kg)}, and you said ${kilos(said)}.`), ` ${off ? `That's ${off}% off` : 'That\'s exactly right'}, and it got you ${some(n)}.`)); return; }
    tell();
    if (!words.contains(slide)) words.replaceChildren(h('div', { class: 'guessing' }, says, slide));
  }
  function about() {
    const b = REALS[now()];
    if (!b) return [null, h('p', { class: 'soft' }, 'Nobody is allowed to guess the dog.')];
    const line = (name, what) => what && h('div', {}, h('dt', {}, name), h('dd', {}, what));
    return [null, h('div', { class: 'weighed' }, h('div', { class: 'gear-name' }, h('h3', {}, b.name), h('span', { class: 'soft' }, [b.by && `by ${b.by}`, b.year].filter(Boolean).join(', '))), h('dl', { class: 'closer-facts gear' }, line('Layout', b.kind), line('Case', b.made), line('Plate', b.plate), my.after && line('Weight', kilos(b.kg))))];
  }
  function say_() {
    const id = nowWeighing(S), it = guess(S, my.said);
    if (!it) return;
    kept();
    play.save();
    my.after = { id, said: my.said, ...it };
    const best = it.tokens === forGuess(1, 1), good = it.tokens > 1;
    roll(best ? 8 : 3);
    say(another(FAIRGROUND[best ? 'spot' : good ? 'near' : 'far']));
    crew()?.all(best ? 'cheer' : good ? 'smile' : 'wow');
    if (best) burst(dish, CONFETTI, 110);
    changed();
  }
  const call = () => (my.after ? key(nowWeighing(S) ? 'The next one' : 'Done', () => { my.after = null; play.met({ kind: 'weigh' }); changed(); }, { id: 'closer-draw', accent: true }) : nowWeighing(S) ? key('That\'s my guess', say_, { id: 'closer-draw', accent: true }) : null);
  /** The arrows move the slider when you're on it. */
  const steer = (e) => e.target === slide && e.key.startsWith('Arrow');
  return { el, refresh, about, call, steer, subtitle: () => purseLine(S), line: () => (!nowWeighing(S) ? lineFor(`${S.seed}/${S.week}/weigh`, EVENTS.weigh.done) : null) };
}

const GREY = { colours: { top: '#b9bec7', bottom: '#8d929c', stem: '#e8e4ee' } };
/** Find the heaviest of five switches. You hold one down and push harder and harder, and see how far it goes. */
export function feelTable(play, { at, say, crew, changed }) {
  const { S, h, key, cx, wide, roll, thock, kept } = play, { event } = S, my = (at.stand ??= { id: null, after: null }), size = wide() ? 3 : 2;
  const have = h('div', { class: 'have' }), row = h('div', { class: 'mysteries' }), tray = h('div', { class: 'closer-tray fair feeling' }, have, row), bar = h('i', {}), words = h('div', { class: 'recipe one' }), el = h('div', { class: 'pour-table' }, tray, words), hint = h('p', {});
  let press = null, before = performance.now(), arts = new Map(), laid = null;
  const born = before, FASTER = 34;                                            // grams a second
  const now = () => my.after?.tray ?? nowFeeling(S);
  const paint = (id, depth) => { const s = SWITCHES[id]; arts.get(id).show = depth; drawSwitch(arts.get(id).getContext('2d'), my.after ? s : GREY, round(depth * 8)); };
  function hold(id) { if (my.after || press) return; if (my.id !== id) { my.id = id; mark(); changed(); } press = { id, g: 12, down: false }; }
  const leave = () => { if (!press) return; paint(press.id, 0); press = null; bar.style.width = '0%'; };
  const mark = () => { for (const b of row.children) b.setAttribute('aria-pressed', String(b.dataset.key === `feel-${now()?.indexOf(my.id)}`)); };
  (function step() {
    const t = performance.now(), dt = min(0.05, (t - before) / 1000);
    before = t;
    if (press) {
      press.g = min(100, press.g + dt * FASTER);
      const depth = depthAt(press.id, press.g);
      if (round(depth * 8) !== round((arts.get(press.id).show ?? 0) * 8)) paint(press.id, depth);
      bar.style.width = `${press.g}%`;
      if (depth === 1 && !press.down) { press.down = true; thock({ pitch: 0.75, gain: 0.8 }); }
    }
    if (el.isConnected || t - born < 1000) requestAnimationFrame(step);
  })();
  function lay(list) {
    arts = new Map(list.map((id) => [id, h('canvas', { width: 34, height: 46, 'aria-hidden': 'true', style: { width: `${34 * size}px`, height: `${46 * size}px` } })]));
    row.replaceChildren(...list.map((id, i) => {
      const s = SWITCHES[id], b = h('button', { type: 'button', class: cx('sample mystery', my.after?.best === id && 'heaviest'), 'data-key': `feel-${i}`, 'aria-label': my.after ? s.name : `Switch ${i + 1}`, 'aria-pressed': 'false' }, arts.get(id), h('span', {}, my.after ? [s.name, h('b', {}, `${round(pushOf(id))} g`)] : `No. ${i + 1}`));
      b.addEventListener('pointerdown', (e) => { b.setPointerCapture?.(e.pointerId); hold(id); });
      for (const w of ['pointerup', 'pointercancel', 'blur']) b.addEventListener(w, leave);
      b.addEventListener('keydown', (e) => { if ([' ', 'Enter'].includes(e.key)) { e.preventDefault(); hold(id); } });
      b.addEventListener('keyup', leave);
      b.addEventListener('contextmenu', (e) => e.preventDefault());
      return b;
    }));
    for (const id of list) paint(id, 0);
  }
  function refresh() {
    have.replaceChildren(tokens(h, event.tokens));
    const list = now(), as = `${list}/${!!my.after}`;
    if (laid !== as) { laid = as; if (list) lay(list); else row.replaceChildren(h('p', {}, 'That was the last tray')); }
    mark();
    if (!list) { const got = event.felt.reduce((n, g) => n + g.tokens, 0); words.replaceChildren(h('p', {}, h('b', {}, `You won ${some(got)} here.`), ' The claw machine and the prizes are that way.')); return; }
    if (my.after) { const { id, best, tokens: n } = my.after; words.replaceChildren(h('p', {}, h('b', {}, id === best ? `The ${SWITCHES[best].name} it is.` : `It was the ${SWITCHES[best].name}.`), ` That got you ${some(n)}.`)); return; }
    hint.replaceChildren(h('b', {}, 'Hold a switch down.'), ' You push harder the longer you hold it. The heaviest one is the last to reach the bottom.');
    if (!words.contains(bar)) words.replaceChildren(hint, h('div', { class: 'push' }, h('span', {}, 'Your push'), h('div', {}, bar)));
  }
  function about() {
    const s = my.after && SWITCHES[my.after.best];
    return [null, s ? h('div', { class: 'weighed' }, h('div', { class: 'gear-name' }, h('h3', {}, s.name), h('span', { class: 'soft' }, 'The heaviest on the tray')), h('p', {}, s.says)) : h('p', { class: 'soft' }, !now() ? 'Your finger has earned a rest.' : my.id ? `You've picked no. ${now().indexOf(my.id) + 1}.` : 'Somebody has painted them all grey, so that you can\'t cheat.')];
  }
  function pick() {
    const tray = nowFeeling(S), it = feel(S, my.id);
    if (!it) return;
    kept();
    play.save();
    my.after = { tray, id: my.id, ...it };
    play.met({ kind: 'feel' });
    const right = my.id === it.best;
    roll(right ? 8 : 3);
    say(another(FAIRGROUND[right ? 'heaviest' : it.tokens > 1 ? 'second' : 'light']));
    crew()?.all(right ? 'cheer' : 'smile');
    if (right) burst(tray_(), CONFETTI, 110);
    changed();
  }
  const tray_ = () => tray;
  const call = () => (my.after ? key(nowFeeling(S) ? 'The next tray' : 'Done', () => { my.after = null; my.id = null; changed(); }, { id: 'closer-draw', accent: true }) : nowFeeling(S) ? key('This one is the heaviest', pick, { id: 'closer-draw', accent: true, disabled: !my.id, title: my.id ? undefined : 'Try them first' }) : null);
  return { el, refresh, about, call, subtitle: () => purseLine(S), line: () => (!nowFeeling(S) ? lineFor(`${S.seed}/${S.week}/feel`, EVENTS.feel.done) : null) };
}

/** The shelf with the prizes. */
export function prizeTable(play, { at, say, crew, changed, wear }) {
  const { S, h, key, cx, wide, picture, badge, made, roll, kept } = play, { event } = S, my = (at.stand ??= { i: 0 }), size = wide() ? 150 : 74;
  const have = h('div', { class: 'have' }), row = h('div', { class: 'on-shelf' }), tray = h('div', { class: 'closer-tray fair prizes' }, have, row), words = h('div', { class: 'recipe one' }), el = h('div', { class: 'pour-table' }, tray, words);
  const name = (p) => p.cap?.name ?? (p.set ? KEYSETS[p.set.id].name : gearFacts(p.gear.id).name), art = (p, css) => (p.cap ? picture(p.cap, css) : p.set ? setArt(p.set.id, round(css * 0.9)) : play.desk.shot(p.gear, css, round(css * 0.6)));
  function refresh() {
    have.replaceChildren(tokens(h, event.tokens));
    row.replaceChildren(...event.shelf.map((p, i) => h('button', { type: 'button', class: cx('pedestal', p.sold && 'mine'), 'data-key': `shelf-${i}`, 'aria-pressed': String(i === my.i), title: p.cap ? `${name(p)}, ${made(p.cap)}` : name(p), onclick: () => { my.i = i; changed(true); } }, h('span', { class: 'art', style: { height: `${size}px` } }, art(p, size)), p.cap && badge(p.cap), h('span', { class: 'price' }, p.sold ? 'Yours' : wide() ? some(p.tokens) : `${p.tokens}`))));
    words.replaceChildren(h('p', {}, h('b', {}, 'You pay with tokens.'), ` What you have left when you go home is changed for $${FAIR.change} each.`));
  }
  function about() {
    const p = event.shelf[my.i];
    if (p.cap) return capCard(play, p.cap, canAdjust(S) && !S.board.includes(p.cap.uid) && adds(h, addsTonight(S, p.cap)));
    return thingCard(play, art(p, wide() ? 220 : 96), name(p), h('span', { class: 'soft' }, p.set ? `A keycap set${KEYSETS[p.set.id].designer ? ` by ${KEYSETS[p.set.id].designer}` : ''}` : `A deskmat${gearFacts(p.gear.id).by ? ` by ${gearFacts(p.gear.id).by}` : ''}`));
  }
  function buy() {
    if (!buyPrize(S, my.i)) return;
    kept();
    play.save();
    roll(6);
    say(another(FAIRGROUND.bought));
    crew()?.all('cheer');
    burst(row.children[my.i], CONFETTI, 110);
    changed(true);
  }
  const call = () => { const p = event.shelf[my.i]; return p.sold ? wear(p.cap?.uid) : key(havePrize(S, my.i) ? 'You have one' : `Take it, ${some(p.tokens)}`, buy, { id: 'closer-draw', accent: true, disabled: !canBuyPrize(S, my.i), title: canBuyPrize(S, my.i) || havePrize(S, my.i) ? undefined : purseLine(S) }); };
  return { el, refresh, about, call, subtitle: () => purseLine(S), line: () => null };
}

/** What to say of them in the hall. */
export const FAIR_NOTES = {
  claw: (S) => (S.event.caught.length === S.event.pit.length ? 'You\'ve emptied it' : `${some(FAIR.go)} a go`),
  weigh: (S) => (nowWeighing(S) ? 'Win tokens' : 'All guessed'),
  feel: (S) => (nowFeeling(S) ? 'Win tokens' : 'All tried'),
  prizes: (S) => some(S.event.tokens),
};
