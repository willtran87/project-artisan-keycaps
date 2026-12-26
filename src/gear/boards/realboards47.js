// Nine more real keyboards whose keys stand in straight columns, a little up or down to suit the fingers. All but the first
// come in two halves, drawn side by side here like the Corne in realboards31.js. Written like those in realboards.js. No DOM in here.
import { dots, spots } from './boardparts.js';

const U = 19.05, GONE = { hex: '#0a0a0c', finish: 'matte' }, PRINT = { deep: 0, shade: 0 };

/**
 * Where there is no keyboard, which is mostly between its halves: painted dark on top, on the walls and underneath.
 * Each is [left, top, right, bottom], in keys from the top left one, and null is as far as the case goes.
 */
const gone = (w, h, [side, back, front], high, ...rects) => {
  const W = w * U + 2 * side, H = h * U + back + front, out = { extras: [], plates: [], weight: [] }, wall = (on, x0, x1) => out.plates.push({ on, x0, x1, z0: -0.16, z1: 1.02, ...GONE });
  for (const [a, b, c, d] of rects) {
    const x = a ?? -side / U, y = b ?? -back / U, x1 = c ?? w + side / U, y1 = d ?? h + front / U, [l, r] = [x, x1].map((v) => (v * U + side) / W), [t, u] = [y, y1].map((v) => (v * U + back) / H);
    out.extras.push({ kind: 'badge', x, y, w: x1 - x, h: y1 - y, over: true, inset: 0, high, ...GONE });
    out.weight.push({ x0: a === null ? 1 - r : 1 - r, y0: b === null ? -0.05 : t, x1: a === null ? 1.05 : 1 - l, y1: d === null ? 1.05 : u, corner: 0.2, raise: 0, cut: true, ...GONE });
    if (b === null) wall('back', 1 - r, 1 - l);
    if (d === null) wall('front', l, r);
    if (a === null) wall('left', t, u);
    if (c === null) wall('right', 1 - u, 1 - t);
  }
  return out;
};
/** The same on the other half. */
const both = (w, ...rects) => rects.flatMap(([a, b, c, d]) => [[a, b, c, d], [c === null ? null : w - c, b, a === null ? null : w - a, d]]);
/** Things that both halves have, by where they are on the left one: in shares of the underside, or in keys on the top. */
const pair = (...at) => at.flatMap(([x, y]) => [[x, y], [1 - x, y]]);
const twice = (w, list) => list.flatMap((e) => [e, { ...e, x: w - e.x - e.w }]);

/** Something under every key, as you see it on the back of a circuit board. The rows are those of the keyboard. */
const under = (rows, w, h, [side, back, front], like) => {
  const W = w * U + 2 * side, H = h * U + back + front, r = (like.d ?? 4) / 2;
  return rows.flatMap((row, y) => { let x = 0; return row.split(' ').flatMap((word) => {
    if (word[0] === '|') { x += Number(word.slice(1)); return []; }
    const wide = Number(/:([\d.]+)$/.exec(word)?.[1] ?? 1), low = /^[!*]?v./.test(word) ? 0.25 : 0, u = 1 - ((x + wide / 2) * U + side - (like.dx ?? 0)) / W, v = ((y + low + 0.5) * U + back + (like.dy ?? 0)) / H;
    x += wide;
    return [{ x0: u - r / W, y0: v - r / H, x1: u + r / W, y1: v + r / H, form: 'round', finish: 'matte', raise: 0, cut: true, ...like }];
  }); });
};
/** A piece of the underside that both halves have, by where it is on the left one, in keys. */
const sheets = (w, h, [side, back, front], like, ...rects) => rects.flatMap(([a, b, c, d]) => {
  const W = w * U + 2 * side, H = h * U + back + front, x0 = (a * U + side) / W, x1 = (c * U + side) / W, at = { y0: (b * U + back) / H, y1: (d * U + back) / H, corner: 1.5, finish: 'matte', raise: 0, cut: true, ...like };
  return [{ ...at, x0: 1 - x1, x1: 1 - x0 }, { ...at, x0, x1 }];
});
/** The head of a bolt, standing on the case. */
const bolt = (hex, high, d, ...at) => at.map(([x, y]) => ({ kind: 'knob', x: x - d / 2, y: y - d / 2, w: d, h: d, over: true, inset: 0, high, hex, finish: 'satin' }));
const ROUND = ['back', 'front', 'left', 'right'].map((on) => [on, 0.005, 0.995]);
/** The edges of the sheets in a stack, as thin lines along its walls, or along the parts of them that are there. */
const seams = (hex, at, walls = ROUND) => walls.flatMap(([on, x0, x1]) => at.map((z) => ({ on, x0, x1, z0: z - 0.03, z1: z + 0.03, hex, finish: 'matte' })));

