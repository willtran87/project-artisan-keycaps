// The opening film, shot by shot. Each shot is a function of the time since it began,
// so any moment of the film can be drawn by itself. src/story/film.js supplies the camera
// (`F`), and tools/film.mjs baked the sets and caps.
//
// Sizes are art pixels. The picture is F.w by F.h of them: wide, or tall on a phone.
// Things move smoothly, but what they look like changes 12 times a second, like the rest
// of the game.

import { BEAT } from './film-score.js';
import { KITS } from '../season/kits.js';
import { ramp } from '../render/color.js';
import { hash, noise } from '../render/noise.js';
import { pixelsOf } from '../ui/legend.js';
import { keysOf, letterKey, matTone } from '../ui/pixels.js';
import { BOARD, setBoard } from '../gear/keysets/setart.js';
import { KEYSETS, STARTER } from '../gear/keysets/keysets.js';
import { SCULPTS } from '../caps/sculpts.js';
import { mix } from '../room/room-paint.js';
import { cast, clothes, dressed } from '../room/looks.js';
import { BAYER } from './film-paint.js';

const { sin, cos, min, max, abs, floor, round, hypot, atan2, exp, PI } = Math;
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t;
/** How far through a stretch of time we are, 0 to 1: straight, eased at both ends, or eased at the end. */
const part = (t, a, b) => clamp((t - a) / (b - a)), ease = (t, a, b) => { const p = part(t, a, b); return p * p * (3 - 2 * p); }, land = (t, a, b) => 1 - (1 - part(t, a, b)) ** 3;
/** Springs past its goal and settles. */
const pop = (t, a, long = 0.28) => { const p = part(t, a, a + long); return p <= 0 ? 0 : 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2; };
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
/** The same as one number, as canvases store it. */
const whole = (hex) => { const [r, g, b] = rgb(hex); return (255 << 24 | b << 16 | g << 8 | r) >>> 0; };
const INK = '#0b0812', RESIN = '#e01a5c';
const LOSERS = { faint: 'jolt jolt topple topple thud thud thud slumpB slump slump slump slumpB slumpB slumpB slump slump', sob: 'sobA sobA sobB sobB', pound: 'poundA poundA poundB poundB poundB', palm: 'palmA palmA palmA palmB palmB palmB', grump: 'grump grump grump grumpB grumpB grumpB', sad: 'sadA sadA sadA sadB sadB', shrug: 'shrug', slump: 'slumpC slumpC slumpC slumpB' };

/** Numbers that say how light a spot is, as a pattern of whole pixels. */
const dither = (v, x, y) => v + BAYER[(y & 3) * 4 + (x & 3)] > 0.5;

// --- lettering --------------------------------------------------------------------------------------

/** Text in the game's own type on a canvas context. `by` is the size of a dot. */
function write(g, text, x, y, colour, { by = 1, mid = false, shadow } = {}) {
  const { dots, width } = pixelsOf(text.toUpperCase()), left = round(mid ? x - (width * by) / 2 : x);
  if (shadow) { g.fillStyle = shadow; for (const [i, j] of dots) g.fillRect(left + (i + 1) * by, y + (j + 1) * by, by, by); }
  g.fillStyle = colour;
  for (const [i, j] of dots) g.fillRect(left + i * by, y + j * by, by, by);
  return width * by;
}

/** A word typed in keycaps, which land one after another. */
function typed(F, word, { x = 0, y = 0, room, most = 5, from = 0, gap = 0.05, t, part: kind = 'accent', kit = F.kit }) {
  const size = min(most, room / (word.length * 16)), left = x - (word.length * 16 * size) / 2;
  [...word].forEach((c, i) => {
    const at = t - from - i * gap;
    if (at < 0 || c === ' ') return;
    const p = F.plate(`key/${kit.name}/${kind}/${c}`, 16, 18, (g) => g.drawImage(letterKey(c, keysOf(kit)[kind]), 0, 0)), drop = 1 + (1 - land(at, 0, 0.12)) * 1.6;
    F.show(p, { x: left + (i + 0.5) * 16 * size, y, zoom: size * drop, mid: true, alpha: part(at, 0, 0.05), flat: true });
  });
}

// --- 1. the bench --------------------------------------------------------------------------------------------

const night = (u, v) => {
  const moon = hypot(u - 176, (v - 74) * 1.1);
  if (moon < 34) return moon > 27 ? [214, 220, 245] : hypot(u - 166, v - 66) < 7 || hypot(u - 186, v - 88) < 5 ? [205, 210, 238] : [240, 243, 255];
  if (hash(floor(u / 4), floor(v / 4), 3, 7) > 0.982 && v < 190) return [220, 226, 255];
  if (v > 196 + 22 * hash(floor(u / 22), 1, 1, 5)) return hash(floor(u / 6), floor(v / 7), 1, 2) > 0.84 ? [255, 205, 120] : [16, 14, 34];
  const s = floor(v / 32) / 8;
  return [lerp(20, 58, s), lerp(24, 48, s), lerp(66, 110, s)];
};

function bench(F, t) {
  const set = F.reel.sets.bench, [mx, my] = set.marks.mould, [lx, ly] = set.marks.lamp;
  // The lamp catches at the second try.
  const lamp = t < 1.25 || (t > 1.33 && t < 1.44) ? 0 : 1, go = ease(t, 1.6, 7.5);
  const p = F.set('bench', { bench: 1 }, { lamp: [lamp, '#ffc27a'], moon: [0.55, '#8fb0ff'], fill: [0.05 + lamp * 0.05, '#8c93e6'], screen: [0.45, '#7dffb0'] },
    { as: lamp, amb: [0.045, '#8c93e6'], live: { sky: night, screen: (u, v) => (v > 60 && v < 196 && floor(u / 26) % 2 ? [20, 60, 40] : [125, 255, 176]) } }, lamp);
  const zoom = F.wide ? lerp(1.12, 1.95, go) : lerp(0.98, 1.2, go), cam = F.within(p, { cx: lerp(F.wide ? 236 : 176, mx, go), cy: lerp(118, my + 6, ease(t, 1.2, 6.6)), zoom });
  F.show(p, cam);
  if (lamp > 0.5) {
    const tx = mx - 4, ty = my + 10, dx = tx - lx, dy = ty - ly, l = hypot(dx, dy), warm = whole('#ffce8c');
    const beam = F.pixels('beam', set.w, set.h, (x, y) => {
      const along = ((x - lx) * dx + (y - ly) * dy) / l / l, off = abs((x - lx) * dy - (y - ly) * dx) / l, wide = lerp(16, 168, along);
      return along > 0.02 && along < 1.06 && off < wide && dither((1 - off / wide) * (1 - along * 0.75) * 0.95, x, y) ? warm : 0;
    }, 'beam');
    F.show(beam, { ...cam, alpha: 0.13, blend: 'screen' });
    F.show(F.moving('motes', set.w, set.h, (g) => {
      for (let i = 0; i < 46; i++) {
        const s = (hash(i, 1, 1, 3) + t * (0.02 + hash(i, 2, 1, 3) * 0.03)) % 1, a = hash(i, 3, 1, 3) * 2 - 1, x = lerp(lx, mx, s) + a * lerp(10, 120, s) + sin(t * 0.7 + i) * 6, y = lerp(ly, my, s) + cos(t * 0.5 + i * 2) * 5;
        g.fillStyle = sin(t * 2 + i * 1.7) > 0.2 ? '#ffe9c4' : '#c79a5e';
        g.fillRect(round(x), round(y), 1, 1);
      }
    }), cam);
  }
  if (!F.fromGate) F.fade(1 - ease(t, 0, 1.1));
}

// --- 2. the pour ------------------------------------------------------------------------------------------------

/** Lamps far out of focus. */
const bokeh = (F, t, tones, dim = 1) => F.moving('bokeh', F.w, F.h, (g, w, h) => {
  g.fillStyle = INK;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 15; i++) {
    const r = 9 + hash(i, 1, 0, 4) * 26, x = hash(i, 2, 0, 4) * (w + 60) - 30 + sin(t * 0.21 + i) * 8, y = hash(i, 3, 0, 4) * h * 0.95 + cos(t * 0.17 + i * 2) * 5, c = tones[i % tones.length];
    for (const [k, a] of [[1, 0.1], [0.82, 0.08]]) { g.fillStyle = c; g.globalAlpha = a * dim * (0.6 + 0.4 * hash(i, 4, 0, 4)); for (let j = -r * k; j < r * k; j++) { const a2 = Math.sqrt(max(0, (r * k) ** 2 - j * j)); g.fillRect(round(x - a2), round(y + j), round(a2 * 2), 1); } }
  }
  g.globalAlpha = 1;
});

