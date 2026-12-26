// What the workers in pool.js do. Everything a job needs beyond the sculpts is only loaded
// by the workers that get such a job.

import './hypot.js';                   // before the sculpts
import { SCULPTS } from '../caps/sculpts.js';
import { renderGeometry } from './gbuffer.js';
import { solid } from './solid.js';
import { bake, rows, weave } from './tumble.js';
import { can, keep, stillRight } from './saved.js';

const KEEP = 6;
const blocks = new Map();             // shape -> its block of distances, for the last few

function blockOf(shape) {
  const block = blocks.get(shape) ?? bake(shape.map, shape.half);
  blocks.delete(shape);
  blocks.set(shape, block);
  if (blocks.size > KEEP) blocks.delete(blocks.keys().next().value);
  return block;
}

/** Load something once. If that fails, the next to ask tries again. */
const once = (load) => { let got = null; return () => (got ??= load().catch((e) => { got = null; throw e; })); };
const colours = once(() => import('./shade.js'));
const keyboards = once(() => Promise.all([import('./solidboard.js'), import('../gear/boards/boards.js'), import('../gear/boards/realboards.js')]));   // the last one adds the real ones

let held = null;                      // the keyboard being turned
const buffers = (o) => Object.values(o).filter(ArrayBuffer.isView).map((a) => a.buffer);
const SEATED = { yaw: 0, elevation: 1.4 };       // square on, looking down with the front wall just showing

/**
 * A whole shape. With `save` it is kept for the next visit, once the page has it. With `check` the page already has one
 * from an earlier visit, and the answer is null if that is still right.
 */
async function shape({ sculpt: id, size, save, check }, draw) {
  const sculpt = SCULPTS[id], at = (n) => draw(sculpt, n);
  if (check && await stillRight(save.name, sculpt, at).catch(() => false)) return [null, []];
  const g = at(size), after = save && can() ? keep(save, sculpt, g, at) : null;
  return [g, buffers(g), after];
}

const does = {
  /** A cap on show. */
  view: ({ yaw, ...job }) => shape(job, (sculpt, size) => renderGeometry(sculpt, size, yaw)),
  /** A cap as seen from the typist's chair. */
  seat: (job) => shape(job, (sculpt, size) => {
    const g = renderGeometry(sculpt, size, SEATED.yaw, SEATED.elevation, true);
    // Neighbouring keys are in the way of the shadow a cap would cast on a desk.
    for (let k = 0; k < g.hit.length; k++) if (g.hit[k] === 2) g.hit[k] = 0;
    return g;
  }),
  /** Some rows of a cap in the hand. */
  rows({ sculpt, stem, ...how }) {
    const shape = solid(sculpt, SCULPTS[sculpt], stem), band = rows(shape, blockOf(shape), how);
    return [band, buffers(band)];
  },
  /** An artisan on a keyboard being turned. */
  async cap({ sculpt, colorway, size, yaw, elevation, quick }) {
    const { shade } = await colours(), { map, step = 0.85, half } = SCULPTS[sculpt];
    const g = weave([rows({ map, step, half }, blockOf(SCULPTS[sculpt]), { size, yaw, elevation, quick })], size), rgba = shade(g, SCULPTS[sculpt], colorway);
    return [{ size, rgba, depth: g.depth, hit: g.hit }, [rgba.buffer, g.depth.buffer, g.hit.buffer]];
  },
  /** The case of that keyboard and its stock keys. */
  async keys({ board, w, h, view, down }) {
    const [{ drawSolid, solidBoard }, { layoutCalled }] = await keyboards();
    if (held?.id !== board.id) held = { id: board.id, solid: solidBoard(layoutCalled(board.layout), board.set, board) };
    const pic = drawSolid(held.solid, w, h, view, down);
    return [pic, [pic.rgba.buffer, pic.depth.buffer, pic.who.buffer]];
  },
  /** Nothing yet, but there will be keyboards to draw. */
  async load() { await keyboards(); return [true, []]; },
};

onmessage = async ({ data }) => {
  let done = [null, []], failed = false;                // the page is waiting, so it always gets an answer
  try { done = await does[data.kind](data); } catch (e) { failed = true; console.warn(`Could not draw ${data.sculpt ?? 'the keys'}.`, e); }
  postMessage({ job: data.job, answer: done[0], failed }, done[1]);
  done[2]?.().catch(() => {});           // it could not be saved. Then it is worked out again next time
};
postMessage({ job: 0 });              // ready
