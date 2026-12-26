// What you see between one scene and the next. Something that belongs to where you are going
// covers the old scene, the page is drawn again behind it, and then it opens on the new one:
// a parcel for the mail, the doors for the meetup, the new desk mat for a new week.
//
// All of it is drawn here, in the same big pixels as the desk mat. With animation turned off
// there is only a cut.

import { mix, ramp, rgbToHex } from '../render/color.js';
import { hash, noise } from '../render/noise.js';
import { drawKey, keysOf } from './pixels.js';
import { calm, repaint, weave } from './motion.js';
import { density } from './frame.js';
import { thock } from '../sound/sound.js';
import { PANE, STRIP, entrance } from '../meetup/hall/entrance.js';

const { abs, ceil, floor, max, min, round, sin, PI } = Math;
const NIGHT = '#0b0618';                                // as dark as the last night, see .dusk in opening.css

// --- moving ---------------------------------------------------------------------------------

const clamp = (t) => min(1, max(0, t));
const part = (t, from, to) => clamp((t - from) / (to - from));               // how far along one part of it is
const slow = (t) => 1 - (1 - t) ** 3, fast = (t) => t ** 2.4, both = (t) => t * t * (3 - 2 * t);
const spring = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;             // a little too far, and back

// --- drawing --------------------------------------------------------------------------------

const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = max(1, ceil(w)); c.height = max(1, ceil(h)); return [c, c.getContext('2d')]; };
const box = (ctx, colour, x, y, w, h) => { ctx.fillStyle = colour; ctx.fillRect(round(x), round(y), round(w), round(h)); };
const shades = (hex) => ramp(hex).map(rgbToHex);             // seven, from dark to light. The colour itself is number 4
const pack = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0; };

const rgba = ([r, g, b], a = 255) => ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;

/** For a cover that is worked out a dot at a time. `colourOf(x, y, i)` is a packed colour, or 0 to see through. */
function dots({ ctx, w, h }) {
  const image = ctx.createImageData(w, h), all = new Uint32Array(image.data.buffer);
  return (colourOf) => {
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) all[i] = colourOf(x, y, i);
    ctx.putImageData(image, 0, 0);
  };
}

/** The resin of the week is in the colour of its accents, but red would look like something else running down the screen. */
export const pourOf = ({ accent, desk }) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(accent.slice(i, i + 2), 16)); return r > 180 && g < 90 && b < 90 ? desk : accent; };

/** An even pattern to come and go in: 0 to 1, and dots next to each other are far apart in it. */
const weft = (x, y) => { let v = 0; for (let bit = 0, a = x ^ y, b = y; bit < 3; bit++) v = (v << 2) | (((a >> bit) & 1) << 1) | ((b >> bit) & 1); return (v + 0.5) / 64; };

// --- the covers -----------------------------------------------------------------------------
// Each gets the canvas, `w` by `h` dots, the colours of the week, and `way`, 1 or -1, which is the side it
// comes from. `close(p)` and `open(p)` draw it, with p from 0 to 1. Closed, it covers every dot.
// `heard` is what it sounds like: when, on the way in, and how. `lands` is the same for the way out, and `soon` is how far
// open it has to be before what is behind it starts to move, and `seen` before it goes on by itself.