// The level goes on rising while the cap under it changes: from which beat, which cap, and its resin.
const POURS = [[0, 'pour0', '#4a74e0'], [3, 'pour1', '#f0ac1c'], [5, 'pour2', '#ff4b34']];
function pour(F, t) {
  const [from, name, resin] = POURS.findLast(([b]) => t >= b * BEAT), since = t - from * BEAT, flash = from ? 1.4 * exp(-since * 9) : 0, full = clamp((t - 0.45) / 3.7) ** 0.92 * 1.03, done = full >= 1.03, zoom = (F.wide ? 1.26 : 1.12) + t * 0.035;
  F.show(bokeh(F, t, ['#ffb45e', '#ff8f6b', '#5f7dff', '#ffcf8f']), {});
  const cam = { zoom, cx: 0, cy: -14 + t * 1.2 };
  F.show(F.cap('pour', F.reel.caps[name], floor(since * 2), { full: min(1, full), flash, mould: '#3a3450', skin: mix(resin, '#ffffff', 0.8), light: [-0.55, 0.62, 0.55, 0.95, '#ffdcb4'], rim: [0.85, 0.45, -0.35, 0.9, '#6f9dff'], amb: 0.12, wobble: done ? 0 : t }), { ...cam, x: -100, y: -100 });
  // The resin comes down in a rope, thins out, and stops.
  // (It is the near side of the liquid that shows, which is lower in the picture than its middle.)
  const surface = 100 - (((min(1, full) * 235 - 6) / 160 - 0.54) * cos(0.46) * 100) / 1.58 + 17 * (1 - min(1, full) ** 3), head = lerp(-150, surface + 6, part(t, 0.05, 0.42) ** 2), tail = lerp(-150, surface + 4, part(t, 4.0, 4.3) ** 2);
  F.show(F.moving('stream', 200, 300, (g) => {
    const pale = mix(resin, '#ffffff', 0.85), tones = ramp(resin).map((c) => `rgb(${c.join()})`);
    for (let y = round(tail) + 150; y < head + 150; y++) {
      const thin = 1 - 0.55 * part(t, 3.4, 4.1), half = (3.4 + sin(y * 0.09 - t * 13) * 0.6 + (y < 60 ? (60 - y) * 0.035 : 0)) * thin, x = 100 + sin(y * 0.035 + t * 3.1) * 1.8;
      for (let i = -Math.ceil(half); i <= half; i++) {
        const u = i / half, swirl = noise(u * 1.2 + 4, y * 0.06 - t * 7, t * 0.4, 8);
        g.fillStyle = swirl > 0.66 ? pale : tones[u < -0.45 ? 6 : u < 0.1 ? 5 : u < 0.6 ? 4 : 2];
        g.fillRect(round(x + i), y, 1, 1);
      }
    }
    // Where it lands.
    if (head > surface && tail < surface - 4) for (let i = 0; i < 9; i++) {
      const p = (t * 2.3 + i / 9) % 1, side = i % 2 ? 1 : -1, x = 100 + side * (4 + p * (10 + (i * 5) % 14)), y = surface + 150 - sin(p * PI) * (4 + (i * 3) % 9);
      g.fillStyle = i % 3 ? tones[5] : pale;
      g.fillRect(round(x), round(y), p < 0.6 ? 2 : 1, 1);
    }
    if (tail >= surface - 1 || t > 4.3) for (const [at, x] of [[4.45, 101], [4.78, 99]]) { const p = part(t, at, at + 0.22); if (p > 0 && p < 1) { g.fillStyle = tones[5]; g.fillRect(x, round(lerp(0, surface + 150, p * p)), 2, 4); } }
  }), { ...cam, x: -100, y: -250 });
}

// --- 3. the cap ------------------------------------------------------------------------------------------------------

/** Dust that catches the light. */
const dust = (F, t, id, colour, n = 40, speed = 5) => F.moving(id, F.w, F.h, (g, w, h) => {
  for (let i = 0; i < n; i++) {
    const x = (hash(i, 1, 2, 6) * w + sin(t * 0.6 + i) * 9 + w) % w, y = (hash(i, 2, 2, 6) * h - t * speed * (0.4 + hash(i, 3, 2, 6)) + h * 9) % h, on = sin(t * 1.6 + i * 2.3);
    if (on < -0.2) continue;
    g.fillStyle = colour;
    g.globalAlpha = on > 0.5 ? 0.9 : 0.4;
    g.fillRect(round(x), round(y), 1 + (i % 7 === 0), 1 + (i % 7 === 0));
  }
  g.globalAlpha = 1;
});

// One comes out of the dark, and three more are already in the light.
const REVEALS = [0, 3, 4.5, 6];
function reveal(F, t) {
  const i = REVEALS.findLastIndex((b) => t >= b * BEAT), since = t - REVEALS[i] * BEAT, cap = F.reel.caps[`reveal${i}`], long = ((REVEALS[i + 1] ?? 8) - REVEALS[i]) * BEAT, a = lerp(-2.5, 0.75, ease(t, 0.5, 4.3)), key = land(t, 0.55, 1.6) * (1 - ease(t, 4.35, 4.95) * 0.97), zoom = F.wide ? 1.14 + ease(t, 0, 5) * 0.16 : 0.98 + ease(t, 0, 5) * 0.14;
  const low = whole(INK), high = whole('#4a1236'), glow = round(key * 12) / 12;
  F.show(F.pixels('halo', F.w, F.h, (x, y) => (dither(glow * 0.95 * (1 - hypot((x - F.w / 2) / (F.w * 0.42), (y - F.h * 0.5) / (F.h * 0.62))), x, y) ? high : low), glow), {});
  F.show(dust(F, t, 'dust', '#ff9fc0', 34, 6), { alpha: 0.7 });
  F.show(F.cap('reveal', cap, floor((since / long) * cap.views.length), { flash: i ? 0.9 * exp(-since * 9) : 0, light: [sin(a), 0.5, cos(a) * 0.85, key * 1.2, '#ffe2c4'], rim: [lerp(-0.95, 0.9, ease(t, 0.4, 4.6)), 0.42, -0.35, 1.25, t < 2.5 ? '#ff4fa0' : '#6fb4ff'], amb: 0.025 + key * 0.05 }), { zoom, cx: 0, cy: -4, x: -100, y: -100 });
}

// --- 4. the photo ----------------------------------------------------------------------------------------------------------

/** The desk mat of a kit, moving, behind everything else. */
const mat = (F, kit, t, dim = 0) => {
  const tone = F.once(`tone/${kit.name}`, () => matTone(kit, F.w, F.h, F.w / 2)), c = F.once(`mat/${kit.name}/${dim}`, () => kit.mat.map((hex) => whole(dim ? mix(hex, kit.panel, dim) : hex)));
  return F.pixels(`mat/${kit.name}`, F.w, F.h, (x, y) => c[tone(x, y, t + 3)]);
};

