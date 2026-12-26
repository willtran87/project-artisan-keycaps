// Caps wider than one key: what a sculpt looks like when it is cast for Enter, Shift or a space bar.
//
// sculpts.js makes a shape for each width a sculpt can have, such as 'edenflow~2.25u'. Makers don't
// stretch a cap to make it wider, they put more in it: more koi in the pond, more houses in the
// street. So a sculpt that has been looked at in photos has a scene of its own in WIDE, which is told
// how wide it has to be:
//
//   wide('edenflow', (h, u) => (x, y, z) => { begin(); add(long(x, y, z, h, …), 0); … return dist(); }, { step })
//
// `h` is half the width at its foot (sizes.js: halfOf), so the cap goes from x = -h to x = h, and is as
// deep and as high as any other. It uses the same materials as the 1u sculpt, in the same order.
//
// Any other sculpt is repeated: its middle is mirrored as often as it fits, with the real edges at both ends.

import { cap, clamp, smax } from '../../render/sdf.js';
import { FACTS } from '../../../data/found.js';

const { abs, floor, max, min, round } = Math;

/** Every sculpt that the archive has in more than one size. */
export const SIZED = 'edenflow serenewaters pipeline k2348e758 kff5eb8d5 ka57faa1b k5d62a629 kebc7be8d k968c0faa ke2c87564 ked9d508 k9d89db60 k403be545 kbfa54bb3 k88361a44 k3c148391 k75355301 ke39da103 kf25419da kf3d8ccc8 k5e92bc kb6d549d6 k5177c8d4 ke0ab6dde k39d480cb k1e5c2369 k81f1fe48 k9b497b54 k930395d kecd65ac8 k57f67588 k62bc3d24 k5f3cfd25 ka779532b k12e3cb46 k59f7d3cc kd8bcd4bd kfa232e06 kb5a82631 kd540d24d kc2d4348c kad9f6816 k7d6e5dfb ka137f3f1 keb2fe1fe k1fd744a k29d404e3 k2ce49793 k99cd6e9a kd6b9672e k124afed6 k3bcc0c17 k705b426e kc50abbb k68e39519 k237d7096 kb94c1f72'.split(' ');

SIZED.push(...Object.keys(FACTS).filter((id) => FACTS[id].sizes));

export const WIDE = {};
/** A scene for wide caps of this sculpt. `own` is anything that differs from the 1u sculpt, such as `step`. */
export const wide = (id, scene, own = {}) => { WIDE[id] = { scene, own }; };

/** Where x is on the nearest end of a wide shape, or in the straight part between them: to make anything longer that is the same all the way along. */
export const along = (x, h) => (x > h - 1 ? x - h + 1 : x < 1 - h ? x + h - 1 : 0);
/** The keycap itself, as cap() in sdf.js, but `h` wide to either side. */
export const long = (x, y, z, h, top, soft, dish, high) => cap(along(x, h), y, z, top, soft, dish, high);

/** The same for a space bar, which is not dished but rounded over from front to back, by `bulge`. */
export const bar = (x, y, z, h, top = 0.7, soft = 0.1, bulge = 0.05, high = 1.05) => {
  const t = clamp(z / high), v = y / top;
  return smax(cap(along(x, h), y, z, top, soft, 0, high), (z - high + bulge * v * v * (1.5 - 0.5 * t)) * 0.97, soft);
};

/** How many things go side by side if each takes about `gap`, within `h` less `edge` to either side. */
export const count = (h, gap, edge = 0.3) => max(1, round((2 * (h - edge)) / gap));
/** Which of `n` things in a row x is nearest to, from 0, and how far it is from the middle of that one: [i, x]. */
export function nth(x, h, n, edge = 0.3) {
  const wide = (2 * (h - edge)) / n, i = min(n - 1, max(0, floor((x + h - edge) / wide)));
  I = i;
  return x + h - edge - (i + 0.5) * wide;
}
let I = 0;
/** The number of the thing that nth() just found. */
export const which = () => I;

/** The middle of a 1u shape, mirrored over and over: which x of the 1u shape is here on a wide one? */
function mirrored(h) {
  const turns = max(1, round((h - 1) / 1.1)), a = (h - 1) / (2 * turns);
  return (x) => {
    let s = x + h;                                     // from the left edge
    if (s < 1 + a) return s - 1;
    if (s > 2 * h - 1 - a) return s - 2 * h + 1;
    s = (s - 1 - a) / (2 * a);
    const i = floor(s), f = s - i;
    return i & 1 ? -a + 2 * a * f : a - 2 * a * f;
  };
}

/** The shape of a sculpt that is `u` wide, and `h` to either side of the middle. */
export function widened(id, sculpt, u, h) {
  const { scene, own } = WIDE[id] ?? {};
  if (scene) return { ...own, map: scene(h, u) };
  const at = mirrored(h), { map } = sculpt;
  return { map: (x, y, z) => map(at(x), y, z) };
}
