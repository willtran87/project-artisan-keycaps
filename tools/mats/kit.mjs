// A small kit for drawing deskmats dot by dot, by the rules of the rest of the game's pixels:
// hard edges, flat colours from `ramp`, a little ordered dither, and few colours. A colour is
// '#rrggbb', or a paint: (x, y) => colour, or null to leave the dot alone.

import { deflateSync } from 'node:zlib';
import { mix, ramp } from '../../src/render/color.js';
import { hash, noise } from '../../src/render/noise.js';

export { hash, mix, noise };
const { abs, ceil, cos, floor, hypot, max, min, PI, round, sin } = Math;
const hex = (c) => `#${c.map((v) => round(v).toString(16).padStart(2, '0')).join('')}`;

/** Seven shades of a colour, from deep shadow (0) to highlight (6). The colour itself is number 4. */
export const shades = (colour) => ramp(colour).map(hex);

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const bayer = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
const CHECK = [0.25, 0.75, 0.75, 0.25];
/** How two colours meet: `soft` is how much of the step between them is dithered, 0 for a hard line. */
export const step = (t, x, y, soft = 0.3, fine = false) => { const k = floor(t), f = t - k, d = fine ? bayer(x, y) : CHECK[(y & 1) * 2 + (x & 1)]; return k + (f > 0.5 + (d - 0.5) * soft ? 1 : 0); };
/** A paint that goes through a list of colours as `at(x, y)` goes from 0 to 1. */
export const bands = (colours, at, { soft = 0.3, fine = false } = {}) => (x, y) => { const t = max(0, min(0.9999, at(x, y))) * colours.length; return colours[max(0, min(colours.length - 1, step(t - 0.5, x, y, soft, fine)))]; };
/** A paint: a checkerboard of two colours, the plainest dither there is. */
export const checks = (a, b) => (x, y) => ((x + y) & 1 ? a : b);

/** Points on a smooth line through the given ones. */
export function smooth(points, closed = false, by = 8) {
  const n = points.length, at = (i) => (closed ? points[(i + n) % n] : points[max(0, min(n - 1, i))]), out = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < by; k++) { const t = k / by, q = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); out.push([q(0), q(1)]); }
  }
  if (!closed) out.push(points[n - 1]);
  return out;
}