const CARD = { w: 152, h: 196 };
function post(F, t) {
  const kit = F.kit, back = land(t, 0.1, 0.75), size = F.wide ? 1.02 : 1.12, shot = F.cap('shot', F.reel.caps.post, 0, { light: [-0.5, 0.62, 0.62, 1.15, '#ffffff'], amb: 0.34, tint: '#ffd9e6' });
  F.show(mat(F, kit, t), {});
  const entries = floor(4061 * part(t, 0.95, 2.35) ** 2.6), card = F.moving('card', CARD.w, CARD.h, (g, w, h) => {
    const box = (c, x, y, a, b) => { g.fillStyle = c; g.fillRect(x, y, a, b); }, keys = keysOf(kit);
    box(kit.panel, 0, 0, w, h);
    box(kit.alpha, 3, 3, w - 6, h - 6);
    g.drawImage(letterKey('K', keys.accent), 9, 7);
    write(g, 'New drop', 30, 11, kit.panel);
    box(kit.mat[0], 9, 28, w - 18, 104);
    for (let y = 0; y < 104; y++) for (let x = 0; x < w - 18; x++) if (floor((atan2(y - 60, x - 67) / PI) * 9) % 2 === 0) box(kit.mat[1], 9 + x, 28 + y, 1, 1);
    g.save();
    g.beginPath();
    g.rect(9, 28, w - 18, 104);
    g.clip();
    g.imageSmoothingEnabled = false;
    g.drawImage(shot.c, 20, 24, 112, 112);
    g.restore();
    write(g, '10 made', 10, 138, kit.panel);
    write(g, '$97', w - 32, 138, kit.mod);
    const down = t > 2.2 ? 2 : 0;
    box(keys.accent.face, 9, 152 + down, w - 18, 20 - down);
    box(mix(kit.accent, '#000000', 0.35), 9, 170, w - 18, 3);
    write(g, 'Enter raffle', w / 2, 157 + down, keys.accent.ink, { mid: true });
    write(g, `${entries.toLocaleString('en-US')} entered`, w / 2, 178, kit.mod, { mid: true });
  });
  const zoom = lerp(F.wide ? 3.3 : 2.5, size, back), cam = { zoom, cx: 0, cy: lerp(-18, F.wide ? 0 : 0, back), turn: lerp(-0.05, -0.012, back) };
  F.show(F.plate('shade', CARD.w, CARD.h, (g, w, h) => { g.fillStyle = '#000000'; g.fillRect(0, 0, w, h); }), { ...cam, x: -CARD.w / 2 + 5, y: -CARD.h / 2 + 6, alpha: 0.3 });
  F.show(card, { ...cam, x: -CARD.w / 2, y: -CARD.h / 2 });
  // Everyone who sees it says so.
  F.show(F.moving('likes', F.w, F.h, (g, w, h) => {
    for (let i = 0; i < 22; i++) {
      const at = 1.0 + (i / 22) ** 0.7 * 1.3, p = (t - at) / 1.1, side = i % 2 ? 1 : -1;
      if (p < 0 || p > 1) continue;
      bubble(g, round(w / 2 + side * (F.wide ? 88 + hash(i, 1, 1, 9) * 90 : 95 + hash(i, 1, 1, 9) * 4) + sin(p * 7 + i) * (F.wide ? 4 : 2)), round(h * 0.86 - p * h * 0.8), ['#ff4f7d', '#ffd23f', '#35b7ff', '#ffffff'][i % 4], i % 3);
    }
  }), {});
  const flash = 1 - land(t, 0.02, 0.4);
  if (flash > 0) F.fade(flash, '#fff6ee');
}

/** Somebody's phone going off: a heart, an exclamation mark or a keycap. */
function bubble(g, x, y, colour, kind = 0) {
  g.fillStyle = INK; g.fillRect(x - 6, y - 5, 13, 11); g.fillRect(x - 5, y - 6, 11, 13); g.fillRect(x - 2, y + 7, 4, 2);
  g.fillStyle = colour; g.fillRect(x - 5, y - 4, 11, 9); g.fillRect(x - 4, y - 5, 9, 11); g.fillRect(x - 1, y + 6, 2, 1);
  g.fillStyle = colour === '#ffffff' || colour === '#ffd23f' ? '#c2184f' : '#ffffff';
  if (kind === 0) for (const [a, b, c, d] of [[-3, -2, 3, 2], [1, -2, 3, 2], [-3, 0, 7, 1], [-2, 1, 5, 1], [-1, 2, 3, 1], [0, 3, 1, 1]]) g.fillRect(x + a, y + b, c, d);
  else if (kind === 1) { g.fillRect(x, y - 3, 2, 5); g.fillRect(x, y + 3, 2, 2); }
  else { g.fillRect(x - 3, y - 3, 7, 7); g.fillStyle = colour; g.fillRect(x - 2, y - 2, 5, 3); }
}

// --- 5. the town -----------------------------------------------------------------------------------------------------------------

const TOWN = { w: 640, h: 330 }, YOURS = { x: 316, y: 196, w: 12, h: 14 };
/** A row of buildings: where each one is, and all of its windows. */
function street(seed, { base, rise, wide, gap, win }) {
  const blocks = [];
  for (let x = -10, i = 0; x < TOWN.w + 10; i++) {
    const w = round(wide * (0.7 + hash(i, 1, seed, 5) * 0.8)), top = round(base - rise * (0.35 + 0.65 * hash(i, 2, seed, 5)));
    blocks.push({ x, w, top, kind: floor(hash(i, 3, seed, 5) * 4) });
    x += w + round(gap * hash(i, 4, seed, 5));
  }
  const windows = blocks.flatMap((b, i) => {
    const out = [], [a, c] = win, columns = floor((b.w - 4) / (a + 3)), left = b.x + round((b.w - columns * (a + 3) + 3) / 2);
    for (let r = 0; b.top + 7 + r * (c + 4) < TOWN.h; r++) for (let k = 0; k < columns; k++) out.push({ x: left + k * (a + 3), y: b.top + 7 + r * (c + 4), w: a, h: c, n: hash(i * 31 + k, r, seed, 6) });
    return out;
  });
  return { blocks, windows };
}

