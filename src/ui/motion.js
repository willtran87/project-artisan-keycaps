// Things that move. All of it is decoration: with animation turned off, or in a
// background tab, everything simply shows its final state.

import { matTone } from './pixels.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)'), SAVE = 'grail-season-motion';
let off = false;
try { off = localStorage.getItem(SAVE) === 'off'; } catch { /* no storage: leave it on */ }

/** Is animation turned off, in the options or by the computer? */
export const still = () => off || reduced.matches;
export const stilled = () => reduced.matches;         // by the computer, so the options cannot turn it back on
export const calm = () => still() || document.hidden;
const mark = () => document.documentElement.toggleAttribute('data-still', off);
export function setMotion(on) {
  off = !on;
  mark();
  try { localStorage.setItem(SAVE, on ? 'on' : 'off'); } catch { /* not remembered */ }
}
mark();

// --- living desk mats -----------------------------------------------------------------

const PIXEL = 4, FRAME = 1000 / 12;
const mats = new Set();
let beat = null;

function paint(m) {
  const { ctx, image, w, h, tone, colours } = m, t = performance.now() / 1000;
  const out = image.data;
  for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k += 4) {
    const c = colours[tone(x, y, t)];
    out[k] = c[0]; out[k + 1] = c[1]; out[k + 2] = c[2]; out[k + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

function tick() {
  beat = null;
  for (const m of mats) if (!m.canvas.isConnected) mats.delete(m); else if (!calm()) paint(m);
  if (mats.size) beat = setTimeout(() => requestAnimationFrame(tick), FRAME);
}

/**
 * Cover the window with the week's desk mat and keep it moving. `focus` is what
 * the pattern centres on, in CSS pixels from the left. `pixel` is how big one of
 * its pixels is.
 */
export function layMat(canvas, kit, focus = innerWidth / 2, pixel = PIXEL) {
  const w = Math.ceil(innerWidth / pixel), h = Math.ceil(innerHeight / pixel);
  if (!w || !h) return;
  // Most redraws leave the mat as it was, and working one out takes a while.
  for (const m of mats) if (m.canvas === canvas) { if (m.w === w && m.h === h && m.kit === kit && m.focus === focus) return; mats.delete(m); }
  mats.add(weave(canvas, kit, focus, pixel));
  if (!beat) beat = setTimeout(() => requestAnimationFrame(tick), FRAME);
}

/** One piece of desk mat as big as the window, and `repaint` to show it as it is now. between.js rolls one out ahead of the week it is for. */
export function weave(canvas, kit, focus, pixel) {
  const w = Math.ceil(innerWidth / pixel), h = Math.ceil(innerHeight / pixel);
  canvas.width = w;
  canvas.height = h;
  canvas.style.width = `${w * pixel}px`;
  canvas.style.height = `${h * pixel}px`;
  const ctx = canvas.getContext('2d');
  const m = {
    canvas, ctx, w, h, kit, focus, image: ctx.createImageData(w, h),
    tone: toneOf(kit, w, h, focus / pixel),
    colours: kit.mat.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))),
  };
  paint(m);
  return m;
}
export const repaint = paint;

// The mat that was rolled out is laid for real a moment later, so the last few patterns are kept.
const tones = new Map();
function toneOf(kit, ...how) {
  const id = [kit.name, ...how].join();
  if (!tones.has(id)) { tones.set(id, matTone(kit, ...how)); if (tones.size > 3) tones.delete(tones.keys().next().value); }
  return tones.get(id);
}

// --- confetti ----------------------------------------------------------------------------

/** Throw keycap-coloured squares out of the middle of an element. */
export function burst(el, colours, count = 70, wait = 0) {
  if (calm() || !el) return;
  setTimeout(() => {
    if (!el.isConnected) return;
    const box = el.getBoundingClientRect(), c = document.createElement('canvas'), ctx = c.getContext('2d');
    c.className = 'confetti';
    c.width = Math.ceil(innerWidth / PIXEL);
    c.height = Math.ceil(innerHeight / PIXEL);
    document.body.append(c);
    const bits = Array.from({ length: count }, () => {
      const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 130;
      return { x: (box.left + box.width / 2) / PIXEL, y: (box.top + box.height / 2) / PIXEL, dx: Math.cos(a) * v, dy: Math.sin(a) * v - 70, s: 2 + Math.floor(Math.random() * 3), c: colours[Math.floor(Math.random() * colours.length)] };
    });
    const start = performance.now();
    let last = start;
    (function step(now) {
      const dt = Math.min(0.05, (now - last) / 1000), age = (now - start) / 1300;
      last = now;
      if (age >= 1) { c.remove(); return; }
      ctx.clearRect(0, 0, c.width, c.height);
      for (const b of bits) {
        b.dy += 260 * dt; b.dx *= 0.985; b.x += b.dx * dt; b.y += b.dy * dt;
        if (age > 0.7 && Math.random() < 0.3) continue;       // flicker out
        ctx.fillStyle = b.c;
        ctx.fillRect(Math.round(b.x), Math.round(b.y), b.s, b.s);
      }
      requestAnimationFrame(step);
    })(start);
  }, wait);
}

// --- numbers and bars -------------------------------------------------------------------------

/** Run a number from one value to another. The final value is there from the start for screen readers. */
export function count(el, from, to, write = String, ms = 420) {
  el.textContent = write(to);
  if (from === undefined || from === to || calm()) return;
  const start = performance.now();
  (function step(now) {
    const p = Math.min(1, Math.max(0, (now - start) / ms));
    if (!el.isConnected && p > 0) return;
    el.textContent = write(Math.round(from + (to - from) * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

/** Redrawing replaces elements, so move the new one on from where the old one was. */
export function glide(el, property, from, to, ms = 260) {
  if (from !== undefined && from !== to && !calm()) el.animate({ [property]: [from, to] }, { duration: ms, easing: 'cubic-bezier(.3,1.3,.5,1)' });
}
