// Picking up a keyboard that is drawn small on a page. Drag it, click it or press Enter on
// it, and it comes up off the page on a mat of its own, large enough to see its keys, where
// you can turn it. Put down, it shrinks back into the place it came from.
//
//   const board = pickup(setBoard(set), { set });      the same element, which now does that
//
// Its looks are in pickup.css. What turns it is in turnboard.js.

import { PITCH, frameOf } from '../render/solidboard.js';
import { FIRST, LAYOUTS } from '../gear/boards/boards.js';
import { VIEW, colourOf, spinner, tap, wakeWorker } from './turnboard.js';
import { placeMat, riseOf } from './matspot.js';
import { spotUnder } from './reach.js';

const { max, min } = Math;

const LAYOUT = LAYOUTS[FIRST];                         // the keyboard that setart.js draws
const EDGE = 6;                                        // art pixels from the edge of its picture to its keys
const MARGIN = 14;                                     // between the mat and the edge of the page
const SEAM = 14;                                       // and between the keyboard and the edge of the mat
const HANGS = 10;                                      // how far the key hangs out under the mat, past that margin
const DWELL = 90;                                      // ms the pointer rests on it before it is made ready

let inHand = null;                                     // there is one at a time
let warmed = '';                                       // the artisans that were last made ready

/**
 * flat    a picture from setart.js whose top left corner is that of the keyboard, or a case with a plate in it, as at the meetup
 * set     whose keycaps, and how much `shine` is left on them
 * unit    how many of its pixels an art pixel takes up
 * layout  for one in a case, which keyboard it is, `works` what its case is like, and `caps` the artisans on it, as for a spinner
 * about   given the uid of an artisan that was pressed, makes what to show about it. Its `spin` is called once it is there
 * title   what it says when you point at it
 * leave   for a keyboard with places on it that do something of their own when they are pressed: is this press meant for one? Then only a drag picks it up, or a press beside them
 * onkey   what a key does when it goes down, if it isn't only to sound like any other
 * onmove  told true when it comes up off the page, and false when it is down again
 *
 * The answer is `flat`, whose `lift()` picks it up.
 */
