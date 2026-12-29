// A cap in the hand: drag it any way you like, including upside down.
//
//   const cap = hold(canvas);
//   cap.show('skull', colorway);
//   somewhere.append(cap.controls);   // "Flip over", and which stem it has
//
// With `resting`, the canvas keeps showing whatever was drawn on it until somebody
// picks the cap up. `onlift` is told, and answers with the angle it was standing at.

import { SCULPTS, shapeOf } from '../caps/sculpts.js';
import { shade } from '../render/shade.js';
import { solid } from '../render/solid.js';
import { STEMS, stemsOf } from '../caps/stems.js';
import { weave } from '../render/tumble.js';
import { DEFAULT_ELEVATION, DEFAULT_YAW } from '../render/gbuffer.js';
import { STEPS } from '../render/render.js';
import { split } from '../render/pool.js';
import { still } from './motion.js';

const { PI, abs, max, min, round } = Math;

export const VIEWS = {
  front: { yaw: DEFAULT_YAW, elevation: DEFAULT_ELEVATION },
  side: { yaw: PI / 2 + 0.25, elevation: 0.3 },
  back: { yaw: PI + 0.3, elevation: 0.42 },
  underside: { yaw: 0.3, elevation: -1.1 },
};

/** The angle of a step on the turntable in render.js. */
export const yawOf = (step) => DEFAULT_YAW + (step * 2 * PI) / STEPS;

const STEEPEST = 1.55;               // straight up or down; further would flip the drag
const REST = 90;                      // ms without moving before the cap is drawn in full

/** Work out one view. The workers that are free each do some of its rows. */
async function picture(view) {
  const bands = await split({ kind: 'rows', ...view });
  return bands.every(Boolean) ? weave(bands, view.size) : null;
}

// --- one cap --------------------------------------------------------------------------

/** The stem somebody last chose. It is kept for the next cap that comes with it. */
let wanted = 'mx';
export const prefer = (stem) => { if (Object.hasOwn(STEMS, stem)) wanted = stem; };

const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

