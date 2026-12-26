// Models the player's room and the player, and bakes them to room.bin and you.bin:
// node tools/room.mjs. What else the player can have on their head goes in wear/.
// The people at the meetup are in tools/hall.mjs.
//
// The room is built from simple solids, like the caps. Tracing it is slow, so
// it happens here once. What is saved for each pixel is its material and how
// much of each light reaches it, not its colour. src/room/room.js colours it live,
// which is how the time of day, the keyset and the player's look can change.
// The player's positions are listed in tools/poses.mjs.
//
// x runs right along the desk, y runs back to the wall, z is up. Units are
// roughly metres.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { gunzipSync, gzipSync } from 'node:zlib';
import { GLYPHS } from '../src/ui/legend.js';
import { unpack } from '../src/room/room-paint.js';
import { COVERED, FLAT, UPRIGHT } from '../src/room/looks.js';
import { BARE } from '../src/room/wardrobe.js';
import { POSES, RESTING } from './poses.mjs';

const { min, max, abs, hypot, sin, cos, floor, sqrt, PI } = Math;

// --- camera -------------------------------------------------------------------------

const VIEWS = {
  room: { yaw: 0.6, elevation: 0.5, scale: 98, w: 300, h: 282, at: [0.0, 0.17, 0.71] },   // scale in pixels per metre, `at` in the centre
};
let C, R, U, W, H, AT, SCALE;
function look(view) {
  const ce = cos(view.elevation), se = sin(view.elevation), cy = cos(view.yaw), sy = sin(view.yaw);
  C = [sy * ce, -cy * ce, se]; R = [cy, sy, 0]; U = [-sy * se, cy * se, ce];
  ({ w: W, h: H, at: AT, scale: SCALE } = view);
}
look(VIEWS.room);

export const project = (x, y, z) => [
  W / 2 + ((x - AT[0]) * R[0] + (y - AT[1]) * R[1]) * SCALE,
  H / 2 - ((x - AT[0]) * U[0] + (y - AT[1]) * U[1] + (z - AT[2]) * U[2]) * SCALE,
];

// --- solids ----------------------------------------------------------------------------

const MATS = ['none', 'floor', 'plinth', 'wall', 'trim', 'sky', 'curtain', 'posterA', 'posterB', 'posterC', 'wood', 'metal', 'deskmat', 'matline', 'case', 'alpha', 'mod', 'accent',
  'plastic', 'dark', 'screen', 'chat', 'led', 'lamp', 'bulb', 'mug', 'coffee', 'pot', 'leaf', 'rugA', 'rugB', 'hoodie', 'hoodie2', 'skin', 'hair', 'phones', 'pads', 'jeans', 'shoe', 'white',
  'cat', 'cat2', 'nose', 'card', 'tape', 'clock', 'bookA', 'bookB', 'bookC', 'ink', 'blush', 'wire', 'fairy', 'glass',
  // The keys on the desk: their part of the set, then what they do. Some sets give each its own colour.
  'accent:Esc', 'accent:Enter', ...['Backspace', 'Tab', 'Caps Lock', 'Shift', 'Control', 'Code', 'Alt', 'plate', 'Right Shift', 'Right Alt', 'Right Code', 'Right Fn', 'Right Control'].map((key) => `mod:${key}`), 'alpha:\\', 'alpha:Space',
  'tear', 'tongue',
  // What the player wears, in zones that src/room/looks.js colours. A shirt's body has a print (p, and q in the middle of it), stripes
  // round it (h) and up it (v). Then its neck, upper arms and forearms. Legs have thighs, shins and ankles, stripes, and a line down the side.
  ...['h', 'v', 'hv', 'p', 'ph', 'pv', 'phv', 'q', 'qh', 'qv', 'qhv', 'n', 'a', 'ah', 'f', 'fh'].map((zone) => `hoodie:${zone}`), 'hoodie2:c',
  ...['t', 's', 'k'].flatMap((part) => ['', 'h', 'l', 'hl'].map((zone) => `jeans:${part}${zone}`)), 'shoe:t', 'shoe:b',
  ...['beanie', 'cap', 'cats', 'bucket', 'glasses', 'shades', 'bow', 'keycap'].map((hat) => `hat:${hat}`), ...['beanie', 'cats', 'bucket', 'shades', 'bow', 'keycap'].map((hat) => `hat2:${hat}`),
  // Add new ones at the end, so that the numbers in room.bin, you.bin and life.bin still mean the same. Newer hats share three colours.
  'hat', 'hat2', 'hat3', 'specs', 'specs2', 'beard', 'skirt', 'skirt:h', 'skirt:v', 'skirt:hv', 'front', 'front2', 'bib', 'bib2', 'stool'];

// Somebody is baked bare-headed, and everything they can have on is a layer of its own that src/room/wardrobe.js puts over that. So any
// hair goes with any hat, and one more of either is one more layer. src/room/looks.js lists the same ones by name.
/** What there is for the head. FLAT ones cover the top of it, where hair would poke through. */
const HEADS = ['phones', 'cats', 'beanie', 'cap', 'backcap', 'bucket', 'beret', 'sunvisor', 'sweatband', 'bandana', 'propeller', 'earmuffs', 'bow', 'flowers', 'crown', 'bunny', 'frog', 'mushroom', 'wizard', 'santa', 'keycap', 'headscarf', 'turban'];
/** Hair. UPRIGHT ones stand up from the head, so they have another layer for under a flat hat. */
const HAIR = ['short', 'buzz', 'shaved', 'quiff', 'curly', 'afro', 'mohawk', 'bob', 'long', 'locs', 'ponytail', 'bun', 'buns', 'braids'];
const SPECS = ['glasses', 'square', 'shades', 'wrap', 'hearts', 'patch', 'loupe'], BEARDS = ['stubble', 'moustache', 'goatee', 'beard'];
/** What goes over a shirt or trousers. */
const CLOTHES = { zip: { front: 'zip' }, open: { front: 'open' }, lapel: { front: 'lapel' }, apron: { front: 'apron' }, bib: { bib: true }, skirt: { skirt: 'short' }, longskirt: { skirt: 'long' } };
/** Every layer, by name, as what it adds to a pose. */
const LAYERS = {
  ...Object.fromEntries(HEADS.map((style) => [style, { style, ...(COVERED.includes(style) && { hair: 'shaved' }) }])),
  ...Object.fromEntries(HAIR.flatMap((hair) => [[hair, { hair, under: false }], ...(UPRIGHT.includes(hair) && hair !== 'short' ? [[`${hair}-under`, { hair, under: true }]] : [])])),
  ...Object.fromEntries(SPECS.map((specs) => [specs, { specs }])), ...Object.fromEntries(BEARDS.map((beard) => [beard, { beard }])), ...CLOTHES,
};
/** Somebody with nothing on their head, whose hair is cut close to the top of it. What the layers are measured from. */
const PLAIN = { style: 'bare', hair: 'short', under: true };
/** Is a material part of the player? */
const YOURS = ['hoodie', 'hoodie2', 'skin', 'hair', 'phones', 'pads', 'jeans', 'shoe', 'blush', 'hat', 'hat2', 'hat3', 'specs', 'specs2', 'beard', 'skirt', 'front', 'front2', 'bib', 'bib2', 'stool'], isYours = MATS.map((m) => YOURS.includes(m.split(':')[0]));
const M = Object.fromEntries(MATS.map((m, i) => [m, i]));

// The keyboard's outer keys, from the row nearest you.
const LEFT = ['mod:Control', 'mod:Shift', 'mod:Caps Lock', 'mod:Tab', 'accent:Esc'], RIGHT = [0, 'mod:Right Shift', 'accent:Enter', 'alpha:\\', 'mod:Backspace'];
const BOTTOM = { 1: 'mod:Code', 2: 'mod:Alt', 3: 'mod:Alt', 10: 'mod:Right Alt', 11: 'mod:Right Code', 12: 'mod:Right Fn', 13: 'mod:Right Control' };

let D = 0, HIT = 0;
const add = (d, m) => { if (d < D) { D = d; HIT = m; } };
const len = (x, y, z) => sqrt(x * x + y * y + z * z);
const ball = (x, y, z, r) => len(x, y, z) - r;
const egg = (x, y, z, a, b, c) => { const k = len(x / a, y / b, z / c); return (k * (k - 1)) / (len(x / (a * a), y / (b * b), z / (c * c)) || 1); };
const box = (x, y, z, a, b, c, r = 0) => {
  const qx = abs(x) - a + r, qy = abs(y) - b + r, qz = abs(z) - c + r;
  return len(max(qx, 0), max(qy, 0), max(qz, 0)) + min(max(qx, qy, qz), 0) - r;
};
const post = (x, y, z, r, h, k = 0) => { const a = hypot(x, y) - r + k, b = abs(z) - h + k; return min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - k; };
const limb = (x, y, z, a, b, r1, r2 = r1) => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = max(0, min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)));
  return len(px - bx * t, py - by * t, pz - bz * t) - (r1 + (r2 - r1) * t);
};
const spin = (x, y, a) => { const c = cos(a), s = sin(a); return [x * c + y * s, y * c - x * s]; };
const meld = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; };

// --- the room ----------------------------------------------------------------------------

const X = 1.2, FRONT = -0.62, BACK = 0.95, TALL = 1.62;
const MIDY = (FRONT + BACK) / 2, DEEP = (BACK - FRONT) / 2;
const WIN = { y: 0.16, z: 1.03, w: 0.3, h: 0.33 };
const DESK = 0.6;                                   // height of the desk top
const SCREEN = { x: 0.3, y: 0.76, z: 0.985, w: 0.45, h: 0.255 };
const CHAT = { x: -0.53, y: 0.73, z: 1.0, w: 0.135, h: 0.235, turn: -0.34 };
const CLOCK = { y: -0.46, z: 1.2 };
const SHELVES = [1.36];
const SEAT = [-0.1, 0.1];
const MUG = [0.64, 0.47];

// Each group has a box around it. Groups further away than the nearest thing found so far are skipped.
const group = (x0, y0, z0, x1, y1, z1, draw) => ({ c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h: [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2], draw });

const SHELL = [
  group(-X - 0.1, FRONT - 0.02, -0.2, X + 0.02, BACK + 0.1, 0.02, (x, y, z) => {
    add(box(x + 0.03, y - MIDY - 0.03, z + 0.09, X + 0.03, DEEP + 0.03, 0.09, 0.012), z > -0.012 ? M.floor : M.plinth);
  }),
  group(-X - 0.1, BACK - 0.04, 0, X + 0.02, BACK + 0.1, TALL + 0.02, (x, y, z) => {
    add(box(x + 0.03, y - BACK - 0.03, z - TALL / 2, X + 0.03, 0.03, TALL / 2), z > TALL - 0.01 || y > BACK + 0.01 || x > X - 0.006 ? M.plinth : M.wall);
    add(box(x, y - BACK + 0.008, z - 0.045, X, 0.012, 0.045, 0.004), M.trim);
  }),
  group(-X - 0.1, FRONT - 0.02, 0, -X + 0.06, BACK + 0.02, TALL + 0.02, (x, y, z) => {
    const hole = max(abs(y - WIN.y) - WIN.w, abs(z - WIN.z) - WIN.h);
    add(max(box(x + X + 0.03, y - MIDY, z - TALL / 2, 0.03, DEEP, TALL / 2), -hole), z > TALL - 0.01 || y < FRONT + 0.006 ? M.plinth : M.wall);
    add(box(x + X - 0.008, y - MIDY, z - 0.045, 0.012, DEEP, 0.045, 0.004), M.trim);
  }),
];