function town(F, t) {
  const S = F.once('town', () => ({ far: street(1, { base: 250, rise: 190, wide: 34, gap: 4, win: [2, 2] }), middle: street(2, { base: 282, rise: 176, wide: 52, gap: 8, win: [3, 4] }), front: street(3, { base: 322, rise: 150, wide: 84, gap: 14, win: [6, 8] }) }));
  const paint = (id, { blocks, windows }, face, side, dark, lit) => F.plate(id, TOWN.w, TOWN.h, (g) => {
    for (const [i, b] of blocks.entries()) {
      g.fillStyle = face; g.fillRect(b.x, b.top, b.w, TOWN.h);
      g.fillStyle = side; g.fillRect(b.x + b.w - round(b.w * 0.22), b.top, round(b.w * 0.22), TOWN.h);
      g.fillStyle = mix(face, '#ffffff', 0.14); g.fillRect(b.x, b.top, b.w, 1); g.fillRect(b.x, b.top, 1, TOWN.h);
      g.fillStyle = side;
      if (b.kind === 0) { g.fillRect(b.x + 6, b.top - 12, 1, 12); g.fillRect(b.x + 4, b.top - 9, 5, 1); }
      if (b.kind === 1 && b.w > 26) { g.fillRect(b.x + 8, b.top - 9, 11, 7); g.fillRect(b.x + 9, b.top - 11, 9, 2); g.fillRect(b.x + 9, b.top - 2, 1, 2); g.fillRect(b.x + 17, b.top - 2, 1, 2); }
      if (b.kind === 2) g.fillRect(b.x + round(b.w * 0.5), b.top - 5, round(b.w * 0.3), 5);
      if (b.kind === 3) for (let k = 0; k < b.w - 6; k += 5) g.fillRect(b.x + 3 + k, b.top - 3, 3, 3);
      if (i % 5 === 2 && b.w > 40) { g.fillStyle = mix(face, '#ff4fa0', 0.5); g.fillRect(b.x + 5, b.top + 4, 3, 40); }
    }
    for (const w of windows) { g.fillStyle = w.n > 0.8 ? lit : dark; g.fillRect(w.x, w.y, w.w, w.h); if (w.h > 6) { g.fillStyle = face; g.fillRect(w.x, w.y + 3, w.w, 1); } }
  });
  const tones = ['#0d0b26', '#15123a', '#221a52', '#3a2468', '#5e3078', '#8a3f7c'], bright = tones.map((c) => whole(mix(c, '#ffffff', 0.12))), plain = tones.map(whole), [star, dark, rim, face] = ['#e1e6ff', '#d0d4ec', '#ced4f0', '#f2f4ff'].map(whole);
  const sky = F.pixels('sky', TOWN.w, TOWN.h, (x, y) => {
    const moon = hypot(x - 452, y - 78);
    if (moon < 21) return moon > 18 ? rim : hypot(x - 446, y - 73) < 5 || hypot(x - 459, y - 85) < 3.4 ? dark : face;
    if (y > 270) return plain[5];
    if (y < 170 && hash(x, y, 1, 3) > 0.9965) return star;
    const v = clamp((y / 260) * 5 + (noise(x / 60, y / 14, 2, 3) - 0.5) * 1.3, 0, 4.99), i = floor(v);
    return (moon < 60 && dither(0.55 - moon / 120, x, y) ? bright : plain)[i + (dither(v - i, x, y) ? 1 : 0)];
  }, 'sky');
  const into = part(t, 3.55, 5) ** 3, drift = (1 - ease(t, 0, 4.2)) * 26, mx = YOURS.x + YOURS.w / 2, my = YOURS.y + YOURS.h / 2, zoom = lerp(F.wide ? 1.12 : 1.0, 13, into);
  const at = (depth) => ({ zoom: 1 + (zoom - 1) * (0.25 + 0.75 * depth), cx: lerp(lerp(320 + drift * depth, 320, 0), mx, ease(t, 3.4, 4.7) * depth + (depth === 1 ? into : 0) * (1 - ease(t, 3.4, 4.7))), cy: lerp(F.wide ? 178 : 176, my, ease(t, 3.2, 4.8)) + drift * (depth - 0.4) * 0.6 });
  F.show(sky, at(0));
  F.show(paint('far', S.far, '#241d4c', '#1c1740', '#1a1539', '#8d6a8f'), at(0.3));
  const pings = (n) => 0.05 + (n / 0.8) ** 0.62 * 4.4;
  /** Windows light up as the news gets round. */
  const wake = (id, windows, tones, big) => F.moving(id, TOWN.w, TOWN.h, (g) => {
    for (const w of windows) {
      const since = t - pings(w.n);
      if (since < 0 || w.n > 0.8) continue;
      g.fillStyle = since < 0.12 ? '#ffffff' : tones[floor(w.n * 997) % tones.length];
      g.fillRect(w.x, w.y, w.w, w.h);
      if (big && w.n * 100 % 1 < 0.6) { g.fillStyle = INK; g.fillRect(w.x + 1 + (floor(w.n * 5000) % 3), w.y + w.h - 4, 3, 4); g.fillRect(w.x + 1 + (floor(w.n * 5000) % 3), w.y + w.h - 6, 2, 2); }
    }
  });
  F.show(paint('middle', S.middle, '#2c2156', '#221a47', '#1c163c', '#ffcf7a'), at(0.6));
  F.show(wake('wakeMiddle', S.middle.windows, ['#ffd98a', '#ff9fc0', '#9fd6ff', '#ffe9b0']), at(0.6));
  // A late train.
  F.show(F.moving('train', TOWN.w, TOWN.h, (g) => {
    g.fillStyle = '#1a1436'; g.fillRect(0, 262, TOWN.w, 3); for (let x = 10; x < TOWN.w; x += 46) g.fillRect(x, 262, 4, 70);
    const x0 = round(-180 + t * 118);
    for (let i = 0; i < 4; i++) { const x = x0 + i * 47; g.fillStyle = '#d8d3ea'; g.fillRect(x, 250, 45, 12); g.fillStyle = RESIN; g.fillRect(x, 258, 45, 2); for (let k = 0; k < 6; k++) { g.fillStyle = '#ffe08f'; g.fillRect(x + 4 + k * 7, 252, 5, 4); } }
  }), at(0.8));
  F.show(paint('front', S.front, '#191233', '#130d29', '#0e0a20', '#ffc968'), at(1));
  F.show(wake('wakeFront', S.front.windows, ['#ffd98a', '#ff8fb4', '#8fd0ff', '#ffe9b0', '#c9a4ff'], true), at(1));
  // One of them is yours.
  F.show(F.moving('yours', YOURS.w + 4, YOURS.h + 4, (g, w, h) => {
    g.fillStyle = '#0a0718'; g.fillRect(0, 0, w, h);
    g.fillStyle = mix(F.kit.desk, '#7f86e0', 0.35); g.fillRect(2, 2, w - 4, h - 4);
    g.fillStyle = '#9fd6ff'; g.fillRect(8, 5, 5, 4);
    g.fillStyle = '#241a33'; g.fillRect(4, 6, 4, 4); g.fillRect(3, 9, 6, 6);
    g.fillStyle = '#0a0718'; g.fillRect(2, 11, w - 4, 1);
  }), { ...at(1), x: YOURS.x - 2, y: YOURS.y - 2, alpha: ease(t, 2.6, 3) });
  F.show(F.moving('news', TOWN.w, TOWN.h, (g) => {
    const list = [...S.front.windows, ...S.middle.windows].filter((w) => w.n < 0.8 && floor(w.n * 9973) % 6 === 0);
    for (const w of list) { const p = (t - pings(w.n)) / 0.9; if (p > 0 && p < 1) bubble(g, round(w.x + w.w / 2), round(w.y - 6 - land(p, 0, 1) * 12), ['#ff4f7d', '#ffd23f', '#35b7ff', '#ffffff'][floor(w.n * 777) % 4], floor(w.n * 333) % 3); }
  }), { ...at(1), alpha: 1 - ease(t, 3.6, 4.1) });
  F.fade(1 - land(t, 0, 0.3));
  F.fade(ease(t, 4.6, 5), mix(F.kit.panel, INK, 0.6));
}

// --- 6. the room, and all the weeks after -------------------------------------------------------------------------------------------

/** What is on your monitor. */
function monitor(F, g, w, h, t, state) {
  const kit = state.kit ?? F.kit, box = (c, x, y, a, b) => { g.fillStyle = c; g.fillRect(x, y, a, b); };
  box('#fffaf3', 0, 0, w, h);
  box(state.lost ? '#8b8790' : kit.mod, 0, 0, w, 8);
  box('#ffffff', 3, 3, 14, 2);
  box(state.lost ? '#8b8790' : kit.mat[0], 4, 11, 30, 30);
  const week = state.week ?? 0, shot = F.cap(`lost${week}`, F.reel.caps[`lost${week}`], 0, { amb: 0.35 });
  g.globalAlpha = state.lost ? 0.6 : 1;
  g.drawImage(shot.c, 3, 10);
  g.globalAlpha = 1;
  if (state.lost) { write(g, 'Lost', 40, 13, '#8b8790'); box('#c9c1cc', 40, 30, 28, 2); box('#c9c1cc', 40, 35, 20, 2); return; }
  box('#4a4155', 38, 13, 30, 3); box('#a79fae', 38, 18, 24, 2); box('#a79fae', 38, 22, 28, 2);
  box(t % 0.8 < 0.55 ? kit.accent : mix(kit.accent, '#ffffff', 0.3), 38, 30, 30, 10);
  box('#ffffff', 43, 34, 20, 2);
}

function room(F, t) {
  const typing = 'typeA typeC typeB typeD typeA typeB typeD typeC'.split(' '), n = floor(t * 12);
  const pose = t < 1.9 ? typing[n % 8] : t < 3.1 ? (t < 2.05 ? 'look' : 'peer') : t < 3.7 ? typing[n % 8] : 'windup', go = ease(t, 0.3, 5);
  const cat = t > 3.75 ? 'wakeUp' : t > 3.55 ? 'wake' : t % 2.4 < 1.2 ? 'sleepA' : 'sleepB';
  const p = F.room({ kit: F.kit, time: 0.94, clock: 2.18, pose, t, pets: ['vac0', cat], page: (g, w, h) => monitor(F, g, w, h, t, {}) }), zoom = F.wide ? lerp(0.74, 2.05, go) : lerp(0.7, 1.72, go);
  F.show(F.plate('void', 1, 1, (g) => { g.fillStyle = mix(F.kit.panel, INK, 0.72); g.fillRect(0, 0, 1, 1); }), { zoom: 2000, flat: true, mid: true });
  F.show(dust(F, t, 'dust', '#8f9bff', 26, 3), { alpha: 0.5 });
  F.show(p, { zoom, cx: lerp(150, 170, go), cy: lerp(142, 104, go) });
  F.fade(1 - ease(t, 0, 0.45), mix(F.kit.panel, INK, 0.6));
}

