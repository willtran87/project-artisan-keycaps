// A switch as a solid thing, for turning it over in your collection. gearcards.js draws the small flat one.
//
// There are over two thousand of them, and they come in seven bodies. What sets one apart from the next is
// its colours and its name, which says how many pins it has and what is round its stem. The sizes of the
// ordinary ones are from Cherry's and Kailh's drawings. The old ones that only ever had one keyboard to go
// in share a plain body, with a slider that no keycap here would fit.
//
// In millimetres, and z = 0 is where the plate would be.

import { Mesh, circleOf, ringOf, shades } from './facets.js';

const GREY = '#8d929c', COPPER = '#d6a24a', INSIDE = '#141218';
const OLD = new Set(['Hi-Tek', 'Micro Switch', 'Marquardt', 'Mitsumi', 'NEC', 'Futaba', 'Leaf spring', 'Beam spring', 'Alps SKCC', 'Alps SKFS']);

/** Which body it has, and what is different about it. */
export function bodyOf({ name, fits }) {
  const low = /low.?pro|\blp\b/i.test(name);
  if (fits === 'Choc') return { body: 'choc' };
  if (fits === 'Alps') return { body: 'alps' };
  if (fits === 'Buckling spring') return { body: 'spring' };
  if (fits === 'Topre' || fits === 'Capacitive' || fits === 'Rubber dome') return { body: 'dome', stem: fits === 'Capacitive' || /niz|naevy/i.test(name) ? 'cross' : fits === 'Topre' ? 'round' : 'block' };
  if (OLD.has(fits)) return { body: 'old', stem: fits === 'Alps SKCC' ? 'cross' : 'block', tall: fits === 'Beam spring' || fits === 'Micro Switch' ? 4 : 0 };
  if (low || fits === 'Low profile' || fits === 'Cherry ML') return { body: 'low', pins: !/hall|magnet|inductive|optical/i.test(`${fits} ${name}`) };
  return { body: 'mx', pins: !['Hall effect', 'Optical', 'Inductive'].includes(fits), legs: !/3.?pin/i.test(name), box: /\bbox\b/i.test(name) };
}

