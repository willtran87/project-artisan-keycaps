// Keyboards of every layout, drawn in pixels wearing the player's keycap set.

import { ramp } from '../render/color.js';
import { coloursOf, drawSetKey } from './keysets/setart.js';

const css = (c) => `rgb(${c.join()})`;

/**
 * A keyboard, at most `width` art pixels wide. The keys that can hold an artisan are in
 * `mark`, a colour with its ink, so that you can see at a glance where caps would go.
 */
export function layoutArt(layout, k, { width = 236, mark = ['#ffffff', '#000000'], desk = '#3a3340', shine = 1 } = {}) {
  const u = Math.floor((width - 8) / layout.w), px = (v) => Math.round(v * u), c = document.createElement('canvas'), ctx = c.getContext('2d');
  const w = (c.width = px(layout.w) + 8), h = (c.height = px(layout.h) + 10), shell = ramp(desk).map(css);
  c.setAttribute('role', 'img');
  c.setAttribute('aria-label', `A ${layout.name} keyboard with ${layout.small} places for artisans`);
  const box = (colour, i, j, a, b) => { ctx.fillStyle = colour; ctx.fillRect(i, j, a, b); };
  box(shell[0], 1, 0, w - 2, h);
  box(shell[0], 0, 1, w, h - 2);
  box(shell[3], 1, 1, w - 2, h - 3);
  box(shell[4], 2, 1, w - 4, 1);
  box(shell[1], 3, 3, w - 6, h - 8);
  for (const key of layout.keys) {
    const x = 4 + px(key.x), y = 4 + px(key.y), wide = 4 + px(key.x + key.w) - x, paint = key.slot < layout.small ? mark : coloursOf(k, key.kind === 'accent' ? 'mod' : key.kind, key.legend, key.w, key.right);
    if (u >= 11) { drawSetKey(ctx, x, y, wide, u, { ...k, alpha: paint, keys: null, parts: null }, 'alpha', { shine }); continue; }
    // Too small for a shape: a face, and a darker line where the front of the key is.
    const r = ramp(paint[0]).map(css);
    box(r[4], x, y, wide - 1, u - 1);
    box(r[2], x, y + u - 2, wide - 1, 1);
  }
  return c;
}
