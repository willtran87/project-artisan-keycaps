// Eight more real keyboards that come in two halves, drawn side by side here like the Corne in realboards31.js. Most have their
// keys in columns, a little up or down to suit the fingers. Written like those in realboards.js and casework.js. No DOM in here.
import { bars, dots } from './boardparts.js';

const U = 19.05, GONE = { hex: '#0a0a0c', finish: 'matte' }, INK = { deep: 0, shade: 0 };

// --- rows ---------------------------------------------------------------------------------------

/** Rows by how far down they are, in keys, so that they can start anywhere: [how far, 'the row'], ... */
const at = (...lines) => ({ rows: lines.map(([, row]) => row), gaps: Object.fromEntries(lines.map(([y], n) => [n, n ? y - lines[n - 1][0] - 1 : y])) });
/**
 * The same for keys in columns. `lows` says how far down each column sits, from the outer edge to the middle, and it is
 * the same on both halves. A row is cut into the pieces that sit equally low.
 */
const columns = (w, lows, ...lines) => lines.flatMap(([y, row]) => {
  const parts = new Map();
  let x = 0;
  for (const word of row.split(' ')) {
    if (/^\|[\d.]+$/.test(word)) { x += Number(word.slice(1)); continue; }
    const wide = Number(/.:([\d.]+)$/.exec(word)?.[1] ?? 1), low = lows[Math.floor(Math.min(x, w - x - wide) + 0.01)] ?? 0, part = parts.get(low) ?? { x: 0, words: [] };
    if (x > part.x) part.words.push(`|${x - part.x}`);
    part.words.push(word); x += wide; part.x = x; parts.set(low, part);
  }
  return [...parts].sort(([a], [b]) => a - b).map(([low, { words }]) => [y + low, words.join(' ')]);
});

// --- cases --------------------------------------------------------------------------------------

/** A case this many keys wide and high: turns places in keys, from the top left key, into shares of its underside and its walls. */
const frame = (w, h, rim) => {
  const [side, back, front] = rim, W = w * U + 2 * side, H = h * U + back + front, u = (x) => 1 - (x * U + side) / W, v = (y) => (y * U + back) / H;
  const turned = ([a, b, c, d]) => [a, b, c, d].some((k) => k === undefined) ? null : [w - c, b, w - a, d];
  return {
    w, h, rim, u, v,
    /** Where there is no keyboard: dark on top, on the walls and underneath. [left, top, right, bottom], and null is as far as the case goes. */
    gone(high, ...rects) {
      const out = { extras: [], plates: [], weight: [] }, wall = (on, x0, x1) => out.plates.push({ on, x0, x1, z0: -0.16, z1: 1.02, ...GONE });
      for (const [a, b, c, d] of rects) {
        const x0 = a ?? -side / U, y0 = b ?? -back / U, x1 = c ?? w + side / U, y1 = d ?? h + front / U;
        out.extras.push({ kind: 'badge', x: x0, y: y0, w: x1 - x0, h: y1 - y0, over: true, inset: 0, high, ...GONE });
        out.weight.push({ x0: c === null ? -0.05 : u(x1), y0: b === null ? -0.05 : v(y0), x1: a === null ? 1.05 : u(x0), y1: d === null ? 1.05 : v(y1), corner: 0.2, raise: 0, cut: true, ...GONE });
        if (b === null) wall('back', u(x1), u(x0));
        if (d === null) wall('front', 1 - u(x0), 1 - u(x1));
        if (a === null) wall('left', v(y0), v(y1));
        if (c === null) wall('right', 1 - v(y1), 1 - v(y0));
      }
      return out;
    },
    /** A piece of the underside on both halves, by where it is on the left one. */
    piece: ([a, b, c, d], like) => [[a, b, c, d], turned([a, b, c, d])].map(([p, q, r, s]) => ({ x0: u(r), y0: v(q), x1: u(p), y1: v(s), ...like })),
    /** Feet, screws and the like on both halves: [across, down] on the left one. */
    spots: (...list) => list.flatMap(([x, y]) => [[u(x), v(y)], [1 - u(x), v(y)]]),
    /** Something under every key, as you see it on the back of a circuit board. */
    under: ({ rows, gaps }, like) => {
      let down = 0;
      const r = (like.d ?? 4) / 2;
      return rows.flatMap((row, n) => {
        let x = 0;
        down += gaps[n];
        return row.split(' ').flatMap((word) => {
          if (/^\|[\d.]+$/.test(word)) { x += Number(word.slice(1)); return []; }
          const wide = Number(/.:([\d.]+)$/.exec(word)?.[1] ?? 1), p = u(x + wide / 2) + (like.dx ?? 0) / W, q = v(n + down + 0.5) + (like.dy ?? 0) / H;
          x += wide;
          return [{ x0: p - r / W, y0: q - r / H, x1: p + r / W, y1: q + r / H, form: 'round', finish: 'matte', raise: 0, cut: true, ...like }];
        });
      });
    },
  };
};
/** A corner that is not there on either half, by where it is on the left one. */
const both = (w, ...rects) => rects.flatMap(([a, b, c, d]) => [[a, b, c, d], [c === null ? null : w - c, b, a === null ? null : w - a, d]]);
/** Something on top of both halves. */
const twice = (w, ...list) => list.flatMap((e) => [e, { ...e, x: w - e.x - e.w }]);
const over = { over: true, inset: 0 };
/** A ball, as rings that get narrower towards the top: where its middle is, how big, and how high up its middle is. */
const ball = (x, y, d, mid, hex) => [0, 0.3, 0.52, 0.7, 0.83, 0.92, 0.98].map((k) => { const w = (d / U) * Math.sqrt(1 - k * k); return { kind: 'knob', x: x - w / 2, y: y - w / 2, w, h: w, ...over, high: mid + (d / 2) * k + 0.8, hex, finish: 'satin' }; });