export class Pic {
  /** Without a ground it is a see-through layer. */
  constructor(w, h, ground = null) { this.w = w; this.h = h; this.px = Array(w * h).fill(null); if (ground) this.all(ground); }
  layer() { return new Pic(this.w, this.h); }
  get(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? null : this.px[y * this.w + x]; }
  dot(x, y, c) { x = round(x); y = round(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return this; const v = typeof c === 'function' ? c(x, y) : c; if (v) this.px[y * this.w + x] = v; return this; }
  dots(list, c) { for (const [x, y] of list) this.dot(x, y, c); return this; }
  all(c) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) this.dot(x, y, c); return this; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.dot(x + i, y + j, c); return this; }

  /** A filled shape with straight sides. Dots whose middle is inside it get the colour. */
  poly(points, c) {
    const ys = points.map((p) => p[1]);
    for (let y = max(0, floor(min(...ys))); y <= min(this.h - 1, ceil(max(...ys))); y++) {
      const hits = [];
      points.forEach(([x0, y0], i) => { const [x1, y1] = points[(i + 1) % points.length]; if ((y0 <= y) !== (y1 <= y)) hits.push(x0 + ((y - y0) / (y1 - y0)) * (x1 - x0)); });
      hits.sort((a, b) => a - b);
      for (let i = 0; i + 1 < hits.length; i += 2) for (let x = ceil(hits[i] - 0.5); x <= floor(hits[i + 1] + 0.5) - (hits[i + 1] % 1 === 0.5 ? 1 : 0); x++) this.dot(x, y, c);
    }
    return this;
  }
  /** A filled shape with a smooth outline through the points. */
  blob(points, c) { return this.poly(smooth(points, true), c); }
  oval(cx, cy, rx, ry, c, turn = 0) {
    const k = cos(turn), s = sin(turn), r = ceil(max(rx, ry)) + 1;
    for (let y = floor(cy - r); y <= cy + r; y++) for (let x = floor(cx - r); x <= cx + r; x++) { const a = (x - cx) * k + (y - cy) * s, b = (y - cy) * k - (x - cx) * s; if ((a / (rx + 0.3)) ** 2 + (b / (ry + 0.3)) ** 2 <= 1) this.dot(x, y, c); }
    return this;
  }
  /** The outline only of an oval. */
  ring(cx, cy, rx, ry, c, turn = 0, wide = 1) { const n = ceil(PI * 3 * max(rx, ry)) + 8, pts = Array.from({ length: n }, (_, i) => { const t = (i / n) * 2 * PI, a = rx * cos(t), b = ry * sin(t); return [cx + a * cos(turn) - b * sin(turn), cy + a * sin(turn) + b * cos(turn)]; }); return this.line([...pts, pts[0]], c, wide); }

  /** A line through the points, one dot wide without doubled corners. `wide` is a width, or widths from its start to its end. */
  line(points, c, wide = 1) {
    if (wide === 1) {
      const path = [];
      points.slice(1).forEach(([x1, y1], i) => { const [x0, y0] = points[i], n = max(1, ceil(max(abs(x1 - x0), abs(y1 - y0)))); for (let k = 0; k <= n; k++) { const p = [round(x0 + ((x1 - x0) * k) / n), round(y0 + ((y1 - y0) * k) / n)], q = path.at(-1); if (!q || q[0] !== p[0] || q[1] !== p[1]) path.push(p); } });
      for (let i = 1; i < path.length - 1; i++) { const [a, b, d] = [path[i - 1], path[i], path[i + 1]]; if ((a[0] === b[0]) !== (b[0] === d[0]) && (a[1] === b[1]) !== (b[1] === d[1]) && abs(a[0] - d[0]) === 1 && abs(a[1] - d[1]) === 1) { path.splice(i, 1); i--; } }
      for (const [x, y] of path) this.dot(x, y, c);
      return this;
    }
    const ws = [].concat(wide), long = points.slice(1).reduce((s, p, i) => s + hypot(p[0] - points[i][0], p[1] - points[i][1]), 0) || 1;
    let gone = 0;
    points.slice(1).forEach(([x1, y1], i) => {
      const [x0, y0] = points[i], d = hypot(x1 - x0, y1 - y0), n = max(1, ceil(d * 2));
      for (let k = 0; k <= n; k++) {
        const t = ((gone + (d * k) / n) / long) * (ws.length - 1), j = min(ws.length - 2, floor(t)), r = (ws.length < 2 ? ws[0] : ws[j] + (ws[j + 1] - ws[j]) * (t - j)) / 2, x = x0 + ((x1 - x0) * k) / n, y = y0 + ((y1 - y0) * k) / n;
        if (r <= 0.6) { this.dot(x, y, c); continue; }
        for (let v = floor(y - r); v <= ceil(y + r); v++) for (let u = floor(x - r); u <= ceil(x + r); u++) if (hypot(u - x, v - y) <= r) this.dot(u, v, c);
      }
      gone += d;
    });
    return this;
  }
  /** The same through a smooth line. */
  curve(points, c, wide = 1) { return this.line(smooth(points), c, wide); }

  /** A little picture typed in letters: `key` says which colour each letter is. A dot or a space is nothing. */
  stamp(x, y, art, key, { flip = false } = {}) {
    const rows = art.replace(/^\n|\n\s*$/g, '').split('\n'), pad = min(...rows.filter((r) => r.trim()).map((r) => r.length - r.trimStart().length)), wide = max(...rows.map((r) => r.length - pad));
    rows.forEach((r, j) => [...r.slice(pad)].forEach((l, i) => { if (key[l]) this.dot(x + (flip ? wide - 1 - i : i), y + j, key[l]); }));
    return this;
  }
  /** Fill a patch of one colour, starting from a dot in it. */
  fill(x, y, c) {
    const was = this.get(x, y), todo = [[x, y]], seen = new Set();
    while (todo.length) { const [i, j] = todo.pop(), k = j * this.w + i; if (i < 0 || j < 0 || i >= this.w || j >= this.h || seen.has(k) || this.px[k] !== was) continue; seen.add(k); todo.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]); }
    for (const k of seen) this.dot(k % this.w, floor(k / this.w), c);
    return this;
  }
  /** Change dots by what they are: f(colour, x, y) gives the new colour. Bare dots are skipped. */
  each(f) { this.px = this.px.map((c, i) => (c ? f(c, i % this.w, floor(i / this.w)) ?? c : c)); return this; }
  /** A line round everything on this layer, on the outside of it. With `inside` it takes the outermost dots instead. */
  outline(c, { inside = false, corners = false } = {}) {
    const near = corners ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]], hit = [];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!!this.get(x, y) === inside && near.some(([i, j]) => { const u = x + i, v = y + j; return u >= 0 && v >= 0 && u < this.w && v < this.h && !!this.get(u, v) !== inside; })) hit.push([x, y]);
    return this.dots(hit, c);
  }
  /** Light from the top left: dots just inside the top and left edges of this layer change by `lit`, and those at the bottom and right by `dark`. */
  rim(lit, dark) { const was = this.px.slice(), at = (x, y) => (x < 0 || y < 0 || x >= this.w || y >= this.h ? 'out' : was[y * this.w + x]); return this.each((c, x, y) => (lit && (!at(x, y - 1) || !at(x - 1, y)) ? lit(c, x, y) : dark && (!at(x, y + 1) || !at(x + 1, y)) ? dark(c, x, y) : c)); }
  /** Lay another picture on this one. `flip` mirrors it left to right, `over` upside down. `only(x, y)` keeps it to some dots. */
  put(pic, dx = 0, dy = 0, { flip = false, over = false, only } = {}) { for (let y = 0; y < pic.h; y++) for (let x = 0; x < pic.w; x++) { const c = pic.get(flip ? pic.w - 1 - x : x, over ? pic.h - 1 - y : y); if (c && (!only || only(x + dx, y + dy))) this.dot(x + dx, y + dy, c); } return this; }
  /** Whether there is something on this layer at a dot. For `only`, and for paints. */
  has(x, y) { return !!this.get(x, y); }
  colours() { const n = new Map(); for (const c of this.px) n.set(c, (n.get(c) ?? 0) + 1); return [...n].sort((a, b) => b[1] - a[1]); }
}

const TABLE = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = (b) => { let c = -1; for (const x of b) c = TABLE[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (t, d) => { const b = Buffer.concat([Buffer.from(t, 'latin1'), d]), l = Buffer.alloc(4), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc(b)); return Buffer.concat([l, b, c]); };
/** The picture as a PNG with a list of colours. */
export function png(pic, scale = 1) {
  const list = pic.colours().map(([c]) => c); if (list.includes(null)) throw new Error('some dots have no colour'); if (list.length > 256) throw new Error(`${list.length} colours`);
  const at = new Map(list.map((c, i) => [c, i])), W = pic.w * scale, H = pic.h * scale, raw = Buffer.alloc((W + 1) * H), head = Buffer.alloc(13);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) raw[y * (W + 1) + 1 + x] = at.get(pic.px[floor(y / scale) * pic.w + floor(x / scale)]);
  head.writeUInt32BE(W); head.writeUInt32BE(H, 4); head[8] = 8; head[9] = 3;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('PLTE', Buffer.from(list.flatMap((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))))), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
