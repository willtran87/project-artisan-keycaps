// After the traditional Seigaiha pattern, in the indigo of the "Wave" deskmat by Bobatype.
import { Pic, shades } from './kit.mjs';

const navy = shades('#24426e'), teal = shades('#4b8ea6');
const R = 12;

/** One wave: arches inside arches, on a scale of dark water that hides what is behind it. */
function wave(p, x, y) {
  // A dot of shade round it, so that no line of the wave behind runs into this one.
  p.oval(x, y, R + 1, R + 1, navy[1]);
  p.oval(x, y, R, R, navy[3]);
  p.oval(x, y, 9, 9, navy[2]);
  // Light from the top left: the outer arch glints on its left shoulder.
  p.ring(x, y, R, R, (i) => (i < x - 9 || i > x + 4 ? teal[3] : i < x - 2 ? teal[5] : teal[4]));
  for (const [r, c] of [[9, teal[3]], [6, teal[2]], [3, teal[2]]]) p.ring(x, y, r, r, c);
}

export default (w, h) => {
  const p = new Pic(w, h, navy[1]);
  // From the top down, each row half a wave along and a quarter of a wave lower, with one wave in the very middle.
  for (let row = -1, y = -6; y < h + R; row++, y += R / 2) for (let x = w / 2 - R * 2 * Math.ceil(w / R / 4) + (row & 1 ? R : 0); x < w + R; x += R * 2) wave(p, x, y);
  return p;
};
