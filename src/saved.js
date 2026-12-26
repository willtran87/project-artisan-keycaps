// Finished shapes, kept in the browser between visits: a database of its own, apart from the season. The page reads
// it (shapes.js) and the workers write it (pool-worker.js). When anything goes wrong here, shapes are simply worked
// out as on a first visit, so everything that calls this has to expect errors.

import { pack, proof, unpack } from './pack.js';

/** Is this the packed game that tools/bundle.mjs makes? */
export const PACKED = typeof BUNDLED !== 'undefined';

const NAME = PACKED ? 'resin-lyfe-shapes-packed' : 'resin-lyfe-shapes';
const DAY = 864e5;

export const can = () => typeof indexedDB !== 'undefined' && typeof DecompressionStream !== 'undefined';

const answer = (q) => new Promise((yes, no) => { q.onsuccess = () => yes(q.result); q.onerror = () => no(q.error); });
const landed = (t) => new Promise((yes, no) => { t.oncomplete = () => yes(); t.onabort = t.onerror = () => no(t.error); });

// `shapes` has the packed shapes. `about` has { stamp, at, bytes } for each: which sculpt it was, when it was last seen and its size.
let opened = null;
const database = () => (opened ??= new Promise((yes, no) => {
  const q = indexedDB.open(NAME, 1);
  q.onupgradeneeded = () => ['shapes', 'about'].forEach((s) => q.result.createObjectStore(s));
  q.onerror = () => no(q.error);
  q.onsuccess = () => {
    q.result.onversionchange = () => q.result.close();       // somebody is clearing it
    yes(q.result);
  };
}));
const writing = async () => (await database()).transaction(['shapes', 'about'], 'readwrite');

const through = (bytes, stream) => new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer();

/** What there is: name -> about. */
export async function list() {
  const about = (await database()).transaction('about').objectStore('about');
  const [names, all] = await Promise.all([answer(about.getAllKeys()), answer(about.getAll())]);
  return new Map(names.map((name, i) => [name, all[i]]));
}

/** A saved shape and its proof, or null. */
export async function read(name) {
  const saved = await answer((await database()).transaction('shapes').objectStore('shapes').get(name));
  if (!saved) return null;
  return { g: unpack(new Uint8Array(await through(saved.bytes, new DecompressionStream('deflate-raw'))), saved), proof: saved.proof };
}

export async function remove(names) {
  const t = await writing();
  for (const name of names) for (const s of ['shapes', 'about']) t.objectStore(s).delete(name);
  await landed(t);
}

/**
 * Save a shape that was just made. `draw(size)` makes its picture. This only packs it, and returns what is left
 * to do, so that the page can have the shape first.
 */
export function keep({ name, stamp }, sculpt, g, draw) {
  const packed = pack(g), { size, across, light } = g, seen = { hit: g.hit.slice(), pos: g.pos.slice() };
  return async () => {
    const bytes = await through(packed, new CompressionStream('deflate-raw')), sign = proof(sculpt, seen, draw), t = await writing();
    t.objectStore('shapes').put({ bytes, size, across, light, proof: sign }, name);
    t.objectStore('about').put({ stamp, at: Date.now(), bytes: bytes.byteLength }, name);
    await landed(t);
  };
}

/** Is the saved shape what the sculpt gives now? If so, it was seen today. */
export async function stillRight(name, sculpt, draw) {
  const saved = await read(name);
  if (!saved || proof(sculpt, saved.g, draw) !== saved.proof) return false;
  const t = await writing(), about = t.objectStore('about'), was = await answer(about.get(name));
  if (was && Date.now() - was.at > DAY) about.put({ ...was, at: Date.now() }, name);
  return true;
}
