// Lights and bakes the sets of the opening film to film.bin: node tools/film.mjs
//
// Like the player's room, what is saved for each pixel is its material and how much of
// each light reaches it, not its colour. src/story/film-paint.js colours it live, so a lamp can
// click on, a monitor can flicker and a spotlight can sweep. Caps are saved as the way
// each pixel faces, so that a light can move over them too.
//
//   node tools/film.mjs --look bench out.png   draws one set, quickly, without saving it

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { deflateSync, gzipSync } from 'node:zlib';
import { SETS, nearest, start, struck } from './film-sets.mjs';
import { SCULPTS, shapeOf } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { renderGeometry } from '../src/render/gbuffer.js';
import { shade } from '../src/render/shade.js';

const { min, max, abs, hypot, floor, round, sqrt, PI } = Math;
const len = (x, y, z) => sqrt(x * x + y * y + z * z), unit = (v) => { const l = len(...v); return v.map((c) => c / l); };
const minus = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const byte = (v) => max(0, min(255, round(v * 255)));

// --- a camera with a long lens --------------------------------------------------------------------

/** `wide` is how many units fit across the picture at the distance of what it looks at. */
function camera({ eye, to, wide, w, h }) {
  const F = unit(minus(to, eye)), R = unit(cross(F, [0, 0, 1])), U = cross(R, F), far = len(...minus(to, eye)), k = wide / w / far;
  return {
    ray: (i, j) => unit(F.map((f, c) => f + R[c] * (i + 0.5 - w / 2) * k + U[c] * (h / 2 - j - 0.5) * k)),
    project: (p) => { const v = minus(p, eye), d = dot(v, F); return [w / 2 + dot(v, R) / d / k, h / 2 - dot(v, U) / d / k].map((c) => round(c * 10) / 10); },
  };
}

// --- tracing ------------------------------------------------------------------------------------------

// Groups that are further off than `skip` are not measured. The box around one says how far a ray
// may go, and `guess` says that this is all we know, so that a box never casts a shadow of its own.
let scene = [], skip = 0.25, guess = false;
function map(x, y, z) {
  let safe = 1e9;
  start();
  for (const g of scene) {
    const a = abs(x - g.c[0]) - g.h[0], b = abs(y - g.c[1]) - g.h[1], c = abs(z - g.c[2]) - g.h[2], away = len(max(a, 0), max(b, 0), max(c, 0));
    if (away < nearest()) { if (away > skip) safe = min(safe, away + skip * 0.1); else g.draw(x, y, z); }
  }
  const d = nearest();
  guess = safe < d;
  return guess ? safe : d;
}

/** How much of a light gets past everything on its way. The nearest miss is worked out between steps, or flat walls would show rings. */
function shadow(x, y, z, d, far, soft, least) {
  let t = least * 3, s = 1, before = 1e9;
  for (let i = 0; i < 140 && t < far; i++) {
    const r = map(x + d[0] * t, y + d[1] * t, z + d[2] * t);
    if (r < least * 0.12) return 0;
    if (guess) { before = 1e9; t += max(least * 0.8, r * 0.9); continue; }
    const back = (r * r) / (2 * before), miss = sqrt(max(0, r * r - back * back));
    s = min(s, (soft * miss) / max(least, t - back));
    if (s < 0.02) return 0;
    before = r;
    t += max(least * 0.8, r * 0.6);
  }
  return s * s * (3 - 2 * s);
}

const planesOf = (set) => ['mat', 'edge', 'ao', ...Object.keys(set.lights), ...(set.uv ? ['u', 'v'] : []), 'near'];