export function solidSwitch(s) {
  const { colours } = s, how = bodyOf(s), m = new Mesh(), clear = !!colours.clear;
  const top = m.mat({ tones: shades(colours.top ?? GREY, clear), glass: clear ? 0.62 : undefined, key: 0 }), low = m.mat({ tones: shades(colours.bottom ?? GREY, clear), glass: clear ? 0.78 : undefined, key: 0 });
  const stem = m.mat({ tones: shades(colours.stem ?? GREY), key: 0, sinks: true }), hole = m.mat({ tones: shades(INSIDE), key: 0, at: () => 1 }), gold = m.mat({ tones: shades(COPPER), finish: 'satin', key: 0 });
  const mid = (x, y, r = 0) => ringOf(-x, x, -y, y, r), legs = m.mat({ tones: shades(colours.bottom ?? GREY, clear), key: 0, at: (x, y, z, n, t) => (n[2] < -0.5 ? t + 0.9 : t) }), post = (x, y, r, z) => m.pin(x, y, r, z, -2, legs, { lid: null, tip: 0, k: 10 });
  /** Two blades that cross. The keycap goes over them. */
  const cross = (z0, z1) => { m.box(-2, 2, -0.65, 0.65, z0, z1, stem); m.box(-0.6, 0.6, -2, 2, z0, z1, stem); };
  const contacts = (z, ...at) => { for (const [x, y] of at) m.box(x - 0.55, x + 0.55, y - 0.2, y + 0.2, z, -1, gold); };
  /** What you see through a clear housing: the slider, the spring round its foot, and the leaf. */
  const works = (floor, roof) => { if (!clear) return; if (how.body !== 'low') m.box(-3.3, 3.3, -2.4, 2.4, floor + (roof - floor) * 0.45, roof - 0.3, stem); m.pin(0, 0, 2.1, floor + 0.2, floor + (roof - floor) * 0.45, spring, { k: 12 }); m.box(-4.6, 4.6, 3.4, 3.8, floor + 0.2, roof - 2, gold); };
  const spring = m.mat({ tones: shades('#c4c8cc'), key: 0, sinks: how.body === 'spring', at: (x, y, z, n, t) => (n[2] > 0.5 ? 2 : (((z * 0.9 + Math.atan2(y, x) / 6.283) % 1) + 1) % 1 < 0.42 ? 0.8 : t + 0.6) });
  let travel = 3.4, foot = -8.3;

  if (how.body === 'mx') {
    // Below the plate, the lip that rests on it, and the top half, which narrows towards the stem.
    m.loft([[mid(6.7, 6.7, 0.6), -5], [mid(6.95, 6.95, 0.6), -4.2], [mid(6.95, 6.95, 0.6), 0]], low, { lid: null, foot: low });
    m.loft([[mid(7.8, 7.8, 0.7), 0], [mid(7.8, 7.8, 0.7), 1]], low, { foot: low });
    m.loft([[mid(7.1, 7.1, 0.8), 1], [mid(6.9, 6.9, 0.9), 2.4], [mid(5.3, 5.5, 0.9), 6.2], [mid(4.9, 5.1, 0.8), 6.6]], top);
    // Its four clips reach down over the bottom half, and a window for a light is at the back.
    for (const x of [-4.6, 4.6]) for (const y of [-1, 1]) m.box(x - 0.9, x + 0.9, y * 7 - 0.12, y * 7 + 0.12, -2.8, 1.2, top);
    for (const x of [-1, 1]) m.loft([[ringOf(x * 7 - 0.1, x * 7 + 0.1, -2, 2), -2.4], [ringOf(x * 7 - (x < 0 ? 0.6 : 0), x * 7 + (x > 0 ? 0.6 : 0), -2, 2), -0.8]], low);
    m.quad([-2.2, -6.02, 5], [2.2, -6.02, 5], [2.2, -5.6, 6.05], [-2.2, -5.6, 6.05], m.mat({ tones: shades(colours.top ?? GREY, clear), key: 0, at: (x, y, z, n, t) => t - 0.9 }));
    m.quad([1.8, 6.36, 4.2], [-1.8, 6.36, 4.2], [-1.8, 5.75, 5.7], [1.8, 5.75, 5.7], hole);
    m.flat(mid(3.9, 3.0), 6.63, hole);
    works(-4.6, 6.4);
    m.loft([[mid(3.6, 2.7), 2], [mid(3.6, 2.7), 6.9], [mid(3.2, 2.4), 7.4]], stem);
    cross(7.2, 10.9);
    if (how.box) for (const q of [-1, 1]) { m.box(q * 3 - 0.35, q * 3 + 0.35, -3.35, 3.35, 5, 10.5, stem); m.box(-2.65, 2.65, q * 3 - 0.35, q * 3 + 0.35, 5, 10.5, stem); }
    post(0, 0, 1.95, -8.3);
    if (how.legs) for (const x of [-5.08, 5.08]) post(x, 0, 0.85, -7.8);
    if (how.pins) contacts(-8.3, [-3.81, 2.54], [2.54, 5.08]);
  } else if (how.body === 'low') {
    travel = 2.4; foot = -5.4;
    m.loft([[mid(6.9, 6.9, 0.6), -2.4], [mid(6.95, 6.95, 0.6), 0]], low, { lid: null, foot: low });
    m.loft([[mid(7.5, 7.5, 0.7), 0], [mid(7.5, 7.5, 0.7), 0.9]], low, { foot: low });
    m.loft([[mid(6.9, 6.9, 0.8), 0.9], [mid(6.3, 6.3, 1), 2.9], [mid(6, 6, 1), 3.1]], top);
    m.flat(circleOf(0, 0, 3.7, 16), 3.13, hole);
    works(-2.2, 3);
    m.pin(0, 0, 3.3, 0.6, 4.4, stem, { k: 16 });
    cross(4.2, 6.6);
    post(0, 0, 2.2, -5.4);
    if (how.pins) contacts(-5.2, [-2.6, 5.2], [4.4, 4.4]);
  } else if (how.body === 'choc') {
    travel = 2.6; foot = -5.2;
    m.loft([[mid(6.7, 6.7, 0.5), -2.2], [mid(6.9, 6.9, 0.5), 0]], low, { lid: null, foot: low });
    m.loft([[mid(7.5, 7.5, 0.6), 0], [mid(7.5, 7.5, 0.6), 0.8]], low, { foot: low });
    m.loft([[mid(6.8, 6.8, 0.7), 0.8], [mid(6.6, 6.6, 0.8), 2.4], [mid(6.3, 6.3, 0.8), 2.8]], top);
    m.flat(mid(5.6, 2.9), 2.83, hole);
    works(-2, 2.7);
    // The keycap has two legs, and they go in these.
    m.loft([[mid(5.2, 2.5, 0.5), 0.6], [mid(5.2, 2.5, 0.5), 5.4], [mid(5, 2.3, 0.5), 5.7]], stem);
    for (const x of [-2.85, 2.85]) m.flat(ringOf(x - 0.65, x + 0.65, -1.55, 1.55), 5.73, m.mat({ tones: shades(INSIDE), key: 0, sinks: true, at: () => 0.8 }));
    post(0, 0, 1.7, -4.9);
    for (const x of [-5.5, 5.5]) post(x, 0, 0.95, -4.9);
    contacts(-5.2, [0, 5.9], [5, 3.8]);
  } else if (how.body === 'alps') {
    foot = -8.4;
    m.loft([[mid(7.4, 6.1, 0.4), -5.2], [mid(7.7, 6.4, 0.4), 0]], low, { lid: null, foot: low });
    m.loft([[mid(8.4, 7.1, 0.5), 0], [mid(8.4, 7.1, 0.5), 0.9]], low, { foot: low });
    m.loft([[mid(7.6, 6.3, 0.5), 0.9], [mid(7.4, 6.1, 0.5), 3], [mid(5.6, 4.3, 0.5), 6.8], [mid(5.3, 4, 0.5), 7.1]], top);
    for (const x of [-1, 1]) m.box(x * 7.75 - 0.2, x * 7.75 + 0.2, -1.8, 1.8, -3.4, 2.4, top);
    m.flat(mid(3.7, 2.4), 7.13, hole);
    works(-5, 7);
    m.box(-3.4, 3.4, -2.1, 2.1, 2, 7.7, stem);
    // The slider is a blade, and a keycap for it has a slot.
    m.box(-2.25, 2.25, -1.1, 1.1, 7.6, 11.2, stem);
    m.flat(ringOf(-1.2, 1.2, -0.45, 0.45), 11.23, m.mat({ tones: shades(colours.stem ?? GREY), key: 0, sinks: true, at: () => 1.4 }));
    contacts(-8.4, [-2.5, 4.2], [2.5, 4.6]);
  } else if (how.body === 'dome') {
    foot = -5.4;
    m.loft([[mid(6.9, 6.9, 0.5), -1.6], [mid(6.95, 6.95, 0.5), 0]], low, { lid: null, foot: low });
    m.loft([[mid(7.7, 7.7, 0.8), 0], [mid(7.7, 7.7, 0.8), 1.4]], low, { foot: low });
    m.loft([[mid(7.1, 7.1, 1.2), 1.4], [mid(6.9, 6.9, 1.6), 2]], top);
    m.pin(0, 0, 6, 1.9, 5.2, top, { tip: 0.5, k: 20 });
    m.flat(circleOf(0, 0, 4.9, 20), 5.23, hole);
    const inner = m.mat({ tones: shades(colours.stem ?? GREY), key: 0, sinks: true, at: (x, y, z, n, t) => (n[2] > 0.5 ? 1.3 : t - 1) });
    if (how.stem === 'round') {
      // A round slider that is hollow, with a notch on either side.
      m.pin(0, 0, 4.5, 2, 8.6, stem, { k: 20 });
      m.flat(circleOf(0, 0, 3.4, 20), 8.63, inner);
      m.quad([-0.8, -4.5, 6.8], [0.8, -4.5, 6.8], [0.8, -4.5, 8.64], [-0.8, -4.5, 8.64], inner); m.quad([0.8, 4.5, 6.8], [-0.8, 4.5, 6.8], [-0.8, 4.5, 8.64], [0.8, 4.5, 8.64], inner);
    } else { m.pin(0, 0, 4.5, 2, 6.4, stem, { k: 20 }); if (how.stem === 'cross') cross(6.2, 9.9); else { m.box(-3, 3, -2.1, 2.1, 6.2, 9.4, stem); m.flat(mid(1.8, 1), 9.43, inner); } }
    // Underneath is the rubber that does the work.
    m.loft([[circleOf(0, 0, 6.4, 20), -5.4], [circleOf(0, 0, 6.2, 20), -4.8], [circleOf(0, 0, 3.6, 20), -1.6]], m.mat({ tones: shades('#4a4850'), key: 0 }), { lid: null, foot: m.mat({ tones: shades('#4a4850'), key: 0, at: (x, y, z, n, t) => (Math.hypot(x, y) < 4.6 ? 1 : t) }) });
  } else if (how.body === 'spring') {
    // A barrel with a spring in it. The keycap sits on the spring, and when that buckles, the hammer under it types.
    foot = -4;
    m.loft([[mid(8.8, 8.8, 0.8), -1.4], [mid(8.8, 8.8, 0.8), 0]], low, { foot: low });
    const out = circleOf(0, 0, 6.6, 22), into = circleOf(0, 0, 5.4, 22);
    m.loft([[out, 0], [out, 11.5]], top, { lid: null });
    for (let i = 0; i < out.length; i++) { const j = (i + 1) % out.length; m.quad([...out[i], 11.5], [...out[j], 11.5], [...into[j], 11.5], [...into[i], 11.5], top); }
    m.loft([[into, 0.5], [into, 11.5]], m.mat({ tones: shades(INSIDE), key: 0, at: (x, y, z, n, t) => min3(t) }), { lid: null, inside: true });
    m.flat(into, 0.5, hole);
    for (const x of [-1, 1]) m.box(x * 6.9 - 0.5, x * 6.9 + 0.5, -1.1, 1.1, 0, 11.5, top);
    m.pin(0, 0, 2.7, 0.6, 15.2, spring, { k: 14 });
    m.loft([[ringOf(-6, 6, -3.4, 3.4), -4], [ringOf(-6.4, 6.4, -3.8, 3.8), -1.4]], m.mat({ tones: shades('#2a2a2e'), key: 0 }), { lid: null, foot: m.mat({ tones: shades('#2a2a2e'), key: 0 }) });
  } else {
    const h = 7.4 + how.tall;
    foot = -7.6;
    m.loft([[mid(6.9, 6.9, 0.4), -4.6], [mid(7.1, 7.1, 0.4), 0]], low, { lid: null, foot: low });
    m.loft([[mid(8, 8, 0.5), 0], [mid(8, 8, 0.5), 1.2]], low, { foot: low });
    m.loft([[mid(7.2, 7.2, 0.6), 1.2], [mid(6.8, 6.8, 0.6), h - 0.6], [mid(6.3, 6.3, 0.6), h]], top);
    m.flat(mid(3.9, 3.1), h + 0.03, hole);
    works(-4.4, h);
    m.box(-3.5, 3.5, -2.7, 2.7, 2, h + 0.7, stem);
    if (how.stem === 'cross') cross(h + 0.6, h + 4.2); else { m.loft([[mid(2.6, 1.8), h + 0.6], [mid(2.5, 1.7), h + 3.8], [mid(2.2, 1.4), h + 4.1]], stem); m.flat(mid(1.3, 0.6), h + 4.13, m.mat({ tones: shades(colours.stem ?? GREY), key: 0, sinks: true, at: () => 1.2 })); }
    contacts(-7.6, [-2.6, 3.4], [2.6, 3.4]);
  }

  m.flat(mid(8.4, 8.4, 3).map(([x, y]) => [x + 1.2, y - 1.4]), foot - 0.4, m.mat({ shadow: true }));
  return m.done({ keys: [{}], travel });
}
const min3 = (t) => Math.min(2.4, t * 0.6);
