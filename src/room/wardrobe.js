// What people have on, put together from layers. Everybody is baked in one plain outfit with
// nothing on their head, and each haircut, hat, beard, skirt and pair of glasses is a layer: the
// pixels it changes about a pose. LAYERS in tools/room.mjs has them all, and layersOf in
// looks.js says which ones a look is made of.
//
// folk.bin          walking round a meetup, with every layer    (tools/hall.mjs)
// crowd.bin         from the chest up, with every layer         (tools/hall.mjs)
// wear/mirror.bin   turning round, for the menu                 (tools/hall.mjs)
// wear/<layer>-desk.bin   what one layer changes about every pose in you.bin, only fetched once
//                   it is worn. bare-desk.bin takes off the headphones that you.bin is drawn with (tools/room.mjs)

import { BEARDS, WEAR, layersOf } from './looks.js';
import { unpack } from './room-paint.js';
import { asset } from '../assets.js';

/** In a desk file, the material of a pixel where the room shows again. */
export const BARE = 255;

const files = new Map();
export const unzip = (body) => new Response(body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
/** One of the files, or null if there is none for what is worn. */
export function worn(name) {
  if (!files.has(name)) {
    const file = fetch(asset(`wear/${name}.bin`)).then((r) => { if (!r.ok) throw new Error(`${name}: ${r.status}`); return unzip(r.body); }).then(unpack);
    files.set(name, file);
    file.catch(() => files.delete(name));                // try again next time
  }
  return files.get(name);
}

// Which materials belong to what. A hat is in front of everything, whichever way round they were put on.
const PARTS = { hat: ['phones', 'pads', 'led', 'hat', 'hat2', 'hat3'], hair: ['hair'], beard: ['beard'], specs: ['specs', 'specs2'], front: ['front', 'front2'], bib: ['bib', 'bib2'], skirt: ['skirt'] };
const belongs = (mats, part) => mats.map((m) => PARTS[part].includes(m.split(':')[0]));
const kinds = new Map();
/** What a layer is, going by its name. */
const kindOf = (name) => kinds.get(name) ?? 'hair';
const HATS = ['bare', ...Object.keys(WEAR.head)], STRAPS = ['patch', 'loupe'], LOOSE = ['bob', 'long', 'locs', 'afro', 'afro-under'];      // hair over the ears
for (const [kind, names] of [['hat', HATS], ['specs', Object.keys(WEAR.eyes)], ['beard', BEARDS.map(([id]) => id)], ['front', ['zip', 'open', 'lapel', 'apron']], ['bib', ['bib']], ['skirt', ['skirt', 'longskirt']]]) for (const name of names) kinds.set(name, kind);

/**
 * Put layers over a sprite. Each is [name, sprite], or has no sprite where it can't be seen. A layer adds itself, and its shade on
 * what is still the same as when it was traced. Hats and haircuts can also take hair away. Nothing goes over a hat, and the arms
 * of glasses go under hair that comes down over them.
 */
export function putOver(under, layers, { mats, planes }) {
  const over = layers.filter(([, s]) => s);
  if (!over.length) return under;
  const all = [under, ...over.map(([, s]) => s)], x = Math.min(...all.map((s) => s.x)), y = Math.min(...all.map((s) => s.y)), w = Math.max(...all.map((s) => s.x + s.w)) - x, h = Math.max(...all.map((s) => s.y + s.h)) - y;
  const dark = new Uint8Array(w * h), out = { ...under, x, y, w, h, on: null, live: null, sun: dark, lamp: dark, glow: dark, u: dark, v: dark }, shaded = new Uint8Array(w * h), grown = new Uint8Array(w * h), hats = belongs(mats, 'hat'), hair = mats.indexOf('hair'), loose = over.some(([name]) => LOOSE.includes(name));
  for (const p of planes) {
    const to = (out[p] = new Uint8Array(w * h));
    for (let j = 0; j < under.h; j++) to.set(under[p].subarray(j * under.w, (j + 1) * under.w), (under.y - y + j) * w + under.x - x);
  }
  for (const [name, s] of over) {
    const kind = kindOf(name), own = belongs(mats, kind), cuts = kind === 'hat' || kind === 'hair';
    for (let k = 0; k < s.mat.length; k++) {
      const m = s.mat[k];
      if (!m) continue;
      const at = (s.y - y + Math.floor(k / s.w)) * w + s.x - x + (k % s.w), is = out.mat[at];
      if (name !== 'bare') {
        if (kind !== 'hat' && hats[is]) continue;
        if (kind === 'specs' && is === hair && (loose || grown[at]) && !STRAPS.includes(name)) continue;
        if (!own[m] && !(cuts && is === hair && m !== hair) && (m !== is || (kind === 'hair' && shaded[at]))) continue;
      }
      if (kind === 'hat') shaded[at] = 1;
      if (kind === 'hair') grown[at] = m === hair && is !== hair ? 1 : 0;
      for (const p of planes) out[p][at] = m === BARE ? 0 : s[p][k];
    }
  }
  return out;
}

/** Somebody from folk.bin, crowd.bin or mirror.bin in one pose, with everything they have on. */
export const wearing = (F, pose, look) => putOver(F.sprites[pose], layersOf(look).map((name) => [name, F.sprites[`${name}/${pose}`]]), F);

/** The player's poses at their desk, dressed. `R` is the room, which one of the poses is part of. */
export async function atDesk(poses, R, look) {
  const names = layersOf(look, true), files = await Promise.all(names.map((name) => worn(`${name}-desk`).catch((e) => { console.warn(`There is no ${name} here to wear.`, e); return null; })));
  const layers = names.map((name, i) => [name, files[i]]).filter(([, file]) => file);
  if (!layers.length) return poses;
  const out = {};
  let since = performance.now();
  for (const pose of new Set([...Object.keys(poses), ...layers.flatMap(([, { sprites }]) => Object.keys(sprites))])) {
    if (performance.now() - since > 10) { await new Promise((done) => setTimeout(done)); since = performance.now(); }      // there are many poses, and the game goes on
    const parts = layers.map(([name, { sprites }]) => [name, sprites[pose]]), how = { mats: R.mats, planes: layers[0][1].planes };
    out[pose] = poses[pose] ? putOver(poses[pose], parts, how) : inRoom(R, parts, how);
  }
  return out;
}

/** The pose that is in the room's own picture. Only what the layers change is drawn over that. */
function inRoom(R, parts, how) {
  const some = parts.map(([, s]) => s).filter(Boolean), x = Math.min(...some.map((s) => s.x)), y = Math.min(...some.map((s) => s.y)), w = Math.max(...some.map((s) => s.x + s.w)) - x, h = Math.max(...some.map((s) => s.y + s.h)) - y;
  const under = { head: R.head, face: R.face, hands: R.hands, x, y, w, h }, touched = new Uint8Array(w * h);
  for (const p of how.planes) { under[p] = new Uint8Array(w * h); for (let j = 0; j < h; j++) under[p].set(R.room[p].subarray((y + j) * R.w + x, (y + j) * R.w + x + w), j * w); }
  for (const s of some) for (let k = 0; k < s.mat.length; k++) if (s.mat[k]) touched[(s.y - y + Math.floor(k / s.w)) * w + s.x - x + (k % s.w)] = 1;
  const out = putOver(under, parts, how);
  touched.forEach((on, k) => { if (!on) out.mat[k] = 0; });
  return out;
}
