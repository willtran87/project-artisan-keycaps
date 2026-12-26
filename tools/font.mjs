// Builds legend.ttf from the bitmaps in src/ui/legend.js: node tools/font.mjs
//
// One art pixel is 100 units and the em is 12 pixels, so any font size that is
// a multiple of 12px lands on whole screen pixels.

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GLYPHS, HEIGHT } from '../src/ui/legend.js';

const PX = 100, EM = 1200, ASCENT = 1000, DESCENT = 200;

/** Trace the outline of a bitmap. Outer edges run clockwise and holes run back. */
function outlines(rows) {
  const on = (x, y) => rows[y]?.[x] === '#';
  const edges = new Map();            // "x,y" -> list of end points
  const add = (x0, y0, x1, y1) => {
    const k = `${x0},${y0}`;
    if (!edges.has(k)) edges.set(k, []);
    edges.get(k).push([x1, y1]);
  };
  rows.forEach((row, y) => [...row].forEach((_, x) => {
    if (!on(x, y)) return;
    if (!on(x, y - 1)) add(x, y, x + 1, y);
    if (!on(x + 1, y)) add(x + 1, y, x + 1, y + 1);
    if (!on(x, y + 1)) add(x + 1, y + 1, x, y + 1);
    if (!on(x - 1, y)) add(x, y + 1, x, y);
  }));
  const loops = [];
  while (edges.size) {
    const start = edges.keys().next().value;
    let at = start.split(',').map(Number), dir = null;
    const loop = [];
    do {
      const k = at.join(), list = edges.get(k);
      // Where two pixels touch at a corner, turn right so that they stay separate.
      const right = dir && list.findIndex(([x, y]) => x - at[0] === -dir[1] && y - at[1] === dir[0]);
      const [next] = list.splice(right > 0 ? right : 0, 1);
      if (!list.length) edges.delete(k);
      const d = [next[0] - at[0], next[1] - at[1]];
      if (!dir || d[0] !== dir[0] || d[1] !== dir[1]) loop.push(at);
      dir = d;
      at = next;
    } while (at.join() !== start);
    // The start may sit in the middle of a straight edge.
    const [a, b] = [loop[0], loop[1]], z = loop.at(-1);
    if ((a[0] === b[0] && a[0] === z[0]) || (a[1] === b[1] && a[1] === z[1])) loop.shift();
    loops.push(loop.map(([x, y]) => [x * PX, (HEIGHT - y) * PX]));
  }
  return loops;
}

// --- writing bytes ---------------------------------------------------------------

const u16 = (...v) => Buffer.from(v.flatMap((n) => [(n >> 8) & 255, n & 255]));
const u32 = (...v) => Buffer.concat(v.map((n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n >>> 0); return b; }));
const pad = (b) => Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4)]);

function glyf(rows) {
  const loops = outlines(rows);
  if (!loops.length) return { data: Buffer.alloc(0), points: 0, contours: 0, box: [0, 0, 0, 0] };
  const pts = loops.flat(), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  let n = -1;
  const ends = loops.map((l) => (n += l.length));
  const deltas = (v) => u16(...v.map((c, i) => c - (i ? v[i - 1] : 0)));
  const data = Buffer.concat([u16(loops.length, ...box), u16(...ends), u16(0), Buffer.alloc(pts.length, 1), deltas(xs), deltas(ys)]);
  return { data: pad(data), points: pts.length, contours: loops.length, box };
}

const chars = Object.keys(GLYPHS).sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
const BOX = Array.from({ length: HEIGHT }, (_, y) => (y === 0 || y === HEIGHT - 1 ? '######' : '#....#'));
const glyphs = [
  { rows: BOX },                                                    // shown for characters we have not drawn
  { code: 32, rows: ['....'] },
  ...chars.map((c) => ({ code: c.codePointAt(0), rows: GLYPHS[c] })),
].map((g) => ({ ...g, ...glyf(g.rows), advance: (g.rows[0].length + 1) * PX }));

let offset = 0;
const loca = u32(...glyphs.map((g) => { const at = offset; offset += g.data.length; return at; }), offset);
const xMin = Math.min(...glyphs.map((g) => g.box[0])), xMax = Math.max(...glyphs.map((g) => g.box[2]));
const widest = Math.max(...glyphs.map((g) => g.advance));