const COVERS = {
  /** The dark, a dot at a time. For the stories, where it should not get in the way. */
  dusk(c) {
    const { w, h, way, even } = c, paint = dots(c), ink = pack(c.ink ?? NIGHT), when = new Float32Array(w * h);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) when[i] = even ? weft(x, y) : weft(x, y) * 0.45 + ((way > 0 ? x : w - 1 - x) / w) * 0.55;
    return { close: (p) => paint((x, y, i) => (when[i] <= p ? ink : 0)), open: (p) => paint((x, y, i) => (when[i] <= p ? 0 : ink)) };
  },

  /** A hole in the shape of a keycap, which gets smaller, waits a moment, and is gone. */
  iris(c) {
    const { w, h, kit } = c, paint = dots(c), far = new Float32Array(w * h), rim = shades(kit.accent), dark = pack(kit.panel), [light, mid, edge] = [rim[5], rim[4], rim[2]].map(pack);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) far[i] = ((x + 0.5 - w / 2) ** 4 + (y + 0.5 - h / 2) ** 4) ** 0.25;
    const widest = ((w / 2) ** 4 + (h / 2) ** 4) ** 0.25 + 8, small = min(w, h) * 0.1;
    const hole = (r) => paint((x, y, i) => { const d = far[i] - r; return d < 0 ? 0 : d < 2 ? light : d < 5 ? mid : d < 7 ? edge : dark; });
    const size = (p) => (p < 0.7 ? widest + (small - widest) * both(p / 0.7) : p < 0.84 ? small : small - (small + 8) * fast(part(p, 0.84, 1)));
    return { close: (p) => hole(size(p)), open: (p) => hole(size(1 - p)), heard: [[0.98, { pitch: 1.5, gain: 0.25 }]] };
  },

  /** Resin runs down over everything, and then off it again. */
  resin(c) {
    const { w, h, way, kit, seed } = c, paint = dots(c), tones = shades(pourOf(kit)), [pale, light, body, dark] = [tones[6], tones[5], tones[4], tones[3]].map(pack);
    const drips = Array.from({ length: ceil(w / 11) }, (_, i) => ({ x: (i + hash(i, 1, 0, seed)) * 11, half: 4 + hash(i, 2, 0, seed) * 6, long: 8 + hash(i, 3, 0, seed) ** 2 * h * 0.34 }));
    const hang = new Float32Array(w), swirl = new Uint8Array(w * h * 2);
    for (let x = 0; x < w; x++) {
      hang[x] = 4 + 4 * sin(x * 0.09 + seed) + max(0, ...drips.map((d) => (abs(x - d.x) < d.half ? d.long * (1 - ((x - d.x) / d.half) ** 2) ** 0.5 : 0)));
      for (let y = 0; y < h * 2; y++) { const u = way > 0 ? x : w - x, n = noise(u / 26 + noise(u / 17, y / 30, 3, seed) * 1.8, y / 44, 1, seed); swirl[y * w + x] = abs(n - 0.52) < 0.022 ? 2 : n < 0.34 ? 1 : 0; }
    }
    const most = max(...hang) + 2;
    const flow = (edge, p, above) => paint((x, y) => {
      const at = y - (edge + hang[x] * (above ? 1 : 0.55));                // below the edge while it runs down, and above it while it runs off
      if (above ? at > 0 : at < 0) return 0;
      if (abs(at) < 1.5) return above ? dark : pale;
      if (abs(at) < 4) return above ? pale : light;
      const s = swirl[(y - floor(p * h * 0.5) + h) * w + x];               // it runs more slowly than it falls
      return s === 2 ? light : s === 1 ? dark : body;
    });
    return { close: (p) => flow(-most + (h + most) * (0.35 * p + 0.65 * fast(p)), p, true), open: (p) => flow(-most + (h + most) * (0.25 * p + 0.75 * fast(p)), 1 + p, false) };
  },

  /** The mail: two flaps of a box fold shut, and tape goes over them. Then it is cut open. */
  parcel(c) {
    const { ctx, w, h, way, kit, seed } = c, half = ceil(h / 2), BOX = '#cf9f68', tape = shades(kit.accent), flip = (x, wide) => (way > 0 ? x : w - x - wide);
    const flap = (top) => {
      const [sheet_, on] = sheet(w, half), n = top ? 1 : 2;
      box(on, BOX, 0, 0, w, half);
      for (let i = 0; i < (w * half) / 60; i++) box(on, hash(i, 4, n, seed) < 0.5 ? '#c59359' : '#d8ab76', hash(i, 1, n, seed) * w, hash(i, 2, n, seed) * half, 2 + hash(i, 3, n, seed) * 7, 1);
      const lip = top ? half - 1 : 0, by = top ? -1 : 1;
      box(on, '#8a5d34', 0, lip, w, 1); box(on, '#e6c08e', 0, lip + by, w, 1);
      if (top) {                                                                     // where it goes, and what the post office makes of that
        const wide = min(64, w * 0.5), tall = 36, x = flip(min(w * 0.62, w - wide - 8), wide), y = half - tall - 24;
        box(on, '#a87743', x + 1, y + 2, wide, tall); box(on, '#fbf5e6', x, y, wide, tall); box(on, kit.accent, x, y, wide, 5);
        for (const [i, l] of [0.7, 0.86, 0.5].entries()) box(on, '#6b5a4a', x + 4, y + 9 + i * 4, (wide - 8) * l, 2);
        for (let i = 0, a = 4; a < wide - 5; i++) { const thick = 1 + floor(hash(i, 5, 0, seed) * 2.4); box(on, '#2b2226', x + a, y + 23, min(thick, wide - 4 - a), 9); a += thick + 1 + floor(hash(i, 6, 0, seed) * 2); }
      } else for (const i of [0, 1]) {                                               // this way up
        const x = flip(w * 0.2 + i * 17, 11), y = 26;
        for (let k = 0; k < 6; k++) box(on, '#7a4f2b', x + 5 - k, y + k, 1 + 2 * k, 1);
        box(on, '#7a4f2b', x + 4, y + 6, 3, 11); if (i) box(on, '#7a4f2b', min(x, flip(w * 0.2, 11)) - 1, y + 20, 30, 2);
      }
      return sheet_;
    };
    const top = flap(true), low = flap(false), T = 8;
    const strip = (from, to, y, tall) => {
      const x = way > 0 ? from : w - to, long = to - from;
      if (long <= 0 || tall <= 0) return;
      box(ctx, tape[4], x, y, long, tall);
      box(ctx, tape[5], x, y + 1, long, 1);
      for (let a = 0; a < tall; a += 2) box(ctx, tape[4], way > 0 ? x + long : x - 1 - (a % 4 ? 1 : 0), y + a, 1 + (a % 4 ? 1 : 0), 1);
    };
    const flaps = (p) => {
      const tall = round(half * p);
      if (!tall) return 0;
      ctx.drawImage(top, 0, 0, w, half, 0, 0, w, tall);
      ctx.drawImage(low, 0, 0, w, half, 0, h - tall, w, tall);
      ctx.globalAlpha = 0.45 * (1 - p); box(ctx, '#3a2110', 0, 0, w, tall); box(ctx, '#3a2110', 0, h - tall, w, tall); ctx.globalAlpha = 1;
      if (p < 1) { ctx.globalAlpha = 0.3; box(ctx, '#160a12', 0, tall, w, 4); box(ctx, '#160a12', 0, h - tall - 4, w, 4); ctx.globalAlpha = 1; }
      return tall;
    };
    return {
      close(p) { flaps(both(part(p, 0, 0.6))); strip(0, (w + 4) * both(part(p, 0.62, 1)), half - T, T * 2); },
      open(p) {
        const cut = (w + 4) * both(part(p, 0, 0.3)), lifted = fast(part(p, 0.26, 1)), tall = flaps(1 - lifted), by = max(0, round(T * (1 - lifted)));
        if (!tall) return;
        strip(0, w + 4, tall - by, by); strip(0, w + 4, h - tall, by);
        if (!lifted) { strip(0, w + 4, half - T, T * 2); box(ctx, '#2b160c', way > 0 ? 0 : w - cut, half - 1, cut, 2); }
      },
      heard: [[0.5, { pitch: 0.7, deep: 1, gain: 0.45 }], ...[0, 1, 2, 3, 4, 5].map((i) => [0.64 + i * 0.05, { pitch: 1.7 + i * 0.06, gain: 0.1 }])],
    };
  },

  /** The market: one post after another slides past. */
  posts(c) {
    const { ctx, w, h, way, kit, seed } = c, tall = max(20, round(h / max(6, round(h / 25)))), many = ceil(h / tall), { panel } = kit, keys = keysOf(kit), soft = mix(kit.alpha, panel, 0.45), LATE = 0.42;
    const rows = Array.from({ length: many }, (_, i) => {
      const [row, on] = sheet(w, tall), odd = (n) => hash(i, n, 3, seed), stock = keys[['accent', 'mod', 'alpha'][floor(odd(1) * 3)]], left = max(6, round((w - 250) / 2)), wide = min(250, w - 12);
      box(on, i % 2 ? mix(kit.alpha, panel, 0.06) : kit.alpha, 0, 0, w, tall);
      box(on, mix(kit.alpha, panel, 0.22), 0, tall - 1, w, 1);
      drawKey(on, left, round((tall - 16) / 2) - 1, 16, 16, stock, { skirt: 3 });
      box(on, panel, left + 22, round(tall / 2) - 5, (wide - 60) * (0.45 + odd(2) * 0.5), 3);
      box(on, soft, left + 22, round(tall / 2) + 2, (wide - 60) * (0.25 + odd(3) * 0.45), 2);
      const price = 18 + round(odd(4) * 8);
      box(on, kit.accent, left + wide - price, round(tall / 2) - 5, price, 9);
      box(on, keys.accent.ink, left + wide - price + 5, round(tall / 2) - 1, price - 10, 1);
      return row;
    });
    const lay = (shift) => rows.forEach((row, i) => { const x = round(shift(i / max(1, many - 1)) * w) * (i % 2 ? -way : way); if (abs(x) < w) ctx.drawImage(row, x, i * tall); });
    return {
      close: (p) => lay((d) => -(1 - slow(part(p, d * LATE, d * LATE + 1 - LATE)))),
      open: (p) => lay((d) => fast(part(p, d * LATE, d * LATE + 1 - LATE))),
      heard: Array.from({ length: 6 }, (_, i) => [0.25 + i * 0.12, { pitch: 1.15 + i * 0.05, gain: 0.16 }]),
    };
  },

  /**
   * The meetup. You step back out of where you were and its doors fall shut, on the front of the place you are going to. Then
   * both keys on them go down, light comes out, and you walk in between them. The front is painted by entrance.js.
   */
  doors(c) {
    const { ctx, w, h } = c, front = entrance(c), { mid, half, top, bottom, tall, eye, wall, leaves, near, far } = front, image = ctx.createImageData(w, h), all = new Uint32Array(image.data.buffer);
    const [pale, warm, deep] = front.glow, [close_, away] = front.dim.map((v) => rgba(v)), tones = front.glow.map((v) => rgba(v)), night = [1, 3, 5].map((i) => parseInt(NIGHT.slice(i, i + 2), 16));
    const D = half * 3.6, WIDE = (PI / 180) * 142, FROM = 1.02 * max((w - mid) / half, eye / (eye - top), (h - eye) / (bottom - eye)), INTO = FROM * 1.55;      // how far away you stand, how wide they open, and how big it all is as you go through
    const grain = Float32Array.from({ length: 64 }, (_, i) => weft(i & 7, i >> 3)), ray = new Float32Array(w * h), u = new Float32Array(w), k = new Float32Array(w), side = new Int8Array(w);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const a = Math.atan2(y + 0.5 - eye, x + 0.5 - mid), far = clamp(Math.hypot(x - mid, y - eye) / (h * 0.45)); ray[i] = 0.5 + far * (0.17 * sin(a * 7 + c.seed) + 0.12 * sin(a * 19 - c.seed * 2)); }
    /** Part of the way from a dot to a colour, in steps. */
    const blend = (dot, to, t, at) => { t = floor(t * 9 + grain[at]) / 9; if (t <= 0) return dot; if (t > 1) t = 1; const r = dot & 255, g = (dot >> 8) & 255, b = (dot >> 16) & 255; return rgba([r + (to[0] - r) * t, g + (to[1] - g) * t, b + (to[2] - b) * t]); };
    const film = (to, t, at) => { t = floor(t * 9 + grain[at]) / 9; return t <= 0 ? 0 : rgba(to, min(255, t * 255)); };
    /** Who you see through the glass. They are further away than the door, so they move behind it. */
    const inside = (sx, sy, off, at, t) => {
      const one = (mask, deep_, walk) => { const by = (off + deep_) / D, b = floor(sy * by + eye - top); return b >= 0 && b < tall && mask[b * STRIP + (floor(sx * by + 512 + walk * t) & (STRIP - 1))]; };
      if (one(near, half * 0.5, 7)) return close_;
      if (one(far, half * 1.3, -5)) return away;
      const v = (sy * (off / D) + eye - top) / tall * 1.7 + (grain[at] - 0.5) * 0.5;
      return tones[v < 0.42 ? 0 : v < 0.95 ? 1 : 2];
    };
    /**
     * big    how big the front is: 1 as painted, and more the closer you are       turn   how far the doors are open, inwards
     * veil   how much light is in the doorway, 0 to 1                               dark   and how much of the dark
     * shine  how much of that light falls on what is around it                      press  are the keys down?
     */
    const show = ({ big, turn, veil = 0, dark = 0, shine = 0, press = 0, jolt = 0 }) => {
      const off = D / big, cos = Math.cos(turn), sine = sin(turn), t = performance.now() / 1000, gap = turn > 0 ? (half * (1 - cos) * D) / (off + half * sine) : 0, reach = 26 + w * 0.2 + gap * 0.5, lit = 1 - 0.42 * min(1, abs(sine) * 1.1), y0 = (top - eye) * big + eye;
      for (let x = 0; x < w; x++) {
        const a = abs(x + 0.5 - mid), under = D * cos + a * sine;
        side[x] = 0;
        if (a >= half * big) continue;
        side[x] = 1;
        const at = under > 0 ? (D * half - a * off) / under : -1;
        if (at >= 0 && at < half) { side[x] = 2; u[x] = at; k[x] = (off + at * sine) / D; }
      }
      for (let y = 0, i = 0; y < h; y++) {
        const sy = y + 0.5 - eye - jolt, Y = floor(sy / big + eye), row = max(0, min(h - 1, Y)) * w, door = Y >= top && Y < bottom, above = max(0, y0 - y);
        for (let x = 0; x < w; x++, i++) {
          const sx = x + 0.5 - mid, at = (x & 7) | ((y & 7) << 3);
          let dot;
          if (!door || !side[x]) {
            dot = wall[row + max(0, min(w - 1, floor(sx / big + mid)))];
            if (dot === PANE) dot = inside(sx, sy, off, at, t);
            else if (shine) {
              const spill = Y >= bottom ? 0.75 * clamp(1 + (gap - abs(sx)) / (8 + (Y - bottom) * 5 * big)) : 0.62 * max(0, 1 - (max(0, abs(sx) - gap) + above) / reach) ** 2;
              if (spill > 0) dot = blend(dot, warm, spill * shine, at);
            }
          } else {
            const v = side[x] === 2 ? floor(sy * k[x] + eye - top) : -1;
            if (v >= 0 && v < tall) {
              const from_ = floor(u[x]);
              dot = leaves[sx < 0 ? 0 : 1][press][v * half + (sx < 0 ? from_ : half - 1 - from_)];
              if (dot === PANE) dot = inside(sx, sy, off, at, t);
              else if (turn) {
                if (lit < 1) dot = blend(dot, night, 1 - lit, at);
                if (shine) dot = blend(dot, warm, shine * (from_ >= half - 2 ? 1 : 0.55 * max(0, 1 - (half - from_) / (half * 0.55)) ** 2), at);
              }
            } else dot = veil ? film(veil > 0.8 ? pale : warm, veil * (veil > 0.9 ? 1 : 0.55 + 0.9 * ray[i] * (1 - veil * 0.5)), at) : dark ? film(night, dark, at) : 0;
          }
          all[i] = dot;
        }
      }
      ctx.putImageData(image, 0, 0);
    };
    return {
      close(p) {
        const shut = part(p, 0.8, 1), t = part(p, 0.06, 0.8), z = part(p, 0, 0.92);
        show({ big: FROM ** (1 - (both(z) + 1 - (1 - z) ** 2) / 2), turn: shut ? 0.075 * sin(min(1, shut * 1.5) * PI) : WIDE * (1 - t ** 1.7), dark: 0.8 * both(part(p, 0, 0.68)), veil: shut ? 1 : 0, shine: shut ? 0.6 * sin(min(1, shut * 1.5) * PI) : 0, jolt: shut && shut < 0.5 ? (shut < 0.2 ? 1 : -1) : 0 });
      },
      open(p) {
        const swing = part(p, 0.13, 0.9), veil = 1 - both(part(p, 0.34, 0.97));
        show({ big: INTO ** (part(p, 0.24, 1) ** 1.7), turn: WIDE * both(swing) ** 0.9, veil, shine: both(part(p, 0.1, 0.3)) * (1 - part(p, 0.6, 1)), press: p > 0.03 && p < 0.42 ? 1 : 0 });
      },
      heard: [[0.8, { pitch: 0.6, deep: 1, gain: 0.7 }], [0.9, { pitch: 1.5, gain: 0.14 }]],
      soon: 0.2, seen: 0.6, lands: [[0.03, { pitch: 1.05, gain: 0.45 }], [0.08, { pitch: 1.2, gain: 0.4 }], [0.16, { pitch: 0.78, deep: 0.8, gain: 0.3 }]],
    };
  },

  /** Into the game and out of it: keycaps go on, one after another, and come off again. */
  keys(c) {
    const { ctx, w, h, way, kit, seed, words = [] } = c, W = 17, H = 18, keys = keysOf(kit), rows = ceil(h / H) + 1, room = floor(w / W) - 1;
    const lines = words.join(' ').length <= room ? [words.join(' ')] : words, first = round((rows - lines.length) / 2), stock = new Map(), LATE = 0.62;
    const cap = (kind, legend) => { const id = kind + legend; if (!stock.has(id)) { const [s, on] = sheet(16, H - 1); drawKey(on, 0, 0, 16, H - 1, keys[kind], { legend }); stock.set(id, s); } return stock.get(id); };
    const all = [];
    for (let row = 0; row < rows; row++) {
      const line = (lines[row - first] ?? '').toUpperCase(), from = line ? round((w - line.length * W) / 2) : -round(hash(row, 7, 0, seed) * 12), start = line ? -ceil(from / W) - 1 : 0;
      for (let i = start; from + i * W < w; i++) {
        const letter = line[i] ?? '', x = from + i * W, y = row * H - round((rows * H - h) / 2), side = w < 160 ? 0.5 : 1.5, edge = x < W * side || x > w - W * (side + 1), odd = hash(i, row, 8, seed);
        all.push({ x, y, art: letter.trim() ? cap('accent', letter) : cap(edge ? 'mod' : odd < 0.03 && !line ? 'accent' : 'alpha', ''), late: ((way > 0 ? x : w - x) / w) * 0.7 + (1 - y / h) * 0.2 + odd * 0.1 });
      }
    }
    const lay = (size) => {
      for (const k of all) { const s = min(1, size(k.late)); if (s > 0) box(ctx, kit.panel, k.x - 1 + (W * (1 - s)) / 2, k.y - 1 + (H * (1 - s)) / 2, W * s + 1, H * s + 1); }
      for (const k of all) {
        const s = size(k.late);
        if (s >= 0.999 && s <= 1.001) ctx.drawImage(k.art, k.x, k.y);
        else if (s > 0.08) { const a = round(16 * s), b = round((H - 1) * s); ctx.drawImage(k.art, round(k.x + 8 - a / 2), round(k.y + 8 - b / 2), a, b); }
      }
    };
    return {
      close: (p) => lay((d) => { const t = part(p, d * LATE, d * LATE + 1 - LATE); return t <= 0 ? 0 : max(0, spring(t)); }),
      open: (p) => lay((d) => 1 - fast(part(p, d * LATE, d * LATE + 1 - LATE))),
      heard: Array.from({ length: 9 }, (_, i) => [0.16 + i * 0.09, { pitch: 0.86 + i * 0.05 + (i % 3) * 0.07, gain: 0.2 }]),
    };
  },

  /** Closer: the camera goes in on one thing in the old scene until it is as big as it is in the next one, and that comes through from there. */
  lean(c) {
    const { ctx, w, h, pixel, seed, from } = c;
    if (!from) return COVERS.iris(c);                      // there is nothing to look at
    const f = 1 / pixel, box_ = ([x, y, wide, tall]) => ({ x: x * f, y: y * f, w: wide * f, h: tall * f }), middle = (r) => [r.x + r.w / 2, r.y + r.h / 2];
    const { room, behind } = from, [at, to, frame] = [from.at, from.to, from.frame].map(box_), keep = from.keep.map(box_), [ax, ay] = middle(at), [bx, by] = middle(to), CLOSE = max(2.2, to.w / at.w);
    /** The room as it looks from this near, 0 to 1. `on` is how far the camera has turned to it, and `rush` how fast it goes. */
    const look = (near, on, rush) => {
      const cx = ax + (bx - ax) * on, cy = ay + (by - ay) * on;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(behind, 0, 0, behind.width, behind.height, 0, 0, w, h);
      for (const [more, dim] of rush > 0.05 ? [[0, 1], [0.05, 0.4], [0.1, 0.22]] : [[0, 1]]) {
        const s = CLOSE ** near * (1 + more * rush);
        ctx.globalAlpha = dim;
        ctx.drawImage(room, 0, 0, room.width, room.height, round(cx + (frame.x - ax) * s), round(cy + (frame.y - ay) * s), round(frame.w * s), round(frame.h * s));
      }
      ctx.globalAlpha = 1;
    };
    const hold = () => { for (const r of keep) ctx.clearRect(round(r.x), round(r.y), round(r.w), round(r.h)); };
    // Half a step back, and the next scene is drawn while it stands still there. Then it goes in one go, past everybody, and that scene comes through on the way.
    const BACK = 0.05, FROM = 0.4, T = max(6, round(24 * f)), far = Math.hypot(max(bx, w - bx), max(by, h - by) * 1.25), blocks = [];
    for (let y = 0; y < h; y += T) for (let x = 0; x < w; x += T) blocks.push({ x, y, late: FROM + 0.4 * (Math.hypot(x + T / 2 - bx, (y + T / 2 - by) * 1.25) / far) + 0.07 * hash(x / T, y / T, 0, seed) });
    return {
      soon: FROM, seen: 0.8,
      close(p) { look(-BACK * both(p), 0, 0); hold(); },
      open(p) {
        if (p >= 1) return;
        const t = part(p, 0, 0.74), go = both(t);
        look(-BACK + (1 + BACK) * go + 0.3 * p * go, go, 4 * t * (1 - t));
        for (const b of blocks) {
          const gone = part(p, b.late, b.late + 0.12), in_ = ceil((T / 2) * gone);
          if (gone >= 1) ctx.clearRect(b.x, b.y, T, T);
          else if (in_ > 0) { ctx.clearRect(b.x, b.y, T, in_); ctx.clearRect(b.x, b.y + T - in_, T, in_); ctx.clearRect(b.x, b.y, in_, T); ctx.clearRect(b.x + T - in_, b.y, in_, T); }
        }
        hold();
      },
      heard: [[0.3, { pitch: 1.25, gain: 0.07 }]], lands: [[0.5, { pitch: 0.58, deep: 1, gain: 0.5 }]],
    };
  },

  /** A new week: its desk mat is rolled out over the old one. What comes next lies on that same mat, so then only the rest appears. */
  mat(c) {
    const { ctx, w, h, way, next, focus, pixel } = c, cloth = sheet(1, 1)[0], m = weave(cloth, next, focus, pixel), back = shades(mix(next.panel, '#26222e', 0.55)), BIG = 15, THIN = 6, bare = new ImageData(m.w, m.h);
    let painted = -1;
    const lay = () => { const t = performance.now(); if (t - painted > 80) { painted = t; repaint(m); } };
    lay();
    return {
      close(p) {
        lay();
        const r = BIG + (THIN - BIG) * p, x = round((w + BIG * 4) * both(p) - r - 11), at = (a, wide) => (way > 0 ? a : w - a - wide);
        if (x > 0) { const wide = min(w, x); ctx.drawImage(cloth, at(0, wide), 0, wide, h, at(0, wide), 0, wide, h); }
        // The rest of it is still on the roll, with its rubber side out.
        for (let a = -ceil(r); a <= r; a++) {
          const lit = 1 - ((a / r + 0.35) / 1.35) ** 2, tone = lit > 0.86 ? 5 : lit > 0.6 ? 4 : lit > 0.3 ? 3 : 2;
          box(ctx, back[tone], at(x + a, 1), 0, 1, h);
          if ((x + a + 400) % 4 === 0) for (let y = 1; y < h; y += 4) box(ctx, back[max(1, tone - 1)], at(x + a, 1), y, 1, 1);
        }
        for (const [far, dim] of [[0, 0.4], [3, 0.24], [6, 0.12]]) { ctx.globalAlpha = dim; box(ctx, NIGHT, at(round(x + r) + 1 + far, 3), 0, 3, h); }
        ctx.globalAlpha = 1;
      },
      open(p) {
        lay();
        bare.data.set(m.image.data);
        for (let y = 0, i = 3; y < m.h; y++) for (let x = 0; x < m.w; x++, i += 4) if (weft(x, y) <= p) bare.data[i] = 0;
        ctx.putImageData(bare, 0, 0);
      },
      heard: [[0.04, { pitch: 0.7, deep: 1, gain: 0.35 }], [0.9, { pitch: 0.62, deep: 1, gain: 0.5 }]],
    };
  },
};

