// Models what moves in the player's room apart from the player, and bakes it to
// life.bin: node tools/life.mjs. That is the cat, its tree, a robot vacuum, the
// plant and the curtains. src/room/room-life.js decides when each of them moves.
//
// The first sprite, `bare`, is not a sprite but a correction: the room as room.bin
// has it, with the tree and the vacuum's dock put in and the cat taken out. The
// others hold what differs from that. So bake this again after room.bin.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { gzipSync } from 'node:zlib';
import { unpack } from '../src/room/room-paint.js';
import { POSES, RESTING } from './poses.mjs';
import { FURNITURE, H, isYours, LIT, M, MATS, MUG_ON_DESK, PLANES, SHELL, W, add, ball, box, casement, cat, egg, foliage, group, hull, inside, limb, meld, person, post, project, region, setScene, spin, trace } from './room.mjs';

const { min, max, abs, hypot, sin, cos, floor, round, atan2, PI } = Math;

// --- the cat, awake -----------------------------------------------------------------------
//
// at     where it stands, and `dir` the way it faces
// hip    [forward, up, size], and `chest` the same
// paws   hind left, hind right, front left, front right, each [forward, left, up]
// head   [forward, up], and `look` turns it [left, up, over]
// tail   [forward, left, up] of the middle and of the tip
// eyes   'open', 'shut' or 'happy'

const SIT = { hip: [-0.035, 0.078, 0.082], chest: [0.03, 0.19, 0.056], paws: [[0.055, 0.075, 0.02], [0.055, -0.075, 0.02], [0.075, 0.026, 0.018], [0.075, -0.026, 0.018]], head: [0.05, 0.3], tail: [[-0.13, 0.09, 0.03], [-0.03, 0.17, 0.028]] };
const STAND = { hip: [-0.085, 0.13, 0.058], chest: [0.08, 0.135, 0.056], paws: [[-0.09, 0.035, 0.018], [-0.09, -0.035, 0.018], [0.09, 0.032, 0.018], [0.09, -0.032, 0.018]], head: [0.145, 0.215], tail: [[-0.2, 0.0, 0.2], [-0.185, 0.0, 0.31]] };
const LOAF = { hip: [-0.055, 0.075, 0.075], chest: [0.045, 0.075, 0.068], paws: [[-0.03, 0.05, 0.02], [-0.03, -0.05, 0.02], [0.09, 0.03, 0.02], [0.09, -0.03, 0.02]], head: [0.1, 0.168], tail: [[-0.12, 0.08, 0.035], [0.0, 0.115, 0.03]] };
const CROUCH = { hip: [-0.085, 0.09, 0.062], chest: [0.065, 0.075, 0.055], paws: [[-0.07, 0.05, 0.018], [-0.07, -0.05, 0.018], [0.095, 0.034, 0.018], [0.095, -0.034, 0.018]], head: [0.13, 0.13], tail: [[-0.2, 0.0, 0.05], [-0.27, 0.03, 0.04]] };
const STRETCH = { hip: [-0.095, 0.165, 0.058], chest: [0.055, 0.082, 0.052], paws: [[-0.1, 0.035, 0.018], [-0.1, -0.035, 0.018], [0.19, 0.036, 0.016], [0.19, -0.036, 0.016]], head: [0.125, 0.12], tail: [[-0.17, 0.0, 0.27], [-0.11, 0.0, 0.36]] };
const LEAP = { hip: [-0.1, 0.09, 0.056], chest: [0.07, 0.17, 0.054], paws: [[-0.2, 0.03, 0.02], [-0.19, -0.03, 0.015], [0.17, 0.03, 0.17], [0.17, -0.03, 0.185]], head: [0.135, 0.25], tail: [[-0.2, 0.0, 0.08], [-0.29, 0.0, 0.05]] };
const DROP = { hip: [-0.085, 0.17, 0.056], chest: [0.07, 0.1, 0.054], paws: [[-0.14, 0.03, 0.12], [-0.13, -0.03, 0.12], [0.13, 0.03, 0.0], [0.13, -0.03, 0.0]], head: [0.135, 0.15], tail: [[-0.16, 0.0, 0.27], [-0.13, 0.0, 0.35]] };