const CUTS = [0, 2, 4, 6, 8, 9.5, 11, 12, 13, 14];
// What the cat does about it, and the weather.
const PETS = [['sleepA'], ['sideYou'], ['perchA'], ['sideA', 'sideB'], ['loafLook'], ['perchYou'], ['sideHappy'], ['washA', 'washB'], ['sideYou', 'sideBlink']], SKIES = ['clear', 'clouds', 'clear', 'rain', 'clear', 'rain', 'clouds', 'snow', 'clear'];
const WEEKS = [['faint', 1.55, 150, 128], ['sob', 2.0, 146, 100], ['pound', 1.5, 165, 122], ['palm', 2.2, 146, 96], ['grump', 1.7, 150, 108], ['slump', 2.1, 165, 118], ['shrug', 1.9, 146, 104], ['sad', 2.3, 146, 98], ['faint', 2.5, 165, 116]];
function weeks(F, t) {
  const beat = t / BEAT, i = max(0, CUTS.findLastIndex((c) => c <= beat && c < 14)), since = t - CUTS[i] * BEAT, kit = KITS[(i + 1) % KITS.length], [mood, zoom, cx, cy] = WEEKS[i], poses = LOSERS[mood].split(' ');
  const n = floor(since * 12) + (i === 8 ? 5 : 0), pose = mood === 'faint' ? poses[min(n, poses.length - 1)] : poses[n % poses.length], jolt = exp(-since * 9), side = i % 2 ? -1 : 1, z = (F.wide ? zoom : min(1.7, zoom * 0.8)) * (1 + since * 0.05);
  F.show(mat(F, kit, t, 0.25), {});
  F.show(F.room({ kit, time: [0.95, 0.5, 0.8, 1, 0.7, 0.9, 0.55, 1, 0.85][i], clock: (i * 3.7 + 9) % 12, pose, t, weather: SKIES[i], pets: ['vac0', PETS[i][floor(since * 4) % PETS[i].length]], page: (g, w, h) => monitor(F, g, w, h, t, { lost: true, kit, week: i }) }),
    // Far enough to the right to read LOST on the monitor, but not so far that you leave the picture.
    { zoom: z, cx: max(cx + (F.wide ? side * 58 / zoom : 0), min(243 - F.w / 2 / z, 151 + 54 / z)), cy: cy + (F.wide ? 0 : 26) - jolt * 5 });
  // The verdict, on a keycap.
  const key = F.plate(`key/${kit.name}/L`, 16, 18, (g) => g.drawImage(letterKey('L', keysOf(kit).mod), 0, 0)), at = since - 0.1, x = side * (F.wide ? 128 : 54), y = F.wide ? 4 : 98;
  if (at > 0) F.show(key, { mid: true, flat: true, x, y, zoom: (F.wide ? 5.4 : 4.2) * (1 + (1 - land(at, 0, 0.13)) * 1.5), turn: side * 0.09 * land(at, 0, 0.2), alpha: part(at, 0, 0.05) });
  const label = F.plate(`week/${i}`, 80, 17, (g) => { const w = pixelsOf(`WEEK ${i + 1}`).width; g.fillStyle = kit.panel; g.fillRect(0, 0, w + 10, 17); write(g, `Week ${i + 1}`, 5, 4, kit.alpha); });
  F.show(label, { x: F.wide ? -F.w / 2 + 12 : -F.w / 2 + 10, y: -F.h / 2 + 12, zoom: 1, cx: 0, cy: 0, corner: F.wide ? 1.5 : 1.25 });
  if (since < 0.07) F.fade(0.3, kit.alpha);
}

// --- 7. Enter ------------------------------------------------------------------------------------------------------------------------------

const REACH = [[0, 'f0'], [0.75, 'f1'], [1.05, 'f2'], [1.3, 'f1'], [1.62, 'f2'], [1.86, 'f3'], [2.12, 'f4'], [2.36, 'f5'], [2.5, 'f6'], [2.92, 'f5'], [3.05, 'f4'], [3.2, 'f3']];
function press(F, t) {
  const set = F.reel.sets.enter, { skin } = F.look, sleeve = clothes(F.kit, F.look)['hoodie:f'], frame = REACH.findLast(([at]) => at <= t)[1], hit = t - 2.5, after = hit > 0 ? exp(-hit * 1.7) : 0, near = ease(t, 0, 2.5);
  const blink = 0.86 + 0.07 * floor(sin(t * 5) * 1.5);
  const [kx, ky] = set.marks.key, shake = after * 5 * sin(hit * 70), low = round(after * 6) / 6;
  const cam = F.within(set, { zoom: (F.wide ? lerp(1.0, 1.5, near) : lerp(1.0, 1.3, near)) + after * 0.1, cx: kx + (F.wide ? 26 : 14) + shake, cy: ky - lerp(4, 22, ease(t, 0.7, 1.5)) + shake * 0.6 });
  const p = F.set('enter', { enter: 1, [frame]: 1 }, { glow: [blink * (1.55 - low * 0.3), '#c4dcff'], lamp: [0.75, '#ffc08a'], fill: [0.14 + low * 0.1, '#c6baf5'], under: [low, '#ff4fa0'] },
    { amb: [0.1, '#8c93e6'], see: F.sees(cam), colours: { skin, nail: mix(skin, '#ffe6dc', 0.6), sleeve, mat: F.kit.mod } }, `${frame}/${blink}/${low}`);
  F.show(p, cam);
  if (hit > 0.12) typed(F, 'ENTERED', { t: hit, from: 0.14, gap: 0.045, room: F.w * 0.86, most: 4, y: F.wide ? 58 : 92 });
  if (hit > 0 && hit < 0.07) F.fade(0.2, '#ffe3ef');
  F.fade(1 - ease(t, 0, 0.35));
}

// --- 8. the letter ------------------------------------------------------------------------------------------------------------------------------

function inbox(F, t) {
  const kit = F.kit, lines = 2 + [0.375, 0.75, 1.125].filter((a) => t >= a).length, won = t >= 1.875, open = t - 2.5;
  if (open < 0) {
    F.show(F.moving('mail', F.w, F.h, (g, w, h) => {
      const box = (c, x, y, a, b) => { g.fillStyle = c; g.fillRect(x, y, a, b); }, wide = min(w - 16, 300), left = round((w - wide) / 2), high = 22;
      box(INK, 0, 0, w, h);
      const top = round(h / 2 - 84);
      box('#2a2140', left - 3, top - 3, wide + 6, 172);
      box(kit.panel, left, top, wide, 18);
      write(g, 'Mail Day', left + 7, top + 5, kit.alpha);
      const rows = [...(won ? [true] : []), ...Array(lines).fill(false)].slice(0, 6);
      rows.forEach((good, i) => {
        const y = top + 22 + i * (high + 2);
        box(good ? kit.accent : '#3a3052', left + 3, y, wide - 6, high);
        const ink = good ? '#ffffff' : '#9288ad';
        box(ink, left + 10, y + 6, 13, 10); box(good ? kit.accent : '#3a3052', left + 11, y + 7, 11, 1); box(good ? kit.accent : '#3a3052', left + 13, y + 9, 7, 1); box(good ? kit.accent : '#3a3052', left + 15, y + 10, 3, 1);
        write(g, good ? 'You won' : 'You didn\'t win', left + 32, y + 7, ink);
        write(g, good ? 'now' : `${(i - (won ? 1 : 0)) + 1} wk`, left + wide - 40, y + 7, ink);
      });
      // The pointer goes over to it, not quite believing it.
      const go = ease(t, 2.0, 2.4), px = round(lerp(left + wide - 60, left + 96, go)), py = round(lerp(top + 140, top + 36, go) + sin(t * 9) * (won ? 1 : 0));
      if (won) for (let i = 0; i < 9; i++) { box(INK, px, py + i, i + 2 > 8 ? 4 : i + 2, 1); if (i && i < 8) box('#ffffff', px + 1, py + i, max(0, min(i, 6)), 1); }
    }), {});
    return;
  }
  // Then the other shoe.
  const bill = part(t, 3.75, 4.5), [x, y] = !bill ? [0, 0] : F.wide ? [-102, 0] : [0, -67], row = F.wide ? 40 : 31, big = { t, gap: 0.07, room: F.w * 0.8, most: F.wide ? 4.5 : 3.4, x };
  F.show(mat(F, kit, t), {});
  typed(F, 'YOU', { ...big, from: 2.52, y: y - row });
  typed(F, 'WON', { ...big, from: 2.76, y: y + row, part: 'alpha' });
  const paper = F.plate('bill', 118, 128, (g, w, h) => {
    g.fillStyle = '#fffdf6';
    for (let x = 0; x < w; x++) g.fillRect(x, 0, 1, h - 3 + abs((x % 6) - 3));
    const sum = (a, b, y, c = '#2b2034') => { write(g, a, 8, y, c); write(g, b, w - 8 - pixelsOf(b).width, y, c); };
    write(g, 'Invoice', w / 2, 8, RESIN, { mid: true, by: 2 });
    g.fillStyle = '#2b2034'; for (let x = 8; x < w - 8; x += 4) { g.fillRect(x, 32, 2, 1); g.fillRect(x, 74, 2, 1); }
    sum('1 keycap', '$97', 39); sum('Shipping', '$12', 56); sum('You owe', '$109', 82);
    write(g, 'Due immediately', w / 2, 106, RESIN, { mid: true });
  });
  if (bill > 0) F.show(paper, { x: F.wide ? 32 : -59, y: lerp(F.h / 2 + 10, F.wide ? -66 : 2, floor(land(t, 3.75, 4.45) * 9) / 9), zoom: F.wide ? 1.12 : 1, turn: 0.02, cx: 0, cy: 0 });
  if (open < 0.1) F.fade(0.45, kit.alpha);
}

// --- 9. the parcel -----------------------------------------------------------------------------------------------------------------------------------