// --- each of them -------------------------------------------------------------------------------

const MOON = frame(18, 6.5, [5, 12, 6]), VOYAGER = frame(15, 6, [3, 3, 4]), DEFY = frame(16, 6.75, [10, 9, 72]), HELIX = frame(15, 5, [2.4, 2.4, 2.4]);
const BALL = frame(15.5, 4.875, [3, 3, 3]), KYRIA = frame(16.5, 5.25, [3.5, 3.5, 3.5]), M100 = frame(18.5, 7.25, [15, 18, 28]), TRON = frame(17.5, 6, [13, 28, 14]);

const BALL_KEYS = at(...columns(15.5, [0.625, 0.625, 0.25, 0, 0.125, 0.25],
  [0, '*Esc Q W E R T |3.5 Y U I O P Backspace'], [1, "Tab A S D F G |3.5 H J K L : '"], [2, 'Shift Z X C V B |3.5 N M , . / Fn'], [3, '|2 Alt Code |9.5 _ |1']),
[3.5, '|4.5 !Lower |10'], [3.625, '|5.5 !_ |2.5 !Enter |5.5'], [3.875, '|6.5 !Raise |0.5 !Backspace |6.5']);
const KYRIA_KEYS = at(...columns(16.5, [0.75, 0.75, 0.25, 0, 0.25, 0.5],
  [0, '*Tab Q W E R T |4.5 Y U I O P Backspace'], [1, "Control A S D F G |4.5 H J K L : '"], [2, 'Shift Z X C V B |4.5 N M , . / Shift']),
[3, '|6 [ |2.5 ] |6'], [3.25, '|2.5 Fn Code |2.5 Caps |0.5 Fn |2.5 Code |3.5'], [3.5, '|4.5 !Alt |5.5 !Alt |4.5'], [4, '|5.5 !_ |3.5 !_ |5.5'], [4.25, '|6.5 !Nav |1.5 !Sym |6.5']);