export const KINDS = Object.keys(COVERS);
export const coverOf = (kind, how) => COVERS[kind](how);
/** How long each takes to close, and to open, in milliseconds. You go from one phase to the next all evening, so none of them dawdles. */
export const TIMES = { dusk: [320, 380], iris: [560, 480], resin: [560, 560], parcel: [620, 560], posts: [520, 500], doors: [680, 980], keys: [560, 520], lean: [260, 940], mat: [760, 220] };

// --- going from one to the next -------------------------------------------------------------

/** How big its dots are, and how many it has. A picture of the room, `from`, gets smaller ones. */
const sizeOf = (from) => { const dpr = devicePixelRatio || 1, pixel = (from ? ceil(Math.sqrt((innerWidth * innerHeight * dpr * dpr) / 1.3e6)) : max(2, round(4 * density()))) / dpr; return { pixel, w: ceil(innerWidth / pixel), h: ceil(innerHeight / pixel) }; };

const HOLD = 60, PATIENCE = 1500;       // ms: how long it stays shut at least, and how long it waits for a picture that is still coming
let now = null;

/** While the new scene is being drawn: how long until it can be seen, in ms. What happens on it by itself should wait for that. */
export const unseen = () => (now?.stage === 'shut' ? HOLD + now.up * now.seen : 0);
/** Is the old scene going? It is only a picture of the past then: what you see on it cannot be pressed any more. */
export const leaving = () => now?.stage === 'closing';

