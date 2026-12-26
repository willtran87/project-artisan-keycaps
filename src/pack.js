// How a finished shape is packed for saved.js, and how to tell whether it is still right.

import { begin, material } from './sdf.js';

const FLOATS = ['normal', 'pos', 'depth', 'ao', 'sun', 'thick'];
const EMPTY = { depth: -99 };         // what gbuffer.js leaves where there is no cap. Everywhere else that is 0

/** The pixels with cap in them, which are the only ones that have anything to say. */
const solidOf = (hit) => { const on = []; for (let k = 0; k < hit.length; k++) if (hit[k] === 1) on.push(k); return on; };

/**
 * A shape in one run of bytes, with nothing lost. Only pixels with cap in them are written. The first
 * bytes of all numbers come together, then all the second ones, because that way they squeeze much smaller.
 */
export function pack({ hit, mat, ...g }) {
  const on = solidOf(hit), n = on.length, wide = FLOATS.map((f) => g[f].length / hit.length);
  const out = new Uint8Array(hit.length * 2 + n * 4 * wide.reduce((a, b) => a + b, 0));
  out.set(hit);
  out.set(mat, hit.length);
  let at = hit.length * 2;
  FLOATS.forEach((f, i) => {
    const from = new Uint8Array(g[f].buffer, g[f].byteOffset, g[f].byteLength), w = wide[i];
    for (let c = 0; c < w; c++) for (let b = 0; b < 4; b++) for (let k = 0; k < n; k++) out[at++] = from[(on[k] * w + c) * 4 + b];
  });
  return out;
}

/** The shape again, as renderGeometry() made it. */
export function unpack(bytes, { size, across, light }) {
  const n = across * size, hit = bytes.slice(0, n), mat = bytes.slice(n, n * 2), on = solidOf(hit);
  const g = { size, across, hit, mat };
  let at = n * 2;
  for (const f of FLOATS) {
    const w = f === 'normal' || f === 'pos' ? 3 : 1, to = new Float32Array(n * w).fill(EMPTY[f] ?? 0), raw = new Uint8Array(to.buffer);
    for (let c = 0; c < w; c++) for (let b = 0; b < 4; b++) for (const k of on) raw[(k * w + c) * 4 + b] = bytes[at++];
    g[f] = to;
  }
  if (at !== bytes.length) throw new Error('not a whole shape');
  g.light = light;
  return g;
}

/**
 * A number that changes when the sculpt does, so that an old shape is never kept for a new sculpt. It is made of
 *   how far away the sculpt says it is, at every point of it that can be seen in the picture,
 *   the same on a lattice around it, for what sticks out where there was nothing,
 *   and a tiny picture, `draw(12)`, for changes in how pictures are made.
 * Working it out takes a small part of the time that the shape itself does.
 */
export function proof({ map, half = 1 }, { hit, pos }, draw) {
  let a = 0x811c9dc5, b = 0x9e3779b9;
  const number = new Float64Array(1), bits = new Uint32Array(number.buffer);
  const eat = (v) => {
    number[0] = v;
    a = Math.imul(a ^ bits[0], 16777619) ^ (a >>> 15);
    a = Math.imul(a ^ bits[1], 16777619);
    b = Math.imul(b ^ bits[1], 0x5bd1e995) ^ (b >>> 13);
    b = Math.imul(b ^ bits[0], 0x5bd1e995);
  };
  begin();
  for (let k = 0; k < hit.length; k++) if (hit[k] === 1) { eat(map(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2])); eat(material()); }
  const reach = half + 0.6;
  for (let x = -reach; x <= reach; x += 0.17) for (let y = -1.6; y <= 1.6; y += 0.17) for (let z = 0; z < 2; z += 0.15) eat(map(x, y, z));
  const tiny = draw(12);
  for (const f of ['hit', 'mat', ...FLOATS, 'light']) for (const v of tiny[f]) eat(v);
  return `${(a >>> 0).toString(36)}.${(b >>> 0).toString(36)}`;
}
