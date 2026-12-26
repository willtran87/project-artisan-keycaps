// Caps on a keyboard. A cap on show stands at an angle; a cap on a switch faces
// you, centred, and is the size of the stock keys around it.

import { SCULPTS, shapeOf } from '../caps/sculpts.js';
import { shade } from '../render/shade.js';
import { acrossOf } from '../render/gbuffer.js';
import { hurry } from '../render/pool.js';
import { find, paint } from '../render/shapes.js';

/**
 * How much bigger than one key the drawing is. Every sculpt has the same base,
 * and at 1.5 that base is exactly one key wide. The rest is room for ears, and a wide cap has as much of it.
 */
export const ROOM = 1.5;

const shapes = new Map();             // key -> geometry
const waiting = new Map();            // key -> { job, then: functions to call with it }

function seen(sculpt, size, then, urgent = true) {
  const key = `${sculpt}/${size}`, asked = waiting.get(key);
  if (shapes.has(key)) return then(shapes.get(key));
  if (asked) {
    asked.then.push(then);
    if (urgent) hurry(asked.job);
    return;
  }
  const all = [then], job = { urgent, ask: { kind: 'seat', sculpt, size }, done(g) {
    waiting.delete(key);
    if (!g) return;                    // it could not be worked out
    shapes.set(key, g);
    all.forEach((f) => f(g));
  }, changed(g) { shapes.set(key, g); } };
  waiting.set(key, { job, then: all });
  find(job);
}

/** Get shapes ready before they are needed. */
export const prepare = (sculpts, size) => sculpts.forEach((s) => seen(s, size, () => {}, false));

/** Draw a seated cap, then call `done`. Once a shape is known this happens at once. A wide one is `size` high and gets a canvas as wide as it needs. */
export function drawSeated(canvas, sculpt, colorway, size, done) {
  const shape = shapeOf(sculpt, colorway);
  canvas.width = acrossOf(SCULPTS[shape].half ?? 1, size);
  canvas.height = size;
  seen(shape, size, (g) => {
    paint(canvas, { kind: 'seat', sculpt: shape, size }, g, (now) => {
      canvas.getContext('2d').putImageData(new ImageData(shade(now, SCULPTS[shape], colorway), now.across, size), 0, 0);
    });
    done?.();
  });
}
