// Colours the baked room (see tools/room.mjs). Nothing here touches the page,
// so the same code can draw previews from the command line.

import { mix, ramp } from '../render/color.js';
import { LOOKS, clothes } from './looks.js';
import { hash } from '../render/noise.js';

const { min, max, round, floor } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export { LOOKS, mix };

/** Split room.bin into its header and planes. */
export function unpack(buffer) {
  const size = new DataView(buffer).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)));
  let at = 4 + size;
  const take = (n) => {
    const dark = new Uint8Array(n), all = { sun: dark, lamp: dark, glow: dark, u: dark, v: dark };   // for files that leave these out
    for (const p of head.planes) { all[p] = new Uint8Array(buffer, at, n); at += n; }
    return all;
  };
  const room = { x: 0, y: 0, w: head.w, h: head.h, ...take(head.w * head.h) };
  const sprites = Object.fromEntries(head.sprites.map((s) => [s.name, { ...s, ...take(s.w * s.h) }]));
  return { ...head, room, sprites };
}

// --- what things are made of ------------------------------------------------------------

/** `look` is who it is: { skin, hair }, and what they `wear`. */
export function colours(kit, look) {
  const hoodie = kit.accent, cuff = mix(hoodie, '#1a1028', 0.22), jeans = '#47578a';
  const dim = kit.motif === 'beams';                 // the finale's desk colour is nearly black, which is too dark for walls
  return {
    floor: '#a8714b', plinth: kit.panel, wall: dim ? '#5b48a8' : mix(kit.desk, '#ffffff', 0.12), trim: '#f1e6d6', curtain: kit.mat[0],
    posterA: kit.mat[1], posterB: kit.mat[2], posterC: kit.alpha, wood: '#dda66f', metal: '#8d90a3', deskmat: kit.mat[0], matline: mix(kit.mat[1], '#ffffff', 0.15),
    case: mix(kit.panel, '#ffffff', 0.28), alpha: kit.alpha, mod: kit.mod, accent: kit.accent, plastic: '#eeeaf2', dark: '#33313f', lamp: kit.accent, bulb: '#fff3cf',
    mug: kit.alpha, coffee: '#52301f', pot: '#cf7752', leaf: '#4f9d58', rugA: kit.mod, rugB: mix(kit.alpha, kit.mod, 0.12), hoodie, 'hoodie2:c': cuff, hoodie2: jeans,      // the hips are the bottom of what was baked as a hoodie
    skin: look.skin, hair: look.hair, phones: '#f3eff7', pads: '#3c394a', stool: '#3c394a', jeans, shoe: '#f0e9e0', 'shoe:b': '#f6f2ec', white: '#f6f2ec', cat: '#f2a550', cat2: '#cf7430', nose: '#e78fa3',
    card: '#cf9f6b', tape: '#ead8ae', bookA: kit.accent, bookB: kit.mod, bookC: '#e8dfd0', ink: '#2b2034', blush: mix(look.skin, '#ee5f6f', 0.45), wire: '#4c4358', glass: '#2b2034', tear: '#7fd0ff', tongue: '#ef6f7f',
    ...(look.wear && clothes(kit, look.wear)),
  };
}

// --- light ---------------------------------------------------------------------------------

// Late afternoon, sunset, evening, small hours. Each light has a strength and a colour.
const HOURS = [
  { at: 0, amb: [0.6, '#fff1e0'], key: [0.62, '#ffffff'], sun: [1.0, '#ffd48a'], lamp: [0, '#ffd08a'], glow: [0.12, '#a5d8ff'] },
  { at: 0.38, amb: [0.52, '#ffd3c4'], key: [0.46, '#ffe2d8'], sun: [0.85, '#ff9f6b'], lamp: [0.45, '#ffcf8f'], glow: [0.3, '#a5d8ff'] },
  { at: 0.66, amb: [0.42, '#b9a9ee'], key: [0.34, '#c6baf5'], sun: [0.16, '#a9a4ff'], lamp: [1.0, '#ffc987'], glow: [0.62, '#9fd6ff'] },
  { at: 1, amb: [0.34, '#8c93e6'], key: [0.26, '#9aa3f0'], sun: [0.3, '#a8beff'], lamp: [1.15, '#ffc27a'], glow: [0.95, '#8fd0ff'] },
];
const SOURCES = ['amb', 'key', 'sun', 'lamp', 'glow'];

export function lightAt(time) {
  const i = max(0, HOURS.findLastIndex((h) => h.at <= time)), a = HOURS[i], b = HOURS[min(i + 1, HOURS.length - 1)];
  const t = b === a ? 0 : (time - a.at) / (b.at - a.at);
  return SOURCES.map((s) => ({ power: a[s][0] + (b[s][0] - a[s][0]) * t, tint: channels(mix(a[s][1], b[s][1], t)).map((c) => c / 255) }));
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);

