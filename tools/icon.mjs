// Bakes favicon.ico, the picture on the browser tab: a plain pink keycap with the R of Resin Lyfe.
//   node tools/icon.mjs [out.ico]
// The two larger sizes come from the renderer that draws every cap in the game. There is no
// room for that at 16 pixels, so the smallest is drawn by hand, facing you.

import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ramp } from '../src/render/color.js';
import { begin, add, paint, dist, cap, rect } from '../src/render/sdf.js';
import { pixelsOf } from '../src/ui/legend.js';
import { renderGeometry } from '../src/render/gbuffer.js';
import { shade } from '../src/render/shade.js';

const { min, max, floor } = Math;
const PINK = '#e8437b', CREAM = '#fffaf2', DARK = '#2a0d1c', YAW = 0.25, ELEVATION = 0.95;
const { dots, width } = pixelsOf('R'), DOT = 0.14;        // how big a pixel of the letter is on the cap

function letter(x, y, z) {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0.05), 0);
  if (z > 0.85) for (const [i, j] of dots) paint(rect(x - (i - width / 2 + 0.5) * DOT, y - 0.05 + (j - 4) * DOT, DOT / 2 + 0.004, DOT / 2 + 0.004), 1);
  return dist();
}
const SCULPT = { map: letter, mats: ['cap', 'letter'], step: 0.7 };
const FINISH = { cap: PINK, letter: { c: CREAM, matte: true } };

/** The cap rendered `big` pixels across, and the box that it fills. */
function render(big) {
  const g = renderGeometry(SCULPT, big, YAW, ELEVATION);
  g.hit.forEach((hit, k) => { if (hit === 2) g.hit[k] = 0; });                     // no desk, so no shadow on it
  const rgba = shade(g, SCULPT, { finish: FINISH }), box = { l: big, r: 0, t: big, b: 0 };
  for (let y = 0; y < big; y++) for (let x = 0; x < big; x++) if (rgba[(y * big + x) * 4 + 3]) {
    box.l = min(box.l, x); box.r = max(box.r, x); box.t = min(box.t, y); box.b = max(box.b, y);
  }
  return { big, rgba, ...box, w: box.r - box.l + 1, h: box.b - box.t + 1 };
}

const SMALL = `
.oooooooooooooo.
oRLLLLLLLLLLLLDo
oRLRRWWWWWRRRDdo
oRLRRWWRRWWRRDdo
oRLRRWWRRWWRRDdo
oRLRRWWRRWWRRDdo
oRLRRWWWWWRRRDdo
oRLRRWWWWRRRRDdo
oRLRRWWRWWRRRDdo
oRLRRWWRRWWRRDdo
oRLRRWWRRWWRRDdo
oRLLLLLLLLLLLLdo
oDDDDDDDDDDDDDdo
oDDDDDDDDDDDDDdo
oddddddddddddddo
.oooooooooooooo.`.trim().split('\n');

/** The icon as RGBA, `size` pixels square. */
export function icon(size) {
  const out = new Uint8Array(size * size * 4);
  if (size === 16) {
    const r = ramp(PINK), inks = { o: ramp(DARK)[4], W: ramp(CREAM)[4], L: r[5], R: r[4], D: r[2], d: r[1] };
    SMALL.forEach((row, y) => [...row].forEach((p, x) => { if (inks[p]) out.set([...inks[p], 255], (y * 16 + x) * 4); }));
    return out;
  }
  // The largest that fits: guess from a first render, then step down if it is over.
  let p = render(size);
  p = render(floor((size * (size + 1)) / max(p.w, p.h)) + 1);
  while (max(p.w, p.h) > size) p = render(p.big - 1);
  const left = (size - p.w) >> 1, top = (size - p.h) >> 1;
  for (let y = 0; y < p.h; y++) out.set(p.rgba.subarray(((y + p.t) * p.big + p.l) * 4, ((y + p.t) * p.big + p.r + 1) * 4), ((y + top) * size + left) * 4);
  return out;
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
const crc = (buf) => { let c = ~0; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]), len = Buffer.alloc(4), sum = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  sum.writeUInt32BE(crc(body));
  return Buffer.concat([len, body, sum]);
};

export function png(rgba, w, h = w) {
  const head = Buffer.alloc(13), raw = Buffer.alloc(h * (w * 4 + 1));
  head.writeUInt32BE(w, 0);
  head.writeUInt32BE(h, 4);
  head.set([8, 6, 0, 0, 0], 8);
  for (let y = 0; y < h; y++) raw.set(rgba.subarray(y * w * 4, (y + 1) * w * 4), y * (w * 4 + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

/** An .ico file is a list of sizes and then a PNG for each. */
function ico(sizes) {
  const pictures = sizes.map((size) => png(icon(size), size)), head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(sizes.length, 4);
  let from = head.length;
  sizes.forEach((size, i) => {
    const o = 6 + 16 * i;
    head.set([size, size, 0, 0, 1, 0, 32, 0], o);
    head.writeUInt32LE(pictures[i].length, o + 8);
    head.writeUInt32LE(from, o + 12);
    from += pictures[i].length;
  });
  return Buffer.concat([head, ...pictures]);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2] ?? fileURLToPath(new URL('../assets/favicon.ico', import.meta.url)), file = ico([16, 32, 48]);
  writeFileSync(out, file);
  console.log(`${out}: ${file.length} bytes`);
}
