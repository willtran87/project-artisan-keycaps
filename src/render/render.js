// Browser-side cap rendering. Geometry comes from an earlier visit (shapes.js) or from
// the workers in pool.js, and is cached per sculpt, size and angle; colouring happens on the page.

import { SCULPTS, shapeOf } from '../caps/sculpts.js';
import { shade } from './shade.js';
import { DEFAULT_YAW } from './gbuffer.js';
import { add, drop, hurry, open } from './pool.js';
import { find, paint } from './shapes.js';

export const STEPS = 24;              // turntable positions

const KEEP = 300;                      // views to remember; each is about 400 KB
const cache = new Map();              // key -> geometry, longest unused first
const waiting = new Map();            // key -> { job, done: [] }

open();                               // there is always a cap to draw

const keyOf = (sculpt, size, step) => `${sculpt}/${size}/${step}`;

/** Is this view already worked out, so that drawing it is instant? */
export const ready = (sculpt, { step = 0, size = 96 } = {}) => cache.has(keyOf(sculpt, size, step));

export function geometry(sculpt, { step = 0, size = 96, urgent = true } = {}) {
  const key = keyOf(sculpt, size, step);
  if (cache.has(key)) {
    const g = cache.get(key);
    cache.delete(key);
    cache.set(key, g);
    return Promise.resolve(g);
  }
  return new Promise((resolve) => {
    const asked = waiting.get(key);
    if (asked) {
      asked.done.push(resolve);
      if (urgent) hurry(asked.job);
      return;
    }
    const done = [resolve], job = {
      urgent,
      view: { key, sculpt, size, step },
      ask: { kind: 'view', sculpt, size, yaw: DEFAULT_YAW + (step * 2 * Math.PI) / STEPS },
      done(g) {
        waiting.delete(key);
        if (g) cache.set(key, g);
        if (cache.size > KEEP) cache.delete(cache.keys().next().value);
        done.forEach((f) => f(g));
      },
      changed(g) { cache.set(key, g); },
    };
    waiting.set(key, { job, done });
    if (step) add(job); else find(job);          // the other angles are too many to save
  });
}

/** Forget turntable angles of every sculpt but this one; they are large. */
export function cancelTurns(sculpt) {
  for (const key of cache.keys()) if (!key.endsWith('/0') && key.split(/[~/]/)[0] !== sculpt) cache.delete(key);
  for (const { view } of drop((j) => j.view?.step)) waiting.delete(view.key);
}

/** Drop a sculpt's front views from the queue, if no worker has started on them. */
export function unqueue(sculpt, { size = 96 } = {}) {
  for (const { view: { key } } of drop(({ view: v }) => v && v.size === size && !v.step && v.sculpt.split('~')[0] === sculpt)) {
    const { done } = waiting.get(key);
    waiting.delete(key);
    done.forEach((f) => f(null));
  }
}

/** Draw a cap once its geometry is ready, unless `stale()` says to skip it. True if it was drawn. `drawn()` is called each time: a saved shape may have to be put right later. */
export async function drawCap(canvas, sculpt, cw, { step = 0, size = 96, dark = false, stale, drawn } = {}) {
  const shape = shapeOf(sculpt, cw), g = await geometry(shape, { step, size });
  if (!g || stale?.()) return false;
  paint(canvas, step ? null : { kind: 'view', sculpt: shape, size }, g, (now) => {
    if (stale?.()) return;
    if (canvas.width !== size) canvas.width = canvas.height = size;
    canvas.getContext('2d').putImageData(new ImageData(shade(now, SCULPTS[shape], cw, { dark }), size, size), 0, 0);
    drawn?.();
  });
  return true;
}