function kitty({ at, dir, hip, chest, paws, head, look = [0, 0, 0], tail, eyes = 'open' }) {
  const [ax, ay, az] = at, wide = 0.4;
  return group(ax - wide, ay - wide, az - 0.02, ax + wide, ay + wide, az + 0.46, (x, y, z) => {
    const [u, v] = spin(x - ax, y - ay, dir), w = z - az;
    let body = limb(u, v * 0.92, w, [hip[0], 0, hip[1]], [chest[0], 0, chest[1]], hip[2], chest[2]);
    paws.forEach((p, i) => {
      const from = i < 2 ? [hip[0], (i ? -1 : 1) * 0.036, hip[1] - 0.01] : [chest[0] + 0.01, (i % 2 ? -1 : 1) * 0.03, chest[1] - 0.012];
      body = meld(body, limb(u, v, w, from, p, i < 2 ? 0.036 : 0.026, 0.02), 0.02);
      add(ball(u - p[0] - 0.008, v - p[1], (w - p[2]) * 1.15, 0.022), M.white);
    });
    const top = w > hip[1] + (chest[1] - hip[1]) * ((u - hip[0]) / (chest[0] - hip[0])) + 0.012;
    add(body, top && floor((u + 2) * 24) % 3 === 0 ? M.cat2 : M.cat);
    // The tail starts at the hip and bends once.
    const root = [hip[0] - hip[2] * 0.75, 0, hip[1] + 0.02], [mid, tip] = tail;
    add(meld(limb(u, v, w, root, mid, 0.023, 0.021), limb(u, v, w, mid, tip, 0.021, 0.018), 0.02), M.cat);
    add(ball(u - tip[0], v - tip[1], w - tip[2], 0.021), M.cat2);
    // the head, in its own frame
    const [hx, hy] = spin(u - head[0], v, look[0]), [a, c0] = spin(hx, w - head[1], look[1]), [b, c] = spin(hy, c0, look[2]);
    add(egg(a, b, c, 0.064, 0.072, 0.062), c > 0.036 && abs(b) < 0.05 && floor((b + 1) * 50) % 2 ? M.cat2 : M.cat);
    for (const s of [-1, 1]) add(limb(a, b, c, [0, s * 0.036, 0.04], [-0.004, s * 0.052, 0.098], 0.027, 0.006), M.cat2);
    add(egg(a - 0.046, b, c + 0.02, 0.026, 0.032, 0.02), M.white);
    add(ball(a - 0.072, b, c + 0.012, 0.0095), M.nose);
    for (const s of [-1, 1]) {
      if (eyes === 'open') add(egg(a - 0.054, b - s * 0.031, c - 0.012, 0.012, 0.0115, 0.016), M.ink);
      else add(egg(a - 0.056, b - s * 0.031, c - (eyes === 'happy' ? 0.016 : 0.006), 0.012, 0.016, 0.006), M.ink);
    }
  });
}

/** One of eight steps of a walk, `far` along the way. Legs on opposite corners move together. */
function walking(from, dir, far, step) {
  const swing = sin((step / 4) * 2 * PI), lift = cos((step / 4) * 2 * PI), foot = (u, v, s) => [u + 0.045 * swing * s, v, 0.018 + max(0, lift * s) * 0.026];
  return { ...STAND, at: [from[0] + cos(dir) * far, from[1] + sin(dir) * far, 0], dir, hip: [-0.085, 0.13 + 0.004 * lift, 0.058], paws: [foot(-0.09, 0.035, 1), foot(-0.09, -0.035, -1), foot(0.09, 0.032, -1), foot(0.09, -0.032, 1)], tail: [[-0.2, 0.0, 0.21], [-0.2 + 0.015 * swing, 0.04 * swing, 0.315]] };
}

/** The top of an arc, `p` of the way from one place to another. */
const arc = (a, b, p, high) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, a[2] + (b[2] - a[2]) * p + high * 4 * p * (1 - p)];
const towards = (a, b) => atan2(b[1] - a[1], b[0] - a[0]);

// --- what it climbs on --------------------------------------------------------------------------