/**
 * Go to another scene. `change` draws it, once the old one is out of sight. `kind` is one of KINDS, and `how` has
 * kit    the colours, and `next` those of the week to come       way, seed   which side it comes from, and what is random about it
 * words  what the keycaps say                                    even        the dark comes from everywhere at once
 * focus  where the pattern of the mat to come has its middle     times       to close and to open, if not as usual
 * ink    the colour of the dark                                  place       which of VENUES you are going to
 * from   what the camera goes in on: `room`, a canvas, and `behind`, the one under it; and, as [x, y, w, h] on the page, its `frame`,
 *        where the thing is `at`, where it goes `to`, and what to `keep` as it is
 */
export function pass(kind, change, { kit, next = kit, way = 1, seed = 1, times = TIMES[kind], ...how }) {
  if (now?.stage === 'closing') { now.changes.push(change); return; }          // it is getting dark already, so this happens in the dark as well
  if (calm()) { change(); return; }
  const { pixel, w, h } = sizeOf(how.from);
  const [canvas, ctx] = sheet(w, h), cover = coverOf(kind, { ctx, w, h, kit, next, way, seed, pixel, ...how });
  canvas.className = 'between';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, { width: `${w * pixel}px`, height: `${h * pixel}px` });
  for (const a of ['data-covered', 'data-through']) document.body.removeAttribute(a);
  const [down, up] = times, { soon = 0.2, seen = soon } = cover, mine = now = { stage: 'closing', changes: [change], up, seen }, heard = [...(cover.heard ?? [])], lands = [...(cover.lands ?? [])];
  const paint = (move, p) => { ctx.clearRect(0, 0, w, h); cover[move](p); };
  let at = 0, last = null, shut = 0;

  /** Draw the new scene, and keep what moves on it waiting until it can be seen. */
  function turn() {
    if (mine.stage !== 'closing') return;
    mine.stage = 'shut';
    document.body.toggleAttribute('data-covered', true);
    document.body.dataset.through = kind;                // for what moves along with it on the new scene, see hall.css
    try { for (const f of mine.changes) f(); } finally { shut = performance.now(); last = null; at = 0; }
  }
  function end() {
    if (mine.stage === 'over') return;
    if (mine.stage === 'closing') try { turn(); } catch (e) { console.error(e); }
    mine.stage = 'over';
    clearTimeout(watch);
    removeEventListener('resize', end);
    document.removeEventListener('visibilitychange', end);
    canvas.remove();
    if (now === mine) { now = null; for (const a of ['data-covered', 'data-through']) document.body.removeAttribute(a); }
  }
  mine.end = end;

  function step(t) {
    if (mine.stage === 'over') return;
    // Drawing a page takes a moment, and what moves should not jump because of it.
    const dt = last === null ? 0 : min(90, t - last);
    last = t;
    if (mine.stage === 'closing') {
      at = min(1, at + dt / down);
      paint('close', at);
      while (heard.length && heard[0][0] <= at) thock(heard.shift()[1]);
      if (at === 1) { setTimeout(() => { if (mine.stage !== 'closing') return; try { turn(); } catch (e) { end(); throw e; } requestAnimationFrame(step); }); return; }         // once this has been seen
    } else if (mine.stage === 'shut') {
      const waited = performance.now() - shut;
      if (waited >= HOLD && (waited > PATIENCE || !document.querySelector('.scene [data-coming]'))) mine.stage = 'opening';
    } else {
      at = min(1, at + dt / up);
      paint('open', at);
      while (lands.length && lands[0][0] <= at) thock(lands.shift()[1]);
      if (at > soon) { canvas.classList.add('going'); if (now === mine) document.body.removeAttribute('data-covered'); }
      if (at === 1) { end(); return; }
    }
    requestAnimationFrame(step);
  }

  // Nobody waits for it in a tab that cannot be seen, or in a window of another size.
  const watch = setTimeout(end, down + up + PATIENCE + 2500);
  addEventListener('resize', end);
  document.addEventListener('visibilitychange', end);
  paint('close', 0);
  document.body.append(canvas);
  requestAnimationFrame(step);
}

/** Get the front of a venue ready ahead of time, because it takes a moment to paint. */
export function readyDoors(how) { if (!calm()) entrance({ ...how, ...sizeOf() }); }

/** Be there at once, with everything drawn. */
export const hurry = () => now?.end();