function trace(set, frame, x0, y0, w, h) {
  const n = w * h, names = planesOf(set), out = Object.fromEntries(names.map((p) => [p, new Uint8Array(n)])), cam = camera(set.view), { eye } = set.view, { M, grain, gap } = set;
  const depth = new Float32Array(n).fill(1e9), normal = new Float32Array(n * 3), near = grain * 0.02, KEY = unit(set.key);
  const lights = Object.entries(set.lights).map(([name, l]) => [name, { ...l, ...(l.dir && { dir: unit(l.dir) }), ...(l.spot && { aim: unit(minus(l.spot.to, l.at)) }) }]);
  scene = set.build(M, frame);
  skip = max(0.12, grain * 3.2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, d = cam.ray(x0 + i, y0 + j);
    let t = 0.5, x, y, z, found = false;
    for (let s = 0; s < 260 && t < set.far; s++) {
      x = eye[0] + d[0] * t; y = eye[1] + d[1] * t; z = eye[2] + d[2] * t;
      const r = map(x, y, z);
      if (r < near) { found = true; break; }
      t += max(r * 0.82, near * 0.8);
    }
    if (!found) continue;
    map(x, y, z);
    const [m, front] = struck();
    if (!m) continue;
    out.mat[k] = m; out.near[k] = front; depth[k] = t;
    const e = near * 2.2, p = map(x + e, y - e, z - e), q = map(x - e, y - e, z + e), r = map(x - e, y + e, z - e), s = map(x + e, y + e, z + e);
    const N = unit([p - q - r + s, -p - q + r + s, -p + q - r + s]);
    normal.set(N, k * 3);
    let occ = 0, weight = 1;
    for (let a = 1; a <= 5; a++) { const g = grain * 0.6 * a; occ += ((g - map(x + N[0] * g, y + N[1] * g, z + N[2] * g)) / grain) * weight; weight *= 0.78; }
    out.ao[k] = byte(1 - occ * 0.2);
    const sx = x + N[0] * near * 4, sy = y + N[1] * near * 4, sz = z + N[2] * near * 4;
    for (const [name, l] of lights) {
      let v = 0;
      if (l.plate) v = z < -0.1 ? 0 : max(0, 1 - max(0, z) / l.plate) * (0.45 + 0.55 * max(0, 1 - abs(N[2])) + (z < 0.05 ? 0.4 : 0));       // light from under the keys
      else if (l.dir) { const f = max(0, dot(N, l.dir)), g = f && l.gobo ? l.gobo(x, y, z) : 1; v = f && g ? f * g * shadow(sx, sy, sz, l.dir, l.far, l.soft, near * 6) : 0; }
      else {
        const to = minus(l.at, [sx, sy, sz]), far = len(...to), a = unit(to), f = max(0, dot(N, a));
        const beam = l.aim ? max(0, min(1, (-dot(a, l.aim) - l.spot.outer) / (l.spot.inner - l.spot.outer))) : 1;
        v = f && beam ? (l.gain * f * beam * shadow(sx, sy, sz, a, far - l.start, l.soft, near * 6)) / (1 + (far / l.reach) ** 2) : 0;
      }
      out[name][k] = min(255, round(byte(v) / 8) * 8);                              // in 32 steps, which looks the same and packs better
    }
    out.ao[k] = min(255, round(out.ao[k] / 8) * 8);
    const uv = set.uv?.(M, m, x, y, z);
    if (uv) { out.u[k] = max(0, m === M.wood || m === M.table ? floor(uv[0]) % 256 : min(255, uv[0])); out.v[k] = max(0, min(255, uv[1])); }
  }
  // Pixel-art edges: a dark line where something nearer overlaps, a light one along edges that catch the light.
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i;
    if (!out.mat[k]) continue;
    let edge = 0;
    for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const x = i + a, y = j + b, q = y * w + x;
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      if (depth[k] - depth[q] > gap) edge = min(edge, -1.6);
      else if (depth[q] - depth[k] > gap && b === -1) edge = max(edge, 0.8);
      else if (b >= 0 && a >= 0 && abs(depth[q] - depth[k]) < gap * 0.6) {
        const bend = [0, 1, 2].reduce((sum, c) => sum + (normal[k * 3 + c] - normal[q * 3 + c]) * KEY[c], 0);
        if (bend > 0.3) edge = max(edge, 0.9);
      }
    }
    out.edge[k] = 128 + round(edge * 40);
  }
  return names.map((p) => out[p]);
}