export function pickup(flat, { set, shine = 1, unit = 1, layout = LAYOUT, works, caps = [], about, title = 'Drag to turn it any way', leave, onkey = tap, onmove }) {
  // With places to press on it, it is not a button itself, and whoever made it has a key that picks it up.
  if (!leave) {
    Object.assign(flat, { tabIndex: 0, title });
    flat.setAttribute('role', 'button');
    flat.setAttribute('aria-label', `Turn the keyboard with ${set.name} keycaps`);
  }
  flat.classList.add('liftable');
  setTimeout(wakeWorker, 400);
  const wide = flat.width, plate = flat.querySelector('.plate');       // its width is from before frame.js enlarges it

  let back = null;                                     // what had the focus before it came up
  let hand = null, mat = null, sheet = null, card = null, host = null, at = null, lies = null, watch = null, gone = 0, picked = null;
  const inOrder = about ? layout.keys.flatMap((k) => (k.slot === undefined ? [] : caps.filter((c) => c.slot === k.slot))) : [];

  /** Measure where it lies, in the pixels of what the mat goes in. */
  function measure() {
    host = flat.closest('.frame') ?? flat.closest('main');
    const box = host.getBoundingClientRect(), by = box.width / host.offsetWidth, here = (plate ?? flat).getBoundingClientRect(), key = (plate ? here.width / layout.w : (here.width / wide) * unit * 16) / by;
    // A plate has its keys right in the middle of it. A picture may only be a corner of the keyboard, and its rows are a little further apart.
    const [i, j] = plate ? [layout.w / 2, layout.h / 2] : [EDGE / 16 + layout.w / 2, EDGE / 16 + (layout.h * 17) / 32], middle = { x: (here.left - box.left) / by + key * i, y: (here.top - box.top) / by + key * j };
    // The part of the page that you can see, less a margin.
    const from = { x: max(0, -box.left / by) + MARGIN, y: max(0, -box.top / by) + MARGIN }, to = { x: min(box.right, innerWidth), y: min(box.bottom, innerHeight) };
    at = placeMat(middle, { ...from, w: (to.x - box.left) / by - MARGIN - from.x, h: (to.y - box.top) / by - MARGIN - HANGS - from.y });
    at.by = by;
    lies = { x: middle.x - at.x, y: middle.y - at.y, scale: key / PITCH };
    Object.assign(mat.style, { left: `${at.x}px`, top: `${at.y}px`, width: `${at.w}px`, height: `${at.h}px` });
  }

  function make() {
    if (hand) return;
    mat = Object.assign(document.createElement('div'), { className: 'lifted' });
    // This lies over the page while it is up. A press beside the mat only puts it down, and not what is there.
    sheet = Object.assign(document.createElement('div'), { className: 'lifted-sheet' });
    mat.setAttribute('role', 'group');
    mat.setAttribute('aria-label', `A keyboard with ${set.name} keycaps${inOrder.length ? '. Enter goes from one artisan to the next.' : ''}`);
    const button = (words, onclick) => { const b = Object.assign(document.createElement('button'), { type: 'button', className: 'key', onclick }); b.append(Object.assign(document.createElement('span'), { textContent: words })); return b; };
    const down = Object.assign(document.createElement('div'), { className: 'lifted-keys' }), over = button('Flip it over', () => hand.flip());
    down.append(over, button('Put it down', () => hand.land()));
    hand = spinner({
      layout, set, shine, works, caps,
      measure() { measure(); return { w: at.w, h: at.h, wide: at.w, tall: at.h, ...(plate ? { shell: colourOf(flat), well: colourOf(plate) } : { shell: '#3a3340' }) }; },
      // Close to lying flat, it shrinks towards the place it came from.
      view(solid, pose, size) {
        const h = size.h - 2 * SEAM, up = frameOf(solid, pose, { w: size.w - 2 * SEAM, h, foot: h / 2 }), k = riseOf(pose), mix = (name, more = 0) => lies[name] + (up[name] + more - lies[name]) * k;
        return { ...up, x: mix('x', SEAM), y: mix('y', SEAM), scale: mix('scale') };
      },
      show, onkey, onlift, onbare: () => hand.land(), oncap: pick, onface: (under) => { over.firstChild.textContent = under ? 'Right way up' : 'Flip it over'; },
    });
    // The card lies beside the mat. Hands on it are not on the keyboard.
    card = Object.assign(document.createElement('aside'), { className: 'lifted-card', onpointerdown: (e) => e.stopPropagation() });
    card.setAttribute('aria-live', 'polite');
    mat.append(hand.canvas, down, card);
    hand.grab(flat, { wide: () => at.w * at.by, sideways: getComputedStyle(flat).touchAction === 'pan-y' });
    hand.grab(mat, { except: down, wide: () => at.w * at.by });
  }

  /** Somebody pressed this artisan. It gets a line round it, and a card beside the mat. */
  function pick(uid) {
    onkey({ w: 1 });
    if (!about) return;
    picked = uid;
    hand.pick(uid);
    if (mat.isConnected) fill();
  }
  function fill() {
    const what = picked === null ? null : about(picked);
    card.replaceChildren(...(what ? [what] : []));
    what?.spin();
  }
  /** Off the page. The next time it comes up without a card. */
  function away() {
    mat.remove();
    picked = null;
    hand.pick(null);
    fill();
  }

  function onlift() {
    if (inHand && inHand !== hand) inHand.drop();
    inHand = hand;
    back = document.activeElement;
    measure();
    onmove?.(true);
  }
  /** Its first picture is ready, or it is back in its place. */
  function show(on) {
    const focused = mat.contains(document.activeElement);
    clearTimeout(gone);
    mat.classList.toggle('going', !on);
    document[on ? 'addEventListener' : 'removeEventListener']('pointerdown', beside, true);
    window[on ? 'addEventListener' : 'removeEventListener']('resize', hand.drop);
    window[on ? 'addEventListener' : 'removeEventListener']('keydown', keys, true);
    watch?.disconnect();
    if (on) {
      host.append(sheet, mat);
      if (picked !== null && !card.firstChild) fill();
      hand.canvas.focus({ preventScroll: true });
      // Once the page it came from is gone, there is nowhere to put it down.
      watch = new MutationObserver(() => { if (!flat.isConnected) hand.drop(); });
      watch.observe(host, { childList: true, subtree: true });
      return;
    }
    sheet.remove();
    onmove?.(false);
    if (inHand === hand) inHand = null;
    if (focused && flat.isConnected) (back?.isConnected ? back : flat).focus({ preventScroll: true });
    if (flat.isConnected) gone = setTimeout(away, 140); else away();
  }
  const beside = (e) => { if (!mat.contains(e.target) && !flat.contains(e.target)) hand.land(); };
  /** While it is up, Escape, Enter and the arrow keys are for it, and not for the page. */
  function keys(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') hand.land();
    else if (card.contains(document.activeElement)) return;       // the cap on the card turns too
    else if (['Enter', ' '].includes(e.key) && inOrder.length && document.activeElement === hand.canvas) {
      if (!e.repeat) pick(inOrder[(inOrder.findIndex((c) => c.uid === picked) + 1) % inOrder.length].uid);
    } else if (!hand.steer(e)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }
  const lift = () => { make(); if (!hand.up) hand.turnTo(VIEW); };

  let soon = 0;
  flat.addEventListener('pointerenter', () => { make(); clearTimeout(soon); soon = setTimeout(() => { if (flat.isConnected) hand.prepare(); }, DWELL); });
  flat.addEventListener('pointerleave', () => clearTimeout(soon));
  // Artisans take a while the first time, so the workers start on them before anybody picks it up. A page that is drawn again with the same ones doesn't ask twice.
  const these = caps.map((c) => c.sculpt).join();
  if (these && these !== warmed) setTimeout(() => { if (!flat.isConnected) return; warmed = these; make(); hand.prepare(); }, 200);
  flat.addEventListener('focus', make);
  let finger = false;                                  // not every browser says so of a click
  flat.addEventListener('pointerdown', (e) => { finger = e.pointerType === 'touch'; });
  flat.addEventListener('click', (e) => {
    if (leave?.(e)) return;
    make();
    if (hand.up) return;
    const uid = Number((finger ? spotUnder(flat, e) : e.target.closest('[data-uid]'))?.dataset.uid);
    lift();
    if (caps.some((c) => c.uid === uid)) pick(uid);            // pressed on an artisan, it comes up with that one's card
  });
  flat.addEventListener('keydown', (e) => {
    if (e.target !== flat || !['Enter', ' '].includes(e.key) || e.repeat) return;
    e.preventDefault();
    lift();
  });
  return Object.assign(flat, { lift });
}
