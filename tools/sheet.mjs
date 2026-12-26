// Renders caps to a PNG contact sheet without a browser.
//   node tools/sheet.mjs out.png [sculpt,sculpt] [scale] [size] [yaw] [colorways] [dark]
// `colorways` is a list of positions such as 0,2, or "all"; without it you get those matched
// to photos. Without a sculpt you get every sculpt modelled from photos ("all" draws all
// 3,086, which takes many minutes). Add "dark" for lights off.

import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { SCULPTS, MODELLED, shapeOf } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { renderGeometry, DEFAULT_YAW } from '../src/render/gbuffer.js';
import { shade } from '../src/render/shade.js';

const [out = 'sheet.png', only, scale = '2', px = '96', yaw = DEFAULT_YAW, which = 'matched', mode] = process.argv.slice(2);
const ids = only === 'all' ? Object.keys(SCULPTS) : only ? only.split(',') : MODELLED;
const colorways = (id) => (which === 'all' ? COLORWAYS[id] : which === 'matched' ? COLORWAYS[id].filter((c, i) => !c.byName || i === 0) : which.split(',').map((i) => COLORWAYS[id][i]).filter(Boolean));
const S = +scale, N = +px, cell = N * S, gap = 8;
const cols = Math.max(...ids.map((id) => colorways(id).length));
const W = cols * (cell + gap) + gap, H = ids.length * (cell + gap) + gap;
const img = new Uint8Array(W * H * 3);
for (let i = 0; i < W * H; i++) img.set([58, 60, 72], i * 3);

ids.forEach((id, row) => {
  const t0 = performance.now();
  const views = {};
  for (const s of new Set(colorways(id).map((cw) => shapeOf(id, cw)))) views[s] = renderGeometry(SCULPTS[s], N, +yaw);
  const t1 = performance.now();
  colorways(id).forEach((cw, col) => {
    const s = shapeOf(id, cw), rgba = shade(views[s], SCULPTS[s], cw, { dark: mode === 'dark' });
    const ox = gap + col * (cell + gap), oy = gap + row * (cell + gap);
    for (let y = 0; y < cell; y++) for (let x = 0; x < cell; x++) {
      const s = (Math.floor(y / S) * N + Math.floor(x / S)) * 4;
      const a = rgba[s + 3] / 255, d = ((oy + y) * W + ox + x) * 3;
      for (let c = 0; c < 3; c++) img[d + c] = img[d + c] * (1 - a) + rgba[s + c] * a;
    }
  });
  const t2 = performance.now();
  console.log(id.padEnd(10), `geometry ${(t1 - t0).toFixed(0)}ms`, `colorway ${((t2 - t1) / colorways(id).length).toFixed(1)}ms each`);
});

const crcTable = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
const crc = (buf) => { let c = ~0; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const len = Buffer.alloc(4), sum = Buffer.alloc(4);
  len.writeUInt32BE(data.length); sum.writeUInt32BE(crc(body));
  return Buffer.concat([len, body, sum]);
};
const head = Buffer.alloc(13);
head.writeUInt32BE(W, 0); head.writeUInt32BE(H, 4); head.set([8, 2, 0, 0, 0], 8);
const raw = Buffer.alloc(H * (W * 3 + 1));
for (let y = 0; y < H; y++) raw.set(img.subarray(y * W * 3, (y + 1) * W * 3), y * (W * 3 + 1) + 1);
writeFileSync(out, Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
]));