// --- caps -------------------------------------------------------------------------------------------------

/** Which caps are in the film, and from where. `turns` is a list of angles. */
const sweep = (from, to, n) => Array.from({ length: n }, (_, i) => from + ((to - from) * i) / (n - 1));
const CAPS = {
  // The one you win. It is in the parcel, on your board and at the meetup, and nowhere before that.
  hero: { id: 'kolkrabba', at: 4, size: 200, tilt: 0.46, turns: sweep(-0.85, 0.85, 34) },
  owl: { id: 'keypora', at: 0, size: 170, tilt: 0.8, turns: sweep(-0.62, 0.62, 28) },
  post: { id: 'kf436029c', at: 0, size: 200, tilt: 0.46, turns: [0.28] },
};
/** Everything else is a different cap each time: three being poured, four in the light, and one for each week you lose. */
const enlist = (name, list, how) => list.forEach(([id, at, turns = how.turns], i) => { CAPS[`${name}${i}`] = { size: 200, tilt: 0.46, ...how, id, at, turns }; });
enlist('pour', [['k7dcd2f97', 1, sweep(-0.36, -0.21, 4)], ['fugu', 5, sweep(-0.18, -0.08, 3)], ['lionkeyng', 0, sweep(-0.05, 0.1, 4)]], {});
enlist('reveal', [['ke9ef553f', 1, sweep(-0.9, 0, 14)], ['kd70080a0', 0, sweep(-0.42, 0.16, 8)], ['kf435ef60', 0, sweep(-0.42, 0.16, 8)], ['k4e37614b', 0, sweep(-0.42, 0.34, 11)]], {});
enlist('lost', [['kf436029c', 0], ['k4a9aac3', 0], ['kb0890747', 0], ['keyby', 0], ['exoboy', 0], ['kb61024d7', 0], ['ka6172380', 0], ['k9b1bc32f', 0], ['k846322fe', 0]], { size: 32, tilt: 0.8, turns: [0.3] });
enlist('parade', [['sirius', 0], ['shishi', 1], ['lessy', 0], ['skulthulhu', 0], ['bongo', 0], ['velites', 0], ['mementomori', 1], ['cosmonaut', 0], ['unikorn', 0], ['pipeline', 0], ['rudory', 0], ['kb7ea1333', 0]], { size: 180, tilt: 0.78, turns: [0.3] });
enlist('seated', [['kolkrabba', 4], ['porcus', 0], ['ka5bd25e2', 0], ['kee42266f', 0], ['keysune', 0], ['nayru', 0], ['kb4931397', 0], ['salvador', 0], ['k8f7da023', 0], ['kdb706829', 0], ['k97def02f', 0], ['k212fd3f3', 0]], { size: 48, tilt: 1.4, turns: [0] });

const FACETS = 24;                                      // a direction is kept in this many steps each way
const CAP_PLANES = ['tone', 'nx', 'ny', 'ao', 'sun', 'high'];

/** One view of a cap: what colour each pixel is, which way it faces, how open it is and how high up. */
function cast({ id, at, size, tilt }, yaw) {
  const cw = COLORWAYS[id][at], sculpt = SCULPTS[shapeOf(id, cw)], g = renderGeometry(sculpt, size, yaw, tilt), n = size * size;
  // Under this even light every pixel comes out as the fourth or third shade of its colour, so shade() tells what that is.
  const even = { ...g, light: [2, 0, 0], ao: new Float32Array(n).fill(1), sun: new Float32Array(n).fill(1), depth: new Float32Array(n), normal: new Float32Array(n * 3).map((_, i) => [0.435, 0, 0.9][i % 3]) };
  const rgba = shade(even, sculpt, cw), hexes = [], out = CAP_PLANES.map(() => new Uint8Array(n)), [tone, nx, ny, ao, sun, high] = out;
  for (let k = 0; k < n; k++) {
    if (g.hit[k] === 2 || !rgba[k * 4 + 3]) continue;
    if (g.hit[k] !== 1) { tone[k] = 255; continue; }    // its outline
    const hex = `#${[0, 1, 2].map((c) => rgba[k * 4 + c].toString(16).padStart(2, '0')).join('')}`;
    let i = hexes.indexOf(hex);
    if (i < 0) i = hexes.push(hex) - 1;
    tone[k] = i + 1;
    // A crease where something nearer overlaps.
    const crease = [k - 1, k + 1, k - size, k + size].some((q) => g.hit[q] === 1 && g.depth[q] - g.depth[k] > 0.13);
    nx[k] = round((g.normal[k * 3] * 0.5 + 0.5) * FACETS * 2);
    ny[k] = round((g.normal[k * 3 + 1] * 0.5 + 0.5) * FACETS * 2);
    ao[k] = round(max(0, g.ao[k] - (crease ? 0.55 : 0)) * 16);
    sun[k] = round(g.sun[k] * 8);
    high[k] = max(0, min(255, round(g.pos[k * 3 + 2] * 160)));
  }
  return { hexes, planes: out };
}

