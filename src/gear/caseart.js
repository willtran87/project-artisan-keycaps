// Artisan cases from above, with the lid open, in pixels. What makes each one look like
// itself is in `look`, in cases.js: the wood, the glass, the stand, the light.

import { ramp } from '../render/color.js';
import { hash, rng } from '../season/chance.js';

const css = (c, a = 1) => (a < 1 ? `rgb(${c.join(' ')} / ${a})` : `rgb(${c.join()})`);
const GLOW = ['#ff5c8a', '#ffb13d', '#fff06a', '#54e08c', '#4fc3ff', '#a584ff'];

/** How many rows its places lie in, and which squares of that grid are places. */
export const rowsOf = ({ places, look }) => Math.ceil((places + (look.gap?.length ?? 0)) / look.cols);
export const seatsOf = (box) => Array.from({ length: rowsOf(box) * box.look.cols }, (_, i) => i).filter((i) => !box.look.gap?.includes(i)).slice(0, box.places);

/** How wide its edge is, and what sticks out below and above it, in art pixels. */
export const EDGE = 4;
export const footOf = ({ look }) => (look.chin ? 13 : look.wedge || look.panel ? 7 : look.terminal ? 9 : look.stand || look.glow || look.base || look.roll ? 5 : 3);
export const headOf = ({ look }) => (look.cat ? 15 : look.groove ? 8 : look.terminal ? 7 : 0);

/** What is where a place would be: a screw, a magnet, a badge, or something cut into it. */
function mark(put, kind, x, y, cell, shell) {
  const mid = Math.floor(cell / 2), n = Math.max(2, Math.round(cell * 0.3));
  put(shell[3], x, y, cell, cell);
  if (kind === 'badge') { put('#8a6420', x + 1, y + 1, cell - 2, cell - 2); put('#d9ab4e', x + 1, y + 1, cell - 2, cell - 3); put('#f6dc94', x + 2, y + 2, Math.max(1, cell - 6), 1); }
  else if (kind === 'star') {
    const r = cell / 2 - 1.5, at = (a, k = r) => [x + cell / 2 + Math.sin(a) * k, y + cell / 2 - Math.cos(a) * k], dot = ([a, b]) => put(shell[1], Math.floor(a), Math.floor(b), 1, 1), turn = Math.PI * 2;
    for (let i = 0; i < cell * 4; i++) dot(at((i / (cell * 4)) * turn));
    for (let k = 0; k < 5; k++) { const [a, b] = at((k * turn) / 5), [c, d] = at(((k + 2) * turn) / 5); for (let i = 0; i <= cell; i++) dot([a + ((c - a) * i) / cell, b + ((d - b) * i) / cell]); }
  }
  // A maker's sign, pressed into the square: a spark with four points.
  else if (kind === 'spark') for (let i = -n; i <= n; i++) { const t = Math.abs(i) < n / 2 ? 1 : 0; put(shell[1], x + mid + i, y + mid - t, 1, 1 + t * 2); put(shell[1], x + mid - t, y + mid + i, 1 + t * 2, 1); }
  else { put(shell[1], x + mid - (n >> 1), y + mid - (n >> 1), n, n); put(kind === 'screw' ? '#e6e9ec' : '#6b7078', x + mid - (n >> 1), y + mid - (n >> 1), Math.max(1, n - 1), Math.max(1, n - 1)); }
}