export function hold(canvas, { size = 96, resting = false, onlift } = {}) {
  let sculpt = null, stem = 'mx', colorway = null, dark = false;
  let { yaw, elevation } = VIEWS.front;
  let last = null;                    // the newest finished picture, for recolouring
  let busy = false, stale = false, glide = 0, rest = 0;

  const shape = () => solid(sculpt, SCULPTS[sculpt], stem);

  // While a picture is being worked out, newer angles only mark it stale, so the
  // cap never falls behind the pointer. Once it stops, it is drawn again in full.
  async function draw(quick = false) {
    clearTimeout(rest);
    if (!sculpt || resting) return;
    if (busy) { stale = true; return; }
    busy = true;
    stale = false;
    const of = shape(), across = size, desk = abs(elevation - DEFAULT_ELEVATION) < 0.01;
    const g = await picture({ sculpt, stem, size, yaw, elevation, quick, desk });
    busy = false;
    if (g) { last = { g, of, across }; paint(); }
    if (stale) draw(true); else if (quick) rest = setTimeout(draw, REST);
  }

  function paint() {
    if (!last || last.of !== shape()) return;
    const { across } = last;
    if (canvas.width !== across) canvas.width = canvas.height = across;
    canvas.getContext('2d').putImageData(new ImageData(shade(last.g, last.of, colorway, { dark }), across, across), 0, 0);
  }

  function lift() {
    if (!resting) return;
    resting = false;
    yaw = onlift?.() ?? yaw;
  }

  function look(y, e) {
    lift();
    yaw = y;
    elevation = max(-STEEPEST, min(STEEPEST, e));
    flip.setAttribute('aria-pressed', elevation < 0);
    draw(true);
  }

  /** Turn smoothly to a view, the short way round. */
  function turnTo(view) {
    lift();
    cancelAnimationFrame(glide);
    const y0 = yaw, e0 = elevation, dy = view.yaw - y0 - 2 * PI * round((view.yaw - y0) / (2 * PI)), de = view.elevation - e0;
    if (still()) return look(y0 + dy, e0 + de);
    const start = performance.now();
    const tick = (now) => {
      const t = min(1, max(0, now - start) / 520), k = t * t * (3 - 2 * t);
      look(y0 + dy * k, e0 + de * k);
      if (t < 1) glide = requestAnimationFrame(tick);
    };
    glide = requestAnimationFrame(tick);
  }

  const nudge = (y, e) => { lift(); cancelAnimationFrame(glide); look(yaw + y, elevation + e); };

  // The first picture of a cap takes longest, so get the workers going on it early.
  let ready = false;
  const prepare = () => {
    if (ready || !resting || !sculpt) return;
    ready = true;
    picture({ sculpt, stem, size, yaw, elevation, quick: true });
  };
  canvas.addEventListener('pointerenter', prepare);
  canvas.addEventListener('focus', prepare);

  let grip = null;
  canvas.tabIndex = 0;
  canvas.addEventListener('pointerdown', (e) => { cancelAnimationFrame(glide); grip = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!grip) return;
    const dx = e.clientX - grip[0], dy = e.clientY - grip[1];
    if (resting && abs(dx) + abs(dy) < 4) return;     // a click is not a drag
    const k = 3.4 / canvas.clientWidth;               // the surface keeps up with the pointer
    lift();
    look(yaw - dx * k, elevation + dy * k);
    grip = [e.clientX, e.clientY];
  });
  for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, () => { grip = null; });
  canvas.addEventListener('keydown', (e) => {
    const by = { ArrowLeft: [0.16, 0], ArrowRight: [-0.16, 0], ArrowUp: [0, -0.16], ArrowDown: [0, 0.16] }[e.key];
    if (!by) return;
    e.preventDefault();
    nudge(...by);
  });

  // --- the keys that go with it ---

  const flip = el('button', { type: 'button', className: 'key', title: 'See the other side', onclick: () => turnTo(elevation < 0 ? VIEWS.front : VIEWS.underside) }, el('span', { textContent: 'Flip over' }));
  flip.dataset.key = 'flip';
  flip.setAttribute('aria-pressed', false);
  const only = el('span', { className: 'stem-name' });
  const choices = Object.keys(STEMS).map((name) => {
    const b = el('button', { type: 'button', className: 'key', title: `Fit the ${STEMS[name].name} stem`, onclick: () => choose(name) }, el('span', { textContent: STEMS[name].short }));
    b.dataset.key = `stem-${name}`;
    b.stem = name;
    return b;
  });
  const either = el('div', { className: 'keys' }, ...choices);
  either.setAttribute('role', 'group');
  either.setAttribute('aria-label', 'Stem');
  const controls = el('div', { className: 'stem', onpointerenter: prepare }, flip, only, either);
  controls.addEventListener('focusin', prepare);

  /** Fit the other stem, and show it if the cap is the right way up. */
  function choose(name) {
    wanted = name;
    show(sculpt, colorway);
    if (elevation >= 0) turnTo(VIEWS.underside);
  }

  /** Hold this cap, at `view` if it is given and otherwise the way the last one was. */
  function show(id, cw, view) {
    const had = sculpt && !view && shape(), stems = stemsOf(SCULPTS[id], cw);
    if (view) {
      cancelAnimationFrame(glide);
      ({ yaw, elevation } = view);
      flip.setAttribute('aria-pressed', elevation < 0);
    }
    sculpt = shapeOf(id, cw);
    colorway = cw;
    stem = stems.includes(wanted) ? wanted : stems[0];
    only.textContent = `${STEMS[stem].short} stem`;
    only.hidden = !(either.hidden = stems.length === 1);
    for (const b of choices) b.setAttribute('aria-pressed', b.stem === stem);
    if (had === shape() && last?.of === had) paint(); else draw();
  }

  return {
    controls, show, look, turnTo, nudge,
    /** Has somebody picked it up? From then on, only this module draws on the canvas. */
    get lifted() { return !resting; },
    /** Draw it with more dots, or fewer. */
    resize(n) { if (n === size) return; size = n; lift(); draw(true); },
    /** Let go of it, because a second finger came down. */
    letgo() { grip = null; },
    lights(on) { dark = !on; paint(); },
  };
}