const MIDDLE = [-0.99, -0.07, 0.352], TOP = [-1.05, 0.14, 0.672];
const TREE = group(-1.19, -0.22, 0, -0.84, 0.34, 0.7, (x, y, z) => {
  add(box(x + 1.02, y - 0.06, z - 0.016, 0.15, 0.24, 0.016, 0.01), M.rugA);
  for (const [px, py, tall] of [[-0.99, -0.07, 0.335], [-1.06, 0.2, 0.655]]) add(post(x - px, y - py, z - tall / 2, 0.028 + 0.0022 * sin(z * 260), tall / 2) * 0.8, M.card);
  add(box(x - MIDDLE[0], y - MIDDLE[1], z - 0.334, 0.115, 0.115, 0.018, 0.014), z > 0.342 ? M.rugB : M.rugA);
  add(box(x - TOP[0], y - TOP[1], z - 0.654, 0.115, 0.15, 0.018, 0.014), z > 0.662 ? M.rugB : M.rugA);
});
/** A ball on a string, which hangs from the top. */
const toy = (swing = 0) => group(-1.0, -0.15, 0.36, -0.84, 0.16, 0.66, (x, y, z) => {
  const end = [-0.93, 0.03 + swing, 0.47 + abs(swing) * 0.25];
  add(limb(x, y, z, [-0.945, 0.03, 0.64], end, 0.004), M.wire);
  add(ball(x - end[0], y - end[1], z - end[2] + 0.02, 0.026), M.accent);
});

// --- the vacuum ------------------------------------------------------------------------------------

const DOCKED = [0.53, 0.52], BOXES = [0.5, -0.26], FEET = [-0.1, -0.47], STEP = 0.034;
const DOCK = group(0.62, 0.42, 0, 0.69, 0.62, 0.14, (x, y, z) => {
  add(box(x - 0.66, y - DOCKED[1], z - 0.055, 0.018, 0.075, 0.055, 0.008), M.dark);
  add(box(x - 0.645, y - DOCKED[1], z - 0.085, 0.006, 0.03, 0.006), M.led);
});
const vacuum = ([ax, ay], dir = 0) => group(ax - 0.12, ay - 0.12, 0, ax + 0.12, ay + 0.12, 0.11, (x, y, z) => {
  const [u, v] = spin(x - ax, y - ay, dir), r = hypot(u, v);
  add(post(u, v, z - 0.04, 0.104, 0.03, 0.012), z < 0.034 || (u > 0.066 && z < 0.062) ? M.dark : M.plastic);
  add(max(abs(r - 0.062) - 0.007, abs(z - 0.07) - 0.004), M.led);
  add(post(u + 0.03, v, z - 0.074, 0.026, 0.012, 0.005), M.dark);
});

/** The way out from under the desk, past the boxes and round to the player's feet, as evenly spaced steps with the corners rounded off. */
const ROUTE = (() => {
  const via = [DOCKED, [0.51, 0.18], BOXES, [0.27, -0.42], FEET], fine = [], out = [];
  for (let i = 0; i < via.length - 1; i++) for (let s = 0; s < 40; s++) {
    const t = s / 40, [a, b, c, d] = [via[max(0, i - 1)], via[i], via[i + 1], via[min(via.length - 1, i + 2)]];
    fine.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)));
  }
  fine.push(FEET);
  let left = 0;
  fine.forEach((p, i) => { left -= i ? hypot(p[0] - fine[i - 1][0], p[1] - fine[i - 1][1]) : 0; if (left <= 0) { out.push(p); left = STEP; } });
  return out.map((p, i) => ({ at: p, dir: towards(p, out[i + 1] ?? [p[0] - 1, p[1] - 0.1]) }));
})();
const NEAR_BOXES = ROUTE.reduce((best, { at }, i) => (hypot(at[0] - BOXES[0], at[1] - BOXES[1]) < hypot(ROUTE[best].at[0] - BOXES[0], ROUTE[best].at[1] - BOXES[1]) ? i : best), 0);

// --- what there is to bake ----------------------------------------------------------------------------

const HOME = [-0.78, -0.36, 0], SIDE = [-0.36, -0.4, 0], PARCEL = [0.89, -0.28, 0.392];
const FOOT = [-0.85, -0.2, 0];                         // of the tree
const seat = (i) => [...ROUTE[i].at, 0.086], LAST = ROUTE.length - 1;
const around = ([x, y, z], r = 0.36) => region(hull([x - r, y - r, max(0, z - 0.4)], [x + r, y + r, z + 0.44]));
const one = (pose, extra) => ({ draw: () => [kitty(pose), ...(extra ?? [])], at: around(pose.at) });

