// Where the page gets the shapes of caps from: an earlier visit if possible, or else the workers. Working one out
// takes up to a second, and reading it back takes a few milliseconds.
//
// A saved shape is shown at once. Sculpts do change, though, so a worker checks it when there is time (see proof() in
// pack.js). If the sculpt is no longer what it was, the shape is made again and whatever shows it is drawn anew.

import { SCULPTS } from '../caps/sculpts.js';
import { add } from './pool.js';
import { PACKED, can, list, read, remove } from './saved.js';

const LIMIT = 96e6;                    // bytes to keep, about a thousand shapes. After that, those not seen for longest go
const PATIENCE = 1500;                 // ms to wait for the database. If it says nothing, the shape is made again
const TIDY = 20000;                    // ms after opening to see whether there are too many

let known = null;                      // name -> { stamp, at, bytes }, once that has been read
const sure = new Set();                // names of shapes that were made or checked since the page opened
const unsure = new Map();              // name -> [{ canvas, draw }] drawn with a shape that is yet to be checked
const last = new WeakMap();            // canvas -> how it was drawn last

const opening = can() && list().then((all) => {
  known = all;
  setTimeout(() => tidy().catch(() => {}), TIDY);
}).catch(() => {});
const inTime = (answer) => Promise.race([answer, new Promise((r) => { setTimeout(r, PATIENCE); })]);
const patience = opening && inTime(opening);

/** The names that have to go to get below the limit: whatever was seen longest ago, but nothing from this visit. */
export function tooMany(all, limit = LIMIT, inUse = sure) {
  const out = [];
  let bytes = 0;
  for (const { bytes: b } of all.values()) bytes += b ?? 0;
  if (bytes <= limit) return out;
  for (const [name, { bytes: b }] of [...all].sort((a, b) => a[1].at - b[1].at)) {
    if (bytes <= limit * 0.8) break;
    if (!b || inUse.has(name)) continue;
    out.push(name);
    bytes -= b;
  }
  return out;
}
async function tidy() {
  const out = tooMany(await list());
  out.forEach((name) => known.delete(name));
  if (out.length) await remove(out);
}

/**
 * The sculpt as it is written down. Most edits show here, before anything has been drawn. In the packed game things are
 * called differently in every version, whether they changed or not, so there it is left to the check.
 */
function stampOf({ map, step, half, standIn }) {
  let h = 5381;
  for (const c of standIn || PACKED ? 'any' : `${map}`) h = (Math.imul(h, 33) ^ c.charCodeAt(0)) | 0;
  return `${h}/${step}/${half}`;
}

const nameOf = ({ kind, sculpt, size }) => `${kind}/${sculpt}/${size}`;

/**
 * Get a shape. `job` is what add() in pool.js takes, and has `changed(g)` too: that is called later on, with the new
 * shape, if the one that `done` got turns out to be out of date.
 */
export function find(job) {
  if (!opening) { add(job); return; }
  const { ask, done, changed } = job, name = nameOf(ask), stamp = stampOf(SCULPTS[ask.sculpt]);
  job.ask = { ...ask, save: { name, stamp } };
  job.done = (g) => {
    if (g) { sure.add(name); known?.set(name, { stamp, at: Date.now() }); }
    done(g);
  };
  (async () => {
    if (!known) await patience;
    const saved = known?.get(name)?.stamp === stamp && await inTime(read(name).catch(() => null));
    if (!saved) { add(job); return; }
    if (!sure.has(name)) {
      if (!unsure.has(name)) unsure.set(name, []);
      add({ urgent: false, ask: { ...job.ask, check: true }, done(fresh) {
        const drawn = unsure.get(name) ?? [];
        unsure.delete(name);
        sure.add(name);
        if (!fresh) return;                                  // it is still right
        changed(fresh);
        for (const { canvas, draw } of drawn) if (last.get(canvas) === draw) draw(fresh);
      } });
    }
    done(saved.g);
  })();
}

/** Draw a shape on a canvas, with `draw(g)`. If it came from find(ask), it is drawn again in case the shape was out of date. */
export function paint(canvas, ask, g, draw) {
  last.set(canvas, draw);
  if (ask) unsure.get(nameOf(ask))?.push({ canvas, draw });
  draw(g);
}