const pane = (x, y, z) => add(box(x + X + 0.045, y - WIN.y, z - WIN.z, 0.004, WIN.w, WIN.h), M.sky);

/** Window frame, sill and curtains. `air` is how far a draught blows the curtains in, and `ripple` moves their folds along. */
const casement = (air = 0, ripple = 0) => group(-X - 0.05, WIN.y - 0.5, 0.55, -X + 0.1 + air, WIN.y + 0.5, 1.5, (x, y, z) => {
  const u = y - WIN.y, v = z - WIN.z, a = x + X;
  add(max(box(a - 0.004, u, v, 0.02, WIN.w + 0.035, WIN.h + 0.035, 0.005), -max(abs(u) - WIN.w, abs(v) - WIN.h)), M.trim);
  add(min(box(a + 0.02, u, v, 0.012, 0.012, WIN.h), box(a + 0.02, u, v - 0.05, 0.012, WIN.w, 0.012)), M.trim);
  add(box(a - 0.035, u, v + WIN.h + 0.03, 0.05, WIN.w + 0.06, 0.013, 0.006), M.trim);
  add(limb(x, y, z, [-X + 0.05, WIN.y - 0.45, 1.43], [-X + 0.05, WIN.y + 0.45, 1.43], 0.012), M.metal);
  for (const s of [-1, 1]) {
    const c = u - s * (WIN.w + 0.055), fold = 0.012 * sin(c * 75 + ripple) + air * max(0, (1.43 - z) / 0.82) ** 1.5;
    add(box(a - 0.045 - fold, c, z - 1.02, 0.014, 0.085, 0.41, 0.012) * 0.7, M.curtain);
  }
});

/** The plant in the back left corner. */
const foliage = (sway = 0) => group(-1.18, 0.42, 0, -0.78, 0.95, 0.98, (x, y, z) => {
  add(post(x + 1.0, y - 0.72, z - 0.12, 0.095 + z * 0.14, 0.12, 0.01) * 0.9, M.pot);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 0.07 + (i % 3) * 0.035, h = 0.46 + ((i * 7) % 9) * 0.045;
    const give = sway * h * (0.7 + 0.3 * sin(i * 2)), tip = [-1.0 + cos(a) * r * 1.5 + give, 0.72 + sin(a) * r * 1.5 + give * 0.5, h + 0.1];
    add(limb(x, y, z, [-1.0, 0.72, 0.2], [-1.0 + cos(a) * r + give * 0.7, 0.72 + sin(a) * r + give * 0.35, h], 0.009), M.leaf);
    add(egg(x - tip[0], y - tip[1], z - tip[2], 0.052, 0.052, 0.1) * 0.8, M.leaf);
  }
});

const FURNITURE = [
  casement(),
  // clock on the left wall, poster on the back wall
  group(-X, CLOCK.y - 0.13, CLOCK.z - 0.13, -X + 0.05, CLOCK.y + 0.13, CLOCK.z + 0.13, (x, y, z) => {
    const r = hypot(y - CLOCK.y, z - CLOCK.z);
    add(max(r - 0.115, abs(x + X - 0.012) - 0.018), M.metal);
    add(max(r - 0.095, abs(x + X - 0.02) - 0.014), M.clock);
  }),
  group(-1.12, BACK - 0.03, 0.72, -0.7, BACK, 1.32, (x, y, z) => {
    const u = (x + 0.91) / 0.19, v = (z - 1.02) / 0.28, d = box(x + 0.91, y - BACK + 0.006, z - 1.02, 0.19, 0.008, 0.28, 0.003);
    // The poster is a giant R, set in the game's own type, over a sunburst.
    const px = floor((u + 1) * 6), py = floor((1 - v) * 8.5) - 2;
    const ink = GLYPHS.R[py]?.[px - 3] === '#';
    add(d, abs(u) > 0.93 || abs(v) > 0.95 ? M.white : ink ? M.posterC : (Math.atan2(v * 1.4, u) / PI) * 8 % 2 + 2 > 3 || ((Math.atan2(v * 1.4, u) / PI) * 8 % 2 < 1 && (Math.atan2(v * 1.4, u) / PI) * 8 % 2 > 0) ? M.posterA : M.posterB);
  }),
  // a string of lights along the top of both walls
  group(-X, BACK - 0.05, 1.44, X, BACK, TALL, (x, y, z) => {
    const n = 5, w = (2 * X) / n, i = max(0, min(n - 1, floor((x + X) / w))), u = ((x + X) / w - i) * 2 - 1;
    const sag = 1.585 - 0.075 * (1 - u * u);
    add(hypot(z - sag, y - BACK + 0.012) * 0.85 - 0.005, M.wire);
    const k = floor((x + X) / 0.12), bx = -X + (k + 0.5) * 0.12, bi = max(0, min(n - 1, floor((bx + X) / w))), bu = ((bx + X) / w - bi) * 2 - 1;
    if (bx < X - 0.05) add(egg(x - bx, y - BACK + 0.022, z - (1.585 - 0.075 * (1 - bu * bu)) + 0.022, 0.015, 0.015, 0.02) * 0.8, M.fairy);
  }),
  group(-X, FRONT, 1.44, -X + 0.05, BACK, TALL, (x, y, z) => {
    const n = 3, w = (2 * DEEP) / n, at = (v) => { const i = max(0, min(n - 1, floor((v - FRONT) / w))), u = ((v - FRONT) / w - i) * 2 - 1; return 1.585 - 0.075 * (1 - u * u); };
    add(hypot(z - at(y), x + X - 0.012) * 0.85 - 0.005, M.wire);
    const by = FRONT + (floor((y - FRONT) / 0.12) + 0.5) * 0.12;
    if (by > FRONT + 0.05) add(egg(x + X - 0.022, y - by, z - at(by) + 0.022, 0.015, 0.015, 0.02) * 0.8, M.fairy);
  }),
  // display shelf
  ...SHELVES.map((h) => group(-0.52, BACK - 0.22, h - 0.14, 1.06, BACK, h + 0.03, (x, y, z) => {
    add(box(x - 0.27, y - BACK + 0.1, z - h, 0.77, 0.1, 0.014, 0.004), M.wood);
    for (const b of [-0.3, 0.84]) add(max(box(x - b, y - BACK + 0.06, z - h + 0.055, 0.01, 0.06, 0.045), -(y - BACK + 0.09 - (z - h + 0.1) * -1)), M.metal);
  })),
  // desk
  group(-0.92, 0.33, 0, 1.13, BACK, DESK + 0.02, (x, y, z) => {
    add(box(x - 0.1, y - 0.635, z - DESK + 0.02, 1.0, 0.3, 0.02, 0.006), M.wood);
    for (const a of [-0.84, 0.62]) for (const b of [0.39, 0.88]) add(box(x - a, y - b, z - 0.28, 0.02, 0.02, 0.28, 0.004), M.metal);
    // drawers
    add(box(x - 0.88, y - 0.64, z - 0.3, 0.2, 0.27, 0.27, 0.008), M.trim);
    for (const h of [0.13, 0.3, 0.47]) {
      add(box(x - 0.88, y - 0.365, z - h, 0.18, 0.012, 0.072, 0.005), M.white);
      add(box(x - 0.88, y - 0.345, z - h - 0.02, 0.045, 0.012, 0.008, 0.004), M.metal);
    }
  }),
  // desk mat, keyboard, mouse
  group(-0.5, 0.36, DESK, 0.62, 0.68, DESK + 0.08, (x, y, z) => {
    const u = x - 0.06, v = y - 0.505;
    add(box(u, v, z - DESK - 0.004, 0.5, 0.14, 0.005, 0.002), max(abs(u) - 0.485, abs(v) - 0.125) > 0 ? M.matline : floor((x + y) * 14) % 2 ? M.matline : M.deskmat);
    if (!inHands) keyboard(x + 0.1, y - 0.5, z - DESK - 0.026 - (y - 0.5) * 0.1);
    add(egg(x - 0.33, y - 0.49, z - DESK - 0.02, 0.034, 0.054, 0.026), M.plastic);
  }),
  // main monitor
  group(SCREEN.x - 0.5, 0.7, DESK, SCREEN.x + 0.5, 0.92, 1.27, (x, y, z) => {
    const u = x - SCREEN.x, v = z - SCREEN.z;
    add(box(u, y - SCREEN.y - 0.024, v, SCREEN.w + 0.016, 0.022, SCREEN.h + 0.016, 0.008), M.dark);
    add(box(u, y - SCREEN.y, v, SCREEN.w, 0.004, SCREEN.h), M.screen);
    add(box(u, y - 0.84, z - 0.74, 0.03, 0.02, 0.14, 0.005), M.metal);
    add(box(u, y - 0.8, z - DESK - 0.008, 0.13, 0.085, 0.009, 0.004), M.metal);
  }),
  // chat monitor, on its side
  group(CHAT.x - 0.19, 0.62, DESK, CHAT.x + 0.19, 0.92, 1.24, (x, y, z) => {
    const [u, w] = spin(x - CHAT.x, y - CHAT.y, -CHAT.turn), v = z - CHAT.z;
    add(box(u, w - 0.02, v, CHAT.w + 0.013, 0.02, CHAT.h + 0.013, 0.006), M.dark);
    add(box(u, w, v, CHAT.w, 0.004, CHAT.h), M.chat);
    add(box(u, w - 0.06, z - 0.7, 0.02, 0.016, 0.1, 0.004), M.metal);
    add(box(u, w - 0.05, z - DESK - 0.006, 0.08, 0.06, 0.007, 0.003), M.metal);
  }),
  // lamp and books at the right end
  group(0.72, 0.4, DESK, 1.12, 0.93, 1.16, (x, y, z) => {
    add(post(x - 0.98, y - 0.8, z - DESK - 0.01, 0.065, 0.011, 0.004), M.lamp);
    add(limb(x, y, z, [0.98, 0.8, DESK], [1.04, 0.84, 0.88], 0.012), M.lamp);
    add(limb(x, y, z, [1.04, 0.84, 0.88], [0.92, 0.72, 1.08], 0.012), M.lamp);
    const h = z - 1.03, shade = hypot(x - 0.9, y - 0.69) - (0.045 + (0.07 - h) * 0.62);
    add(max(shade, abs(h) - 0.062, -(shade + 0.014 + max(0, h - 0.04))) * 0.7, M.lamp);
    add(ball(x - 0.9, y - 0.69, z - 1.01, 0.034), M.bulb);
  }),
  group(0.8, 0.38, DESK, 1.1, 0.72, DESK + 0.17, (x, y, z) => {
    for (const [i, m, a] of [[0, M.bookA, 0.1], [1, M.bookB, -0.06], [2, M.bookC, 0.04]]) {
      const [u, v] = spin(x - 0.97, y - 0.49, a);
      add(box(u, v, z - DESK - 0.018 - i * 0.034, 0.1 - i * 0.008, 0.072, 0.016, 0.004), abs(u) < 0.09 - i * 0.008 && v > 0.03 ? M.white : m);
    }
  }),
  // computer, with a lit side
  group(-0.8, 0.52, 0, -0.5, 0.92, 0.5, (x, y, z) => {
    add(box(x + 0.66, y - 0.7, z - 0.25, 0.1, 0.2, 0.22, 0.012), M.dark);
    for (const h of [0.16, 0.33]) { const r = hypot(x + 0.66, z - h); add(max(abs(r - 0.052) - 0.011, abs(y - 0.5) - 0.007), M.led); }
    add(box(x + 0.556, y - 0.7, z - 0.25, 0.006, 0.15, 0.006), M.led);
  }),
  // rug and stool
  group(-0.8, -0.52, 0, 0.62, 0.5, 0.03, (x, y, z) => {
    const r = hypot((x + 0.1) / 1.12, y + 0.02);
    add(max(hypot(x + 0.1, (y + 0.02) * 1.12) - 0.56, abs(z - 0.006) - 0.009) * 0.9, floor(r * 11) % 2 ? M.rugA : M.rugB);
  }),
  group(SEAT[0] - 0.22, SEAT[1] - 0.22, 0, SEAT[0] + 0.22, SEAT[1] + 0.22, 0.42, (x, y, z) => {
    const u = x - SEAT[0], v = y - SEAT[1];
    add(post(u, v, z - 0.36, 0.165, 0.032, 0.022), M.stool);
    add(post(u, v, z - 0.2, 0.02, 0.15), M.metal);
    for (let i = 0; i < 5; i++) { const a = (i * 2 * PI) / 5 + 0.3; add(limb(x, y, z, [SEAT[0], SEAT[1], 0.075], [SEAT[0] + cos(a) * 0.17, SEAT[1] + sin(a) * 0.17, 0.035], 0.017, 0.013), M.metal); }
    for (let i = 0; i < 5; i++) { const a = (i * 2 * PI) / 5 + 0.3; add(ball(u - cos(a) * 0.175, v - sin(a) * 0.175, z - 0.026, 0.024), M.dark); }
  }),
  foliage(),
  // parcels by the door
  group(0.62, -0.6, 0, 1.18, -0.06, 0.46, (x, y, z) => {
    const parcel = (cx, cy2, cz, a, w, d, h) => { const [u, v] = spin(x - cx, y - cy2, a); add(box(u, v, z - cz, w, d, h, 0.006), abs(u) < 0.028 ? M.tape : M.card); };
    parcel(0.92, -0.3, 0.125, 0.08, 0.2, 0.17, 0.125);
    parcel(0.89, -0.28, 0.32, -0.22, 0.13, 0.11, 0.07);
  }),
];