/** `cell` is the width of one place, in art pixels. */
export function drawCase(c, box, cell) {
  const { look } = box, { cols } = look, rows = rowsOf(box), foot = footOf(box), head = headOf(box), ctx = c.getContext('2d');
  const w = (c.width = cols * cell + EDGE * 2), h = rows * cell + EDGE * 2 + foot, low = h - foot;
  c.height = h + head;
  ctx.translate(0, head);
  const shades = (hex) => { const all = ramp(hex).map((v) => css(v)); return look.pale ? [all[0], ...all.slice(2)] : all; };   // a pale one is a shade lighter all over
  const shell = shades(look.shell), bed = shades(look.bed), r = rng(hash(box.name));
  const put = (colour, x, y, a, b) => { ctx.fillStyle = colour; ctx.fillRect(x, y, a, b); };

  if (look.glow) { const n = Math.ceil(w / GLOW.length); GLOW.forEach((g, i) => { put(g, i * n, low + 1, Math.min(n, w - i * n), 3); }); }
  if (look.stand) for (const x of [5, w - 12]) { put(shell[0], x, low, 7, foot); put(shell[2], x + 1, low, 5, foot - 1); }

  if (look.base) { const oak = ramp(look.base).map((v) => css(v)); put(oak[0], 1, low, w - 2, foot); put(oak[2], 2, low, w - 4, foot - 1); put(oak[3], 4, low + 2, Math.floor(w * 0.4), 1); }
  // The back of a block, with a groove to put a pen in.
  if (look.groove) { put(shell[0], 1, -head, w - 2, head + 2); put(shell[3], 1, 1 - head, w - 2, head + 1); put(shell[4], 2, 1 - head, w - 4, 1); put(shell[1], 1, 3 - head, w - 2, 1); put(shell[2], 1, 4 - head, w - 2, 2); }
  // The end that is the cat: two ears, and eyes that are closed.
  if (look.cat) {
    for (const x of [Math.round(w * 0.2), Math.round(w * 0.8) - 1]) for (let i = 0; i < 7; i++) { put(shell[0], x - i - 1, i - head, i * 2 + 3, 1); if (i) put(shell[3], x - i, i - head, i * 2 + 1, 1); }
    put(shell[0], 3, 5 - head, w - 6, 1); put(shell[0], 1, 6 - head, w - 2, head); put(shell[3], 2, 6 - head, w - 4, head); put(shell[4], 3, 6 - head, w - 6, 1);
    const eye = 9 - head, mid = w >> 1;
    for (const x of [Math.round(w * 0.24), Math.round(w * 0.76) - 5]) { put(shell[0], x, eye + 1, 5, 1); put(shell[0], x + 1, eye, 3, 1); put(shell[3], x + 1, eye + 1, 3, 1); }
    put(shell[0], mid - 3, eye + 2, 1, 1); put(shell[0], mid - 2, eye + 3, 2, 1); put(shell[0], mid, eye + 2, 1, 1); put(shell[0], mid + 1, eye + 3, 2, 1); put(shell[0], mid + 3, eye + 2, 1, 1);
  }

  // An old computer: a ribbed roof behind the screen, and in front of it a keyboard.
  if (look.terminal) {
    put(shell[0], 3, -head, w - 6, 1); put(shell[0], 2, 1 - head, w - 4, head); put(shell[3], 3, 1 - head, w - 6, head); put(shell[4], 3, 1 - head, w - 6, 1);
    for (let x = 5; x < w - 5; x += 3) put(shell[1], x, 3 - head, 1, 2);
    put(shell[0], 2, low + 1, w - 4, foot - 1); put(shell[3], 3, low + 2, w - 6, foot - 3); put(shell[4], 3, low + 2, w - 6, 1);
    for (let y = low + 4; y < h - 2; y += 2) for (let x = 5; x < w - 5; x += 2) put(shell[1], x, y, 1, 1);
  }
  // A foot of round brass under the back edge, a little longer than the case is wide.
  if (look.roll) { put('#6d4f1d', 0, low + 1, w, 4); put(look.roll, 0, low + 1, w, 3); put('#f3dc9c', 2, low + 2, Math.floor(w * 0.4), 1); }

  // The body: an outline, its top face, a lit edge above and the front of it below.
  put(shell[0], 1, 0, w - 2, low + 2);
  put(shell[0], 0, 1, w, low);
  put(shell[3], 1, 1, w - 2, low - 1);
  put(shell[4], 2, 1, w - 4, 1);
  put(shell[1], 1, low - 1, w - 2, 2);
  if (look.wedge) { put(shell[0], 1, low, w - 2, foot - 1); put(shell[1], 2, low, w - 4, foot - 2); put(shell[2], 2, low, w - 4, 1); }
  if (look.print) for (let y = 3; y < low; y += 2) put(shell[2], 1, y, w - 2, 1);
  // Frosted plastic lets the light through, and it is brightest where it is thin.
  if (look.frost) { put(shell[4], 2, 2, w - 4, low - 4); for (let i = 0; i < w * 0.7; i++) put(shell[3], 2 + Math.floor(r() * (w - 4)), 2 + Math.floor(r() * (low - 4)), 1, 1); }
  if (look.wood) for (let i = 0; i < (w + h) * 0.9; i++) {
    const x = 1 + Math.floor(r() * (w - 8)), y = 2 + Math.floor(r() * (low - 4)), long = 3 + Math.floor(r() * 7);
    put(r() < 0.6 ? shell[2] : shell[4], x, y, Math.min(long, w - 1 - x), 1);
  }
  if (look.speckle) for (let i = 0; i < w * low * 0.02; i++) put(look.speckle, 1 + Math.floor(r() * (w - 2)), 1 + Math.floor(r() * (low - 2)), 1, 1);
  if (look.holes) for (let i = 0; i < (w + low) / 9; i++) { const along = r() < 0.5, x = along ? 2 + Math.floor(r() * (w - 7)) : r() < 0.5 ? 0 : w - 3, y = along ? low - 3 : 3 + Math.floor(r() * (low - 9)); put(shell[1], x, y, 3, 3); put(look.holes, x, y + 1, 3, 2); }
  // The front of a little spaceship: pipes, a hatch and a vent.
  if (look.panel) {
    put(shell[0], 1, low, w - 2, foot - 1); put(shell[1], 2, low, w - 4, foot - 2); put(shell[3], 3, low + 1, w - 6, 1);
    const third = Math.floor((w - 8) / 3);
    for (let x = 0; x < third; x += 3) put(shell[3], 4 + x, low + 3, 2, 1);
    put(shell[0], 5 + third, low + 2, third - 2, 3); put(shell[2], 6 + third, low + 3, third - 4, 1);
    for (let x = 0; x < third; x += 2) put(shell[0], w - 4 - third + x, low + 2, 1, 3);
  }
  // The rest of the console: where the speaker is, and one corner that is round.
  if (look.chin) {
    put(shell[0], 0, low, w, foot - 2); put(shell[0], 1, h - 2, w - 6, 1); put(shell[3], 1, low - 1, w - 2, foot - 3); put(shell[1], 1, h - 4, w - 4, 2);
    for (let i = 0; i < 5; i++) { ctx.clearRect(w - 5 + i, h - 2 - i, 5 - i, 2 + i); put(shell[0], w - 6 + i, h - 2 - i, 1, 1); }
    for (let i = 0; i < 4; i++) put(shell[1], w - 14 + i * 2, low + 2, 1, 5);
    put(shell[2], 3, low + 5, Math.max(3, Math.floor(w * 0.3)), 1);
  }
  // A lid that is open lies behind the case, so all you see of it is a strip along the top.
  if (look.glass || look.clear) { put('#dff1f7', 3, 1, w - 6, 1); put('#9cc3d1', 3, 2, w - 6, 1); }
  if (look.bar) { put(look.bar, 4, low - 3, w - 8, 2); put('#ffffff', 5, low - 3, Math.floor(w / 4), 1); }
  if (look.fins) for (let x = Math.round(w * 0.22); x < w * 0.78; x += 3) { put(look.fins, x, low - 1, 2, 2); put(shell[1], x + 2, low - 1, 1, 2); }
  if (look.knob) { const x = w >> 1; put('#6d4f1d', x - 2, low - 3, 4, 4); put(look.knob, x - 2, low - 3, 3, 3); put('#fff3cf', x - 1, low - 2, 1, 1); }
  if (look.terminal) { put(shell[0], 0, low - 9, 3, 5); put(look.terminal, 0, low - 8, 3, 3); }
  if (look.lightbar) put(look.lightbar, 3, low, w - 6, 1);
  if (look.drip) { put(look.drip, 1, 1, w - 2, 2); put(look.drip, 1, low - 3, w - 2, 1); for (let x = 1; x < w - 2; x += 4) put(look.drip, x, low - 3, 3, 2 + Math.floor(r() * 3)); }
  if (look.badge) put(look.badge, Math.round(w / 2) - 4, low - 3, 8, 2);
  if (look.etched) for (const x of [-7, -4, -1, 3, 6]) put(look.etched, Math.round(w / 2) + x, low - 3, 2, 2);
  if (look.bands) for (const x of [Math.round(w * 0.14), Math.round(w * 0.86) - 3]) { put(look.bands, x - 1, 0, 5, EDGE - 1); put(look.bands, x - 1, low - EDGE + 1, 5, EDGE); }
  if (look.screws) for (const x of [0, w - 3]) { put(shell[0], x, Math.round(low / 2) - 2, 3, 4); put(look.screws, x, Math.round(low / 2) - 1, 3, 2); }
  if (look.ring) { put(shell[0], w - 9, low - 4, 4, 4); put(look.ring, w - 9, low - 4, 3, 3); put(shell[1], w - 8, low - 3, 1, 1); }
  if (look.joins) { for (const x of [0.25, 0.5, 0.75]) for (const y of [0, low - 1]) put(look.joins, Math.round(w * x) - 1, y, 3, 1); for (const y of [0.33, 0.67]) for (const x of [0, w - 1]) put(look.joins, x, Math.round(low * y) - 1, 1, 3); }

  if (look.ringlight) { put(look.ringlight, EDGE - 2, EDGE - 2, cols * cell + 4, rows * cell + 3); put('#fff6da', EDGE - 1, EDGE - 2, cols * cell + 2, 1); }

  // The bed, and in it a place for each cap with a post like a switch's.
  put(bed[1], EDGE - 1, EDGE - 1, cols * cell + 2, rows * cell + 1);
  put(look.frost ? '#fbfdfe' : bed[3], EDGE, EDGE, cols * cell, rows * cell);
  const mid = Math.floor(cell / 2);
  for (const i of look.gap ?? []) mark(put, look.mark, EDGE + (i % cols) * cell, EDGE + Math.floor(i / cols) * cell, cell, shell);
  // Colour that was poured in, and set before it had mixed.
  const pour = (n, x0, y0, a, b) => { for (let i = 0; i < n; i++) { let x = x0 + r() * a, y = y0 + r() * b; const up = r() < 0.5 ? -0.4 : 0.4; for (let k = 3 + r() * 5; k > 0; k--) { if (x < x0 + a - 1 && y >= y0 && y < y0 + b) put(look.swirl, Math.floor(x), Math.floor(y), 2, 1); x += 1.4; y += up; } } };
  if (look.swirl) pour(w / 5, 1, 1, w - 2, low - 3);
  // A nameplate, screwed on, with a light that runs around its crest.
  if (look.plate) {
    const [px, py, pw, ph] = look.plate, x = EDGE + px * cell + 1, y = EDGE + py * cell, W = pw * cell - 1, H = ph * cell, R = Math.min(W, H) * 0.3;
    put(shell[0], x, y, W, H); put('#3b3f42', x + 1, y + 1, W - 2, H - 2);
    for (const [a, b] of [[2, 2], [W - 4, 2], [2, H - 4], [W - 4, H - 4]]) put('#c9ccd0', x + a, y + b, Math.min(2, Math.ceil(cell / 6)), Math.min(2, Math.ceil(cell / 6)));
    for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2; put(GLOW[Math.floor((i / 40) * GLOW.length)], Math.round(x + W / 2 - 0.5 + Math.cos(t) * R), Math.round(y + H / 2 - 0.5 + Math.sin(t) * R), 1, 1); }
    put('#8b9094', Math.round(x + W / 2) - 1, Math.round(y + H / 2) - 1, 2, 2);
  }
  for (const i of seatsOf(box)) {
    const x = EDGE + (i % cols) * cell, y = EDGE + Math.floor(i / cols) * cell, lit = look.lights ? GLOW[(i + Math.floor(i / cols)) % GLOW.length] : look.lit;
    // One without a grid only has the feet that they stand on.
    if (look.open) { const n = Math.max(2, Math.round(cell * 0.36)), at = Math.floor((cell - n) / 2); put(bed[1], x + at, y + at, n, n + 1); put('#d5d9dd', x + at, y + at, n, n); if (n > 3) put(bed[2], x + at + 1, y + at + 1, n - 2, n - 2); continue; }
    put(lit ?? bed[look.frost ? 3 : 2], x + 1, y + 1, cell - 2, cell - 2);
    if (lit && cell > 6) { put('#ffffff', x + 3, y + 3, cell - 6, cell - 6); put(lit, x + 5, y + 5, Math.max(0, cell - 10), Math.max(0, cell - 10)); }
    put(bed[1], x + 1, y + 1, cell - 2, 1);
    // A square of chocolate, with its edges bevelled.
    if (look.slab) { put(bed[3], x + 1, y + 1, cell - 2, cell - 2); put(bed[4], x + 1, y + 1, cell - 2, 1); put(bed[4], x + 1, y + 1, 1, cell - 2); put(bed[1], x + 1, y + cell - 2, cell - 2, 1); put(bed[1], x + cell - 2, y + 1, 1, cell - 2); if (cell > 6) put(bed[2], x + 3, y + 3, cell - 6, cell - 6); continue; }
    if (look.slope) { put(bed[4], x + 1, y + cell - 3, cell - 2, 2); put(bed[1], x + 1, y + 2, cell - 2, 1); }
    if (cell >= 9) { const p = lit ? shell[1] : bed[look.frost ? 1 : 0]; put(p, x + mid - 2, y + mid, 5, 1); put(p, x + mid, y + mid - 2, 1, 5); }
  }
  if (look.swirl) for (let i = 0; i < box.places * 1.5; i++) { const at = Math.floor(r() * box.places), x = EDGE + (at % cols) * cell, y = EDGE + Math.floor(at / cols) * cell; put(look.swirl, x + 2 + Math.floor(r() * Math.max(1, cell - 6)), y + 2 + Math.floor(r() * Math.max(1, cell - 4)), Math.min(3, cell - 4), 1); }
  if (look.pins) for (const x of [1, w - 3]) for (const y of [1, low - 4]) { put(shell[0], x, y, 2, 3); put(look.pins, x, y, 2, 2); }
  // The slice hangs from the corner.
  if (look.charm) { put('#a9aeb4', 2, low + 1, 1, 1); put('#a9aeb4', 3, low + 2, 1, 1); put('#8a6420', 4, h - 3, 7, 3); put(look.charm, 5, h - 3, 5, 2); put('#fff0b0', 5, h - 3, 3, 1); }
  // Light on clear plastic falls across it at a slant.
  if (look.clear) for (let y = EDGE; y < low - EDGE; y++) for (const at of [w * 0.62, w * 0.72]) { const x = Math.round(at - (y - EDGE) * 0.7); if (x > EDGE && x < w - EDGE - 3) put('rgb(255 255 255 / .28)', x, y, at < w * 0.7 ? 4 : 2, 1); }
  // Corners that were cut off, last, so that nothing is left in them.
  if (look.cut) for (let i = 0; i < 4; i++) { for (const [x, y] of [[0, i], [w - 4 + i, i], [0, low + 1 - i], [w - 4 + i, low + 1 - i]]) ctx.clearRect(x, y, 4 - i, 1); for (const x of [4 - i, w - 5 + i]) for (const y of [i, low + 1 - i]) put(shell[0], x, y, 1, 1); }
  return c;
}