// Three of these have the same keys: the ErgoDox and its two descendants. Its tall keys are drawn as two each, and the ones beside the letters, one and a half high, as one.
const DOX = {
  w: 19.1, h: 7.25, rows: ['v=:1.5 v1 2 3 4 v5 v← |4.1 v→ v6 7 8 9 v0 v-:1.5', 'vDel:1.5 vQ W E R vT vFn |4.1 vFn vY U I O vP v\\:1.5', "vBackspace:1.5 vA S D F vG |6.1 vH J K L v: v':1.5", 'vShift:1.5 vZ X C V vB Fn |4.1 Fn vN M , . v/ vShift:1.5',
    "|0.5 v` v' Shift ← → |1.5 vMenu vCode |1.1 vAlt vEsc |1.5 ↑ ↓ [ v] vFn |0.5", '|6 v_ vBackspace vHome |1.1 vPgUp vTab vEnter', '|6 v_ v_ vEnd |1.1 vPgDn v_ v_'],
};
/** What is missing from its rectangle: the room between the halves, the gap between the thumbs, and mostly the corners in front. */
const doxGone = (rim, high, ...more) => gone(DOX.w, DOX.h, rim, high, ...both(DOX.w, ...more), [7.95, null, DOX.w - 7.95, 3.7], [9.4, 3.7, DOX.w - 9.4, null]);

const LILY = { w: 14.9, h: 5.25, rim: [3, 3, 3], rows: ['vEsc v1 2 3 4 v5 |2.9 v6 7 8 9 v0 v`', 'vTab vQ W E R vT |2.9 vY U I O vP v-', "vControl vA S D F vG |2.9 vH J K L v: v'", 'vShift vZ X C V vB [ |0.9 ] vN M , . v/ vShift', '|2.5 vAlt vCode vLower |0.25 v_ |1.4 vEnter |0.25 vRaise vBackspace vCode |2.5'] };
const SOFLE = { w: 15.2, h: 5.25, rim: [3, 3, 3], rows: ['v` v1 2 3 4 v5 |3.2 v6 7 8 9 v0 v`', 'vEsc vQ W E R vT |3.2 vY U I O vP vBackspace', "vTab vA S D F vG |3.2 vH J K L v: v'", 'vShift vZ X C V vB |3.2 vN M , . v/ vShift', '|2 Code Alt Control vLower |0.1 vEnter |1 v_ |0.1 vRaise Control Alt Code |2'] };
const DASH = { w: 17, h: 6.25, rim: [6, 6, 6], rows: ['vEsc v1 2 3 4 v5 |5 v6 7 8 9 v0 vPrint', 'v` vQ W E R vT [ |3 ] vY U I O vP v\\', 'vTab vA S D F vG - |3 = vH J K L v: v\'', 'vShift vZ X C V vB Del |3 Backspace vN M , . v/ vShift', '|0 vControl vCode Alt Fn |2 vLower v_ |1 v_ vRaise |2 ← ↓ v↑ v→', '|5 vDel v_ v_ |1 v_ vEnter vBackspace'] };
const SWEEP = { w: 12.9, h: 4.25, rim: [2.4, 2.4, 2.4], rows: ['|1 vW E vR vT |2.9 vY vU I vO |1', 'Q vS D vF vG |2.9 vH vJ K vL P', 'A vX C vV vB |2.9 vN vM , v. :', 'Z |2.5 !vLower !vBackspace |1.9 !v_ *vRaise |2.5 /'] };
const IRIS = { w: 15, h: 5.5, rim: [5.5, 6, 6], rows: ['vEsc v1 2 3 4 v5 |3 v6 7 8 9 v0 vBackspace', 'vTab vQ W E R vT |3 vY U I O vP vDel', "vControl vA S D F vG |3 vH J K L v: v'", 'vShift vZ X C V vB |0.1 vHome |0.8 vEnd |0.1 vN M , . v/ vShift', '|3.5 Code vLower |0.1 vEnter |1.8 v_ |0.1 vRaise Alt |3.5'] };
/** Three circuit boards on posts, with nothing round the sides: the bottom, the one that works, and the plate. */
const OPEN = { angle: 0, lid: -1.5, front: 13.2, corner: 0.6, edge: 0.2, sides: [[0, 0], [1.6, 0], [1.6, 2.2], [6.6, 2.2], [6.6, 0], [8.2, 0], [8.2, 2.2], [11.6, 2.2], [11.6, 0]] };