/** The keyboard, measured from the middle of it: x to the right, y to its back edge, z out of its keys. */
function keyboard(kx, ky, kz) {
  add(box(kx, ky, kz, 0.235, 0.088, 0.017, 0.008), M.case);
  // Five rows of keys with gaps between them.
  const cw = 0.0305, col = floor((kx + 0.2135) / cw), row = floor((ky + 0.075) / cw);
  if (row >= 0 && row < 5 && col >= 0 && col < 14) {
    const space = row === 0 && col > 3 && col < 10, mx = space ? kx + 0.2135 - 7 * cw : kx + 0.2135 - (col + 0.5) * cw;
    const m = space ? M['alpha:Space'] : M[(col === 0 ? LEFT[row] : row === 0 ? BOTTOM[col] : col > (row === 1 ? 10 : 11) ? RIGHT[row] : 0) || 'alpha'];
    add(box(mx, ky + 0.075 - (row + 0.5) * cw, kz - 0.024, space ? cw * 2.88 : cw * 0.42, cw * 0.42, 0.011, 0.003), m);
  } else add(box(kx, ky, kz - 0.022, 0.215, 0.078, 0.004), M['mod:plate']);
}
let inHands = false;                                  // is it off the desk, because the player has it?
const BOARD_ON_DESK = group(-0.35, 0.39, DESK, 0.15, 0.61, DESK + 0.08, () => {});      // where it is missed when it is

/** The mug, measured from the middle of it. */
function mug(x, y, z) {
  const r = hypot(x, y);
  add(max(abs(r - 0.043) - 0.008, abs(z) - 0.05), M.mug);
  add(max(r - 0.04, abs(z + 0.012) - 0.04), M.coffee);
  add(max(abs(hypot(x - 0.055, z) - 0.024) - 0.007, abs(y) - 0.009), M.mug);
}
const MUG_ON_DESK = group(MUG[0] - 0.06, MUG[1] - 0.06, DESK, MUG[0] + 0.1, MUG[1] + 0.06, DESK + 0.11, (x, y, z) => mug(x - MUG[0], y - MUG[1], z - DESK - 0.052));

/** A cat asleep on the rug's edge. `t` curls the tail. */
const cat = (t) => group(-1.06, -0.6, 0, -0.46, -0.1, 0.3, (x, y, z) => {
  const u = x + 0.78, v = y + 0.36;
  const body = meld(egg(u, v, z - 0.085, 0.155, 0.105, 0.09), ball(u - 0.11, v + 0.045, z - 0.105, 0.068), 0.05);
  add(body * 0.85, floor(u * 21) % 3 === 0 && z > 0.1 && u < 0.05 ? M.cat2 : M.cat);
  for (const s of [-1, 1]) add(limb(x, y, z, [-0.67 + s * 0.028, -0.405 + 0.012, 0.16], [-0.665 + s * 0.045, -0.4, 0.212], 0.026, 0.005), M.cat2);
  const face = len(u - 0.135, v + 0.108, z - 0.1);
  add(face - 0.012, M.nose);
  const a = [-0.92, -0.33, 0.05], b = [-0.95 - t * 0.03, -0.48, 0.04 + t * 0.05], c = [-0.84 - t * 0.05, -0.53, 0.035 + t * 0.12];
  add(min(limb(x, y, z, a, b, 0.03, 0.026), limb(x, y, z, b, c, 0.026, 0.02)), M.cat);
});

// --- the player ------------------------------------------------------------------------------