const JOBS = {};
// asleep, where room.mjs has it
const NAP = region(hull([-1.12, -0.66, 0], [-0.42, -0.06, 0.34]));
JOBS.sleepA = { draw: () => [cat(0)], at: NAP };
JOBS.sleepB = { draw: () => [group(-1.06, -0.6, 0, -0.46, -0.1, 0.31, (x, y, z) => cat(0).draw(x, y, z / 1.055))], at: NAP };
JOBS.sleepTail = { draw: () => [cat(1)], at: NAP };
// waking up
const lying = { ...LOAF, at: HOME, dir: -0.35 };
JOBS.wake = one({ ...lying, look: [-0.5, 0.05, 0], eyes: 'shut' });
JOBS.wakeUp = one({ ...lying, look: [-0.5, 0.15, 0] });
JOBS.wakeHappy = one({ ...lying, look: [-0.6, 0.2, 0.15], eyes: 'happy' });
JOBS.stretch = one({ ...STRETCH, at: [-0.76, -0.38, 0], dir: -0.15, look: [-0.5, 0.2, 0], eyes: 'shut' });
JOBS.homeSit = one({ ...SIT, at: HOME, dir: -0.6, look: [-0.3, 0, 0] });
// to the player's side and back
const across = hypot(SIDE[0] - HOME[0], SIDE[1] - HOME[1]), out = towards(HOME, SIDE), steps = 12;
for (let i = 0; i < steps; i++) {
  JOBS[`go${i}`] = one(walking(HOME, out, (across * (i + 0.5)) / steps, i));
  JOBS[`back${i}`] = one(walking(SIDE, out + PI, (across * (i + 0.5)) / steps, i));
}
const beside = { ...SIT, at: SIDE, dir: 0.25 }, tails = [[[-0.13, 0.09, 0.03], [-0.03, 0.17, 0.028]], [[-0.14, 0.08, 0.035], [-0.12, 0.18, 0.05]], [[-0.15, 0.05, 0.04], [-0.2, 0.14, 0.085]]];
['A', 'B', 'C'].forEach((n, i) => { JOBS[`side${n}`] = one({ ...beside, tail: tails[i], look: [0.5, 0.35, 0] }); });
JOBS.sideYou = one({ ...beside, look: [-1.0, 0.1, 0] });
JOBS.sideBlink = one({ ...beside, look: [-1.0, 0.1, 0], eyes: 'shut' });
JOBS.sideHappy = one({ ...beside, look: [0.5, 0.42, 0.2], eyes: 'happy' });
// One paw up to be licked.
const lick = (up) => ({ ...beside, paws: [...beside.paws.slice(0, 3), [0.1, -0.03, up]], look: [-0.7, -0.35, 0], eyes: 'shut' });
JOBS.washA = one(lick(0.215)); JOBS.washB = one(lick(0.24));
// up the tree and down again
const climb = towards(HOME, FOOT), reach = hypot(FOOT[0] - HOME[0], FOOT[1] - HOME[1]);
for (let i = 0; i < 4; i++) {
  JOBS[`tree${i}`] = one(walking(HOME, climb, (reach * (i + 0.5)) / 4, i));
  JOBS[`untree${i}`] = one(walking(FOOT, climb + PI, (reach * (i + 0.5)) / 4, i));
}
const hopping = (name, a, b, high, first, then = {}) => [0.3, 0.68].forEach((p, i) => { JOBS[`${name}${i}`] = one({ ...(i ? DROP : LEAP), ...then, at: arc(a, b, p, high), dir: first ?? towards(a, b) }); });
JOBS.ready = one({ ...CROUCH, at: FOOT, dir: towards(FOOT, MIDDLE), look: [0, 0.5, 0] });
hopping('up', FOOT, MIDDLE, 0.12);
JOBS.middle = one({ ...CROUCH, at: MIDDLE, dir: towards(MIDDLE, TOP), look: [0, 0.6, 0] });
hopping('top', MIDDLE, TOP, 0.12);
const perched = { ...SIT, at: TOP, dir: PI - 0.25 }, hang = [[[-0.13, 0.02, 0.0], [-0.15, 0.03, -0.13]], [[-0.13, 0.03, 0.0], [-0.15, 0.08, -0.12]], [[-0.13, 0.0, 0.0], [-0.15, -0.04, -0.125]]];
['A', 'B', 'C'].forEach((n, i) => { JOBS[`perch${n}`] = one({ ...perched, tail: hang[i] }); });
JOBS.perchUp = one({ ...perched, tail: hang[1], look: [-0.35, 0.3, 0.1] });
JOBS.perchYou = one({ ...perched, tail: hang[0], look: [1.9, 0.0, 0] });
JOBS.perchBlink = one({ ...perched, tail: hang[2], look: [1.9, 0.0, 0], eyes: 'shut' });
JOBS.stalkA = one({ ...CROUCH, at: TOP, dir: PI - 0.1, look: [0, 0.35, 0], tail: [[-0.18, 0.02, 0.03], [-0.2, 0.06, -0.05]] });
JOBS.stalkB = one({ ...CROUCH, at: TOP, dir: PI - 0.1, look: [0, 0.35, 0], tail: [[-0.18, -0.02, 0.03], [-0.2, -0.05, -0.05]], hip: [-0.085, 0.098, 0.062] });
hopping('down', TOP, MIDDLE, 0.05);
JOBS.midway = one({ ...CROUCH, at: MIDDLE, dir: towards(MIDDLE, FOOT), look: [0, -0.2, 0] });
hopping('floor', MIDDLE, FOOT, 0.05);
// on the vacuum, off at the boxes, and back
const rider = { ...SIT, dir: -0.75, tail: [[-0.09, 0.09, 0.03], [0.0, 0.12, 0.025]] };
hopping('on', SIDE, seat(LAST), 0.1);
for (let i = NEAR_BOXES; i <= LAST; i++) JOBS[`ride${i}`] = { draw: () => [vacuum(ROUTE[i].at, ROUTE[i].dir), kitty({ ...rider, at: seat(i), look: [i % 8 < 4 ? 0.1 : -0.1, 0.05, 0], eyes: i % 11 === 5 ? 'shut' : 'open' })], at: around(seat(i), 0.3) };
hopping('box', seat(NEAR_BOXES), PARCEL, 0.12);
const loaf = { ...LOAF, at: PARCEL, dir: -0.95 };
JOBS.loafA = one(loaf); JOBS.loafB = one({ ...loaf, chest: [0.045, 0.079, 0.07], hip: [-0.055, 0.079, 0.077] });
JOBS.loafShut = one({ ...loaf, eyes: 'shut' }); JOBS.loafLook = one({ ...loaf, look: [-0.9, 0.05, 0] }); JOBS.loafHappy = one({ ...loaf, look: [0.1, 0.12, 0.15], eyes: 'happy' });
JOBS.unbox = one({ ...CROUCH, at: PARCEL, dir: towards(PARCEL, seat(NEAR_BOXES)), look: [0, -0.3, 0] });
hopping('ride-on', PARCEL, seat(NEAR_BOXES), 0.06);
hopping('off', seat(LAST), SIDE, 0.08);
// the vacuum by itself
ROUTE.forEach(({ at, dir }, i) => { JOBS[`vac${i}`] = { draw: () => [vacuum(at, dir)], at: region(hull([at[0] - 0.2, at[1] - 0.2, 0], [at[0] + 0.2, at[1] + 0.2, 0.12])) }; });
// a draught
const stirred = (part, moved) => FURNITURE.map((g) => (g.c.every((v, i) => abs(v - part.c[i]) < 1e-9) ? moved : g));
const PANE = region(hull([-1.25, -0.4, 0.5], [-0.95, 0.72, 1.52])), LEAVES = region(hull([-1.2, 0.4, 0], [-0.72, 0.95, 1.05]));
[[0.022, 1.2], [0.05, 2.4], [0.075, 3.4]].forEach(([air, ripple], i) => { JOBS[`gust${i}`] = { room: () => stirred(casement(), casement(air, ripple)), at: PANE }; });
[0.03, 0.055, -0.025].forEach((sway, i) => { JOBS[`sway${i}`] = { room: () => stirred(foliage(), foliage(sway)), at: LEAVES }; });
const DANGLE = region(hull([-1.04, -0.2, 0.3], [-0.8, 0.2, 0.68]));
[-0.07, 0.07].forEach((swing, i) => { JOBS[`toy${i}`] = { toy: swing, at: DANGLE }; });
// the room without any of it
const STRIPS = Array.from({ length: 12 }, (_, i) => ({ x: 0, y: i * 24, w: W, h: min(24, H - i * 24) })).filter((s) => s.h > 0);
STRIPS.forEach((at, i) => { JOBS[`bare${i}`] = { at }; });