const FLAPS = [[0, 'shut'], [3.0, 'o1'], [3.1, 'o2'], [3.28, 'o3'], [3.46, 'o4'], [3.64, 'open']];
/** Light fanning out from a point, turning slowly. */
const rays = (F, t, id, w, h, x0, y0, colour, reach) => {
  const c = whole(colour);
  return F.pixels(id, w, h, (x, y) => {
    const dx = x - x0, dy = y - y0, d = hypot(dx, dy);
    if (d > reach) return 0;
    const a = atan2(dy, dx);
    return dither((1 - d / reach) * (0.42 + 0.34 * sin(a * 9 + t * 0.7) + 0.2 * sin(a * 5 - t * 0.5)), x, y) ? c : 0;
  });
};

function parcel(F, t) {
  const set = F.reel.sets.parcel, frame = FLAPS.findLast(([at]) => at <= t)[1], morning = land(t, 0.1, 1.3), inside = round(ease(t, 3.0, 4.3) * 6) / 6, [mx, my] = set.marks.mouth, up = ease(t, 3.85, 7.3);
  const cam = F.within(set, { zoom: (F.wide ? 1.05 : 0.95) + ease(t, 0, 3) * 0.12 + up * 0.22, cx: mx - 2, cy: lerp(lerp(my + 74, my + 34, ease(t, 0.8, 2.9)), my - (F.wide ? 50 : 34), ease(t, 3.4, 6.4)) }), dawn = round(morning * 7) / 7;
  const lights = { sun: [0.78 * dawn * (1 - inside * 0.45), '#ffd48a'], fill: [0.1 * dawn, '#c6baf5'], inside: [inside * 1.15, '#ff7fae'] }, how = { amb: [0.05 + dawn * 0.03, '#b9a9ee'], see: F.sees(cam) }, key = `${frame}/${dawn}/${inside}`, use = { parcel: 1, [frame]: 1 };
  const p = F.set('parcel', use, lights, how, key);
  F.show(p, cam);
  if (inside > 0) F.show(rays(F, t, 'rays', 300, 260, 150, 190, '#ffb3cf', 190), { ...cam, x: mx - 150, y: my - 200, alpha: 0.3 * inside, blend: 'screen' });
  if (up > 0) {
    // It comes up out of the tissue paper and clear of the box, and towards you.
    const size = lerp(0.52, F.wide ? 0.92 : 0.86, up), y = lerp(my + 34, my - 62, up), a = lerp(-1.4, 0.6, up);
    F.show(F.cap('rise', F.reel.caps.hero, floor(up * 33), { light: [sin(a) * 0.8, 0.7, 0.6, 0.35 + up * 0.8, '#ffe2c4'], rim: [0.2, -0.75, -0.2, 0.9, '#ff9fc4'], amb: 0.18, tint: '#ffc4da' }), { ...cam, x: mx, y, size, mid: true });
    F.show(F.front('parcel', use, lights, how, key), cam);
    F.show(F.moving('sparks', 300, 260, (g) => {
      for (let i = 0; i < 34; i++) { const p2 = (t * (0.3 + hash(i, 1, 4, 2) * 0.3) + hash(i, 2, 4, 2)) % 1, x = 150 + (hash(i, 3, 4, 2) - 0.5) * 150 * (0.4 + p2), y2 = 200 - p2 * 170; g.fillStyle = i % 3 ? '#ffc4da' : '#fff1d0'; g.globalAlpha = 1 - p2; g.fillRect(round(x), round(y2), 1 + (i % 5 === 0), 1 + (i % 5 === 0)); }
      g.globalAlpha = 1;
    }), { ...cam, x: mx - 150, y: my - 200, alpha: inside });
  }
  F.fade(1 - ease(t, 0, 0.6));
}

// --- 10. the switch --------------------------------------------------------------------------------------------------------------------------------------

const LIT = [0, 0, 0, 0], RING = ['#ff4fa0', '#ffd23f', '#35b7ff', '#7dffb0', '#ff4fa0'].map(rgb);
function seat(F, t) {
  const set = F.reel.sets.esc, [sx, sy] = set.marks.seat, down = t >= 5, since = t - 5, thump = down ? exp(-since * 5) : 0;
  const lift = down ? 0 : t < 4.72 ? lerp(205, 21, land(t, 0.2, 4.4)) + sin(t * 2.4) * 1.6 : 21 * (1 - part(t, 4.72, 5) ** 2.4), lights = { lamp: [0.72, '#ffd9b0'], rim: [0.6, '#8fb0ff'], fill: [0.08, '#c6baf5'] };
  // Light runs out from Esc under the other keys, once on every beat.
  const pulse = floor(since * 12), wave = down ? (u, under, edge) => {
    if (!under) return null;
    let v = 0, tone = 0;
    for (let k = 0; k < 4; k++) { const r = (since - k * BEAT) * 210; if (r < 0) break; const d = abs(u - r); if (d < 34) { const q = (1 - d / 34) * (1 - r / 420); if (q > v) { v = q; tone = k; } } }
    v = max(v, 0.2 * min(1, since * 2) * (u < since * 210 ? 1 : 0));
    const c = RING[(tone + floor(u / 90)) % RING.length];
    LIT[0] = v * under * 1.35 * (edge < 100 ? 0.6 : 1); LIT[1] = c[0]; LIT[2] = c[1]; LIT[3] = c[2];
    return LIT;
  } : undefined;
  const shake = thump * 6, zoom = (F.wide ? lerp(1.0, 1.5, ease(t, 0, 4.9)) : lerp(1.0, 1.24, ease(t, 0, 4.9))) - (down ? ease(since, 0.2, 2.5) * (F.wide ? 0.42 : 0.2) : 0) + thump * 0.08;
  const cam = F.within(set, { zoom, cx: sx + (F.wide ? 26 : 10) + sin(since * 60) * shake, cy: sy - lerp(46, 8, ease(t, 0.5, 4.4)) + cos(since * 54) * shake });
  const use = down ? { esc: 1, seated: 1 } : { esc: 1 }, p = F.set('esc', use, lights, { amb: [0.05, '#8c93e6'], colours: { mat: F.kit.mod }, wave, see: down ? F.sees(cam) : undefined }, down ? `s${pulse}` : 'bare');
  F.show(p, cam);
  if (!down) {
    // Its shadow closes in on the switch.
    F.show(F.plate('shadow', 150, 110, (g, w, h) => { const image = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (dither(1.15 * (1 - hypot((x - w / 2) / (w / 2), (y - h / 2) / (h / 2))), x, y)) image.data[(y * w + x) * 4 + 3] = 255; g.putImageData(image, 0, 0); }), { ...cam, x: sx - 70, y: sy - 58, alpha: 0.6 * (1 - lift / 205) });
    const f = set.frames.cap;
    F.show(F.set('cap', { cap: 1 }, lights, { amb: [0.07, '#8c93e6'], alone: true }, 'cap'), { ...cam, x: f.x, y: f.y - lift });
    // The row in front hides the foot of a seated cap. In each column, it still does from there down.
    const tops = F.once('tops', () => {
      const on = set.frames.seated, top = new Int16Array(f.w).fill(set.h), cap = new Set(f.mat.filter(Boolean));
      for (let x = 0; x < f.w; x++) for (let y = 0; y < f.h; y++) { const X = f.x + x - on.x, Y = f.y + y - on.y, there = X >= 0 && Y >= 0 && X < on.w && Y < on.h ? on.mat[Y * on.w + X] : 0; if (f.mat[y * f.w + x] && !cap.has(there) && y > f.h * 0.4) { top[x] = f.y + y; break; } }
      return top;
    });
    F.show(F.plate('row', f.w, set.h - f.y, (g) => { for (let x = 0; x < f.w; x++) if (tops[x] < set.h) g.drawImage(p.c, f.x + x, tops[x], 1, set.h - tops[x], x, tops[x] - f.y, 1, set.h - tops[x]); }), { ...cam, x: f.x, y: f.y });
  }
  F.fade(1 - ease(t, 0, 0.5));
  if (down && since < 0.09) F.fade(0.4, '#ffe3ef');
}

// --- 11. the meetup -----------------------------------------------------------------------------------------------------------------------------------------------

const PLACES = [[0, 0], [0, 1], [0, 2], [0, 3], [2, 2.5], [3, 1.75], [3, 2.75], [3, 3.75], [4, 14], [5, 13], [5, 14], [5, 15]];
const OTHERS = ['laser', 'botanical'];
/** How high each row of people stands, how far up and left of that their picture goes, and where the table starts. Their shoes are behind it, or somebody would float. */
export const HALL = { rows: [66, 88, 114], from: [16, 13], table: 203 };
const ACTS = [['cheer', 'smile'], ['cheer', 'photo'], ['wow', 'cheer'], ['clap', 'cheer'], ['point', 'wow'], ['clap', 'smile'], ['photo', 'point']];