const FACES = { calm: { eyes: 'dot', mouth: 'small' }, happy: { eyes: 'happy', mouth: 'grin' } };        // the crowd's
const dash = (u, v, a, b, c, d, r) => { const k = max(0, min(1, ((u - a) * (c - a) + (v - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); return hypot(u - a - (c - a) * k, v - b - (d - b) * k) - r; };
const oval = (u, v, a, b) => egg(u, 0, v, a, 1, b);

/** An eye, as shapes from the bottom up. `s` is its side, so that `s * u` runs outwards. */
function eye(kind, s, u, v, [gx, gz]) {
  const m = s * u;
  if (kind === 'none') return [];
  if (kind === 'dot') return [[oval(u, v, 0.016, 0.026), M.ink]];
  if (kind === 'happy') return [[max(abs(hypot(u, v + 0.012) - 0.024) - 0.007, -(v + 0.012)), M.ink]];
  if (kind === 'shut') return [[max(abs(hypot(u, v - 0.014) - 0.024) - 0.006, v - 0.004), M.ink]];
  if (kind === 'tight') return [[min(dash(m, v, 0.022, 0.018, -0.012, 0, 0.006), dash(m, v, 0.022, -0.018, -0.012, 0, 0.006)), M.ink]];
  if (kind === 'wide') return [[oval(u, v, 0.037, 0.044), M.ink], [oval(u, v, 0.028, 0.035), M.white], [oval(u - gx, v - gz, 0.013, 0.017), M.ink]];
  if (kind === 'half') return [[max(oval(u - gx, v, 0.02, 0.03), v - 0.004), M.ink], [dash(u, v, -0.026, 0.006, 0.026, 0.006, 0.005), M.ink]];
  return [[oval(u - gx, v - gz, 0.02, 0.031), M.ink], [oval(u - gx + 0.007, v - gz - 0.012, 0.009, 0.01), M.white]];         // open
}

/** A mouth, the same way. */
function mouth(kind, u, v) {
  if (kind === 'small') return [[max(abs(hypot(u, v + 0.05) - 0.02) - 0.005, v + 0.055), M.ink]];
  if (kind === 'smile') return [[max(abs(hypot(u, v + 0.047) - 0.029) - 0.0055, v + 0.057), M.ink]];
  if (kind === 'grin') return [[max(hypot(u, v + 0.058) - 0.032, v + 0.058), M.ink]];
  if (kind === 'laugh') return [[max(hypot(u, v + 0.05) - 0.037, v + 0.05), M.ink], [max(hypot(u, v + 0.085) - 0.018, hypot(u, v + 0.05) - 0.031), M.tongue]];
  if (kind === 'big') return [[oval(u, v + 0.072, 0.032, 0.036), M.ink], [max(oval(u, v + 0.094, 0.022, 0.016), oval(u, v + 0.072, 0.026, 0.03)), M.tongue]];
  if (kind === 'wail') return [[max(hypot(u, (v + 0.1) * 0.9) - 0.042, -(v + 0.1)), M.ink], [max(hypot(u, v + 0.104) - 0.022, -(v + 0.095)), M.tongue]];
  if (kind === 'oh') return [[oval(u, v + 0.07, 0.014, 0.019), M.ink]];
  if (kind === 'flat') return [[dash(u, v, -0.018, -0.07, 0.018, -0.07, 0.005), M.ink]];
  if (kind === 'smirk') return [[min(dash(u, v, -0.022, -0.072, 0.01, -0.07, 0.005), dash(u, v, 0.01, -0.07, 0.027, -0.054, 0.005)), M.ink]];
  if (kind === 'frown') return [[max(abs(hypot(u, v + 0.088) - 0.024) - 0.0055, -(v + 0.08)), M.ink]];
  if (kind === 'wobble') return [[max(abs(v + 0.07 - 0.007 * sin(u * 190)) - 0.005, abs(u) - 0.032), M.ink]];
  if (kind === 'grit') return [[box(u, 0, v + 0.068, 0.031, 1, 0.017, 0.008), M.ink], [box(u, 0, v + 0.068, 0.024, 1, 0.009, 0.003), M.white]];
  return [];
}

const skullOf = ({ nod = 0, lean = 0, sway = 0, bob = 0 }) => [sway * 1.4, 0.075 + lean * 1.35, 1.035 + bob - nod];

/** How far along a line from a to b the nearest point to a place is. */
const reached = (x, y, z, a, b) => { const v = b.map((c, i) => c - a[i]), far = len(...v) || 1; return max(0, min(far, ((x - a[0]) * v[0] + (y - a[1]) * v[1] + (z - a[2]) * v[2]) / far)); };
const BAND = 0.038, banded = (d) => floor(d / BAND + 100) % 2 ? 'h' : '';                        // stripes some three pixels wide

// Everything on the head is measured from the middle of it, with y towards the face.
const lump = (d, x, y, z, balls, k = 0.025) => { for (const [a, b, c, r] of balls) d = meld(d, ball(x - a, y - b, z - c, r), k); return d; };
const strand = (d, x, y, z, ends, k = 0.03) => { for (const [a, b, r1, r2] of ends) d = meld(d, limb(x, y, z, a, b, r1, r2), k); return d; };
const both = (list) => list.flatMap(([x, ...rest]) => [[-x, ...rest], [x, ...rest]]);
const TUFTS = [[[0.02, -0.15, 0.05], [0.03, -0.225, 0.02], 0.045, 0.006], [[-0.09, -0.12, 0.0], [-0.13, -0.2, -0.05], 0.045, 0.006], [[0.1, -0.12, -0.02], [0.15, -0.18, -0.07], 0.045, 0.006]];
const TOPS = [[[0, -0.02, 0.17], [0.05, -0.06, 0.255], 0.045, 0.006], [[-0.05, 0.01, 0.17], [-0.1, 0.0, 0.235], 0.045, 0.006]];
const CURLS = { top: [...both([[0.055, 0.115, 0.15, 0.056], [0.135, 0.06, 0.13, 0.056], [0.09, -0.02, 0.185, 0.062], [0.15, -0.05, 0.1, 0.055]]), [0, 0.05, 0.195, 0.06], [0.01, -0.09, 0.18, 0.06]], low: [...both([[0.165, -0.05, 0.02, 0.046], [0.11, -0.14, 0.02, 0.056], [0.13, -0.11, -0.06, 0.046]]), [0, -0.17, 0.05, 0.056], [0, -0.17, -0.05, 0.05]] };
const LOCS = [...both([[0.172, 0.035, 0.05, 0.2, 0.05, -0.17], [0.19, -0.02, 0.05, 0.215, -0.02, -0.2], [0.165, -0.08, 0.05, 0.19, -0.1, -0.215], [0.12, -0.135, 0.05, 0.135, -0.17, -0.225], [0.045, -0.165, 0.05, 0.05, -0.2, -0.23]])].map(([a, b, c, d, e, f]) => [[a, b, c], [d, e, f], 0.031, 0.022]);

/** Hair of one cut. `under` is with the top pressed flat by a hat. */
function hairOf(cut, under, x, y, z) {
  if (cut === 'shaved') return 9;
  const side = abs(x);
  if (cut === 'buzz' || cut === 'mohawk') {
    const fuzz = max(egg(x, y + 0.01, z - 0.012, 0.176, 0.174, 0.178), -max(-y + 0.05 + max(0, side - 0.1) * 0.6, z - 0.082), -(z + 0.075));
    if (cut === 'buzz' || under) return fuzz;
    const a = Math.atan2(z + 0.02, y + 0.02), spike = 0.262 + 0.03 * abs(sin(a * 5));                       // a fin of spikes over the middle
    return min(fuzz, max(hypot(y + 0.02, z + 0.02) - spike, side - 0.034 + max(0, hypot(y, z) - 0.17) * 0.16, -(z - 0.02) - max(0, -y) * 0.6));
  }
  // The rest starts as a thicker shell, cut away over the face.
  const shell = egg(x, y + 0.012, z - 0.014, 0.188, 0.186, 0.188), brow = cut === 'bob' ? 0.052 : 0.075 + 0.02 * sin(x * 34);
  let hair = max(shell, -max(-y + 0.045 + max(0, side - 0.1) * 0.6, z - brow), -(z + 0.13));
  if (cut === 'short' || cut === 'quiff') hair = strand(hair, x, y, z, TUFTS);
  if (cut === 'short' && !under) hair = strand(hair, x, y, z, TOPS);
  if (cut === 'quiff' && !under) hair = strand(hair, x, y, z, [[[-0.1, 0.09, 0.14], [0.05, 0.14, 0.2], 0.05, 0.06], [[0.04, 0.13, 0.2], [0.13, 0.1, 0.225], 0.052, 0.012], [[-0.06, 0.0, 0.17], [0.08, 0.02, 0.21], 0.05, 0.03]], 0.035);
  if (cut === 'curly') hair = lump(hair, x, y, z, under ? CURLS.low : [...CURLS.low, ...CURLS.top], 0.012);
  if (cut === 'afro') {
    const puff = egg(x, y + 0.035, z - (under ? -0.005 : 0.06), under ? 0.245 : 0.262, 0.215, under ? 0.16 : 0.232) + 0.0045 * sin(x * 75) * sin(y * 75) * sin(z * 75);
    hair = min(hair, max(puff, -max(-y + 0.03 + max(0, side - 0.13) * 1.1, z - 0.095), under ? z - 0.075 : -9));
  }
  if (cut === 'bob') hair = meld(hair, max(egg(x, y + 0.025, z + 0.03, 0.212, 0.186, 0.2), -(z + 0.135), -max(-y + 0.03 + max(0, side - 0.132) * 1.6, z - 0.052)), 0.02);
  if (cut === 'long') hair = meld(hair, max(egg(x, y + 0.06, z + 0.09, 0.195, 0.13, 0.215), y - 0.03 + max(0, 0.13 - side) * 1.1), 0.03);
  if (cut === 'locs') hair = strand(hair, x, y, z, LOCS, 0.008);
  if (cut === 'ponytail') hair = under ? strand(hair, x, y, z, [[[0, -0.17, 0.0], [0.01, -0.24, -0.02], 0.03, 0.05], [[0.01, -0.24, -0.02], [0.02, -0.25, -0.2], 0.052, 0.012]], 0.015)
    : strand(hair, x, y, z, [[[0, -0.09, 0.17], [0.01, -0.16, 0.245], 0.035, 0.045], [[0.01, -0.16, 0.245], [0.03, -0.26, 0.14], 0.05, 0.056], [[0.03, -0.26, 0.14], [0.05, -0.27, -0.09], 0.056, 0.01]], 0.015);
  if (cut === 'bun') hair = meld(hair, under ? ball(x, y + 0.2, z + 0.01, 0.066) : ball(x, y + 0.05, z - 0.235, 0.072), 0.02);
  if (cut === 'buns') hair = meld(hair, under ? ball(side - 0.165, y + 0.11, z + 0.035, 0.062) : ball(side - 0.128, y + 0.02, z - 0.195, 0.07), 0.015);
  if (cut === 'braids') {
    const t = max(0, min(1, (-0.06 - z) / 0.24)), across = side - 0.17 - 0.02 * t, fore = y - 0.03 - 0.07 * t;
    hair = meld(hair, max(hypot(across, fore) - (0.037 - 0.012 * t) - 0.009 * abs(sin(z * 62)), z + 0.02, -(z + 0.31)) * 0.8, 0.012);
  }
  return hair;
}

/** Beards. They leave the mouth free, since it is drawn on afterwards. */
function beardOf(cut, x, y, z) {
  if (y < -0.02) return 9;
  const r = len(x, y, z), gap = 0.036 - hypot(x * 0.72, (z + 0.071) * 1.25), tash = min(...[-1, 1].map((s) => limb(x, y, z, [s * 0.012, 0.166, -0.037], [s * 0.062, 0.15, -0.052], 0.016, 0.007)));
  if (cut === 'moustache') return tash;
  if (cut === 'goatee') return min(tash, max(egg(x, y - 0.125, z + 0.128, 0.05, 0.052, 0.042), gap));
  const jaw = max(-(z + 0.18), z + 0.03 - max(0, abs(x) - 0.1) * 0.9, gap);                          // up the cheeks to the hair
  if (cut === 'stubble') return max(abs(r - 0.1685) - 0.0025, jaw);
  return max(egg(x, y - 0.004, z + 0.012, 0.18, 0.184, 0.196), 0.15 - r, jaw);
}

/** Something over the eyes: how far it is, and which of its two colours. */
function specsOf(kind, x, y, z) {
  const r = len(x, y, z), side = abs(x), u = side - 0.066, v = z + 0.008, thin = abs(r - 0.18) - 0.012, arms = max(abs(z - 0.004) - 0.007, abs(r - 0.18) - 0.009, 0.108 - side);
  if (kind === 'glasses') return [min(max(min(abs(hypot(u, v) - 0.046) - 0.0075, box(side, z + 0.002, 0, 0.022, 0.006, 1)), abs(r - 0.178) - 0.009), arms), 0];
  if (kind === 'square') return [min(max(min(abs(box(u, v, 0, 0.043, 0.034, 1, 0.012)) - 0.0095, box(side, z - 0.012, 0, 0.022, 0.009, 1)), thin), arms), 0];
  if (kind === 'shades') return [min(max(box(u, v, 0, 0.05, 0.034, 1, 0.014), thin), max(box(x, z - 0.012, 0, 0.12, 0.008, 1), thin), arms), box(u, v + 0.003, 0, 0.039, 0.022, 1, 0.01) < 0 ? 1 : 0];
  if (kind === 'wrap') return [max(box(x, v, 0, 0.17, 0.034 - side * 0.05, 1, 0.01), abs(r - 0.182) - 0.013, -y - 0.01), abs(v) < 0.022 - side * 0.04 && side < 0.145 ? 1 : 0];
  if (kind === 'hearts') {
    // Solid hearts, with a shine on them. Frames would be all there was room for.
    const a = abs(u), heart = min(hypot(a - 0.028, v - 0.016) - 0.027, max((a - (v + 0.056) * 0.76) * 0.8, v - 0.016));
    return [min(max(heart, thin), max(box(side, z - 0.012, 0, 0.022, 0.007, 1), thin), arms), hypot(u + 0.02, v - 0.018) < 0.0125 ? 1 : 0];
  }
  if (kind === 'patch') {
    const strap = max(abs(z - 0.03 - x * 0.42) - 0.008, abs(len(x, y + 0.012, z - 0.014) - 0.188) - 0.009);
    return [min(max(hypot(x + 0.066, v * 0.92) - 0.047 + max(0, v - 0.02) * 0.6, abs(r - 0.182) - 0.012), strap), 0];
  }
  // a jeweller's loupe on one eye, for looking at resin
  const tube = max(hypot(x - 0.066, v) - 0.043 + (y - 0.15) * 0.1, abs(y - 0.19) - 0.05), strap = max(abs(z - 0.02 + x * 0.25) - 0.008, abs(len(x, y + 0.012, z - 0.014) - 0.188) - 0.009);
  return [min(tube, strap), hypot(x - 0.066, v) < 0.028 && y > 0.232 ? 1 : 0];
}

/** Newer things for the head: `[distance, colour]` of each part, 0 to 2 for hat, hat2 and hat3. */
function hatOf(style, x, y, z) {
  const side = abs(x), dome = (a, b, c, up = 0.05) => egg(x, y + 0.012, z - up, a, b, c), r = hypot(x, y + 0.012), turn = Math.atan2(x, y + 0.012);
  const skull = len(x, y + 0.012, z - 0.014), band = (at, tall, out = 0.198) => max(abs(z - at) - tall, abs(skull - out + 0.008) - 0.008);
  if (style === 'backcap') return [[min(max(dome(0.2, 0.198, 0.18, 0.045), 0.06 - z), max((hypot(x / 0.13, (y + 0.19) / 0.12) - 1) * 0.12, abs(z - 0.066) - 0.012, y + 0.12)), 0], [max(box(x, y - 0.18, z - 0.082, 0.05, 0.04, 0.014, 0.006), -y), 1]];
  if (style === 'beret') { const [u, w] = spin(x - 0.035, z - 0.165, 0.2); return [[egg(u, y + 0.015, w, 0.228, 0.215, 0.078), 0], [max(dome(0.198, 0.196, 0.18), abs(z - 0.098) - 0.018), 1], [limb(u, y + 0.015, w, [0, 0, 0.07], [0.01, 0, 0.108], 0.013, 0.01), 1]]; }
  if (style === 'sunvisor') return [[band(0.088, 0.026, 0.202), 0], [max((hypot(x / 0.16, (y - 0.15) / 0.115) - 1) * 0.11, abs(z - 0.092) - 0.01, 0.1 - y), 1]];
  if (style === 'sweatband') return [[band(0.098, 0.034, 0.2), abs(z - 0.098) < 0.011 ? 1 : 0]];
  if (style === 'bandana') {
    const dots = hypot(((turn * 3.2 + 40) % 1) - 0.5, ((z * 15 + 40) % 1) - 0.5) < 0.24;
    return [[max(dome(0.196, 0.194, 0.183, 0.03), 0.072 - z - max(0, -y) * 0.35), z > 0.095 && dots ? 1 : 0], [min(ball(x, y + 0.21, z - 0.005, 0.026), limb(x, y, z, [0, -0.21, 0.0], [0.05, -0.245, -0.08], 0.022, 0.012), limb(x, y, z, [0, -0.21, 0.0], [-0.03, -0.25, -0.095], 0.022, 0.012)), 0]];
  }
  if (style === 'propeller') {
    const [a, b] = spin(x, y + 0.012, 0.5);
    return [[max(dome(0.2, 0.198, 0.182, 0.045), 0.062 - z), floor((turn / PI) * 3 + 6.5) % 2 ? 1 : 0], [max((hypot(x / 0.12, (y - 0.17) / 0.09) - 1) * 0.09, abs(z - 0.076) - 0.011, 0.1 - y), 2], [post(x, y + 0.012, z - 0.245, 0.011, 0.028), 2], [max(egg(a, b, z - 0.272, 0.15, 0.036, 0.016), -9), 2]];
  }
  if (style === 'earmuffs') return [[max(hypot(hypot(x, z) - 0.203, y * 0.75) - 0.012, -z), 1], [ball(side - 0.196, y, z + 0.008, 0.07) + 0.004 * sin(y * 110) * sin(z * 110), 0]];
  if (style === 'flowers') {
    // nine of them all the way round, by turns
    const n = floor(((turn + PI) / (2 * PI)) * 9), mid = ((n + 0.5) / 9) * 2 * PI - PI, d = len(x - 0.186 * sin(mid), y + 0.012 - 0.186 * cos(mid), z - 0.112), out = hypot(x * cos(mid) - (y + 0.012) * sin(mid), z - 0.112);
    return [[d - 0.047, out < 0.017 ? 2 : n % 2], [band(0.1, 0.016, 0.197), 2]];
  }
  if (style === 'crown') {
    const point = 0.058 * abs(((turn / PI) * 3.5 + 20) % 1 - 0.5) * 2, c = z - 0.205;
    return [[max(abs(r - 0.148 - c * 0.12) - 0.012, abs(c) - 0.045 - point + (c > 0 ? 0 : point), c - 0.012 - point), hypot((((turn / PI) * 3.5 + 20) % 1 - 0.0 > 0.5 ? ((turn / PI) * 3.5 + 20) % 1 - 1 : ((turn / PI) * 3.5 + 20) % 1) * 0.13, c + 0.012) < 0.016 ? 1 : 0]];
  }
  if (style === 'bunny') return [[max(hypot(hypot(x, z) - 0.2, y * 0.75) - 0.012, -z - 0.02), 0], ...[-1, 1].map((s) => { const [u, w] = spin(x - s * 0.075, z - 0.305, s < 0 ? -0.12 : 0.16), ear = max(egg(u, y, w, 0.046, 0.03, 0.12), -9); return [ear, y > 0.008 && hypot(u / 0.026, w / 0.088) < 1 ? 1 : 0]; })];
  if (style === 'frog') return [[max(dome(0.204, 0.202, 0.186), 0.062 - z), 0], ...[-1, 1].map((s) => { const d = ball(x - s * 0.105, y - 0.05, z - 0.22, 0.06), look = hypot(x - s * 0.105, z - 0.224); return [d, y > 0.075 && look < 0.036 ? (look < 0.019 ? 2 : 1) : 0]; }), [max(abs(hypot(x, (z - 0.165) * 1.5) - 0.07) - 0.006, z - 0.152, abs(dome(0.204, 0.202, 0.186)) - 0.008, -y), 2]];
  if (style === 'mushroom') {
    const spot = [[0, 0.17, 0.17], [-0.15, 0.1, 0.16], [0.15, 0.09, 0.15], [0.05, 0.05, 0.245], [-0.09, -0.02, 0.235], [-0.17, -0.12, 0.14], [0.16, -0.1, 0.16], [0.02, -0.12, 0.225], [-0.02, -0.22, 0.13]].some(([a, b, c], i) => len(x - a, y - b, z - c) < 0.05 - (i % 3) * 0.008);
    return [[max(egg(x, y + 0.012, z - 0.075, 0.268, 0.262, 0.185), 0.085 - z - max(0, r - 0.2) * 0.35), spot ? 1 : 0]];
  }
  if (style === 'wizard' || style === 'santa') {
    const w = style === 'wizard', t = max(0, min(1, (z - 0.09) / 0.3)), bend = w ? [0.075 * t * t, -0.012 - 0.03 * t] : [0.16 * t * t, -0.012 - 0.05 * t], wide = w ? 0.19 * (1 - t) ** 0.85 + 0.014 : 0.196 * sqrt(max(0, 1 - t * 0.98)) * (1 - t * 0.18) + 0.01;
    const cone = max(hypot(x - bend[0], y - bend[1]) - wide, 0.085 - z, z - 0.39) * 0.72;
    const star = w && [[0.06, 0.13, 0.22, 0.026], [-0.08, 0.12, 0.17, 0.02], [0.03, -0.12, 0.2, 0.026], [-0.12, -0.05, 0.2, 0.022], [0.12, -0.02, 0.24, 0.022], [0.03, 0.06, 0.3, 0.018]].some(([a, b, c, k]) => len(x - a, y - b, z - c) < k);
    if (w) return [[cone, z < 0.135 ? 1 : star ? 1 : 0], [max(abs(z - 0.09 + 0.012 * sin(turn * 3)) - 0.011, r - 0.285, 0.15 - r) * 0.85, 0]];
    return [[cone, 0], [max(abs(r - 0.196) - 0.026, abs(z - 0.098) - 0.032) + 0.003 * sin(turn * 22), 1], [ball(x - 0.18, y + 0.062, z - 0.375, 0.042), 1]];
  }
  if (style === 'headscarf') {
    // Round the face, over the back of the head and on to the shoulders.
    const cloth = min(egg(x, y + 0.02, z - 0.012, 0.204, 0.218, 0.204), max(egg(x, y + 0.01, z + 0.13, 0.17, 0.165, 0.13), z + 0.03)), face = max(-y + 0.03, hypot(x / 0.135, (z + 0.02) / (z > -0.02 ? 0.125 : 0.128)) * 0.13 - 0.13);
    return [[max(cloth, -face), max(cloth + 0.004, -face, face - 0.022, -y) < 0.004 ? 1 : 0]];
  }
  if (style === 'turban') {
    // Wound round, crossing over at the front.
    const wrap = egg(x, y + 0.02, z - 0.105, 0.226, 0.224, 0.155) + 0.005 * cos((z + abs(x) * 0.75) * 95), low = 0.052 + max(0, 0.13 - abs(x)) * 0.32 * (y > 0 ? 1 : 0);
    return [[max(wrap, low - z), cos((z + abs(x) * 0.75) * 95) > 0.75 ? 1 : 0]];
  }
  return [];
}

/** Someone on the stool, or in the crowd. tools/poses.mjs says what each part of a pose does. What they have on is in LAYERS. */
function person(pose) {
  const { turn = 0, head = 0, up = 0, tilt = 0, nod = 0, lean = 0, sway = 0, bob = 0, hop = 0, shrug = 0, big = 1, happy, hands, elbows, feet, mug: held, board, style = 'phones', hair: cut = 'short', under = FLAT.includes(style), specs, beard, skirt, front, bib } = pose;
  const { eyes, mouth: lips, brows, tears = 0, gaze = [0, 0], puffed } = pose.face ?? FACES[happy ? 'happy' : 'calm'];
  const elbow = elbows ?? [[-0.215, 0.17, 0.635], [0.215, 0.18, 0.635]];
  const neck = [sway, 0.04 + lean, 0.82 + bob - nod * 0.55], skull = skullOf(pose), wide = max(board ? 0.6 : 0.5, ...hands.map((h) => hypot(h[0], h[1]) + 0.08));
  const high = 0.08 + max(0.48, ...(feet ?? []).map((f) => f[2]), ...(pose.knees ?? []).map((k) => k[2]), 0.44 + 0.25 * max(0, ...(feet ?? []).map((f) => f[2] - 0.09)));      // nothing of the legs is above this
  return group(SEAT[0] - wide, SEAT[1] - wide, 0, SEAT[0] + wide, SEAT[1] + max(0.52, wide), style === 'bare' ? 1.5 : 1.62, (wx, wy, wz) => {
    const [x, y] = spin(wx - SEAT[0], wy - SEAT[1], turn), z = wz - hop;
    // head, in its own frame so that it can turn, tip back and tilt
    const away = len(x - skull[0], y - skull[1], z - skull[2]);
    if (away - 0.45 * big < D) {
    const [ax, ay] = spin(x - skull[0], y - skull[1], head), [by, az] = spin(ay, z - skull[2], up), [bx, bz] = spin(ax, az, -tilt), [hx, hy, hz] = [bx / big, by / big, bz / big];
    add(egg(hx, hy, hz, 0.168, 0.165, 0.17), M.skin);
    add(ball(abs(hx) - 0.162, hy, hz + 0.02, 0.034), M.skin);
    add(hairOf(cut, under, hx, hy, hz) * 0.85, M.hair);
    if (beard) add(beardOf(beard, hx, hy, hz) * 0.85, M.beard);
    if (specs) { const [d, i] = specsOf(specs, hx, hy, hz); add(d, i ? M.specs2 : M.specs); }
    for (const [d, i] of hatOf(style, hx, hy, hz)) add(d * 0.8, [M.hat, M.hat2, M.hat3][i]);
    if (style === 'beanie') {
      const dome = egg(hx, hy + 0.012, hz - 0.05, 0.2, 0.198, 0.19);
      add(max(dome, 0.065 - hz) * 0.85, M['hat:beanie']);
      add(max(egg(hx, hy + 0.012, hz - 0.05, 0.212, 0.21, 0.2), abs(hz - 0.09) - 0.03) * 0.85, M['hat2:beanie']);
      add(ball(hx, hy + 0.012, hz - 0.25, 0.034), M['hat2:beanie']);
    }
    if (style === 'cap') {
      add(max(egg(hx, hy + 0.012, hz - 0.045, 0.2, 0.198, 0.18), 0.06 - hz) * 0.85, M['hat:cap']);
      add(max((hypot(hx / 0.13, (hy - 0.16) / 0.12) - 1) * 0.12, abs(hz - 0.075) - 0.012, 0.1 - hy) * 0.85, M['hat:cap']);   // as an egg, so thin a brim shaded half the room
    }
    if (style === 'bucket') {
      const r = hypot(hx, hy + 0.012), slope = hz - 0.125 + max(0, r - 0.18) * 0.4;                // the brim hardly droops, or it would hide the eyes
      add(max(r - 0.212 + (hz - 0.1) * 0.22, hz - 0.235, 0.1 - hz) * 0.85, hz < 0.158 ? M['hat2:bucket'] : M['hat:bucket']);
      add(max(abs(slope) - 0.012, r - 0.265, 0.15 - r) * 0.85, M['hat:bucket']);
    }
    if (style === 'bow') {
      const v = hz - 0.225, w = hy + 0.05;
      for (const s of [-1, 1]) add(max(egg(hx - s * 0.1, w, v, 0.105, 0.05, 0.088), 0.008 - s * hx, abs(v) - 0.022 - abs(hx) * 0.6) * 0.75, abs(v) < 0.016 && s * hx < 0.1 ? M['hat2:bow'] : M['hat:bow']);
      add(egg(hx, w, v, 0.034, 0.056, 0.04), M['hat2:bow']);
    }
    if (style === 'keycap') {
      // It sits a little crooked, like everybody's first one.
      const [u, v] = spin(hx - 0.01, hz - 0.235, 0.12), w = hy + 0.02, taper = 0.132 - (v + 0.07) * 0.26;
      add(box(u, w, v, taper, taper, 0.075, 0.018) * 0.85, v > 0.058 && max(abs(u + 0.03), abs(w - 0.03)) < 0.03 ? M['hat2:keycap'] : M['hat:keycap']);
    }
    // headphones
    const wired = style === 'phones' || style === 'cats';
    if (style === 'cats') for (const s of [-1, 1]) {
      const ear = limb(hx, hy, hz, [s * 0.112, 0, 0.175], [s * 0.158, 0, 0.312], 0.068, 0.01);
      add(max(ear, abs(hy) - 0.03) * 0.85, hy > 0.018 && ear < -0.016 ? M['hat2:cats'] : M['hat:cats']);
    }
    if (wired) add(max(hypot(hypot(hx, hz) - 0.203, hy * 0.75) - 0.017, -hz), M.phones);
    if (wired) for (const s of [-1, 1]) {
      const a = hx - s * 0.192, r = hypot(hy, hz + 0.008);
      add(max(r - 0.066, abs(a) - 0.024) , M.phones);
      add(max(r - 0.072, abs(a + s * 0.018) - 0.014), M.pads);
      add(max(abs(r - 0.036) - 0.008, abs(a - s * 0.024) - 0.004), M.led);
    }
    // The face is drawn on the front of the head, each shape a little prouder than the one under it.
    if (hy > 0.05 && len(hx, hy, hz) < 0.26) {
      const skin = abs(len(hx, hy, hz) - 0.166), draw = (shapes) => shapes.forEach(([d, m], i) => add(max(d, skin - 0.012 - i * 0.002), m));
      for (const s of [-1, 1]) {
        const u = hx - s * 0.062, v = hz + (pose.face ? 0.021 : 0.012);
        draw(eye(Array.isArray(eyes) ? eyes[s < 0 ? 0 : 1] : eyes, s, u, v, gaze));
        add(max(hypot(hx - s * (puffed ? 0.095 : 0.105), (hz + 0.062) * 1.5) - (puffed ? 0.036 : 0.022), skin - (puffed ? 0.016 : 0.009)), M.blush);
        if (brows) { const [lift, worry] = brows, at = 0.056 + lift; draw([[dash(s * u, v, -0.02, at + worry * 0.007, 0.024, at - worry * 0.007, 0.0055), M.hair]]); }
        if (tears) draw([[min(oval(hx - s * 0.078, hz + 0.05 + tears * 0.008, 0.013, 0.03), oval(hx - s * 0.088, hz + 0.075 + tears * 0.022, 0.012, 0.016)), M.tear]]);
      }
      draw(mouth(lips, hx, hz));
    }
    }
    // legs
    if (z - high < D) for (const s of [-1, 1]) {
      const foot = feet?.[s < 0 ? 0 : 1] ?? [s * 0.1, 0.25, 0.09], low = foot[2] - 0.09, knee = pose.knees?.[s < 0 ? 0 : 1] ?? [s * 0.1, 0.27, 0.44 + max(0, low) * 0.25];
      const hip = [s * 0.07, 0.02, 0.45], thigh = limb(x, y, z, hip, knee, 0.075, 0.062), shin = limb(x, y, z, knee, foot, 0.06, 0.045);
      if (min(thigh, shin) < D) {
        const upper = thigh < shin, [a, b] = upper ? [hip, knee] : [knee, foot], far = reached(x, y, z, a, b), all = len(...b.map((c, i) => c - a[i])), off = [x, y, z].map((v, i) => v - a[i] - ((b[i] - a[i]) * far) / all);
        add(min(thigh, shin), M[`jeans:${upper ? 't' : all - far < 0.075 ? 'k' : 's'}${banded(far)}${off[0] * s > 0 && hypot(off[1], off[2]) < 0.017 ? 'l' : ''}`]);
      }
      add(box(x - foot[0], y - foot[1] - 0.035, z - 0.035 - low, 0.042, 0.082, 0.034, 0.026), z - low < 0.022 ? M['shoe:b'] : y - foot[1] > 0.07 ? M['shoe:t'] : M.shoe);
    }
    // What hangs from the waist lies over both thighs, wherever they are, and then hangs from the knees.
    if ((skirt || front === 'apron') && z < 0.62) {
      const ends = [-1, 1].map((s, i) => { const foot = feet?.[i] ?? [s * 0.1, 0.25, 0.09]; return [pose.knees?.[i] ?? [s * 0.1, 0.27, 0.44 + max(0, foot[2] - 0.09) * 0.25], foot]; }), up = max(ends[0][0][2], ends[1][0][2]) < 0.34;
      const [l, r] = ends.map(([[a, b, c]]) => [a * 1.12, b * 0.9, c + (up ? 0.05 : 0)]), mid = l.map((v, i) => (v + r[i]) / 2), waist = [0, 0.01, 0.49], out = up ? 0.108 : 0.092;
      let cloth = meld(min(limb(x, y, z, waist, l, 0.128, out), limb(x, y, z, waist, r, 0.128, out)), limb(x, y, z, waist, mid, 0.13, out), 0.05), end = up ? mid[2] - 0.02 - z : (y - mid[1]) - 0.066;
      if (skirt === 'long') {
        const [a, b] = ends.map(([, foot], i) => [foot[0] * 1.1, foot[1] * 0.8 + mid[1] * 0.2, foot[2] + 0.03]), low = a.map((v, i) => (v + b[i]) / 2);
        cloth = meld(cloth, meld(min(limb(x, y, z, l, a, out, 0.105), limb(x, y, z, r, b, out, 0.105)), limb(x, y, z, mid, low, out, 0.1), 0.04), 0.04);
        end = low[2] - 0.045 - z;
      }
      const far = reached(x, y, z, waist, mid), all = len(...mid.map((c, i) => c - waist[i])), around = Math.atan2(x, up ? y + 0.03 : max(0.1, z - 0.36)) / PI;
      if (skirt) { const d = max(cloth, end, z - 0.53); if (d < D) add(d * 0.9, M[`skirt${['', ':h', ':v', ':hv'][(floor((all - far + 1) / 0.036) % 2 ? 1 : 0) + ((around * 8 + 20) % 1 < 0.36 ? 2 : 0)]}`]); }
      else { const d = max(cloth - 0.006, end - 0.012, z - 0.53, abs(x) - 0.115, up ? 0.02 - y : 0.43 - z); add(d * 0.9, up && abs(z - 0.4) < 0.035 && abs(x) < 0.07 ? M.front2 : M.front); }
    }
    // hoodie
    const trunk = limb(x, y, z, [0, 0.0, 0.48], neck, 0.142, 0.1), hood = egg(x - neck[0], y - neck[1] + 0.045, z - neck[2] - 0.012 - shrug, 0.115, 0.075, 0.07), top = meld(trunk, hood, 0.05);
    if (top < D) {
      // A print the size of a keycap, on the chest and on the back. The body leans, so measure from the middle of it.
      const rise = (z - 0.48) / (neck[2] - 0.48), across = abs(x - neck[0] * rise), tall = abs(rise - 0.52), around = (Math.atan2(x - neck[0] * rise, y - neck[1] * rise) / PI) * 4 + 8;
      const zone = `${across < 0.034 && abs(rise - 0.58) < 0.11 ? 'q' : across < 0.062 && tall < 0.25 ? 'p' : ''}${banded(rise * 0.34)}${(around + 0.35) % 1 < 0.36 ? 'v' : ''}`;
      const fore = y - neck[1] * rise, side = x - neck[0] * rise;
      if (front && fore > 0) {
        // Down the front: a zip, an open shirt or jacket with something else under it, or a suit's shirt and tie. An apron also has a bib.
        const wide = front === 'zip' ? 0.009 : front === 'open' ? 0.033 + 0.02 * max(0, 0.4 - rise) : front === 'lapel' ? max(-0.02, (rise - 0.3) * 0.085) : 0.078;
        if (front !== 'apron') add(max(top - 0.004, across - wide), front === 'lapel' && across < 0.011 ? M.front2 : M.front);
        else add(max(top - 0.008, min(across - wide, max(abs(across - 0.062) - 0.011, 0.7 - rise)), min(rise - 0.76, across - 0.074)), M.front);
      }
      if (bib) {
        // Dungarees: up the chest, and over the shoulders.
        const strap = abs(abs(side) - 0.06) - 0.013, d = max(top - 0.006, min(max(across - 0.066, fore > 0 ? rise - 0.62 : rise - 0.22), strap, rise - 0.1));
        add(d, fore > 0 && ((strap < 0 && abs(rise - 0.6) < 0.05) || (across < 0.03 && abs(rise - 0.4) < 0.09)) ? M.bib2 : M.bib);
      }
      add(top, z < 0.475 + 0.02 * cos(x * 20) ? M.hoodie2 : hood < trunk ? M['hoodie:n'] : M[zone ? `hoodie:${zone}` : 'hoodie']);
    }
    [-1, 1].forEach((s, i) => {
      const from = [neck[0] + s * 0.112, neck[1] - 0.005, neck[2] - 0.055 + shrug], e = elbow[i], h = hands[i];
      const upper = limb(x, y, z, from, e, 0.058, 0.05), fore = limb(x, y, z, e, h, 0.05, 0.043);
      if (min(upper, fore) < D) add(min(upper, fore), upper < fore ? M[`hoodie:a${banded(reached(x, y, z, from, e))}`] : M[`hoodie:f${banded(reached(x, y, z, e, h))}`]);
      const k = 0.24, wrist = h.map((v, j) => v + (e[j] - v) * k);
      add(limb(x, y, z, wrist, h, 0.047, 0.046), M['hoodie2:c']);
      add(ball(x - h[0] - (h[0] - e[0]) * 0.18, y - h[1] - (h[1] - e[1]) * 0.18, z - h[2] - (h[2] - e[2]) * 0.18, 0.038), M.skin);
    });
    if (held) { const [v, w] = spin(y - held[1], z - held[2], held[3]); mug(x - held[0], v, w); }
    if (board) { const [v, w] = spin(y - board[1], z - board[2], board[3]); keyboard(x - board[0], v, w); }
  });
}

// How far a layer gets from the middle of the head: to the sides, down and up. A skirt goes round the lap instead.
const REACH = { style: [0.33, 0.24, 0.44], hair: [0.31, 0.34, 0.33], specs: [0.23, 0.2, 0.19], beard: [0.23, 0.24, 0.1] };
/** The box in the scene that a layer stays inside, so that only what is seen through it has to be traced again. */
function boxOf(wear, pose) {
  const { turn = 0, hop = 0, big = 1 } = pose;
  if (wear.skirt || wear.front || wear.bib) {
    const [x, y] = spin(0, wear.skirt || wear.front === 'apron' ? 0.14 : 0.06 + (pose.lean ?? 0) * 0.5, -turn), out = wear.skirt || wear.front === 'apron' ? 0.38 : 0.27;
    return [[SEAT[0] + x - out, SEAT[1] + y - out, (wear.skirt === 'long' ? -0.02 : wear.skirt || wear.front === 'apron' ? 0.12 : 0.42) + hop], [SEAT[0] + x + out, SEAT[1] + y + out, (wear.skirt ? 0.6 : 0.95 + (pose.bob ?? 0)) + hop]];
  }
  const [out, down, up] = REACH[wear.specs ? 'specs' : wear.beard ? 'beard' : (wear.style ?? 'bare') !== 'bare' ? 'style' : 'hair'], [x, y, z] = skullOf(pose), [a, b] = spin(x, y, -turn);
  return [[SEAT[0] + a - out * big, SEAT[1] + b - out * big, z + hop - down * big], [SEAT[0] + a + out * big, SEAT[1] + b + out * big, z + hop + up * big]];
}
/** Where a line of sight goes into a box and comes out, as distances along it from the viewer's side, or null. */
function through([low, high], from, d) {
  let near = 9, far = -9;
  for (let i = 0; i < 3; i++) { const v = abs(d[i]) < 1e-9 ? 1e-9 : d[i], a = (low[i] - from[i]) / v, b = (high[i] - from[i]) / v; near = min(near, max(a, b)); far = max(far, min(a, b)); }
  return near > far ? [near, far] : null;
}

/** Where on the picture some parts of a pose are, for what is drawn on top. */
function marks(pose) {
  const { turn = 0, head = 0, up = 0, hop = 0, hands, mug: held } = pose, k = skullOf(pose), [fx, fy] = spin(0, 0.17 * cos(up), -head);
  const at = (x, y, z) => { const [a, b] = spin(x, y, -turn); return project(SEAT[0] + a, SEAT[1] + b, z + hop).map(Math.round); };
  return { head: at(k[0], k[1], k[2] + 0.2), face: at(k[0] + fx, k[1] + fy, k[2] + 0.17 * sin(up)), hands: hands.map((h) => at(...h)), ...(held && { mug: at(held[0], held[1], held[2] + 0.05) }) };
}

// --- tracing ------------------------------------------------------------------------------------

let scene = [], open = false;                       // `open` leaves the glass out, so that daylight can come in
function map(x, y, z) {
  D = 9; HIT = 0;
  for (const g of scene) {
    const a = abs(x - g.c[0]) - g.h[0], b = abs(y - g.c[1]) - g.h[1], c = abs(z - g.c[2]) - g.h[2];
    const away = len(max(a, 0), max(b, 0), max(c, 0));
    if (away < D) { if (away > 0.12) { D = min(D, away + 0.02); } else g.draw(x, y, z); }
  }
  if (!open && scene.length > 1) pane(x, y, z);
  return D;
}

const unit = (v) => { const l = len(...v); return v.map((c) => c / l); };
const KEY = unit([0.42, -0.62, 0.92]);              // the room's soft light, over the viewer's shoulder
const SUN = unit([-0.9, -0.3, 0.62]);               // through the window
const LAMP = [0.9, 0.69, 0.985], GLOW = [SCREEN.x - 0.05, SCREEN.y - 0.1, SCREEN.z];

function shadow(x, y, z, d, far, soft) {
  let t = 0.02, s = 1;
  for (let i = 0; i < 48 && t < far; i++) {
    const r = map(x + d[0] * t, y + d[1] * t, z + d[2] * t);
    s = min(s, (soft * r) / t);
    if (s < 0.02) return 0;
    t += max(0.014, r * 0.85);
  }
  return s;
}

const PLANES = ['mat', 'edge', 'ao', 'key', 'sun', 'lamp', 'glow', 'u', 'v'], LIT = ['ao', 'key', 'sun', 'lamp', 'glow'];

/** Does a line from a point, `far` long, pass through one of these boxes? */
const crosses = (boxes, x, y, z, d, far) => boxes.some(({ c, h }) => {
  let from = 0, to = far;
  [x, y, z].forEach((v, i) => { const a = (c[i] - h[i] - 0.15 - v) / (d[i] || 1e-9), b = (c[i] + h[i] + 0.15 - v) / (d[i] || 1e-9); from = max(from, min(a, b)); to = min(to, max(a, b)); });
  return from <= to;
});

/**
 * Trace part of the picture. With `moved`, the boxes around what is not where it was in the
 * room, pixels that none of it can shade are left out. That saves most of the work. With
 * `kept`, so are the ones it can't be in front of. Those come out the same whatever it is, so
 * `kept` remembers them for the next thing to go there.
 */
/**
 * `moved` limits it to what light or sight has to pass, and `kept` holds on to the rest for next time. With `over`, a layer is traced
 * over a picture from before: { plain, box }. What isn't seen through its box, and the room behind it, is as it was.
 */
function trace(x0, y0, w, h, moved, kept, over) {
  const n = w * h, out = Object.fromEntries(PLANES.map((p) => [p, new Uint8Array(n)]));
  const same = [], depth = new Float32Array(n).fill(-99), normal = new Float32Array(n * 3), byte = (v) => max(0, min(255, Math.round(v * 255)));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i;
    if (kept?.has(k)) { const [m, t, N] = kept.get(k); out.mat[k] = m; depth[k] = t; normal.set(N, k * 3); same.push(k); continue; }
    const a = (x0 + i + 0.5 - W / 2) / SCALE, b = (H / 2 - y0 - j - 0.5) / SCALE;
    const ox = AT[0] + R[0] * a + U[0] * b, oy = AT[1] + R[1] * a + U[1] * b, oz = AT[2] + U[2] * b;
    const was = over?.plain, asWas = () => { for (const p of PLANES) out[p][k] = was[p][k]; out.mat[k] = was.all[k]; depth[k] = was.depth[k]; normal.set(was.normal.subarray(k * 3, k * 3 + 3), k * 3); };
    const [near, far] = was ? through(over.box, [ox, oy, oz], C) ?? [-9, 0] : [2.6, -9];
    if (was && was.depth[k] >= near) { asWas(); continue; }
    let t = near, x, y, z, found = false, passed = false;
    open = false;
    for (let s = 0; s < 160 && t > -2.6; s++) {
      if (t < far && was.depth[k] < far) { passed = true; break; }                // out at the back of the box, with nothing met
      x = ox + C[0] * t; y = oy + C[1] * t; z = oz + C[2] * t;
      const d = map(x, y, z);
      if (d < 0.0018) { found = true; break; }
      t -= max(d * 0.8, 0.0015);
    }
    if (passed) { asWas(); continue; }
    if (!found) continue;
    map(x, y, z);
    const m = HIT;
    if (was && m === was.all[k] && !isYours[m] && abs(t - was.depth[k]) < 0.004) { asWas(); continue; }
    out.mat[k] = m;
    depth[k] = t;
    const e = 0.0035;
    const p = map(x + e, y - e, z - e), q = map(x - e, y - e, z + e), r = map(x - e, y + e, z - e), s = map(x + e, y + e, z + e);
    const N = unit([p - q - r + s, -p - q + r + s, -p + q - r + s]);
    normal.set(N, k * 3);
    const light = (at) => { const v = [at[0] - x, at[1] - y, at[2] - z], far = len(...v); return [unit(v), far]; };
    if (moved && ![[KEY, 2.2], [SUN, 3], light(LAMP), light(GLOW), ...(kept ? [[C, 3]] : [])].slice(kept ? 4 : 0).some(([d, far]) => crosses(moved, x, y, z, d, far))) { same.push(k); kept?.set(k, [m, t, N]); continue; }
    let occ = 0, weight = 1;
    for (let i2 = 1; i2 <= 5; i2++) { const g = 0.028 * i2; occ += (g - map(x + N[0] * g, y + N[1] * g, z + N[2] * g)) * weight; weight *= 0.78; }
    out.ao[k] = byte(1 - occ * 3.4);
    const sx = x + N[0] * 0.008, sy2 = y + N[1] * 0.008, sz = z + N[2] * 0.008;
    const facing = (d) => max(0, N[0] * d[0] + N[1] * d[1] + N[2] * d[2]);
    const kd = facing(KEY);
    out.key[k] = byte(kd && kd * (0.25 + 0.75 * shadow(sx, sy2, sz, KEY, 2.2, 9)));
    const point = (at, reach, start) => {
      const v = [at[0] - sx, at[1] - sy2, at[2] - sz], far = len(...v), d = unit(v), f = facing(d);
      return f && (f / (1 + (far / reach) ** 2)) * shadow(sx, sy2, sz, d, far - start, 12);
    };
    out.lamp[k] = m === M.bulb ? 255 : byte(1.5 * point(LAMP, 0.42, 0.05) * (y > 0.4 || z < 0.99 ? 1 : 0.4));
    // The monitor only lights what is in front of it.
    const front = max(0, min(1, (SCREEN.y - y) * 5));
    out.glow[k] = byte(1.6 * point(GLOW, 0.5, 0.05) * front);
    open = true;
    const sd = facing(SUN);
    out.sun[k] = byte(sd && sd * (x > -X ? shadow(sx, sy2, sz, SUN, 3, 40) : 0));
    open = false;
    // Where on its surface a pixel is, for things that are painted live.
    if (m === M.screen) { out.u[k] = byte((x - SCREEN.x) / SCREEN.w / 2 + 0.5); out.v[k] = byte(0.5 - (z - SCREEN.z) / SCREEN.h / 2); }
    if (m === M.chat) { const [u] = spin(x - CHAT.x, y - CHAT.y, -CHAT.turn); out.u[k] = byte(u / CHAT.w / 2 + 0.5); out.v[k] = byte(0.5 - (z - CHAT.z) / CHAT.h / 2); }
    if (m === M.sky) { out.u[k] = byte((y - WIN.y) / WIN.w / 2 + 0.5); out.v[k] = byte(0.5 - (z - WIN.z) / WIN.h / 2); }
    if (m === M.clock) { out.u[k] = byte(0.5 + (y - CLOCK.y) / 0.19); out.v[k] = byte(0.5 - (z - CLOCK.z) / 0.19); }
    if (m === M.led) { out.u[k] = byte(((x + y + z) * 1.7) % 1); }
    if (m === M.floor) {
      // Boards run along the desk, with staggered ends.
      const plank = floor((y + 2) / 0.115), along = x + ((plank * 0.37) % 1) * 1.1 + 5, gap = ((y + 2) / 0.115) % 1;
      out.u[k] = (plank * 53 + floor(along / 0.72) * 97) % 256;
      out.v[k] = gap < 0.11 || (along / 0.72) % 1 < 0.018 ? 255 : 0;
    }
  }
  // Pixel-art edges: a dark line where something nearer overlaps, a light one along edges that catch the key light.
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i;
    if (!out.mat[k]) continue;
    let edge = 0;
    for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const x = i + a, y = j + b;
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const q = y * w + x;
      if (!out.mat[q]) { edge = min(edge, -2.4); continue; }
      if (depth[q] - depth[k] > 0.05) edge = min(edge, -1.5);
      else if (depth[k] - depth[q] > 0.05 && b === -1) edge = max(edge, 0.7);
      else if (b >= 0 && a >= 0 && abs(depth[q] - depth[k]) < 0.03) {
        const bend = [0, 1, 2].reduce((sum, c) => sum + (normal[k * 3 + c] - normal[q * 3 + c]) * KEY[c], 0);
        if (bend > 0.3) edge = max(edge, 0.9);
      }
    }
    out.edge[k] = 128 + Math.round(edge * 40);
  }
  Object.assign(out, { all: out.mat.slice(), depth, normal });                // for tracing layers over it
  for (const k of same) out.mat[k] = 0;
  return out;
}