/** Things that make their own light, or are painted on every frame. */
export const LIVE = ['screen', 'chat', 'sky', 'led', 'clock', 'fairy'];
// Signs and screens that shine by themselves, always in their own colour.
const BRIGHT = ['neonA', 'neonB', 'neonC', 'neonD', 'warm', 'cold', 'backA', 'backB', 'backC', 'backD', 'backE', 'backF'];
// Broad surfaces take a little dither. On small things it only looks like noise.
const GRAINY = ['floor', 'wall', 'rugA', 'rugB', 'wood', 'card'];

/** Colour a set of planes. Pixels of LIVE materials are left for `drawLive`. */
export function paintPlanes(p, mats, palette, light, out) {
  const tone = (m) => palette[m] ?? palette[m.split(':')[0]];         // 'mod:Shift' is coloured like the other modifiers unless the set says otherwise
  const ramps = mats.map((m) => (tone(m) ? ramp(tone(m)) : null)), n = p.w * p.h;
  const [amb, key, sun, lamp, glow] = light;
  const floorId = mats.indexOf('floor'), bulb = mats.indexOf('bulb'), grain = mats.map((m) => (GRAINY.includes(m) ? 0.24 : 0)), bright = mats.map((m) => BRIGHT.includes(m));
  for (let k = 0; k < n; k++) {
    const m = p.mat[k], r = ramps[m];
    if (!r) { out[k * 4 + 3] = 0; continue; }
    const a = amb.power * (0.35 + 0.65 * p.ao[k] / 255), b = (key.power * p.key[k]) / 255, c = (sun.power * p.sun[k]) / 255;
    const d = (lamp.power * p.lamp[k]) / 255, e = (glow.power * p.glow[k]) / 255, all = a + b + c + d + e;
    const x = p.x + (k % p.w), y = p.y + floor(k / p.w);
    let s = 0.55 + all * 3.05 + (p.edge[k] - 128) / 40 + BAYER[(y & 3) * 4 + (x & 3)] * grain[m];
    if (m === floorId) s += p.v[k] ? -1.1 : (p.u[k] / 255 - 0.5) * 0.9;
    if (m === bulb) s = lamp.power > 0.2 ? 6 : 4;
    if (bright[m]) s = 3.6 + (p.edge[k] - 128) / 60;
    const col = r[clamp(round(s), 0, 6)];
    // Tint by whichever lights reach this pixel, in steps so that areas stay flat.
    for (let i = 0; i < 3; i++) {
      const t = (a * amb.tint[i] + b * key.tint[i] + c * sun.tint[i] + d * lamp.tint[i] + e * glow.tint[i]) / all;
      out[k * 4 + i] = col[i] * (m === bulb || bright[m] ? 1 : round(t * 20) / 20);
    }
    out[k * 4 + 3] = 255;
  }
}

/** The string of lights: unlit glass by day, then the week's colours, each bulb twinkling to itself. */
export function fairyLights(kit, time) {
  const lit = clamp((time - 0.2) * 4, 0, 1), tones = [kit.accent, kit.alpha, mix(kit.mat[1], '#ffffff', 0.35), '#ffd98a'].map(channels), off = [226, 214, 206];
  return (x, t) => {
    const bulb = floor(x / 5), glow = lit * (0.72 + 0.28 * Math.sin(t * 1.7 + bulb * 2.4)), c = tones[bulb % tones.length];
    return off.map((v, i) => v * (1 - time * 0.45) * (1 - glow) + min(255, c[i] * 1.08 + 14) * glow);
  };
}

const RAINBOW = ['#ff5d73', '#ffb13d', '#ffe95c', '#4fe08c', '#45b8ff', '#a76bff'].map(channels);

/** Which pixels of some planes are live, so that each frame only touches those. */
export function findLive(p, mats) {
  const ids = LIVE.map((m) => mats.indexOf(m)), found = LIVE.map(() => []);
  for (let k = 0; k < p.w * p.h; k++) { const i = ids.indexOf(p.mat[k]); if (i >= 0) found[i].push(k); }
  return Object.fromEntries(LIVE.map((m, i) => [m, found[i]]));
}

/**
 * Fill in live pixels. `pages` gives an image ({ data, width, height }) for each
 * of screen, chat, sky and clock; the lights on the computer cycle by themselves.
 */