// --- jobs ---------------------------------------------------------------------------------------------------------

const STRIP = 20;
const setJobs = (only) => Object.entries(SETS).filter(([name]) => !only || name === only).flatMap(([name, set]) => set.frames.flatMap((frame, f) => Array.from({ length: Math.ceil(set.view.h / STRIP) }, (_, i) => ({ kind: 'set', name, f, y: i * STRIP, h: min(STRIP, set.view.h - i * STRIP) }))));
const capJobs = () => Object.entries(CAPS).flatMap(([name, c]) => c.turns.map((yaw, i) => ({ kind: 'cap', name, i, yaw })));

async function work(jobs) {
  const todo = [...jobs], done = new Map();
  await Promise.all(Array.from({ length: max(1, min(24, availableParallelism() - 6, jobs.length)) }, () => new Promise((resolve, fail) => {
    const w = new Worker(new URL(import.meta.url), { workerData: 'film' });
    const next = () => { const job = todo.shift(); if (job) w.postMessage(job); else { w.terminate(); resolve(); } };
    w.on('message', ({ job, result }) => { done.set(JSON.stringify(job), result); next(); });
    w.on('error', fail);
    next();
  })));
  return (job) => done.get(JSON.stringify(job));
}

/** A whole frame of a set, put back together from its strips. */
function assemble(name, f, result, jobs) {
  const set = SETS[name], { w } = set.view, planes = planesOf(set).map(() => new Uint8Array(w * set.view.h));
  for (const job of jobs.filter((j) => j.name === name && j.f === f)) result(job).forEach((p, i) => planes[i].set(p, job.y * w));
  return planes;
}