/** A traced picture without its outermost pixels. Edges need neighbours, so parts of the room are traced a pixel too large. */
const inside = (planes, w, h) => Object.fromEntries(PLANES.map((p) => {
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) out.set(planes[p].subarray((y + 1) * (w + 2) + 1, (y + 1) * (w + 2) + 1 + w), y * w);
  return [p, out];
}));

// --- jobs ------------------------------------------------------------------------------------------

const region = (corners) => {
  const p = corners.map((c) => project(...c)), xs = p.map((a) => a[0]), ys = p.map((a) => a[1]);
  const x = max(0, floor(min(...xs))), y = max(0, floor(min(...ys)));
  return { x, y, w: min(W, Math.ceil(max(...xs))) - x, h: min(H, Math.ceil(max(...ys))) - y };
};
const hull = (a, b) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1 ? b[0] : a[0], i & 2 ? b[1] : a[1], i & 4 ? b[2] : a[2]]);
const YOU = region(hull([-0.95, -0.6, 0], [0.9, 0.75, 1.5]));                  // with room for shadows and for reaching
const CAT = region(hull([-1.04, -0.6, 0], [-0.52, -0.16, 0.24]));

/** All there is in the room, with the player in a pose. A keyboard in their hands isn't on the desk. */
const everything = (pose, tail, wear) => ((inHands = !!POSES[pose].board), [...SHELL, ...FURNITURE, ...(POSES[pose].mug ? [] : [MUG_ON_DESK]), cat(tail), person({ ...POSES[pose], ...wear })]);
const JOBS = [
  // The picture itself is cut into strips so that every processor core has something to do.
  ...Array.from({ length: 6 }, (_, i) => ({ name: `strip${i}`, pose: RESTING, tail: 0, x: 0, y: i * 47, w: W, h: 47 })),
  ...Object.keys(POSES).map((pose) => ({ name: pose, pose, tail: 0, ...YOU })),
  { name: 'tail', pose: RESTING, tail: 1, ...CAT },
  ...Object.keys(POSES).map((pose) => ({ name: `layers/${pose}`, pose, layers: Object.keys(LAYERS), tail: 0, ...YOU })),
];

