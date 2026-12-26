// The things you can turn in your collection, on their card and as large as they go. A keyboard and a set of
// keycaps are drawn by solidboard.js, a switch by solidswitch.js and a case by solidcase.js, and artisans turn in
// hand.js. Whichever it is, it comes out of here as the same kind of thing:
//
//   { canvas, near(n, x, y), flip(), letgo() }       and an artisan also has its own `controls`
//
// closer.js puts one on a stage of its own, where you can go nearer to it as well.

import { fitOf } from '../render/facets.js';
import { KEY, PITCH } from '../render/solidboard.js';
import { VIEW, spinner, tap, tapOn } from '../ui/turnboard.js';
import { solidSwitch } from '../render/solidswitch.js';
import { solidCase } from '../render/solidcase.js';
import { calm } from '../ui/motion.js';

const { max, min, round, PI } = Math;

/** How each stands before anybody touches it. */
const POSES = { board: { yaw: 0.27, elevation: 0.95 }, set: { yaw: 0.27, elevation: 0.95 }, switch: { yaw: VIEW.yaw, elevation: 0.6 }, case: { yaw: 0.42, elevation: 0.78 } };
const MOST = { board: KEY / PITCH, set: KEY / PITCH, switch: 9, case: 2.6 };     // the most dots that a millimetre takes up. Any more and it would only be coarser
// Left alone, it rocks a few degrees each way so that you can see it is solid, just as an artisan does in play.js.
const ROCK = [0.4, 0.8, 1.2, 1.2, 0.8, 0.4, 0, -0.4, -0.8, -0.8, -0.4, 0], pause = (ms) => new Promise((r) => { setTimeout(r, ms); });

/**
 * kind        'board', 'set', 'switch' or 'case'
 * wide, tall  how much room it has, in stage pixels, and `by` how many of those one dot takes up
 * board       for the first two: { layout, set, shine, works, shell }        thing   for the others, what it is
 * name        what to call it                                                onready  told once there is something to see
 */
export function turning({ kind, wide, tall, by, board, thing, name, onready }) {
  const pose = POSES[kind], w = round(wide / by), h = round(tall / by), layout = board?.layout ?? { id: '', keys: kind === 'switch' ? [{ w: 1 }] : [] };
  const edge = max(4, round(h * (kind === 'switch' ? 0.08 : 0.03)));
  let near = 1, dx = 0, dy = 0, touched = false, rest = 0;
  const build = kind === 'switch' ? solidSwitch : solidCase, rocked = (s) => ({ yaw: pose.yaw + s * (PI / 12) * (board ? 0.4 : 1), elevation: pose.elevation });
  const it = spinner({
    layout, set: board?.set, shine: board?.shine, works: board?.works, flat: false,
    model: board ? null : { build: () => build(thing) },
    measure: () => ({ w, h, wide, tall, shell: board?.shell ?? '#3a3340', well: '#17141c' }),
    // Whichever way it is turned, all of it shows. It can grow a little when it takes up less room, but not much, or it would seem to jump at you.
    view(solid, at, size) {
      rest ||= min(MOST[kind], ...ROCK.map((s) => fitOf(solid, rocked(s), size, edge).scale));
      const f = fitOf(solid, at, size, edge), scale = (touched ? min(f.scale, rest * 1.3, MOST[kind]) : rest) * near;
      return { ...at, scale, x: size.w / 2 + dx / by - f.x * scale, y: size.h / 2 + dy / by + f.y * scale };
    },
    show(on) { if (on) onready?.(); },
    onkey: kind === 'switch' ? tapOn(thing) : tap,
  });
  const { canvas } = it, touch = () => { touched = true; };
  canvas.setAttribute('aria-label', `${name}. The arrow keys turn it.`);
  canvas.title = kind === 'switch' ? 'Drag to turn it, press to hear it' : 'Drag to turn it any way';
  canvas.addEventListener('pointerdown', touch, true);
  it.grab(canvas, { wide: () => min(canvas.getBoundingClientRect().width, canvas.getBoundingClientRect().height * 1.6) });
  canvas.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (kind === 'switch' && ['Enter', ' '].includes(e.key)) { touch(); if (!e.repeat) it.poke(0); } else { if (e.key.startsWith('Arrow')) touch(); if (!it.steer(e)) return; }
    e.preventDefault();
    e.stopPropagation();                               // or the menu would go to another key
  });
  it.look(pose.yaw, pose.elevation);
  (async () => {
    await pause(1600);
    while (canvas.isConnected && !touched) {
      if (!calm()) for (const s of ROCK) {
        if (touched || !canvas.isConnected) break;
        it.look(rocked(s).yaw, pose.elevation);
        await pause(95);
      }
      await pause(2800);
    }
  })();
  return {
    canvas, letgo: it.letgo,
    near(n, x, y) { near = n; dx = x; dy = y; if (n > 1) touch(); it.again(); },
    flip() { touch(); it.flip(); },
  };
}

/** The same for an artisan, whose canvas is from play.js. It is drawn with more dots the nearer you are. */
export function artisan(canvas) {
  const css = parseFloat(canvas.style.width), { width } = canvas, { hand } = canvas;
  canvas.addEventListener('keydown', (e) => { if (e.key.startsWith('Arrow')) e.stopPropagation(); });
  return {
    canvas, letgo: hand.letgo, controls: hand.controls,
    near(n, x, y) { Object.assign(canvas.style, { width: `${css * n}px`, height: `${css * n}px`, translate: `${x}px ${y}px` }); hand.resize(round(width * n)); },
  };
}