function meetup(F, t) {
  const set = F.reel.sets.hall, wild = t > 1.6, zoomed = land(t, 0, 2.1), base = 208, sweep = floor(t * 6) / 6;
  const bx = 280 - BOARD.w / 2, zoom = lerp(F.wide ? 3.2 : 2.4, F.wide ? 0.82 : 0.75, zoomed) + ease(t, 2.4, 7.5) * (F.wide ? 0.06 : 0.03);
  // Your Esc key is in the picture all the way out.
  const cam = { zoom, cx: min(lerp(F.wide ? 200 : 176, 280, zoomed), bx - 4 + F.w / 2 / zoom), cy: lerp(base + 34, F.wide ? 199 : 190, zoomed) };
  const hot = ['#ff4fa0', '#ffc42b', '#35b7ff', '#a76bff'], beat = floor(t / BEAT), jump = 0.6 + 0.5 * exp(-(t - beat * BEAT) * 5);
  const seen = F.once('seen', () => ({ key: null })), page = F.moving('stage', 96, 58, (g, w, h) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { g.fillStyle = floor((atan2(y - 30, x - 48) / PI) * 9 + t * 1.2) % 2 === 0 ? F.kit.mat[1] : F.kit.mat[2]; g.fillRect(x, y, 1, 1); }
    g.imageSmoothingEnabled = false;
    const up = F.reel.caps[`reveal${floor(t / BEAT / 2) % 4}`];                 // everyone's favourites go by on the big screen
    g.drawImage(F.cap('stagecap', up, floor((0.7 + 0.29 * sin(t * 2.4)) * up.views.length), { amb: 0.35 }).c, 16, -6, 66, 66);
    seen.data = g.getImageData(0, 0, 96, 58).data;
  }, floor(t * 6));
    F.show(F.set('hall', { hall: 1 }, { left: [round(jump * 6) / 6, hot[beat % 4]], right: [round(jump * 6) / 6, hot[(beat + 2) % 4]], wash: [0.1, '#c6baf5'], screen: [0.5, '#ff9fc8'] },
    { amb: [0.05, '#8c93e6'], live: { screen: (u, v) => { const k = (min(57, floor((v / 256) * 58)) * 96 + min(95, floor((u / 256) * 96))) * 4; return [seen.data[k], seen.data[k + 1], seen.data[k + 2]]; } }, see: F.sees({ ...cam, cy: min(cam.cy, base - F.h / 2 / cam.zoom) }, -70, -84, 1.25) }, `${sweep}/${beat}/${round(jump * 6)}`), { ...cam, x: -70, y: -84, size: 1.25 });
  // Searchlights.
  F.show(F.moving('beams', 560, 260, (g, w, h) => {
    const image = F.once('beams/image', () => g.createImageData(w, h)), to = new Uint32Array(image.data.buffer);
    to.fill(0);
    [[92, -4], [190, -8], [372, -8], [468, -4]].forEach(([x0, y0], i) => {
      const lean = sin(t * 1.5 + i * 1.7) * 0.75 + (x0 < 280 ? 0.35 : -0.35), c = whole(hot[(i + beat) % 4]);
      for (let y = 10; y < h; y++) { const d = y - y0, mid = x0 + lean * d, half = 5 + d * 0.13; for (let x = max(0, floor(mid - half)); x < min(w, mid + half); x++) if (dither(0.62 * (1 - abs(x - mid) / half) * (1 - y / 340), x, y)) to[y * w + x] = c; }
    });
    g.putImageData(image, 0, 0);
  }), { ...cam, alpha: 0.42, blend: 'screen' });
  // Three rows of people, the front one brightest.
  F.once('people', () => { const folk = cast(F.kit, 'film', 28); return [0, 1, 2].map((row) => Array.from({ length: [11, 9, 8][row] }, (_, i) => { const n = [11, 9, 8][row], r = (k) => hash(i, k, row, 12); return { row, x: lerp(6, 462, (i + (r(1) - 0.5) * 0.3) / (n - 1)), y: HALL.rows[row] + r(2) * 7, who: folk.pop(), beat: r(6) * 6, acts: ACTS[floor(r(7) * ACTS.length * 0.999)] }; })); })
    .forEach((people, row) => people.forEach((p, i) => {
      // Everybody has two or three ways to be impressed, and changes between them.
      const turn = floor((t + p.beat) / 1.3), act = !wild ? (sin(t + p.beat) > -0.3 ? 'watch' : 'aside') : p.acts[turn % p.acts.length], mood = act === 'clap' ? (floor(t * 7 + p.beat) % 2 ? 'clapA' : 'clapB') : act;
      const hop = act === 'cheer' ? max(0, sin(t * (PI / BEAT) + p.beat * 0.5)) * 6 : wild ? max(0, sin(t * (PI / BEAT) + p.beat * 0.5)) * 2 : sin(t * 1.6 + p.beat) > 0.4 ? 1 : 0;
      const one = F.person(p.who, mood, [0.4, 0.65, 1][row]), x = p.x - HALL.from[0], y = p.y - HALL.from[1] - hop;
      F.show(one, { ...cam, x: x + one.left, y: y + one.top });
      // Now and then somebody takes a picture.
      const click = (t + p.beat) % 1.3;
      if (act === 'photo' && click > 0.4 && click < 0.5) F.show(F.plate('flash', 9, 9, (g) => { g.fillStyle = '#ffffff'; g.fillRect(4, 0, 1, 9); g.fillRect(0, 4, 9, 1); g.fillRect(3, 2, 3, 5); g.fillRect(2, 3, 5, 3); }), { ...cam, x: x + 47, y: y + 48, mid: true });       // the phone is there in their picture
    }));
  // The one who asks.
  if (t > 2.6) F.show(F.plate('ask', 54, 40, (g) => {
    for (const [c, i] of [[INK, 0], ['#ffffff', 2]]) { g.fillStyle = c; g.fillRect(i + 2, i, 50 - i * 2, 30 - i * 2); g.fillRect(i, i + 2, 54 - i * 2, 26 - i * 2); g.fillRect(24 + i, 28 - i, 10 - i * 2, 8); }
    g.drawImage(F.cap('asked', F.reel.caps.seated0, 0, { amb: 0.36 }).c, 6, 3, 24, 24);
    write(g, '?', 34, 7, RESIN, { by: 2 });
  }), { ...cam, x: 334, y: 100 + sin(t * 4) * 1.5, size: 1.25 * pop(t, 2.6, 0.3), mid: true });
  F.show(F.plate('table', 640, 130, (g, w) => { g.fillStyle = '#17112b'; g.fillRect(0, 0, w, 130); g.fillStyle = '#4b3a78'; g.fillRect(0, 0, w, 2); g.fillStyle = '#2a2050'; g.fillRect(0, 2, w, 5); }), { ...cam, x: -40, y: HALL.table });
  const board = F.plate('board', BOARD.w * 2, BOARD.h * 2, (g) => g.drawImage(setBoard(KEYSETS[STARTER], { unit: 2 }), 0, 0));
  // Everybody has brought one.
  OTHERS.forEach((id, i) => F.show(F.plate(`board/${id}`, BOARD.w * 2, BOARD.h * 2, (g) => g.drawImage(setBoard(KEYSETS[id], { unit: 2 }), 0, 0)), { ...cam, x: bx + (i % 2 ? 1 : -1) * 286, y: base + 7, size: 0.5 }));
  F.show(F.plate('under', BOARD.w + 16, 14, (g, w) => { g.fillStyle = '#000000'; g.fillRect(3, 0, w - 6, 14); }), { ...cam, x: bx - 8, y: base + BOARD.h - 6, alpha: 0.4 });
  F.show(board, { ...cam, x: bx, y: base, size: 0.5 });
  PLACES.forEach(([row, column], i) => {
    const at = i === 0 ? 1 : pop(t, 0.35 + i * 0.16, 0.24);
    if (at > 0) F.show(F.cap(`seated${i}`, F.reel.caps[`seated${i}`], 0, { amb: 0.36 }), { ...cam, x: bx + 6 + (column + 0.5) * 16, y: base + 6 + (row + 0.5) * 17 - (1 - min(1, at)) * 14, size: 0.5 * at, mid: true });
  });
  if (wild) F.show(F.moving('confetti', F.w, F.h, (g, w, h) => {
    for (let i = 0; i < 110; i++) {
      const since = t - 1.7 - hash(i, 1, 8, 3) * 3.4;
      if (since < 0) continue;
      const x = hash(i, 2, 8, 3) * w + sin(since * 2.4 + i) * 12, y = -10 + since * (44 + hash(i, 3, 8, 3) * 46);
      if (y > h) continue;
      g.fillStyle = hot[i % 4];
      g.fillRect(round(x), round(y), sin(since * 9 + i) > 0 ? 3 : 1, 2);
    }
  }), {});
}

