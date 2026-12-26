// A fingertip covers more than an artisan does. When it comes down just beside one, it was
// meant for that one. A mouse says exactly where it is, so none of this is for a mouse.

const { ceil, hypot, max, min } = Math;

/** How wide a target for a finger is, in the screen's own pixels. */
export const FINGER = 40;

/** How far beside something this wide a finger may come down. Large things need no help. Where the keys beside it can be pressed too (`shared`), the middle of those stays theirs. */
export const reachOf = (size, shared = false) => min(max(0, (FINGER - size) / 2), shared ? size * 0.45 : Infinity);

/** Which of these boxes is nearest to a point, if there is one within reach. In a box is nearer than beside it. */
export function nearestBox(boxes, x, y, shared) {
  let best = -1, least = Infinity;
  boxes.forEach((b, i) => {
    const far = hypot(max(b.left - x, 0, x - b.right), max(b.top - y, 0, y - b.bottom));
    if (far < least && (far === 0 || far < reachOf(b.right - b.left, shared))) { best = i; least = far; }
  });
  return best;
}

/** The same in a picture from solidboard.js: which key is nearest to a dot, of those that `fits` says yes to. The dot may be outside the picture. */
export function nearestKey({ w, h, who }, x, y, reach, fits) {
  let best = -1, least = reach;
  for (let j = max(0, ceil(y - reach)); j <= min(h - 1, y + reach); j++) for (let i = max(0, ceil(x - reach)); i <= min(w - 1, x + reach); i++) {
    const id = who[j * w + i];
    if (id < 0) continue;
    const far = hypot(i - x, j - y);
    if (far < least && fits(id)) { best = id; least = far; }
  }
  return best;
}

/** The artisan of a keyboard that lies flat on the page which a finger meant, if it meant one. */
export function spotUnder(board, e, shared) {
  const spots = [...board.querySelectorAll('.spot')];
  return spots[nearestBox(spots.map((s) => s.getBoundingClientRect()), e.clientX, e.clientY, shared)] ?? null;
}
