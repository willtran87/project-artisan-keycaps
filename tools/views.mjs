// Bakes the pictures of each venue, for the Collection: node tools/views.mjs [id ...]
//
// venues/<id>.png       the whole place, for the card       venues/all.png  all of them, smaller, for the list
// venues/near/<id>.png  every dot of it, for when you zoom in
//
// It colours what tools/hall.mjs has baked, so run that first if a venue is new or has changed. The sizes
// are in src/meetup/hall/venueart.js, which shows them. Without any ids it does them all.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { PLACES, VENUES } from '../src/meetup/hall/venues.js';
import { SMALL, VIEW } from '../src/meetup/hall/venueart.js';
import { planOf } from '../src/meetup/hall/hall-map.js';
import { layBoards } from '../src/meetup/hall/hall-boards.js';
import { hallColours, hallLight } from '../src/meetup/hall/hall-colours.js';
import { alive } from '../src/meetup/hall/hall-life.js';
import { drawLive, fairyLights, findLive, paintPlanes, paintSky, unpack } from '../src/room/room-paint.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { LAYOUTS } from '../src/gear/boards/boards.js';
import { REALS } from '../src/gear/boards/realboards.js';
import { MATS } from '../src/gear/mats/deskmats.js';
import { dice, hash } from '../src/season/chance.js';
import { kitFor } from '../src/season/kits.js';
import { png } from './icon.mjs';

const { floor, max, min, round } = Math;
const COLOURS = 72;                                          // in one picture. More of them look no better
/** What the place is hung with: the keyset of a week that you could be there in. */
const WEEK = { 1: 1, 2: 4, 3: 6, 4: 8 }, CAPS = ['#ff5d73', '#ffb13d', '#4fc08c', '#45a8ff', '#a76bff', '#fff6e5'];

/** The whole place with nobody in it, and a keyboard on every table: { w, h, data, box }. */
function whole(id) {
  const raw = gunzipSync(readFileSync(new URL(`../assets/venues/${id}.bin`, import.meta.url))), H = unpack(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
  const p = H.room, { size, time } = VENUES[id], kit = kitFor(WEEK[size]), light = hallLight(id, time), data = new Uint8ClampedArray(p.w * p.h * 4), d = dice(hash(`views/${id}`));
  const page = () => ({ width: 40, height: 44, data: new Uint8ClampedArray(40 * 44 * 4).fill(60) }), sky = page();
  paintPlanes(p, H.mats, hallColours(kit, id), light, data);
  paintSky(sky, time);
  drawLive(p, findLive(p, H.mats), { screen: page(), chat: page(), clock: page(), sky, fairy: fairyLights(kit, 0.8) }, 0, data);
  layBoards(p, H.mats, planOf(id).boards.map(() => {
    const layout = LAYOUTS[d.pick(['75', '65', '60', 'alice', 'tkl'])];
    return { layout, set: d.pick(Object.values(KEYSETS).filter((k) => !k.plain)), shell: d.pick(d.pick(Object.values(REALS)).colours).hex, mat: d.pick(Object.values(MATS)).colours[0], caps: Array.from({ length: layout.small + layout.wide }, () => (d.odds(0.3) ? d.pick(CAPS) : null)) };
  }), light, data);
  // What moves there is at rest. A carousel without its horses looks as if it had been robbed.
  if (VENUES[id].event) { const plan = planOf(id), { from, span } = plan.deep; alive({ plan, kit, w: p.w, h: p.h, x: 0, y: 0, all: new Uint32Array(data.buffer), deep: Float32Array.from(p.near, (b, k) => (p.mat[k] ? from + (b / 255) * span : -99)), t: 0 }); }
  const box = [p.w, p.h, 0, 0];
  for (let k = 0; k < p.w * p.h; k++) if (data[k * 4 + 3]) { const x = k % p.w, y = floor(k / p.w); box[0] = min(box[0], x); box[1] = min(box[1], y); box[2] = max(box[2], x + 1); box[3] = max(box[3], y + 1); }
  return { w: p.w, data, box };
}

/** Every dot of it, and nothing of what is round it. */
function every({ w, data, box: [x0, y0, x1, y1] }) {
  const W = x1 - x0, H = y1 - y0, out = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) out.set(data.subarray(((y + y0) * w + x0) * 4, ((y + y0) * w + x1) * 4), y * W * 4);
  return { w: W, h: H, data: out };
}