export function drawLive(p, live, pages, t, out) {
  const to = new Int32Array(out.buffer, out.byteOffset, out.length / 4), found = (SPOTS.has(live) ? SPOTS : SPOTS.set(live, {})).get(live);
  // Overlaps still get their dark edge, so that things stand clear of the screen.
  const put = (k, c) => { const f = p.edge[k] < 100 ? 0.45 : 1; out[k * 4] = c[0] * f; out[k * 4 + 1] = c[1] * f; out[k * 4 + 2] = c[2] * f; out[k * 4 + 3] = 255; };
  for (const m of LIVE) {
    const list = live[m], page = pages[m];
    if (!list.length) continue;
    if (m === 'led') for (const k of list) put(k, RAINBOW[floor(p.u[k] / 43 + t * 2.2) % 6]);
    else if (m === 'fairy') {
      const tones = [];                                // every bulb hangs over a few columns, which are all the same
      for (const k of list) { const x = k % p.w; put(k, (tones[x] ??= page(p.x + x, t))); }
    } else {
      // Which pixel of the page each one shows is the same every time.
      const { width: w, height: h, data } = page, from = new Int32Array(data.buffer, data.byteOffset, w * h);
      const at = (found[m] ??= Uint32Array.from(list, (k) => min(h - 1, floor((p.v[k] / 256) * h)) * w + min(w - 1, floor((p.u[k] / 256) * w))));
      for (let i = 0; i < list.length; i++) {
        const k = list[i], c = from[at[i]];
        if (p.edge[k] < 100) put(k, [c & 255, (c >> 8) & 255, (c >> 16) & 255]); else to[k] = c | 0xff000000;
      }
    }
  }
}
const SPOTS = new WeakMap();                          // for what findLive() found: where on its page each pixel is

// --- the view from the window --------------------------------------------------------------------

const SKIES = [['#6fb7ea', '#a9d6ee', '#ffe3b0'], ['#5a4fa8', '#e0708a', '#ffb56b'], ['#1f1d4f', '#3b2f78', '#8a4f8f'], ['#0c0d2b', '#15183f', '#262a5c']].map((s) => s.map(channels));

// Two rows of buildings: their seed, how far down they start, how dark and how wide they are.
const ROWS = [[1, 0.55, 0.62, 7], [2, 0.7, 0.4, 9]];
const roofOf = ([seed, base, , wide], x, h) => h * (base + 0.2 * hash(floor(x / wide), 0, 0, seed));
/** Where the buildings begin in a column of a picture of the sky `h` tall. */
export const skyline = (x, h) => min(...ROWS.map((row) => roofOf(row, x, h)));

export function paintSky(page, time) {
  const { data, width: w, height: h } = page, pos = clamp(time, 0, 1) * 2.999, i = floor(pos), f = pos - i;
  const at = (stop) => SKIES[i][stop].map((c, j) => c + (SKIES[i + 1][stop][j] - c) * f);
  const [top, middle, low] = [at(0), at(1), at(2)], night = clamp((time - 0.45) * 2.5, 0, 1);
  const orbX = w * 0.62, orbY = time < 0.5 ? h * (0.3 + time * 0.95) : h * (0.62 - (time - 0.5) * 0.9), orb = time < 0.5 ? [255, 236, 170] : [236, 238, 255];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const v = floor((y / h) * 9) / 8, a = v < 0.5 ? top : middle, b = v < 0.5 ? middle : low, g = v < 0.5 ? v * 2 : v * 2 - 1;
    let c = a.map((q, j) => q + (b[j] - q) * g);
    if (hash(x, y, 1, 3) > 0.965 && night > 0.3 && y < h * 0.7) c = [225, 230, 255];
    if (Math.hypot(x - orbX, y - orbY) < w * 0.11) c = orb;
    // The buildings' windows come on at night.
    for (const row of ROWS) {
      const [seed, , tone, wide] = row;
      if (y > roofOf(row, x, h)) {
        c = [70, 66, 112].map((q) => q * tone * (1.5 - night * 0.8));
        if (x % wide > 0 && x % 2 && floor(y) % 3 === 1 && hash(x, y, 2, seed) < 0.2 + night * 0.35 && night > 0.1) c = [255, 214, 130];
      }
    }
    const k = (y * w + x) * 4;
    data[k] = c[0]; data[k + 1] = c[1]; data[k + 2] = c[2]; data[k + 3] = 255;
  }
}

/** A clock face. */
export function paintClock(page, hours) {
  const { data, width: w } = page, c = (w - 1) / 2;
  const arms = [[(hours / 12) * Math.PI * 2, 0.5], [(hours % 1) * Math.PI * 2, 0.78]];
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
    const u = (x - c) / c, v = (c - y) / c;
    let ink = Math.hypot(u, v) > 0.82 && (Math.abs(u) < 0.12 || Math.abs(v) < 0.12);
    for (const [a, l] of arms) { const along = u * Math.sin(a) + v * Math.cos(a); if (along > -0.1 && along < l && Math.abs(u * Math.cos(a) - v * Math.sin(a)) < 0.11) ink = true; }
    const k = (y * w + x) * 4;
    [data[k], data[k + 1], data[k + 2], data[k + 3]] = ink ? [48, 38, 62, 255] : [250, 245, 235, 255];
  }
}