/** One of the files there already is, unpacked. */
function before(name) {
  let file = readFileSync(new URL(`../assets/${name}`, import.meta.url));
  if (file[0] === 0x1f) file = gunzipSync(file);
  return unpack(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
}

/** Tell a file from before about materials that were added at the end of the list since. */
function addMats(name) {
  const raw = readFileSync(new URL(`../assets/${name}`, import.meta.url)), packed = raw[0] === 0x1f, file = packed ? gunzipSync(raw) : raw, size = file.readUInt32LE(0), head = JSON.parse(file.subarray(4, 4 + size));
  if (head.mats.length === MATS.length) return;
  if (head.mats.some((m, i) => m !== MATS[i])) throw new Error(`${name} has other materials. Run npm run room and npm run life.`);
  write(name, { ...head, mats: MATS }, [file.subarray(4 + size)], packed ? (all) => gzipSync(all, { level: 9 }) : undefined);
}

/** A length, a JSON header padded to four bytes, then the planes. */
export function write(name, head, planes, pack = (file) => file) {
  let json = JSON.stringify(head);
  while (Buffer.byteLength(json) % 4) json += ' ';
  const size = Buffer.alloc(4);
  size.writeUInt32LE(Buffer.byteLength(json));
  const file = pack(Buffer.concat([size, Buffer.from(json), ...planes.map((p) => Buffer.from(p))]));
  writeFileSync(fileURLToPath(new URL(`../assets/${name}`, import.meta.url)), file);
  return `${name} ${(file.length / 1024).toFixed(0)} KB`;
}

if (isMainThread && process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  // ONLY=cap,afro draws just those layers again, over the room.bin and you.bin there already are. ONLY=layers draws all of them, and
  // ONLY=bare the player without headphones, which goes under the rest.
  const only = process.env.ONLY?.split(','), layers = ['bare', ...Object.keys(LAYERS)].filter((l) => !only || only.includes('layers') || only.includes(l));
  if (!layers.length) throw new Error(`There is no layer called ${only}`);
  const started = Date.now(), results = {}, size = (j) => j.w * j.h * (j.layers ? 9 : 1), todo = JOBS.filter((j) => !only || j.layers).map((j) => (j.layers ? { ...j, layers } : j)).sort((a, b) => size(b) - size(a));
  await Promise.all(Array.from({ length: Number(process.env.WORKERS) || Math.max(1, Math.min(16, availableParallelism() - 2)) }, () => new Promise((done, fail) => {
    const w = new Worker(new URL(import.meta.url), { workerData: 'trace' });
    const next = () => { const job = todo.shift(); if (job) w.postMessage(job); else { w.terminate(); done(); } };
    w.on('message', ({ name, planes }) => { results[name] = planes; next(); });
    w.on('error', fail);
    next();
  })));
  const strips = JOBS.filter((j) => j.name.startsWith('strip')), room = only ? before('room.bin').room : Object.fromEntries(PLANES.map((p) => [p, Buffer.concat(strips.map((j) => results[j.name][p]))]));
  /** Keep what differs from the room, and blank the rest. Material 0 is nothing at all, so the room shows through. */
  const changed = ({ name, x, y, w, h }) => {
    const r = results[name], on = [];
    for (let k = 0; k < w * h; k++) { const q = (y + floor(k / w)) * W + x + (k % w); if (!r.mat[k]) continue; if (r.mat[k] !== room.mat[q] || PLANES.some((p) => abs(r[p][k] - room[p][q]) > 8)) on.push(k); }
    const xs = on.map((k) => k % w), ys = on.map((k) => floor(k / w)), low = (v) => v.reduce((a, b) => min(a, b)), high = (v) => v.reduce((a, b) => max(a, b));
    const x0 = low(xs), y0 = low(ys), w2 = high(xs) - x0 + 1, h2 = high(ys) - y0 + 1, planes = PLANES.map(() => new Uint8Array(w2 * h2));
    // Light in 32 steps looks the same and packs better.
    for (const k of on) PLANES.forEach((p, i) => { planes[i][(floor(k / w) - y0) * w2 + (k % w) - x0] = LIT.includes(p) ? min(255, Math.round(r[p][k] / 8) * 8) : r[p][k]; });
    return { head: { name, x: x + x0, y: y + y0, w: w2, h: h2, ...(POSES[name] && marks(POSES[name])) }, planes };
  };
  /**
   * What a layer changes about a pose, for src/room/wardrobe.js to put over it. Most of it is the same, so this is small. `bare` is measured
   * from the pose in you.bin, and the others from that. The pose the room is drawn with isn't in you.bin, but in the room's own picture.
   */
  const changes = (layer, pose) => {
    const all = results[`layers/${pose}`], r = all[layer], plain = layer === 'bare' ? null : all.bare, base = results[pose], { x, y, w, h } = YOU, on = [], gone = new Set();
    for (let k = 0; k < w * h; k++) {
      if (!r.mat[k]) continue;                       // it doesn't come near this
      const q = (y + floor(k / w)) * W + x + (k % w), same = (planes, at) => r.mat[k] === planes.mat[at] && PLANES.every((p) => abs(r[p][k] - planes[p][at]) <= 8);
      if (plain?.mat[k] ? same(plain, k) : pose !== RESTING && base.mat[k] ? same(base, k) : same(room, q)) continue;
      if (pose !== RESTING && same(room, q)) gone.add(k);
      on.push(k);
    }
    if (!on.length) return null;
    const xs = on.map((k) => k % w), ys = on.map((k) => floor(k / w)), low = (v) => v.reduce((a, b) => min(a, b)), high = (v) => v.reduce((a, b) => max(a, b));
    const x0 = low(xs), y0 = low(ys), w2 = high(xs) - x0 + 1, h2 = high(ys) - y0 + 1, planes = PLANES.map(() => new Uint8Array(w2 * h2));
    for (const k of on) PLANES.forEach((p, i) => { planes[i][(floor(k / w) - y0) * w2 + (k % w) - x0] = p === 'mat' && gone.has(k) ? BARE : gone.has(k) ? 0 : LIT.includes(p) ? min(255, Math.round(r[p][k] / 8) * 8) : r[p][k]; });
    return { head: { name: pose, x: x + x0, y: y + y0, w: w2, h: h2, ...(pose === RESTING && layer === 'bare' && marks(POSES[pose])) }, planes };
  };
  /** Write what each layer changes about every pose. */
  const wear = () => {
    mkdirSync(new URL('../assets/wear', import.meta.url), { recursive: true });
    return layers.map((layer) => {
      const all = Object.keys(POSES).map((pose) => changes(layer, pose)).filter(Boolean);
      return write(`wear/${layer}-desk.bin`, { w: 0, h: 0, mats: MATS, planes: PLANES, sprites: all.map((s) => s.head) }, all.flatMap((s) => s.planes), (file) => gzipSync(file, { level: 9 }));
    });
  };
  if (only) {
    for (const file of ['room.bin', 'you.bin', 'life.bin']) addMats(file);
    for (const [name, p] of Object.entries(before('you.bin').sprites)) {
      const planes = results[name] = Object.fromEntries(PLANES.map((q) => [q, new Uint8Array(YOU.w * YOU.h)]));
      for (let k = 0; k < p.w * p.h; k++) for (const q of PLANES) planes[q][(p.y - YOU.y + floor(k / p.w)) * YOU.w + p.x - YOU.x + (k % p.w)] = p[q][k];
    }
    console.log(`${wear().join(', ')}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
    process.exit();
  }
  const tail = changed(JOBS.find((j) => j.name === 'tail')), you = Object.keys(POSES).filter((p) => p !== RESTING).map((name) => changed({ name, ...YOU }));
  const shelf = SHELVES.flatMap((h) => Array.from({ length: 6 }, (_, i) => project(-0.36 + i * 0.252, BACK - 0.1, h + 0.014).map(Math.round)));
  const header = {
    cat: project(-0.67, -0.4, 0.2).map(Math.round), glare: project(SCREEN.x, SCREEN.y - 0.05, SCREEN.z).map(Math.round), bulb: project(0.9, 0.69, 0.99).map(Math.round),
    w: W, h: H, mats: MATS, planes: PLANES, shelf,
    mug: project(...MUG, DESK + 0.1).map(Math.round), ...marks(POSES[RESTING]), sprites: [tail.head],
  };
  const done = [
    write('room.bin', header, [...PLANES.map((p) => room[p]), ...tail.planes]),
    // Mostly blank, so it packs down to a small part of its size.
    write('you.bin', { w: 0, h: 0, mats: MATS, planes: PLANES, sprites: you.map((s) => s.head) }, you.flatMap((s) => s.planes), (file) => gzipSync(file, { level: 9 })),
  ];
  console.log(`${[...done, ...wear()].join(', ')}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
} else if (!isMainThread && workerData === 'trace') {
  parentPort.on('message', (job) => {
    open = false;
    if (job.layers) {
      // First the player with nothing on their head, then each layer over that.
      const pose = { ...POSES[job.pose], ...PLAIN }, boxes = Object.values(LAYERS).map((wear) => boxOf(wear, pose)), planes = {}, at = [job.x - 1, job.y - 1, job.w + 2, job.h + 2];
      scene = everything(job.pose, job.tail, PLAIN);
      const plain = trace(...at, boxes.map(([a, b]) => group(...a, ...b)), new Map());
      planes.bare = inside(plain, job.w, job.h);
      for (const layer of job.layers) {
        if (layer === 'bare') continue;
        scene = everything(job.pose, job.tail, { ...PLAIN, ...LAYERS[layer] });
        planes[layer] = inside(trace(...at, null, null, { plain, box: boxOf(LAYERS[layer], pose) }), job.w, job.h);
        // What was left alone is nothing new.
        for (let k = 0; k < planes[layer].mat.length; k++) if (PLANES.every((p) => planes[layer][p][k] === (p === 'mat' ? planes.bare.mat[k] || planes[layer].mat[k] : planes.bare[p][k]))) planes[layer].mat[k] = 0;
      }
      parentPort.postMessage({ name: job.name, planes });
      return;
    }
    scene = everything(job.pose, job.tail);
    parentPort.postMessage({ name: job.name, planes: inside(trace(job.x - 1, job.y - 1, job.w + 2, job.h + 2, POSES[job.name] && [person(POSES[RESTING]), person(POSES[job.pose]), ...(POSES[job.pose].mug ? [MUG_ON_DESK] : []), ...(POSES[job.pose].board ? [BOARD_ON_DESK] : [])]), job.w, job.h) });
  });
}

// For tools/life.mjs, which bakes everything else that moves, and tools/hall.mjs. `bare` leaves out this room's window.
export const setScene = (groups, bare = false) => { scene = groups; open = bare; };
export { BACK, DESK, LAYERS, PLAIN, boxOf, isYours, through, LIT, M, MATS, MUG_ON_DESK, PLANES, FURNITURE, SEAT, SHELL, W, H, HIT, X, WIN, YOU, everything, add, ball, box, cat, egg, group, hull, inside, casement, foliage, len, limb, look, map, meld, person, post, region, spin, trace, unit };