const doxCase = { rim: [10, 28, 10], angle: 0, lid: 0.6, front: 17, corner: 0.6, edge: 0.3, sides: [[0, 0], [0.5, 0]] }, dox = doxGone(doxCase.rim, 0.75, [null, 5.75, 5.45, null]);
const infCase = { rim: [9, 21, 10], angle: 0, lid: 0.6, front: 16, corner: 0.6, edge: 0.3, sides: [[0, 0], [0.5, 0]] }, inf = doxGone(infCase.rim, 0.75, [null, 5.75, 5.45, null]), step = gone(DOX.w, DOX.h, infCase.rim, 0.76, [2.9, null, DOX.w - 2.9, -0.6]);
const ezCase = { rim: [8, 13, 9], angle: 0, lid: 3.4, front: 21, corner: 6, edge: 2, sides: [[0, 1.6], [1.6, 0]], seam: -9 }, ez = doxGone(ezCase.rim, 3.55);
const lily = gone(LILY.w, LILY.h, LILY.rim, -1.35, ...both(LILY.w, [null, 4.5, 2.25, null]), [7.3, null, 7.6, null]);
const sofle = gone(SOFLE.w, SOFLE.h, SOFLE.rim, -1.35, ...both(SOFLE.w, [null, 4.55, 1.75, null]), [7.4, null, 7.8, null]);
const dash = gone(DASH.w, DASH.h, DASH.rim, 0.15, ...both(DASH.w, [null, 5.6, 4.65, null]), [7.35, null, DASH.w - 7.35, 3.9], [8.32, 3.9, 8.68, null]);
const sweep = gone(SWEEP.w, SWEEP.h, SWEEP.rim, -1.35, ...both(SWEEP.w, [null, null, 0.86, 0.72]), [6.3, null, 6.6, null]);
const iris = gone(IRIS.w, IRIS.h, IRIS.rim, 0.15, ...both(IRIS.w, [null, 4.6, 3.1, null]), [7.35, null, 7.65, null]);

