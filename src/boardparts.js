// Rows of keys and bits of cases that many real keyboards share. realboards.js and the numbered files
// beside it are written with these. What the rows mean is explained in realboards.js. No DOM in here.

export const NUMBERS = 'Esc 1 2 3 4 5 6 7 8 9 0 - = Backspace:2', SPLIT = 'Esc 1 2 3 4 5 6 7 8 9 0 - = \\ `';
export const TILDE = '` 1 2 3 4 5 6 7 8 9 0 - = Backspace:2';
export const TAB = 'Tab:1.5 Q W E R T Y U I O P [ ] \\:1.5', TAB_BACK = 'Tab:1.5 Q W E R T Y U I O P [ ] Backspace:1.5', CAPS = 'Caps_Lock:1.75 A S D F G H J K L : \' Enter:2.25', SHIFT = 'Shift:2.25 Z X C V B N M , . /';

/** Round feet, and long ones, where they are in shares of the underside and how big in millimetres. */
export const dots = (d, ...at) => at.map(([x, y]) => ({ x, y, w: d, h: d, r: d / 2 })), bars = (w, h, ...at) => at.map(([x, y]) => ({ x, y, w, h, r: 1 })), four = (x, y, x1 = 1 - x, y1 = 1 - y) => [[x, y], [x1, y], [x, y1], [x1, y1]], spots = (...at) => at.map(([x, y]) => ({ x, y }));
/** The corners of a piece, in shares of the whole underside, as shares of the piece itself. */
export const within = ({ x0, y0, x1, y1 }, ...at) => ({ x0, y0, x1, y1, points: at.map(([x, y]) => [(x - x0) / (x1 - x0), (y - y0) / (y1 - y0)]) });
/** A slab of even height with a smaller wedge under it: how high the slab is, and how far in the wedge starts at the front, the back and the sides. */
export const slab = (tall, front, back, side) => [[0, front, back, side], [-tall, front, back, side], [-tall, 0], [2 - tall, 0]];

/** A tenkeyless, which is the same nearly everywhere but for its bottom row. */
export const TKL = (bottom, top = 'Esc |1 F1 F2 F3 F4 |0.5 F5 F6 F7 F8 |0.5 F9 F10 F11 F12 |0.25 Print Lock Pause', gap = 0.5) => ({ rows: [top, `${TILDE} |0.25 Ins Home PgUp`, `${TAB} |0.25 Del End PgDn`, CAPS, `${SHIFT} Shift:2.75 |1.25 ↑`, `${bottom} |0.25 ← ↓ →`], gaps: { 1: gap } });