// Lower-case letters share the capitals' shapes.
const map = new Map(glyphs.flatMap((g, i) => (g.code ? [[g.code, i]] : [])));
for (let c = 65; c <= 90; c++) map.set(c + 32, map.get(c));
const codes = [...map.keys()].sort((a, b) => a - b);
const segments = [...codes.map((c) => [c, map.get(c) - c]), [0xffff, 1]];
const count = segments.length, power = 2 ** Math.floor(Math.log2(count));
const sub = Buffer.concat([
  u16(count * 2, power * 2, Math.log2(power), count * 2 - power * 2),
  u16(...segments.map((s) => s[0])), u16(0), u16(...segments.map((s) => s[0])),
  u16(...segments.map((s) => s[1])), u16(...segments.map(() => 0)),
]);
const cmap = Buffer.concat([u16(0, 1, 3, 1), u32(12), u16(4, sub.length + 6, 0), sub]);

const names = { 1: 'Legend', 2: 'Regular', 3: 'Resin Lyfe Legend 1.0', 4: 'Legend', 5: 'Version 1.0', 6: 'Legend-Regular' };
const texts = Object.values(names).map((s) => Buffer.from(s, 'utf16le').swap16());
let at = 0;
const name = Buffer.concat([
  u16(0, texts.length, 6 + 12 * texts.length),
  ...Object.keys(names).map((id, i) => { const r = u16(3, 1, 0x409, +id, texts[i].length, at); at += texts[i].length; return r; }),
  ...texts,
]);

const tables = {
  'OS/2': Buffer.concat([
    u16(4, Math.round(glyphs.reduce((a, g) => a + g.advance, 0) / glyphs.length), 700, 5, 0),
    u16(600, 600, 0, 100, 600, 600, 0, 400, 50, 400, 0), Buffer.alloc(10), u32(1, 0, 0, 0), Buffer.from('RSLF'),
    u16(0x40, codes[0], codes.at(-1), ASCENT, -DESCENT, 0, ASCENT, DESCENT), u32(1, 0), u16(HEIGHT * PX, HEIGHT * PX, 0, 32, 1),
  ]),
  cmap,
  glyf: Buffer.concat(glyphs.map((g) => g.data)),
  head: Buffer.concat([u32(0x10000, 0x10000, 0, 0x5f0f3cf5), u16(3, EM), Buffer.alloc(16), u16(xMin, 0, xMax, HEIGHT * PX, 0, 12, 2, 1, 0)]),
  hhea: Buffer.concat([u32(0x10000), u16(ASCENT, -DESCENT, 0, widest, 0, 0, xMax, 1, 0, 0, 0, 0, 0, 0, 0, glyphs.length)]),
  hmtx: Buffer.concat(glyphs.map((g) => u16(g.advance, g.box[0]))),
  loca,
  maxp: Buffer.concat([u32(0x10000), u16(glyphs.length, Math.max(...glyphs.map((g) => g.points)), Math.max(...glyphs.map((g) => g.contours)), 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)]),
  name,
  post: Buffer.concat([u32(0x30000, 0), u16(-100, 50), u32(0, 0, 0, 0, 0)]),
};

const sum = (b) => { let s = 0; const p = pad(b); for (let i = 0; i < p.length; i += 4) s = (s + p.readUInt32BE(i)) >>> 0; return s; };
const tags = Object.keys(tables).sort(), n = tags.length, p2 = 2 ** Math.floor(Math.log2(n));
let place = 12 + 16 * n;
const directory = [u32(0x10000), u16(n, p2 * 16, Math.log2(p2), n * 16 - p2 * 16)];
for (const t of tags) { directory.push(Buffer.from(t), u32(sum(tables[t]), place, tables[t].length)); place += pad(tables[t]).length; }
const font = Buffer.concat([...directory, ...tags.map((t) => pad(tables[t]))]);
const head = 12 + 16 * n + tags.slice(0, tags.indexOf('head')).reduce((a, t) => a + pad(tables[t]).length, 0);
font.writeUInt32BE((0xb1b0afba - sum(font)) >>> 0, head + 8);

writeFileSync(fileURLToPath(new URL('../assets/legend.ttf', import.meta.url)), font);
console.log(`legend.ttf: ${glyphs.length} glyphs, ${font.length} bytes`);
