// The name of the game, cast in resin. Each letter starts as an empty mould, and
// the week's colours are poured in and go on swirling. Click a letter to pour it again.

import { KITS } from '../season/kits.js';
import { ramp } from '../render/color.js';
import { hash, noise } from '../render/noise.js';
import { pixelsOf } from './legend.js';
import { density } from './frame.js';
import { calm } from './motion.js';

const W = 32, H = 34, FRAME = 1000 / 12, POUR = 750;
const FACE = { l: 4, r: 27, t: 2, b: 24 };            // the dished top of the cap; the rest is its walls
const { floor, min, max, round, sin, abs } = Math;

/** What a pixel of the cap is: nothing, its outline, one of its walls or its face. */
function part(x, y) {
  const cut = (x === 0 || x === W - 1) + (y === 0 || y === H - 1);
  if (cut === 2) return null;
  if (cut || ((x === 1 || x === W - 2) && (y === 1 || y === H - 2))) return 'edge';
  if (x >= FACE.l && x <= FACE.r && y >= FACE.t && y <= FACE.b) return 'face';
  if (y > FACE.b) return x < FACE.l || x > FACE.r ? 'corner' : 'front';
  return x < FACE.l ? 'left' : x > FACE.r ? 'right' : 'back';
}
const PARTS = Array.from({ length: W * H }, (_, k) => part(k % W, floor(k / W)));
const SHADE = { left: -0.6, right: -2.2, front: -2, corner: -2.6, back: 0.6, face: 0.2 };

/** Which pixels the letter covers, and which ones outline it so that it reads on any swirl. */
function legendOf(char) {
  const { dots, width } = pixelsOf(char), ink = new Set(), rim = new Set();
  const left = round((W - width * 2) / 2), top = FACE.t + 2;
  for (const [i, j] of dots) for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) ink.add((top + j * 2 + b) * W + left + i * 2 + a);
  for (const k of ink) for (const d of [-1, 1, W, W + 1, W - 1, -W, W * 2]) if (!ink.has(k + d)) rim.add(k + d);
  return { ink, rim };
}

/** One frame of one letter. `full` is how far it has been poured, 0 to 1. */
function cast(image, { legend, kit, seed }, t, full) {
  const out = image.data, pigments = [kit.accent, kit.alpha, kit.mod].map((c) => ramp(c)), dark = ramp(kit.panel)[1];
  const level = H + 1 - full * (H + 4), glint = ((t * 0.32 + seed * 0.045) % 2.2) * 60 - 20;
  for (let k = 0; k < W * H; k++) {
    const x = k % W, y = floor(k / W), p = PARTS[k], o = k * 4;
    if (!p) { out[o + 3] = 0; continue; }
    const put = (c, a = 255) => { out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; out[o + 3] = a; };
    const top = level + sin(x * 0.45 + t * 9 + seed) * (full < 1 ? 1.3 : 0);
    if (p === 'edge') { put(dark); continue; }
    if (y < top) {                                     // still an empty mould
      if (legend.ink.has(k)) put([255, 255, 255]); else if (legend.rim.has(k)) put(dark, 190); else put([255, 255, 255], p === 'face' ? 70 : 110);
      continue;
    }
    if (legend.ink.has(k)) { put([255, 255, 255]); continue; }
    if (legend.rim.has(k)) { put(dark); continue; }
    if (full < 1 && y < top + 1.6) { put(pigments[1][6]); continue; }
    // Pigments folded into each other: a slow noise bends the lines of another one.
    const u = x / 13 + seed * 3.7, v = y / 13, bend = noise(u, v, t * 0.1, 21) * 3.4;
    const n = noise(u * 0.7 + bend, v * 1.1 - bend * 0.6, t * 0.07, 22), vein = abs(n - 0.5);
    const pigment = vein < 0.055 ? 1 : n > 0.7 ? 2 : 0;
    let tone = 4 + SHADE[p] + (pigment === 1 && vein > 0.042 ? -1 : 0) + (p === 'face' ? (y - FACE.b) / 26 + 0.4 : 0);
    if (p === 'face') {
      if (y === FACE.t || x === FACE.l) tone += 1.6;                             // light along the far rim
      if (y === FACE.b || x === FACE.r) tone += y === FACE.b ? 1.2 : -1;
      if (abs(x + y - glint) < 2.4) tone += 1.3;                                 // and a glint that passes over
    }
    if (hash(x, y, seed, 31) > 0.985 && sin(t * 2 + x * 5 + y) > 0.1) tone = 6;   // flakes catching the light
    put(pigments[pigment][max(0, min(6, round(tone)))]);
  }
}

/**
 * The name as a heading, a row to each word. `scale` is how many stage pixels one
 * art pixel covers. When `fresh` it is poured in front of you.
 */
export function logo(name, kit, { scale = 4, fresh = false, onpour } = {}) {
  const el = document.createElement('h1'), spoken = document.createElement('span'), letters = [];
  el.className = 'logo';
  spoken.className = 'hush';
  spoken.textContent = name;
  el.append(spoken);
  const by = max(1, Math.ceil(scale * density() - 0.02)), art = document.createElement('canvas'), pen = art.getContext('2d'), image = new ImageData(W, H);
  art.width = W;
  art.height = H;
  const begun = performance.now();
  name.toUpperCase().split(' ').forEach((word, row) => {
    const line = document.createElement('span');
    line.className = 'logo-row';
    line.setAttribute('aria-hidden', 'true');
    line.style.marginLeft = `${row * W * 0.5 * scale}px`;
    line.style.marginTop = row ? `${-scale}px` : 0;
    for (const char of word) {
      const c = document.createElement('canvas'), i = letters.length;
      const letter = { c, ctx: c.getContext('2d'), legend: legendOf(char), kit, seed: i + 1, from: fresh ? begun + 250 + i * 110 : -Infinity };
      c.width = W * by;
      c.height = H * by;
      c.style.width = `${W * scale}px`;
      c.style.height = `${H * scale}px`;
      c.style.setProperty('--i', i);
      c.title = 'Pour it again';
      c.onpointerdown = () => {
        const others = KITS.filter((k) => k !== letter.kit);
        Object.assign(letter, { kit: others[floor(Math.random() * others.length)], from: performance.now() });
        onpour?.();
        paint();
      };
      letters.push(letter);
      line.append(c);
    }
    el.append(line);
  });
  function paint() {
    const now = performance.now(), quiet = calm();
    for (const l of letters) {
      cast(image, l, quiet ? 4 : now / 1000, quiet ? 1 : max(0, min(1, (now - l.from) / POUR)));
      pen.putImageData(image, 0, 0);
      l.ctx.imageSmoothingEnabled = false;
      l.ctx.clearRect(0, 0, l.c.width, l.c.height);
      l.ctx.drawImage(art, 0, 0, l.c.width, l.c.height);
    }
  }
  paint();
  (function step() {
    setTimeout(() => { if (!el.isConnected) return; if (!calm()) paint(); step(); }, FRAME);
  })();
  return el;
}