/** All of it in `W` by `H` dots, standing on the bottom. A dot is what lies under it, evened out. */
function small({ w, data, box: [x0, y0, x1, y1] }, W, H) {
  const by = max((x1 - x0) / W, (y1 - y0) / H), sw = min(W, round((x1 - x0) / by)), sh = min(H, round((y1 - y0) / by)), left = (W - sw) >> 1, top = H - sh, out = new Uint8ClampedArray(W * H * 4);
  for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) {
    const [fx, tx] = [i, i + 1].map((v) => floor(x0 + v * by)), [fy, ty] = [j, j + 1].map((v) => floor(y0 + v * by)), sum = [0, 0, 0];
    let on = 0;
    for (let y = fy; y < ty; y++) for (let x = fx; x < tx; x++) { const k = (y * w + x) * 4; if (data[k + 3]) { on++; for (let c = 0; c < 3; c++) sum[c] += data[k + c]; } }
    if (on * 2 < (tx - fx) * (ty - fy) || !on) continue;
    out.set([...sum.map((s) => s / on), 255], ((j + top) * W + i + left) * 4);
  }
  return { w: W, h: H, data: out };
}

/** The same with no more than COLOURS colours: split whichever group of them is widest, again and again. */
function fewer(pic) {
  const spots = [];
  for (let k = 0; k < pic.data.length; k += 4) if (pic.data[k + 3]) spots.push([pic.data[k], pic.data[k + 1], pic.data[k + 2], k]);
  const wide = (g) => { const span = [0, 1, 2].map((c) => { let lo = 255, hi = 0; for (const s of g) { lo = min(lo, s[c]); hi = max(hi, s[c]); } return hi - lo; }), c = span.indexOf(max(...span)); return { g, c, by: span[c] * Math.sqrt(g.length) }; };
  const groups = [wide(spots)];
  while (groups.length < COLOURS) {
    const at = groups.reduce((a, b, i) => (b.by > groups[a].by ? i : a), 0), { g, c, by } = groups[at];
    if (!by) break;
    g.sort((a, b) => a[c] - b[c]);
    let cut = g.length >> 1;
    while (cut > 1 && g[cut - 1][c] === g[cut][c]) cut--;
    groups.splice(at, 1, wide(g.slice(0, cut)), wide(g.slice(cut)));
  }
  for (const { g } of groups) { const mean = [0, 1, 2].map((c) => round(g.reduce((a, s) => a + s[c], 0) / g.length)); for (const s of g) pic.data.set(mean, s[3]); }
  return pic;
}

const save = (name, { w, h, data }) => { const file = png(data, w, h); writeFileSync(new URL(`../assets/venues/${name}.png`, import.meta.url), file); return file.length; };

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const only = process.argv.slice(2), missing = PLACES.filter((id) => !existsSync(new URL(`../assets/venues/${id}.bin`, import.meta.url)));
  if (missing.length) throw new Error(`Run tools/hall.mjs first for ${missing.join(', ')}`);
  const [W, H] = SMALL, sheet = { w: W, h: H * PLACES.length, data: new Uint8ClampedArray(W * H * PLACES.length * 4) };
  let size = 0, near = 0;
  mkdirSync(new URL('../assets/venues/near', import.meta.url), { recursive: true });
  PLACES.forEach((id, i) => {
    const place = whole(id);
    sheet.data.set(fewer(small(place, W, H)).data, i * W * H * 4);              // the list needs all of them in any case
    if (only.length && !only.includes(id)) return;
    size += save(id, fewer(small(place, ...VIEW)));
    near += save(`near/${id}`, every(place));
  });
  console.log(`${only.length || PLACES.length} places, ${round(size / 1024)} KB, ${round(near / 1024)} KB for zooming in, and ${round(save('all', sheet) / 1024)} KB for the list`);
}