// --- 12. everything there is to want -----------------------------------------------------------------------------------------------------------------------------------

/** Break a name into rows that fit, and say how big its letters can be. */
function rowsOf(name, room, most) {
  const words = name.toUpperCase().split(' '), wide = (s) => pixelsOf(s).width;
  for (let by = most; by > 1; by -= 1) {
    const rows = [''];
    for (const w of words) { const next = rows.at(-1) ? `${rows.at(-1)} ${w}` : w; if (rows.at(-1) && wide(next) * by > room) rows.push(w); else rows[rows.length - 1] = next; }
    if (rows.every((r) => wide(r) * by <= room) && rows.length < 4 && rows.length * 11 * by <= 108) return { rows, by };
  }
  return { rows: [name.toUpperCase()], by: 1 };
}

function parade(F, t) {
  const i = min(11, floor(t / BEAT)), since = t - i * BEAT, kit = KITS[(i * 3 + 1) % KITS.length], cap = F.reel.caps[`parade${i}`], s = SCULPTS[cap.id], side = i % 2 ? 1 : -1, in_ = pop(since, 0, 0.2);
  F.show(mat(F, kit, t), {});
  const x = F.wide ? side * 108 : 0, y = F.wide ? 9 : -50, zoom = (F.wide ? 1.24 : 1.06) * lerp(0.55, 1, in_) * (1 + since * 0.06), shot = F.cap(`p${i}`, cap, 0, { light: [-0.5, 0.62, 0.6, 1.1, '#ffffff'], amb: 0.32, rim: [0.8, 0.4, -0.3, 0.6, kit.desk] });
  F.show(shot, { mid: true, x: x + 7, y: y + 8, zoom, alpha: 0.32, dark: true });
  F.show(shot, { mid: true, x, y, zoom, turn: (1 - min(1, in_)) * side * 0.35 });
  const w = F.wide ? 220 : F.w - 16, words = F.plate(`name/${i}`, w, 130, (g) => {
    const { rows, by } = rowsOf(s.name, w - 4, F.wide ? 4 : 3), high = 11 * by, top = round(65 - (rows.length * high + 18) / 2), mid = !F.wide, at = (text, k) => (mid || side > 0 ? round(mid ? (w - pixelsOf(text).width * k) / 2 : 2) : round(w - pixelsOf(text).width * k - 4));
    rows.forEach((r, j) => write(g, r, at(r, by), top + j * high, '#ffffff', { by, shadow: kit.panel }));
    const who = s.maker.toUpperCase(), a = at(who, 1), q = top + rows.length * high + 5;
    g.fillStyle = kit.panel; g.fillRect(a - 4, q - 4, pixelsOf(who).width + 8, 17);
    write(g, who, a, q, kit.alpha);
  });
  F.show(words, { mid: true, x: F.wide ? -side * 112 - (1 - land(since, 0.02, 0.16)) * side * 60 : 0, y: F.wide ? 0 : 86, zoom: 1 });
  if (since < 0.06) F.fade(0.35, kit.alpha);
}

// --- 13. the next one -------------------------------------------------------------------------------------------------------------------------------------------------------------

function grail(F, t) {
  const set = F.reel.sets.grail, on = t < 1.25 || (t > 1.33 && t < 1.42) ? 0 : 1, off = t >= 7.5 ? 0 : 1, [sx, sy] = set.marks.seat, go = ease(t, 1.4, 7.5);
  if (!on || !off) { F.fade(1); return; }
  const lights = { spot: [on * 1.1, '#fff1d0'], back: [on * 0.3, '#ff4fa0'], fill: [on * 0.045, '#8c93e6'] }, how = { amb: [0.03, '#8c93e6'] }, p = F.set('grail', { grail: 1 }, lights, how, on);
  const cam = F.within(p, { zoom: (F.wide ? lerp(0.98, 1.75, go) : lerp(0.92, 1.5, go)), cx: sx, cy: lerp(sy - 12, sy - 40, go) });
  F.show(p, cam);
  const pale = whole('#fff0cd');
  F.show(F.pixels('cone', set.w, set.h, (x, y) => { const d = abs(x - sx + (sy - y) * 0.03) / (26 + y * 0.34); return y < sy + 26 && d < 1 && dither(0.72 * (1 - d) * (1 - y / 420), x, y) ? pale : 0; }, 'cone'), { ...cam, alpha: 0.17 * on, blend: 'screen' });
  F.show(F.cap('owl', F.reel.caps.owl, floor(14 + 4.5 * sin(t * 0.62 - 1.9)), { light: [-0.12, 0.86, 0.5, on * 1.2, '#fff1d0'], rim: [0.75, 0.5, -0.35, 0.7, '#ff6fb0'], amb: 0.07 }), { ...cam, x: sx, y: sy - 41, size: 0.86, mid: true });
  F.show(F.front('grail', { grail: 1 }, lights, how, on), cam);
  // Light slides over the glass as you get closer.
  F.show(F.moving('glass', 170, 190, (g, w, h) => { const o = round(t * 14) % 260; g.fillStyle = '#ffffff'; for (const [d, k] of [[0, 9], [15, 3]]) for (let y = 0; y < h; y++) { const x = o - 60 + d + round((h - y) * 0.45); for (let a = 0; a < k; a++) if (x + a > 3 && x + a < w - 3 && ((x + a + y) & 1) === 0) g.fillRect(x + a, y, 1, 1); } }), { ...cam, x: sx - 80, y: sy - 152, alpha: 0.12 });
  F.show(dust(F, t, 'dust', '#ffe9c4', 30, 3), { alpha: 0.5 });
  // Somebody is already looking at it.
  const you = F.person({ id: 'you', look: dressed(F.look) }, 'watch', 0.12), stand = { x: F.wide ? lerp(-190, -226, go) : lerp(-147, -158, go), y: lerp(F.wide ? -34 : 28, F.wide ? -20 : 44, go), zoom: F.wide ? 2.1 : 1.7, cx: 0, cy: 0 };
  F.show(F.outline('rim', you, '#8a3560'), { ...stand, x: stand.x / stand.zoom + 0.8, y: stand.y / stand.zoom - 0.6 });
  F.show(F.outline('shape', you, '#07040d'), { ...stand, x: stand.x / stand.zoom, y: stand.y / stand.zoom });
}

const black = (F) => F.fade(1);

/** The shots in order. Times are in beats. `warm` is when to look in on a shot beforehand, so that its art is ready. */
export const SHOTS = [
  { id: 'bench', from: 0, to: 12, draw: bench, warm: [0, 2.6] },
  { id: 'pour', from: 12, to: 20, draw: pour },
  { id: 'reveal', from: 20, to: 28, draw: reveal },
  { id: 'post', from: 28, to: 32, draw: post },
  { id: 'town', from: 32, to: 40, draw: town },
  { id: 'room', from: 40, to: 48, draw: room },
  { id: 'press', from: 48, to: 54, draw: press, warm: [0, 5] },
  { id: 'weeks', from: 54, to: 68, draw: weeks, warm: [...CUTS.slice(1, 9).map((c) => c + 0.3), 0] },
  { id: 'inbox', from: 68, to: 76, draw: inbox, warm: [5, 7.4, 0] },
  { id: 'parcel', from: 76, to: 88, draw: parcel, warm: [7, 0] },
  { id: 'seat', from: 88, to: 100, draw: seat, warm: [8, 0] },
  { id: 'meetup', from: 100, to: 112, draw: meetup, warm: [5, 7, 9, 11, 0] },
  { id: 'parade', from: 112, to: 124, draw: parade, warm: [11.5, 10.5, 9.5, 8.5, 7.5, 6.5, 5.5, 4.5, 3.5, 2.5, 1.5, 0] },
  { id: 'grail', from: 124, to: 136, draw: grail, warm: [3] },
  { id: 'black', from: 136, to: 137.6, draw: black },
];

export const LENGTH = SHOTS.at(-1).to * BEAT;      // in seconds