export const BOARDS = {
  atreus: {
    size: '40', name: 'Atreus', by: 'Technomancy, now Keyboardio', year: 2014, price: 149, priceAbout: 'for the finished one from Keyboardio',
    kind: '40%, in one piece', note: 'Each hand is turned a little, but not here', gaps: { 1: -0.5, 2: -0.5, 3: -0.5, 4: -0.5, 5: -0.5, 6: -0.5, 7: -0.5, 8: -0.5 },
    rows: ['Q W E |6.3 I O P', '|3 R |4.3 U', 'A S D |1 T |2.3 Y |1 K L :', '|3 F |4.3 J', 'Z X C |1 G |2.3 H |1 , . /', '|3 V |4.3 M', "*Esc Tab Code |1 B |2.3 N |1 - ' Enter", '|3 Shift |4.3 Fn', '|4 Backspace !Control |0.3 !Alt _ |4'],
    made: 'Laser-cut plywood, in layers', kg: 0.3, mount: 'Sheets held by bolts', plate: '3 mm plywood plate', angle: 0,
    colours: [['Mahogany', '#96573a'], ['Oak', '#c08a4c'], ['Birch', '#d8b684']],
    works: { rim: [12.8, 12.4, 12.4], lid: -1, front: 14.5, corner: 5, edge: 0.3, sides: [[0, 0], [0.5, 0]], port: 0.5, plates: seams('#4a2c1e', [0.21, 0.58, 0.79]),
      extras: [...bolt('#b4b6ba', 1, 0.26, [-0.3, -0.3], [12.6, -0.3], [4.6, -0.35], [7.7, -0.35], [-0.3, 5.2], [12.6, 5.2], [4.2, 5.33], [8.1, 5.33]), { kind: 'badge', x: 5.2, y: 0.1, w: 1.9, h: 0.55, text: 'Atreus', hex: 'shell', finish: 'matte', over: true, inset: 0, high: -0.95 }],
      feet: dots(9, ...pair([0.08, 0.15], [0.08, 0.85])), screws: spots(...pair([0.032, 0.055], [0.38, 0.05], [0.032, 0.94], [0.35, 0.965])).map((s) => ({ ...s, r: 1.9 })) },
    weight: null, below: 'One thin sheet of plywood, the ends of eight bolts, and four rubber feet.',
    story: 'It was made to travel, as company for an ErgoDox: 26 centimetres wide and 300 grams. The kit came with sandpaper, and the wood wanted eight to ten coats of lacquer before you could use it.',
    says: 'I sanded it for a whole weekend. It has fewer splinters than I do.',
  },
  ergodox: {
    size: '60', name: 'ErgoDox', by: 'Dox, bpiphany and litster', year: 2012, price: 200, priceAbout: 'for the Massdrop kit, with switches',
    kind: 'Split, 76 to 80 keys', note: 'Halves side by side. Tall keys drawn as two', rows: DOX.rows,
    made: 'Acrylic sheets', kg: null, mount: 'Sheets held by bolts', plate: 'acrylic plate', angle: 0,
    colours: [['Clear', '#ccd6db', '#ccd6db'], ['Black', '#28282b', '#ccd6db'], ['Silver', '#b9bcc1', '#ccd6db'], ['Blue', '#2f5590', '#ccd6db'], ['Red', '#a32a31', '#ccd6db']],
    works: { ...doxCase, base: 'metal', seam: -3, port: 0.76,
      extras: [...twice(DOX.w, [{ kind: 'badge', x: 0.1, y: -1.05, w: 7.3, h: 0.95, over: true, inset: 0, high: 0.7, hex: '#2b6095', finish: 'matte' }]), { kind: 'badge', x: 2.6, y: -0.9, w: 3.2, h: 0.62, text: 'ErgoDox', ink: '#e8edf2', hex: '#2b6095', finish: 'matte', over: true, inset: 0, high: 0.8 },
        { kind: 'badge', x: 0.45, y: -0.8, w: 1.5, h: 0.34, hex: '#1a1b1f', finish: 'matte', over: true, inset: 0, high: 0.9 }, { kind: 'badge', x: 15.6, y: -0.92, w: 1.7, h: 0.66, hex: '#2f7a52', finish: 'matte', over: true, inset: 0, high: 0.9 }, { kind: 'badge', x: 16.3, y: -0.74, w: 0.3, h: 0.3, hex: '#17181b', finish: 'matte', over: true, inset: 0, high: 1.1 },
        ...dox.extras, ...twice(DOX.w, bolt('#1b1b1e', 2.6, 0.3, [-0.28, -1.22], [4.2, -1.24], [7.65, -1.22], [-0.28, 5.5], [5.75, 5.85], [9.15, 4], [9.15, 7.45]))],
      plates: dox.plates,
      weight: [...sheets(DOX.w, DOX.h, doxCase.rim, { hex: '#2b6095' }, [-0.1, -1.05, 7.6, 5.35], [5.9, 4.1, 9.1, 7.35]), ...under(DOX.rows, DOX.w, DOX.h, doxCase.rim, { hex: '#1c2f45', d: 6.4 }), ...under(DOX.rows, DOX.w, DOX.h, doxCase.rim, { hex: '#cfd4d8', d: 2.4, dx: -3.4, dy: -3 }), ...under(DOX.rows, DOX.w, DOX.h, doxCase.rim, { hex: '#cfd4d8', d: 2.4, dx: 3, dy: -5 }), ...dox.weight],
      marks: [], feet: dots(7, ...pair([0.022, 0.035], [0.24, 0.032], [0.424, 0.035], [0.022, 0.755], [0.318, 0.79], [0.485, 0.6], [0.485, 0.965])).map((f) => ({ ...f, high: 5 })), screws: [] },
    weight: null, below: 'Clear plastic over a blue circuit board. It stands on the round nuts that hold it together.',
    story: 'Dox had the idea, bpiphany drew the circuit board and litster the case, and they gave all of it away. You soldered 76 switches and 76 diodes yourself. Many of the split keyboards here are its grandchildren.',
    says: 'It took me a month to learn to type my own name again. It is a short name.',
  },
  'ergodox-ez': {
    size: '60', name: 'ErgoDox EZ', by: 'ZSA', year: 2015, price: 324, priceAbout: 'with the legs and the wrist rests',
    kind: 'Split, 76 keys', note: 'Halves side by side. Tall keys drawn as two', rows: DOX.rows,
    made: 'Plastic', kg: null, mount: null, plate: null, angle: 0,
    colours: [['White', '#e4e4e2'], ['Black', '#29292c']],
    works: { ...ezCase, port: 0.58,
      extras: [...ez.extras, ...twice(DOX.w, [{ kind: 'badge', x: -0.42, y: 5.72, w: 5.89, h: 0.05, over: true, inset: 0, high: 3.5, hex: '#3a3a3c', finish: 'matte' }, { kind: 'badge', x: 5.42, y: 5.72, w: 0.05, h: 2, over: true, inset: 0, high: 3.5, hex: '#3a3a3c', finish: 'matte' }, { kind: 'badge', x: 1.3, y: 6.15, w: 2.9, h: 0.8, text: 'ErgoDox EZ', hex: 'shell', finish: 'matte', over: true, inset: 0, high: 3.45 }]), ...twice(DOX.w, [{ kind: 'badge', x: 8.02, y: 0.95, w: 0.3, h: 1.6, over: true, inset: 0, high: 5, hex: '#97928a', finish: 'satin' }]), ...twice(DOX.w, bolt('#a8a297', 6.5, 0.44, [8.17, 0.85])), ...twice(DOX.w, bolt('#efefec', 6, 0.36, [8.17, 2.65]))],
      plates: [...ez.plates, ...[0.3005, 0.6995].map((x) => ({ on: 'front', x0: x - 0.0015, x1: x + 0.0015, z0: 0, z1: 1, hex: '#3a3a3c', finish: 'matte' })), ...[['left', 0.16], ['right', 0.84]].map(([on, x]) => ({ on, x0: x - 0.03, x1: x + 0.03, z0: 0.24, z1: 0.62, hex: '#a8a297', finish: 'satin' })), ...[0.315, 0.685].map((x) => ({ on: 'front', x0: x + (x < 0.5 ? 0.12 : -0.14), x1: x + (x < 0.5 ? 0.14 : -0.12), z0: 0.24, z1: 0.62, hex: '#a8a297', finish: 'satin' }))],
      weight: [...sheets(DOX.w, DOX.h, ezCase.rim, { hex: '#3a3a3c', corner: 0.2 }, [-0.42, 5.72, 5.47, 5.77], [5.42, 5.72, 5.47, 7.73]), ...ez.weight], feet: dots(10, ...pair([0.05, 0.12], [0.38, 0.12], [0.05, 0.7], [0.335, 0.88], [0.455, 0.88], [0.05, 0.9], [0.25, 0.9])), screws: [] },
    weight: null, below: 'Plastic, with rubber feet, and a wrist rest in front of each half. The metal legs go on the sides.',
    story: 'This is the ErgoDox for people who would rather not solder. It was crowdfunded in 2015, and well over 100,000 people have used one since. Six aluminium legs hold the halves at whatever angle you like.',
    says: 'I have been adjusting the legs since 2016. I am nearly comfortable.',
  },
  'infinity-ergodox': {
    size: '60', name: 'Infinity ErgoDox', by: 'Input Club and Massdrop', year: 2015, price: 200, priceAbout: 'for the kit, at its lowest',
    kind: 'Split, 76 keys', note: 'Halves side by side. Tall keys drawn as two', rows: DOX.rows,
    made: 'Acrylic sheets', kg: null, mount: 'Sheets held by metal posts', plate: 'aluminium plate', angle: 0,
    colours: [['Clear', '#dce0e4']],
    works: { ...infCase, port: 0.62, plates: [...seams('#9aa7b0', [0.24, 0.5, 0.76], [['front', 0.297, 0.491], ['front', 0.509, 0.703], ['back', 0.005, 0.167], ['back', 0.833, 0.995], ['left', 0.005, 0.77], ['right', 0.23, 0.995]]), ...inf.plates, ...step.plates],
      extras: [...twice(DOX.w, [{ kind: 'badge', x: 0.05, y: -0.95, w: 2.45, h: 0.88, over: true, inset: 0, high: 0.8, hex: '#f1f3f4', finish: 'matte' }, { kind: 'screen', x: 0.2, y: -0.86, w: 2.15, h: 0.7, text: '1', over: true, inset: 0, high: 0.95, hex: '#aab5ae', ink: '#2c332f', most: 1 }, { kind: 'badge', x: 6.35, y: -0.5, w: 0.75, h: 0.42, over: true, inset: 0, high: 1, hex: '#b9bcc0', finish: 'satin' }]), ...inf.extras, ...step.extras,
        ...twice(DOX.w, bolt('#b4b7bb', 1.1, 0.26, [-0.25, -0.88], [2.68, -0.88], [4.8, -0.36], [7.6, -0.36], [-0.25, 5.5], [5.75, 5.85], [9.15, 4], [9.15, 7.45]))],
      weight: [...sheets(DOX.w, DOX.h, infCase.rim, { hex: '#235f93' }, [-0.1, -0.4, 7.6, 5.35], [5.9, 4.1, 9.1, 7.35]), ...under(DOX.rows, DOX.w, DOX.h, infCase.rim, { hex: '#15171b', d: 4.6 }), ...under(DOX.rows, DOX.w, DOX.h, infCase.rim, { hex: '#d9dde0', d: 2.2, dx: -4, dy: 3.6 }), ...under(DOX.rows, DOX.w, DOX.h, infCase.rim, { hex: '#d9dde0', d: 2.2, dx: 4, dy: 3.6 }),
        ...sheets(DOX.w, DOX.h, infCase.rim, { hex: '#1a1b1f', corner: 0.4 }, [6.62, 4.52, 7.02, 4.92], [5.42, 4.5, 5.72, 5]), ...inf.weight, ...step.weight],
      feet: [], screws: spots(...pair([0.022, 0.045], [0.169, 0.045], [0.28, 0.1], [0.42, 0.1], [0.022, 0.745], [0.318, 0.785], [0.484, 0.58], [0.484, 0.962])).map((s) => ({ ...s, r: 2.5 })) },
    weight: null, below: 'Clear plastic, a blue circuit board and the flat ends of the posts. There are no rubber feet.',
    story: 'Each half has a small screen that says which layer you are on, and they talk to each other through a USB 3 cable. One reviewer liked it very much, except that it has no rubber feet and slid about on the desk.',
    says: 'The screen says I am on layer three. I could not tell you how I got there.',
  },
  'ferris-sweep': {
    size: '40', name: 'Ferris Sweep', by: 'David Philip Barr', year: null, price: 55, priceAbout: 'for the kit of its low-profile twin',
    kind: 'Split, 34 keys', note: 'The Bling MX one. Halves drawn side by side', rows: SWEEP.rows,
    made: 'Circuit board, in layers', kg: null, mount: 'Plate on metal posts', plate: 'FR4 plate', angle: 0,
    colours: [['Black', '#212124'], ['Blue', '#1f4c80']],
    works: { ...OPEN, rim: SWEEP.rim, port: 0.42,
      extras: [...twice(SWEEP.w, [{ kind: 'badge', x: 5.08, y: 0.45, w: 0.86, h: 1.8, inset: 0, over: true, high: 1.6, hex: '#131316', finish: 'matte' }, { kind: 'badge', x: 5.3, y: 0.36, w: 0.42, h: 0.36, inset: 0, over: true, high: 3.2, hex: '#bdbfc3', finish: 'satin' }, ...[5.1, 5.84].map((x) => ({ kind: 'badge', x, y: 0.6, w: 0.08, h: 1.55, inset: 0, over: true, high: 1.75, hex: '#c2a25a', finish: 'matte' })),
        { kind: 'badge', x: 5.2, y: 2.5, w: 0.62, h: 0.6, inset: 0, over: true, high: 3, hex: '#18181b', finish: 'matte' }]), ...sweep.extras, ...twice(SWEEP.w, bolt('#b9bbbf', -0.4, 0.2, [0.95, 3.55], [3.2, 4.05]))],
      plates: sweep.plates, marks: [0.252, 0.748].map((x) => ({ art: 'ring', x, y: 0.55, gap: 21, thick: 3, ink: '#0a0a0c', deep: 0.4, shade: 0 })),
      weight: [...[0.252, 0.748].flatMap((x) => [[x - 0.0065, 0.26, x + 0.0065, 0.34], [x - 0.0065, 0.75, x + 0.0065, 0.84], [x - 0.095, 0.53, x - 0.072, 0.57], [x + 0.072, 0.53, x + 0.095, 0.57]]).map(([x0, y0, x1, y1]) => ({ x0, y0, x1, y1, corner: 0.2, finish: 'matte', raise: 0, cut: true })), ...sweep.weight],
      feet: dots(8, ...pair([0.035, 0.42], [0.035, 0.92], [0.45, 0.1], [0.45, 0.92])), screws: spots(...pair([0.1, 0.32], [0.1, 0.84], [0.4, 0.08], [0.42, 0.78])).map((s) => ({ ...s, r: 1.6 })) },
    weight: null, below: 'A thin sheet for each half with a ring cut in it, where a mount for a small tripod goes.',
    story: 'The Ferris came first, with its chips on the board itself. This one has a small ready-made computer at the side instead. With 34 keys there is no room for numbers, so those are on layers you cannot see.',
    says: 'People ask where the rest of it is. I tell them it is in the wash.',
  },
  iris: {
    size: '60', name: 'Iris', by: 'Keebio and Lewis Ridden', year: 2017, price: 165, priceAbout: 'for the kit, with the postage',
    kind: 'Split, 56 keys', note: 'Halves side by side, with the thumb keys straight', rows: IRIS.rows, gaps: { 4: 0.25 },
    made: 'Circuit board and acrylic', kg: 0.57, kgAbout: 'with switches, caps and cable', mount: 'Plate on brass posts', plate: 'FR4 or aluminium plate', angle: 0,
    colours: [['Black', '#1f1f22'], ['Aluminium', '#c7c9cd']],
    works: { rim: IRIS.rim, lid: 0, front: 14, corner: 0.6, edge: 0.3, sides: [[0, 0], [1, 0]], seam: -1.8, base: '#aeb4b6', port: 0.6,
      extras: [...iris.extras, ...twice(IRIS.w, bolt('#0f0f11', 0.35, 0.18, [-0.14, 0.06], [2.6, -0.2], [5.9, -0.12], [7.2, 3.05], [-0.14, 4.44], [3.28, 5.62], [7.2, 5.62]))], plates: iris.plates,
      weight: [...sheets(IRIS.w, IRIS.h, IRIS.rim, { hex: '#1f1f22', corner: 3 }, [-0.24, -0.26, 7.34, 5.76]), ...sheets(IRIS.w, IRIS.h, IRIS.rim, { hex: '#6b3553', corner: 0.6, raise: -0.6 }, [4.65, 1.75, 4.95, 2.25]), ...iris.weight],
      marks: [], feet: [[1.15, 0.1, 34, 5], [4.7, -0.02, 34, 5], [7.12, 1.6, 5, 28], [1.35, 4.32, 34, 5], [5.1, 5.5, 30, 5]].flatMap(([x, y, w, h]) => { const u = (x * U + 5.5) / (IRIS.w * U + 11), v = (y * U + 6) / (IRIS.h * U + 12); return [u, 1 - u].map((at) => ({ x: at, y: v, w, h, r: 2.5 })); }),
      screws: spots(...pair([0.012, 0.045], [0.19, 0.022], [0.4, 0.022], [0.484, 0.06], [0.484, 0.56], [0.012, 0.81], [0.236, 0.965], [0.484, 0.965])).map((s) => ({ ...s, r: 1.5 })) },
    weight: null, below: 'A black sheet with long soft pads on it, small screws, and a little window to the circuit board.',
    story: 'It is named after the Greek goddess of the rainbow, who carried messages. The tops of the columns curve like one. You used to solder every part. Later ones came with everything done except the switches.',
    says: 'The goddess was very quick with a message. I still type with four fingers.',
  },
  lily58: {
    size: '60', name: 'Lily58', by: 'kata0510', year: 2018, price: 88, priceAbout: 'for a kit without switches',
    kind: 'Split, 58 keys', note: 'Halves side by side. Big thumb keys drawn small', rows: LILY.rows,
    made: 'Circuit board, in layers', kg: null, mount: 'Plate on metal posts', plate: 'FR4 plate', angle: 0,
    colours: [['Black', '#202124'], ['White', '#dce3ea']],
    works: { ...OPEN, rim: LILY.rim, port: 0.44,
      extras: [...twice(LILY.w, [{ kind: 'badge', x: 6.06, y: 0.02, w: 0.94, h: 2.75, inset: 0, over: true, high: 5.4, hex: '#2a2d33', finish: 'satin' }, { kind: 'screen', x: 6.28, y: 0.35, w: 0.48, h: 1.45, over: true, inset: 0, high: 5.6, hex: '#0e1420' }, { kind: 'badge', x: 6.32, y: 1.5, w: 0.4, h: 0.2, over: true, inset: 0, high: 5.7, hex: '#6fb4e8', finish: 'matte' }]), ...twice(LILY.w, bolt('#c6a664', 6, 0.16, [6.16, 0.14], [6.9, 0.14], [6.16, 2.64], [6.9, 2.64])), ...lily.extras],
      plates: lily.plates, weight: lily.weight, feet: dots(8, ...pair([0.03, 0.09], [0.45, 0.09], [0.03, 0.75], [0.45, 0.9])), screws: spots(...pair([0.075, 0.27], [0.33, 0.24], [0.075, 0.58], [0.33, 0.58], [0.415, 0.73])).map((s) => ({ ...s, r: 1.6 })) },
    weight: null, below: 'One flat sheet for each half, with five small screws in it. You can see in at the sides.',
    story: 'It grew out of the Corne, with a row of numbers and more for the thumbs to do. The same circuit board makes either hand: you turn it over first. A clear cover keeps your coffee off the little screens.',
    says: 'I soldered two left hands. The third one came out right.',
  },
  sofle: {
    size: '60', name: 'Sofle', by: 'Josef Adam\u010d\u00edk', year: 2019, price: 88, priceAbout: 'for a kit without switches',
    kind: 'Split, 58 keys, knobs', note: 'Halves side by side. Big thumb keys drawn small', rows: SOFLE.rows,
    made: 'Circuit board and acrylic', kg: null, mount: 'Plate on metal posts', plate: 'FR4 plate', angle: 0,
    colours: [['Black', '#202023'], ['White', '#e2e5e8']],
    works: { ...OPEN, rim: SOFLE.rim, port: 0.44, base: '#aeb6bb', seam: 2.4,
      extras: [...twice(SOFLE.w, [{ kind: 'badge', x: 6.08, y: 0.02, w: 0.96, h: 2.5, inset: 0, over: true, high: 5.4, hex: '#24272d', finish: 'satin' }, { kind: 'screen', x: 6.32, y: 0.3, w: 0.48, h: 1.5, over: true, inset: 0, high: 5.6, hex: '#0e1420' }, { kind: 'badge', x: 6.36, y: 1.5, w: 0.4, h: 0.2, over: true, inset: 0, high: 5.7, hex: '#6fb4e8', finish: 'matte' }, { kind: 'knob', x: 6.14, y: 3.1, w: 0.84, h: 0.84, over: true, inset: 0.8, high: 12.5, hex: '#2a2a2e', finish: 'satin' }]), ...sofle.extras],
      plates: sofle.plates, weight: [...sheets(SOFLE.w, SOFLE.h, SOFLE.rim, { hex: '#7e868c', corner: 4 }, [0.05, 0.1, 7.2, 5.1]), ...under(SOFLE.rows, SOFLE.w, SOFLE.h, SOFLE.rim, { hex: '#9aa2a8', d: 6 }), ...sofle.weight],
      feet: dots(8, ...pair([0.03, 0.09], [0.45, 0.09], [0.03, 0.75], [0.45, 0.9])), screws: spots(...pair([0.075, 0.3], [0.33, 0.27], [0.075, 0.62], [0.33, 0.62], [0.415, 0.76])).map((s) => ({ ...s, r: 1.6 })) },
    weight: null, below: 'Frosted plastic. You can just make out the circuit board, as if it were in the bath.',
    story: 'It began as a Lily58. Where that has one more key for the index finger this has a knob, as nothing else would go there. The first order was for five circuit boards, which is enough for two and a half keyboards.',
    says: 'Left knob, louder. Right knob, quieter. I did not think it through.',
  },
  ergodash: {
    size: '60', name: 'ErgoDash', by: 'omkbd', year: null, price: 66, priceAbout: 'for a kit without switches',
    kind: 'Split, 66 to 70 keys', note: 'Halves side by side. Tall keys drawn as two', rows: DASH.rows.map((r) => r.replace('|0 ', '')),
    made: 'Acrylic sheets', kg: null, mount: 'Sheets held by metal posts', plate: 'acrylic plate', angle: 0,
    colours: [['Clear', '#c3cdd3']],
    works: { rim: DASH.rim, lid: 0, front: 14, corner: 0.6, edge: 0.3, sides: [[0, 0], [3, 0], [3, 2.6], [9, 2.6], [9, 0]], port: 0.4,
      extras: [...twice(DASH.w, [{ kind: 'badge', x: 6.08, y: -0.1, w: 1.1, h: 0.95, inset: 0, over: true, high: 0.1, hex: '#1c1d20', finish: 'matte' }]), ...dash.extras, ...twice(DASH.w, bolt('#c2c4c8', 0.8, 0.2, [-0.16, 0.05], [2.95, -0.17], [7.2, 0.05], [-0.16, 5.4], [4.85, 6.1], [8.18, 4.05], [8.18, 6.4]))],
      plates: dash.plates,
      weight: [...sheets(DASH.w, DASH.h, DASH.rim, { hex: '#1b1b1e' }, [4.85, 4.1, 8.1, 6.3]), ...sheets(DASH.w, DASH.h, DASH.rim, { hex: '#1b1b1e', marks: [{ text: 'ERGO', y: 0.34, size: 2.5, ink: '#e6e8ea', ...PRINT }, { text: 'DASH', y: 0.64, size: 2.5, ink: '#e6e8ea', ...PRINT }] }, [-0.02, -0.02, 7.1, 5.4]), ...under(DASH.rows, DASH.w, DASH.h, DASH.rim, { hex: '#b9bdc2', d: 2.2, dx: -3.6, dy: 4 }), ...under(DASH.rows, DASH.w, DASH.h, DASH.rim, { hex: '#b9bdc2', d: 2.2, dx: 4, dy: 5.4 }),
        ...dash.weight],
      feet: dots(8, ...pair([0.03, 0.07], [0.41, 0.07], [0.03, 0.82], [0.46, 0.93])), screws: spots(...pair([0.02, 0.28], [0.2, 0.03], [0.33, 0.44], [0.2, 0.84], [0.33, 0.93])).map((s) => ({ ...s, r: 1.6 })) },
    weight: null, below: 'Clear plastic with a black circuit board behind it, and the name on that in big white letters.',
    story: 'You choose your thumbs when you build it: two, three or four keys each, tall or short. That is why nobody can tell you exactly how many keys it has. It takes old Alps switches as well as the usual ones.',
    says: 'It is called a dash. It took me three weekends and a burnt thumb.',
  },
};
