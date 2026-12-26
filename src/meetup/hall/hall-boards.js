// The keyboards on the tables of the meetup hall, painted key by key. tools/hall.mjs
// models an empty sloping stand for each, and says for every pixel of it how far
// across and down it is. No DOM in here.

import { paintPlanes } from '../../room/room-paint.js';
import { coloursOf } from '../../gear/keysets/setart.js';

const { floor, max, min, round } = Math;
const ACROSS = 19.84, DOWN = 8, CASE = 0.42;          // a stand's size and the rim of a keyboard's case, in keys. One key is 1/16 metre

/** The colour an artisan is mostly made of. */
export const bodyOf = (cw) => [].concat(cw.finish.body.c ?? cw.finish.body)[0];

/**
 * Paint keyboards on the stands of a hall that has been painted already. `boards` has one
 * for each of the plan's `boards`, or null for an empty stand: { layout, set, shell, mat, caps }, where
 * `set` is one of KEYSETS, `shell` and `mat` are colours, and `caps` has the colour of the
 * artisan in each slot, or null. `light` is the hall's. `beside` is something round to put next to a keyboard that leaves
 * room for it, as circles from the bottom up: { x, y, r, color }, in a circle of 1 around its middle.
 *
 * Every colour on a keyboard becomes a material, and the rounding of the keys goes in with
 * the edges, so that paintPlanes lights it all like everything else.
 */
export function layBoards(room, mats, boards, light, out) {
  const first = mats.indexOf('slab0'), spots = boards.map(() => []);
  for (let k = 0; k < room.mat.length; k++) { const i = room.mat[k] - first; if (i >= 0 && i < boards.length) spots[i].push(k); }
  spots.forEach((on, i) => { if (boards[i] && on.length) lay(room, on, boards[i], light, out); });
  return spots;
}

/** Where a dish stands to the right of a keyboard, in keys from the corner of the stand, or null if the keyboard is too long. */
export function dishBy({ w }) {
  const from = w + 2 * CASE + 0.2, room = ACROSS - from;
  return room < 2.2 ? null : { x: from + room / 2, y: DOWN * 0.52, r: min(room / 2 - 0.1, 2.2) };
}

function lay(room, on, b, light, out) {
  const xs = on.map((k) => k % room.w), ys = on.map((k) => floor(k / room.w)), x0 = min(...xs), y0 = min(...ys), w = max(...xs) - x0 + 1, h = max(...ys) - y0 + 1, n = w * h;
  const part = { x: x0, y: y0, w, h, ...Object.fromEntries(['mat', 'edge', 'ao', 'key', 'sun', 'lamp', 'glow', 'u', 'v'].map((p) => [p, new Uint8Array(n)])) };
  // Material 0 is nothing at all.
  const names = ['none'], tones = {}, ids = new Map(), id = (hex) => { if (!ids.has(hex)) { ids.set(hex, names.length); tones[`key${names.length}`] = hex; names.push(`key${names.length}`); } return ids.get(hex); };
  const dish = b.beside && dishBy(b.layout), left = dish ? CASE + 0.1 : (ACROSS - b.layout.w) / 2, top = (DOWN - b.layout.h) / 2, shell = id(b.shell), under = id(b.mat);
  const keys = b.layout.keys.map((k) => { const art = k.slot !== undefined && b.caps[k.slot]; return { ...k, art, tone: id(art || coloursOf(b.set, k.kind, k.legend, k.w, k.right)[0]) }; });
  const rings = dish ? b.beside.map((c) => ({ x: dish.x + c.x * dish.r, y: dish.y + c.y * dish.r, r: c.r * dish.r, tone: id(c.color) })).reverse() : [];
  on.forEach((k, j) => {
    const q = (ys[j] - y0) * w + xs[j] - x0, x = (room.u[k] / 255) * ACROSS - left, y = (room.v[k] / 255) * DOWN - top;
    for (const p of ['edge', 'ao', 'key', 'lamp']) part[p][q] = room[p][k];
    const lit = (by) => { part.edge[q] = min(255, max(0, part.edge[q] + round(by * 40))); };
    if (x < -CASE || y < -CASE || x > b.layout.w + CASE || y > b.layout.h + CASE) { const X = x + left, Y = y + top; part.mat[q] = rings.find((c) => (X - c.x) ** 2 + (Y - c.y) ** 2 < c.r ** 2)?.tone ?? under; return; }
    const key = keys.find((c) => x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + 1);
    if (!key) { part.mat[q] = shell; lit(y > b.layout.h ? -0.8 : y < 0 ? 0.6 : 0); return; }
    // A key is darker at the front, where its side shows, and an artisan catches the light.
    const down = y - key.y, across = key.x + key.w - x;
    part.mat[q] = key.tone;
    lit((down > 0.66 ? -1.15 : down < 0.32 ? (key.art ? 1.1 : 0.45) : key.art ? 0.5 : 0) + (across < 0.3 ? -0.55 : 0));
  });
  const done = new Uint8ClampedArray(n * 4);
  paintPlanes(part, names, tones, light, done);
  on.forEach((k, j) => { const q = ((ys[j] - y0) * w + xs[j] - x0) * 4; for (let c = 0; c < 4; c++) out[k * 4 + c] = done[q + c]; });
}