const sceneOf = ({ draw, room, toy: swing }) => [...SHELL, ...(room?.() ?? FURNITURE), MUG_ON_DESK, TREE, toy(swing), DOCK, person(POSES[RESTING]), ...(draw?.() ?? [])];

// --- baking ---------------------------------------------------------------------------------------------

if (isMainThread && process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const only = process.argv[2] && new RegExp(`^(bare\\d+|${process.argv[2]})$`);       // to try out a few
  const started = Date.now(), results = {}, todo = Object.entries(JOBS).filter(([n]) => !only || only.test(n)).sort(([, a], [, b]) => b.at.w * b.at.h - a.at.w * a.at.h).map(([n]) => n), names = todo.filter((n) => !n.startsWith('bare'));
  await Promise.all(Array.from({ length: Number(process.env.WORKERS ?? 4) }, () => new Promise((done, fail) => {
    const w = new Worker(new URL(import.meta.url), { workerData: 'life' });
    const next = () => { const name = todo.shift(); if (name) w.postMessage(name); else { w.terminate(); done(); } };
    w.on('message', ({ name, planes }) => { results[name] = planes; next(); });
    w.on('error', fail);
    next();
  })));
  const file = readFileSync(new URL('../assets/room.bin', import.meta.url)), { room } = unpack(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
  if (unpack(file.buffer.slice(file.byteOffset, file.byteOffset + file.length)).mats.join() !== MATS.join()) throw new Error('room.bin is older than room.mjs. Run npm run room first.');
  const bare = Object.fromEntries(PLANES.map((p) => [p, Buffer.concat(STRIPS.map((_, i) => results[`bare${i}`][p]))]));
  const cats = ['cat', 'cat2', 'nose', 'white', 'ink'].map((m) => M[m]), mine = [...cats, M.led, M.plastic, M.dark];
  /** What differs from `under`. Anything that shows the player is left out, for they may have moved. */
  const changed = (name, r, { x, y, w, h }, under, rough) => {
    const on = [];
    for (let k = 0; k < w * h; k++) {
      const q = (y + floor(k / w)) * W + x + (k % w);
      if (rough && isYours[r.mat[k]]) continue;
      if (r.mat[k] !== under.mat[q] || PLANES.some((p) => abs(r[p][k] - under[p][q]) > (rough ? (mine.includes(r.mat[k]) ? 0 : 10) : 0))) on.push(k);
    }
    const xs = on.map((k) => k % w), ys = on.map((k) => floor(k / w)), low = (v) => v.reduce((a, b) => min(a, b)), high = (v) => v.reduce((a, b) => max(a, b));
    const x0 = low(xs), y0 = low(ys), w2 = high(xs) - x0 + 1, h2 = high(ys) - y0 + 1, planes = PLANES.map(() => new Uint8Array(w2 * h2));
    for (const k of on) PLANES.forEach((p, i) => { planes[i][(floor(k / w) - y0) * w2 + (k % w) - x0] = rough && LIT.includes(p) ? min(255, round(r[p][k] / 8) * 8) : r[p][k]; });
    const cat3 = on.filter((k) => cats.slice(0, 3).includes(r.mat[k])), mid = cat3.length && [round((min(...cat3.map((k) => k % w)) + max(...cat3.map((k) => k % w))) / 2) + x, min(...cat3.map((k) => floor(k / w))) + y];
    return { head: { name, x: x + x0, y: y + y0, w: w2, h: h2, ...(mid && { ears: mid }) }, planes };
  };
  const sprites = [changed('bare', bare, { x: 0, y: 0, w: W, h: H }, room, false), ...names.map((name) => changed(name, results[name], JOBS[name].at, bare, true))];
  const header = { w: 0, h: 0, mats: MATS, planes: PLANES, route: ROUTE.length, boxes: NEAR_BOXES, sprites: sprites.map((s) => s.head) };
  let json = JSON.stringify(header);
  while (Buffer.byteLength(json) % 4) json += ' ';
  const size = Buffer.alloc(4);
  size.writeUInt32LE(Buffer.byteLength(json));
  const packed = gzipSync(Buffer.concat([size, Buffer.from(json), ...sprites.flatMap((s) => s.planes.map((p) => Buffer.from(p)))]), { level: 9 });
  writeFileSync(new URL('../assets/life.bin', import.meta.url), packed);
  console.log(`life.bin ${(packed.length / 1024).toFixed(0)} KB, ${sprites.length} sprites, route of ${ROUTE.length} with the boxes at ${NEAR_BOXES}, ${((Date.now() - started) / 1000).toFixed(1)} s`);
} else if (!isMainThread && workerData === 'life') {
  parentPort.on('message', (name) => {
    const { at } = JOBS[name];
    setScene(sceneOf(JOBS[name]));
    parentPort.postMessage({ name, planes: inside(trace(at.x - 1, at.y - 1, at.w + 2, at.h + 2), at.w, at.h) });
  });
}