if (isMainThread && process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const began = Date.now(), [, , flag, which, file, extra, how] = process.argv;
  if (flag === '--look') {
    const { paintSet } = await import('../src/story/film-paint.js'), set = SETS[which], jobs = setJobs(which).filter((j) => !extra || set.frames[j.f].name === extra), result = await work(jobs), f = jobs[0].f;
    const planes = assemble(which, f, result, jobs), data = Object.fromEntries(planesOf(set).map((p, i) => [p, planes[i]])), out = new Uint8ClampedArray(set.view.w * set.view.h * 4);
    paintSet({ ...data, w: set.view.w, h: set.view.h, mats: set.mats, colours: set.colours, lights: Object.keys(set.lights) }, how ? JSON.parse(how).lights : Object.fromEntries(Object.keys(set.lights).map((l) => [l, [0.8, '#ffffff']])), out, how ? JSON.parse(how) : {});
    writeFileSync(file, png(out, set.view.w, set.view.h));
  } else {
    const jobs = [...setJobs(), ...capJobs()].sort((a, b) => (a.kind === 'cap') - (b.kind === 'cap')), result = await work(jobs), head = { sets: {}, caps: {} }, body = [];
    for (const [name, set] of Object.entries(SETS)) {
      const { w, h } = set.view, cam = camera(set.view), first = assemble(name, 0, result, jobs), names = planesOf(set);
      body.push(...first);
      const later = set.frames.slice(1).map((frame, i) => {
        // Keep only the part that differs from the first frame. Material 0 lets the first one show through.
        const planes = assemble(name, i + 1, result, jobs), on = [];
        for (let k = 0; k < w * h; k++) if (planes[0][k] && (frame.alone || planes.some((p, a) => abs(p[k] - first[a][k]) > (a && names[a] !== 'near' ? 8 : 0)))) on.push(k);
        const xs = on.map((k) => k % w), ys = on.map((k) => floor(k / w)), low = (v) => v.reduce((a, b) => min(a, b)), high = (v) => v.reduce((a, b) => max(a, b)), x = low(xs), y = low(ys), a = high(xs) - x + 1, b = high(ys) - y + 1;
        const cut = planes.map(() => new Uint8Array(a * b));
        for (const k of on) planes.forEach((p, q) => { cut[q][(floor(k / w) - y) * a + (k % w) - x] = p[k]; });
        body.push(...cut);
        return { name: frame.name, x, y, w: a, h: b };
      });
      head.sets[name] = { w, h, mats: set.mats, colours: set.colours, planes: names, lights: Object.keys(set.lights), marks: Object.fromEntries(Object.entries(set.marks).map(([m, p]) => [m, cam.project(p)])), frames: [{ name: set.frames[0].name, x: 0, y: 0, w, h }, ...later] };
    }
    for (const [name, c] of Object.entries(CAPS)) {
      const hexes = [], frames = c.turns.map((yaw, i) => {
        const r = result({ kind: 'cap', name, i, yaw }), to = r.hexes.map((hex) => { let at = hexes.indexOf(hex); if (at < 0) at = hexes.push(hex) - 1; return at + 1; });
        const tone = r.planes[0].map((v) => (v === 0 || v === 255 ? v : to[v - 1]));
        body.push(tone, ...r.planes.slice(1));
        return i;
      });
      head.caps[name] = { id: c.id, at: c.at, size: c.size, hexes, frames: frames.length };
    }
    head.facets = FACETS;
    head.capPlanes = CAP_PLANES;
    let json = JSON.stringify(head);
    while (Buffer.byteLength(json) % 4) json += ' ';
    const size = Buffer.alloc(4);
    size.writeUInt32LE(Buffer.byteLength(json));
    const packed = gzipSync(Buffer.concat([size, Buffer.from(json), ...body.map((p) => Buffer.from(p.buffer, p.byteOffset, p.length))]), { level: 9 });
    writeFileSync(fileURLToPath(new URL('../assets/film.bin', import.meta.url)), packed);
    console.log(`film.bin ${(packed.length / 1024).toFixed(0)} KB`);
  }
  console.log(`${((Date.now() - began) / 1000).toFixed(1)} s`);
} else if (!isMainThread && workerData === 'film') {
  parentPort.on('message', (job) => {
    const result = job.kind === 'cap' ? cast(CAPS[job.name], job.yaw) : trace(SETS[job.name], SETS[job.name].frames[job.f], 0, job.y - 1, SETS[job.name].view.w, job.h + 2).map((p) => p.subarray(SETS[job.name].view.w, (job.h + 1) * SETS[job.name].view.w));
    parentPort.postMessage({ job, result });
  });
}

/** A PNG, for looking at. */
function png(rgba, w, h) {
  const table = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (b) => { let c = 0xffffffff; for (const v of b) c = table[(c ^ v) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const b = Buffer.concat([Buffer.from(type), data]), l = Buffer.alloc(4), e = Buffer.alloc(4); l.writeUInt32BE(data.length); e.writeUInt32BE(crc(b)); return Buffer.concat([l, b, e]); };
  const ihdr = Buffer.alloc(13), rows = Buffer.alloc((w * 4 + 1) * h);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  for (let y = 0; y < h; y++) Buffer.from(rgba.buffer, y * w * 4, w * 4).copy(rows, y * (w * 4 + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(rows)), chunk('IEND', Buffer.alloc(0))]);
}