export const BOARDS = {
  'zsa-moonlander': {
    size: '60', name: 'ZSA Moonlander', by: 'ZSA', year: 2020, price: 365,
    kind: 'Split columns, 72 keys', note: 'Two halves, side by side. Thumb keys set straight',
    ...at(...columns(18, [0.375, 0.375, 0.125, 0, 0.125, 0.25, 0.25],
      [0, '*= 1 2 3 4 5 ← |4 → 6 7 8 9 0 -'], [1, 'Del Q W E R T Fn |4 Fn Y U I O P \\'], [2, "Backspace A S D F G _ |4 _ H J K L : '"],
      [3, 'Shift Z X C V B |6 N M , . / Shift'], [4, '` _ Caps ← → |8 ↑ ↓ [ ] Fn']),
    [4.5, '|6 Alt:2 |2 Ctrl:2 |6'], [5.5, '|5.5 _ Backspace Code |1 Alt Tab Enter |5.5']),
    made: 'Plastic', kg: 0.675, kgAbout: 'without its wrist rests', mount: 'Plate mount', plate: null, angle: 0,
    colours: [['Black', '#242427'], ['White', '#ebebe9']],
    works: { angle: 0, rim: MOON.rim, lid: -1.5, front: 17, corner: 7, edge: 1.4, sides: [[0, 1], [1, 0]], port: 0.86,
      ...(({ extras, plates, weight }) => ({ plates, extras: [...extras, ...twice(18, { kind: 'badge', x: 7.42, y: -0.2, w: 0.2, h: 3.3, ...over, high: 1.5, hex: '#b9b2a2', finish: 'satin' })],
        weight: [...MOON.piece([2.1, 1.7, 4.4, 3.7], { corner: 2, finish: 'matte', raise: -0.3 }), ...MOON.piece([5.5, 4.6, 8.4, 6.4], { corner: 4, finish: 'matte', raise: 0.3 }), ...weight, ...MOON.piece([7.42, -0.2, 7.62, 3.1], { corner: 1, hex: '#b9b2a2', finish: 'satin', raise: 0.6 })] }))(MOON.gone(-1.3, [7.3, null, 10.7, 4.2], [8.78, 4.2, 9.22, null], ...both(18, [null, 5.75, 5.2, null]))),
      feet: dots(8, ...MOON.spots([0.3, 0], [6.7, 0], [0.3, 5.2], [8.2, 6.2])), screws: MOON.spots([2.45, 2], [4.05, 2], [2.45, 3.4], [4.05, 3.4]).map(([x, y]) => ({ x, y, r: 1.4 })) },
    weight: null, below: 'A metal leg folds out along the inner edge. Four small threads in the middle are there to take a stand.',
    story: 'The thumb keys sit on a piece of their own, on a hinge, and it has two jobs. Turn it down and it becomes a front leg, so that the half leans outwards. The wrist rests fold in under it when you travel.',
    says: 'One small step for a thumb. Mine needed about six weeks to take it.',
  },
  'zsa-voyager': {
    size: '60', name: 'ZSA Voyager', by: 'ZSA', year: 2023, price: 365,
    kind: 'Split columns, 52 keys', note: 'Two halves, side by side. Thumb keys set straight',
    ...at(...columns(15, [0.25, 0.25, 0.125, 0, 0.125, 0.25],
      [0, 'Esc 1 2 3 4 5 |3 6 7 8 9 0 -'], [1, 'Caps Q W E R T |3 Y U I O P \\'], [2, "Shift A S D F G |3 H J K L : '"], [3, 'Code Z X C V B |3 N M , . / Ctrl']),
    [4.5, '|5.25 Enter |2.5 Backspace |5.25'], [5, '|6.25 Tab |0.5 _ |6.25']),
    made: 'Plastic, on a steel plate', kg: 0.434, kgAbout: 'both halves', mount: null, plate: null, angle: 0,
    colours: [['White', '#e6e6ea'], ['Black', '#29292c']],
    takes: ['kailh-choc-sunset', 'kailh-choc-low-profile-burnt-orange', 'lowprokb-choc-ambient-twilight', 'lowprokb-choc-ambient-nocturnal'],
    works: { angle: 0, rim: VOYAGER.rim, lid: -1.5, front: 8, corner: 2.5, edge: 0.7, sides: [[0, 0.8], [0.8, 0]], port: 0.93,
      ...(({ extras, plates, weight }) => ({ extras, plates, weight: [...[[0, 0.05, 6, 4.2], [4.95, 3.9, 7.25, 5.95]].flatMap((r) => VOYAGER.piece(r, { corner: 1.5, hex: '#8b8a88', finish: 'satin', raise: 0, cut: true })),
        ...VOYAGER.piece([1.4, 0.2, 5, 1.25], { corner: 0.6, hex: '#c6cad4', finish: 'matte', raise: 0.1, cut: true, marks: [{ text: 'VOYAGER', size: 0.7, ink: '#26262b', ...INK }] }), ...weight] }))(VOYAGER.gone(-1.3, [6.2, null, 8.8, 4.3], [7.42, 4.3, 7.58, null], ...both(15, [null, 4.4, 4.9, null]))),
      feet: [...dots(13, ...VOYAGER.spots([5.55, 0.55], [6.7, 5.4])).map((f) => ({ ...f, high: 5 })), ...dots(5, ...VOYAGER.spots([0.4, 0.5], [0.4, 3.8])).map((f) => ({ ...f, high: 5 }))], screws: VOYAGER.spots([2.2, 2.2], [4, 2], [0.4, 2.2], [5.4, 4.3], [3.2, 3.6]).map(([x, y]) => ({ x, y, r: 1.1 })) },
    weight: null, below: 'A bare sheet of steel under each half. The round feet hold on by magnets and come off in your hand.',
    story: 'With its caps on it is 16 millimetres high. The legs hold on to the steel by magnets, and there is a trackball that clips to the side. In its travel case it likes to stick to its own legs.',
    says: 'I used it as a bookmark once. It took me a week to remember which book.',
  },
  'dygma-defy': {
    size: '60', name: 'Dygma Defy', by: 'Dygma', year: 2022, price: 369,
    kind: 'Split columns, 70 keys', note: 'Two halves, side by side. Thumb keys set straight',
    ...at(...columns(16, [0.6, 0.6, 0.25, 0, 0.25, 0.25, 0.6],
      [0, 'Esc 1 2 3 4 5 _ |2 _ 6 7 8 9 0 Del'], [1, 'Tab Q W E R T _ |2 _ Y U I O P \\'], [2, "Caps A S D F G _ |2 _ H J K L : '"], [3, 'Shift Z X C V B |4 N M , . / Shift']),
    [4.25, '|3.25 Control:1.25 Code Alt |3 Alt Code Control:1.25 |3.25'], [4.75, '|6.5 _ |1 _ |6.5'], [5.25, '|3.5 _ _ |5 _ _ |3.5'], [5.5, '|5.5 _ |3 _ |5.5'], [5.75, '|6.5 _ |1 _ |6.5']),
    made: 'Plastic, aluminium on top', kg: 1, kgAbout: 'about', mount: 'Plate mount', plate: 'anodised aluminium plate', angle: 0,
    colours: [['Black', '#29292c'], ['Silver', '#b4b6ba']],
    works: { angle: 0, rim: DEFY.rim, lid: -0.5, front: 18, corner: 9, edge: 1.6, sides: [[0, 0.8], [0.8, 0]], seam: 3.5, base: '#d3d5da', port: 0.62,
      ...(({ extras, plates, weight }) => ({ plates, extras: [...extras, ...twice(16, { x: -0.15, y: 5.75, w: 3.45, h: 0.9 }, { x: -0.15, y: 6.65, w: 6, h: 3.45 }).map((e) => ({ kind: 'badge', ...e, ...over, high: 5.5, hex: '#17171a', finish: 'matte' }))],
        weight: [...[[-0.35, -0.3, 7.3, 6.9], [-0.35, 6.5, 6, 10.35]].flatMap((r) => DEFY.piece(r, { corner: 5, hex: '#2b2c30', finish: 'brushed', raise: 0, cut: true })),
          ...DEFY.piece([0.3, 0.7, 6.4, 1.8], { form: 'pill', hex: '#1a1a1d', finish: 'matte', raise: -0.6 }), ...DEFY.piece([2.4, 1.1, 5.6, 1.4], { corner: 0.6, hex: '#0b0b0d', finish: 'matte', raise: -0.5, cut: true }), ...DEFY.piece([5.3, 0.95, 6.3, 1.55], { corner: 2, hex: '#9b9da3', finish: 'satin', raise: 0.4 }),
          ...DEFY.piece([3.2, 2.2, 5.8, 3.1], { corner: 2, hex: '#3a3b40', finish: 'matte', raise: 0.4, marks: [{ text: 'DEFY', size: 0.5, ink: '#77797f', ...INK }] }), ...weight] }))(DEFY.gone(-0.3, [7.3, null, 8.7, 3.8], [7.8, 3.8, 8.2, 7.05], [6.2, 7.05, 9.8, null])),
      feet: dots(9, ...DEFY.spots([0.3, 0.1], [6.4, 0.2], [0.3, 9.8], [5.3, 9.8])), screws: DEFY.spots([2.6, 4.5], [3.7, 4.5], [2.6, 5.6], [3.7, 5.6]).map(([x, y]) => ({ x, y, r: 1.3 })) },
    weight: null, below: 'A dark plate with a pale edge that lights up. The long tray holds legs that swing out, up to sixty degrees.',
    story: 'There are sixteen thumb keys, eight to a thumb. The lower four on each side have flat switches, so that you do not press them by accident. The pads for your palms are held on by magnets.',
    says: 'Sixteen thumb keys. I use three. The other thirteen are for guests.',
  },
  helix: {
    size: '60', name: 'Helix', by: 'MakotoKurauchi', year: 2017, price: 55, priceAbout: 'for a kit, without switches',
    kind: 'Split grid, 64 keys', note: 'Two halves of 32 keys, here side by side',
    rows: ['` 1 2 3 4 5 |3 6 7 8 9 0 Del', 'Tab Q W E R T |3 Y U I O P Backspace', "Control A S D F G |3 H J K L : '", 'Shift Z X C V B [ |1 ] N M , . / Enter', 'Fn Esc Alt Code _ Lower _ |1 _ Raise _ ← ↓ ↑ →'],
    made: 'Circuit board, in layers', kg: null, mount: 'Plate on metal posts', plate: 'FR4 plate', angle: 0,
    colours: [['Black', '#242428']],
    works: { angle: 0, rim: HELIX.rim, lid: -1.5, front: 11.5, corner: 1.5, edge: 0.2, sides: [[0, 0], [1.6, 0], [1.6, 2], [9.4, 2], [9.4, 0]], port: 0.58,
      ...(({ extras, plates, weight }) => ({ plates, weight, extras: [...extras, ...twice(15, { kind: 'badge', x: 6.05, y: 0.02, w: 0.92, h: 2.1, hex: '#3b4046', finish: 'mirror', high: 3.4 }, { kind: 'screen', x: 6.27, y: 0.5, w: 0.48, h: 1.3, ...over, high: 3.6, hex: '#16202c', text: '' }, { kind: 'badge', x: 6.3, y: 2.35, w: 0.42, h: 0.4, ...over, high: 0.6, hex: '#101012', finish: 'matte' })] }))(HELIX.gone(-1.3, [7.13, null, 7.87, null])),
      feet: dots(8, ...HELIX.spots([0.35, 0.35], [6.6, 0.35], [0.35, 4.65], [6.6, 4.65])), screws: HELIX.spots([1, 1], [5, 1], [1, 3], [5, 3], [6.95, 2.2]).map(([x, y]) => ({ x, y, r: 1.4 })) },
    weight: null, below: 'A flat black plate for each half, some small screws, and rubber feet of the kind you stick on yourself.',
    story: 'It was named in September 2017, when people were asked to test it, and the first group buy came that December. The last row is made to snap off the circuit board, for anybody who finds that four are enough.',
    says: 'The bottom row is made to snap off. I have never said that in front of it.',
  },
  keyball44: {
    size: '40', name: 'Keyball44', by: 'Yowkees, Shirogane Lab', year: null, price: 163, priceAbout: 'for the kit, without switches',
    kind: 'Split with a trackball', note: 'Two halves, side by side. Thumb keys set straight', ...BALL_KEYS,
    made: 'Circuit boards and acrylic', kg: null, mount: 'Plate on metal posts', plate: 'circuit board plate', angle: 0,
    colours: [['Black', '#232326'], ['White', '#e7e7e4']],
    works: { angle: 0, rim: BALL.rim, lid: -1.5, front: 12, corner: 2, edge: 0.2, sides: [[0, 0], [3, 0], [3, 2], [9.4, 2], [9.4, 0]], seam: 3, base: '#b9c6cc', port: 0.56,
      ...(({ extras, plates, weight }) => ({ plates, extras: [...extras, ...twice(15.5, { kind: 'badge', x: 6.05, y: 0.2, w: 1.02, h: 3.1, hex: '#17181c', finish: 'satin', high: 3.6 }, { kind: 'screen', x: 6.32, y: 0.75, w: 0.48, h: 1.3, ...over, high: 3.8, hex: '#6f93b8' }),
        ...ball(11.62, 3.95, 34, 2, '#27358c'), { kind: 'knob', x: 12.15, y: 3.3, w: 1.4, h: 1.4, ...over, high: 11, hex: '#e4e2dc', finish: 'satin' }, { kind: 'badge', x: 12.3, y: 3.35, w: 0.6, h: 1.35, ...over, high: 13, hex: '#e4e2dc', finish: 'satin' }],
      weight: [...[[0, 0.1, 7.1, 3.6], [2, 3.3, 7.4, 4.7]].flatMap((r) => BALL.piece(r, { corner: 1, hex: '#202226', finish: 'matte', raise: 0, cut: true })), ...BALL.piece([1, 3.5, 2.2, 4.7], { corner: 1, hex: '#202226', finish: 'matte', raise: 0, cut: true }).slice(1), ...BALL.under(BALL_KEYS, { d: 4, hex: '#0b0b0d' }), ...BALL.under(BALL_KEYS, { d: 2.6, dx: -3.8, dy: -2.5, hex: '#b7b4ab' }), ...BALL.under(BALL_KEYS, { d: 2.6, dx: 2.5, dy: -5, hex: '#b7b4ab' }), ...weight] }))(BALL.gone(-1.3, [7.2, null, 8.3, 3.7], [7.65, 3.7, 7.85, null], ...both(15.5, [null, 3.75, 1.85, null], [1.85, 4.4, 4.35, null]).filter(([a, , c]) => !(a > 8 && c !== null) && c !== null), [14.65, 3.75, null, null])),
      feet: dots(7, ...BALL.spots([0.3, 0.9], [6.8, 0.3], [0.3, 3.4], [6.9, 4.6])), screws: BALL.spots([1.5, 1.6], [4.5, 1.2], [6.9, 3.2], [2, 3.2]).map(([x, y]) => ({ x, y, r: 1.3 })) },
    weight: null, below: 'A clear sheet under each half. Through it you can see the circuit board, and a socket for every switch.',
    story: 'The ball is 34 millimetres across and rolls on three ceramic bearings. The sensor sits behind it, not below, to keep it all low. Swap the two circuit boards and it suits the other hand.',
    says: 'It rolled under the sofa in March. I had no mouse and one very happy cat.',
  },
  kyria: {
    size: '40', name: 'Kyria', by: 'splitkb.com', year: 2019, price: 65, priceAbout: 'for circuit boards and top plates',
    kind: 'Split columns, 40%', note: 'Two halves, side by side. A knob in place of a key', ...KYRIA_KEYS,
    made: 'Metal and acrylic plates', kg: null, mount: 'Plate on metal posts', plate: 'aluminium, steel or FR4 plate', angle: 0,
    colours: [['Bead Blasted Aluminium', '#c0c2c5'], ['Polished Steel', '#a3a4a6'], ['Black', '#232327']],
    works: { angle: 0, rim: KYRIA.rim, lid: -1.5, front: 11, corner: 2, edge: 0.2, sides: [[0, 0], [9, 0]], seam: -1.7, base: '#8d99a6', port: 0.9,
      ...(({ extras, plates, weight }) => ({ plates: [...['front', 'back', 'left', 'right'].map((on) => ({ on, x0: 0, x1: 1, z0: 0.48, z1: 0.82, hex: '#c39a2e', finish: 'matte' })), ...plates.map((p) => ({ ...p, raise: 0.1 }))],
        extras: [...extras, ...twice(16.5, { kind: 'badge', x: 6.05, y: 0.35, w: 1.6, h: 2.55, hex: '#2c2e34', finish: 'mirror', high: 4 }, { kind: 'screen', x: 6.25, y: 1.7, w: 1.2, h: 0.65, ...over, high: 4.2, hex: '#16222b' }), { kind: 'knob', x: 13, y: 3.25, w: 1, h: 1, hex: '#c9cacd', finish: 'mirror', high: 13, inset: 1.6 }],
        weight: [...[[-0.05, 0.05, 7.7, 3.9], [2.4, 3.2, 7.95, 5.25]].flatMap((r) => KYRIA.piece(r, { corner: 1, hex: '#24252a', finish: 'matte', raise: 0, cut: true })), ...KYRIA.under(KYRIA_KEYS, { d: 4, hex: '#0b0b0d' }), ...KYRIA.under(KYRIA_KEYS, { d: 2.6, dx: -3.8, dy: -2.5, hex: '#c4b276' }), ...KYRIA.under(KYRIA_KEYS, { d: 2.6, dx: 2.5, dy: -5, hex: '#c4b276' }), ...weight] }))(KYRIA.gone(-1.3, [7.82, null, 8.68, 3.05], [8.17, 3.05, 8.33, null], ...both(16.5, [null, 3.93, 2.33, null], [2.33, 4.68, 5.3, null]))),
      feet: dots(7, ...KYRIA.spots([0.3, 1], [7.3, 0.6], [0.3, 3.5], [7.3, 5])), screws: KYRIA.spots([1.98, 1.4], [4, 0.6], [5.9, 1.6], [2, 3.3], [5.4, 3.9]).map(([x, y]) => ({ x, y, r: 1.3 })) },
    weight: null, below: 'Clear acrylic, held off the circuit boards by small posts, so you look straight at the backs of them.',
    story: 'It was drawn in 2019, before the shop that sells it had opened. The little finger gets its keys three quarters of a key lower than the middle one. A knob can go in any of five places.',
    says: 'The knob can go in five places. I have tried four. Do not rush me.',
  },
  'keyboardio-model-100': {
    size: '60', name: 'Keyboardio Model 100', by: 'Keyboardio', year: 2021, price: 349,
    kind: 'Split, in solid wood', note: 'Real caps each have a shape of their own', ...at(...columns(18.5, [0.75, 0.75, 0.25, 0, 0, 0.25],
      [0, 'Prog 1 2 3 4 5 |6.5 6 7 8 9 0 Num'], [1, '` Q W E R T |6.5 Y U I O P ='], [2, "PgUp A S D F G |6.5 H J K L : '"], [3, 'PgDn Z X C V B |6.5 N M , . / -']),
    [0.75, '|6 Led |4.5 Any |6'], [2.125, '|6 Tab |4.5 Enter |6'], [3.375, '|6 Esc |4.5 _ |6'],
    [4.25, '|4.75 Ctrl |7 Ctrl |4.75'], [4.5, '|5.75 Backspace |5 _ |5.75'], [4.75, '|6.75 Code |3 Alt |6.75'], [5, '|7.75 Shift |1 Shift |7.75'], [6.25, '|6.25 Fn |4 Fn |6.25']),
    made: 'Milled hardwood', kg: null, mount: null, plate: null, angle: 0,
    colours: [['Walnut', '#6e452c'], ['Maple', '#dbb788'], ['Cherry', '#b4733c']],
    works: { angle: 0, rim: M100.rim, lid: 4, front: 24, corner: 20, edge: 4, sides: [[0, 4], [5, 0]], port: 0.8,
      ...(({ extras, plates, weight }) => ({ extras, plates, weight: [...M100.piece([-0.35, -0.5, 8.75, 8.3], { corner: 14, hex: '#26272b', finish: 'matte', raise: 0.2 }), ...M100.piece([4.2, 3.6, 4.6, 4], { form: 'round', hex: '#a7a9ae', finish: 'satin', raise: -0.5 }), ...weight] }))(M100.gone(4.2, [9.1, null, 9.4, null])),
      feet: dots(12, ...M100.spots([0.7, 0.4], [7.9, 0.5], [0.7, 7.3], [7.9, 7.3])), screws: M100.spots([4.2, -0.2], [0, 3.8], [8.4, 3.8], [4.2, 8], [1.6, -0.2], [7, -0.2]).map(([x, y]) => ({ x, y, r: 1.8 })) },
    weight: null, below: 'A black plate set into the wood, with silver screws round its edge, and a thread for a camera tripod.',
    story: 'Nearly every cap has a shape of its own, so that your fingers can tell where they are without looking. There is a key under each palm as well. Hold it down and the other keys do something else.',
    says: 'I told my father it was walnut. He knocked on it and asked where the drawers were.',
  },
  'utron-keyboard': {
    size: '65', name: 'μTRON Keyboard', by: 'UC Technology', year: 2008, price: 550, priceAbout: 'when new. Now only used ones',
    kind: 'Split, 76 Topre keys', note: 'Pushed together. Real keys sit a bit closer', ...at(
      [4.5, 'Fn |15.5 TRON'], [2.5, '|6.75 Tab:1.25 |1.5 Enter:1.25 |6.75'],
      [0, '*Esc:1.25 1 2 3 4 5 6:1.75 |1.5 7:1.75 8 9 0 - ^ \\:1.25'], [1, 'Num _ Q W E R T Del |1.5 Ins Y U I O P @ ['], [2, 'Menu:0.75 Alt A S D F G |4 H J K L ; : ]:0.75'],
      [3, 'Ctrl:1.25 Z:1.25 X C V B |4.5 N M , . /:1.25 \\:1.25'], [4, '|2 PgUp _:1.75 Shift _:2.25 |1.5 _:2.25 Shift Backspace:1.75 ↑ |2'], [5, '|1 Home PgDn End |2.75 Caps:1.25 |1.5 Kana:1.25 |2.75 ← ↓ → |1']),
    made: 'Plastic', kg: 0.72, mount: null, plate: null, angle: 6,
    colours: [['White', '#e3e2dd']],
    takes: ['topre-45'],
    works: { angle: 6, rim: TRON.rim, lid: 3, front: 21, corner: 1.5, edge: 0.7, sides: [[0, 8], [7, 7], [7.4, 0]], port: 0.62,
      ...(({ extras, plates, weight }) => ({ plates, extras: [...extras, { kind: 'badge', x: -0.1, y: -1.15, w: 0.6, h: 0.6, ...over, high: 3.5, hex: '#3a2d3c', finish: 'satin' }],
        weight: [...[[0.4, 0.2, 2.6, 1.4], [4.6, 0.2, 6.8, 1.4], [6, 2.4, 7.4, 4.6]].flatMap((r) => [...TRON.piece(r, { corner: 1, finish: 'matte', raise: -0.9 }), ...TRON.piece([r[0] + 0.15, r[1] + 0.15, r[2] - 0.15, r[3] - 0.15], { corner: 0.6, finish: 'matte', raise: 0.3 })]), ...weight] }))(TRON.gone(3.1, [8.72, null, 8.78, null])),
      feet: dots(9, ...TRON.spots([0.3, -0.7], [7.6, -0.7], [0.3, 5.7], [7.6, 5.7])), screws: [] },
    weight: null, below: 'White plastic, a clear round foot at each corner, and legs that fold out to lean it forwards or sideways.',
    story: 'It comes from TRON, a Japanese plan for computers of every kind, and from the man who began it, Ken Sakamura. The keys are 17 millimetres apart, not 19. It can change from QWERTY to a layout made for Japanese.',
    says: 'One key says TRON. I pressed it. I am still here, so it cannot be that TRON.',
  },
};
