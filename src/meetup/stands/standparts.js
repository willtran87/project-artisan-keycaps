// What the stands share where there is something of their own to do: the cat café, the sorting office and the funfair.
// closeup.js has the people behind them and the card beside them.

const { ceil, floor, sin } = Math;

/** A cap for the card beside the stand. Gives [the picture, the figure round it]. What else there is to say of it comes last. */
export function capCard({ h, cx, wide, turntable, badge, nameOf, made, colour, presence }, cap, ...more) {
  const long = `${cap.name}${made(cap)}`.length > 110, big = turntable(cap, wide() ? (long ? 180 : 240) : 104);
  return [big, h('figure', { class: cx('closer-cap', long && 'long') }, h('div', { class: 'shot' }, big, badge(cap)),
    h('figcaption', {}, h('b', {}, nameOf(cap)), h('span', { class: 'soft' }, made(cap)), h('span', { class: 'traits' }, colour(cap), ` Presence ${presence(cap)}`), more.filter(Boolean)))];
}
/** And something that is no cap, with the picture that somebody else made of it. */
export const thingCard = ({ h }, art, name, ...more) => [null, h('figure', { class: 'closer-cap thing' }, h('div', { class: 'shot' }, art), h('figcaption', {}, h('b', {}, name), more.filter(Boolean)))];

/** How much Clout it would add to your board, if there is still time for that. */
export const adds = (h, n) => (n > 0 ? h('span', { class: 'good' }, `+${n} Clout tonight`) : null);

const PAPER = [['#c99a62', '#a87a48', '#e0b680', '#f3e2bd'], ['#d8b98c', '#b89366', '#ecd3ac', '#e2463f'], ['#b9834f', '#94643a', '#d29f6b', '#7ccbe0'], ['#c9a27c', '#a67f5b', '#dfbe9c', '#f3e2bd'], ['#cfa56a', '#ad844c', '#e4c08c', '#8fc27a']], SHAPES = [[34, 25], [30, 30], [38, 21], [27, 27], [36, 28]];
/** A parcel with its label gone, on a canvas of 48 by 42 dots. `turn` rocks it, from -1 to 1, and `open` has the flaps up. */
export function parcel(c, i, { turn = 0, open = false } = {}) {
  const ctx = c.getContext('2d'), [paper, dark, light, tape] = PAPER[i % 5], [w, tall] = SHAPES[i % 5], x = floor((48 - w) / 2), y = 40 - tall, box = (colour, a, b, p, q) => { ctx.fillStyle = colour; ctx.fillRect(a, b, p, q); };
  ctx.clearRect(0, 0, 48, 42);
  box('rgb(0 0 0 / .22)', x - 1, 39, w + 2, 3);
  // Leaning over, each line of it goes a bit further to the side than the one below.
  for (let j = 0; j < tall; j++) {
    const lean = Math.round(turn * ((tall - j) / tall) * 4), top = j < 7;
    box(dark, x + lean, y + j, w, 1);
    box(j === 0 || j === 7 ? light : top ? light : paper, x + lean + 1, y + j, w - 2, 1);
    if (!top) box(dark, x + lean + w - 4, y + j, 3, 1);
    if (!open) box(tape, x + lean + floor(w / 2) - 3, y + j, 6, j < 13 || i % 2 ? 1 : 0);
    if (j === 15 || j === tall - 6) box(dark, x + lean + 5, y + j, 7 + (i % 3), 1);          // where the label was
    if (j > 15 && j < tall - 6) { box(light, x + lean + 5, y + j, 7 + (i % 3), 1); }
  }
  box(dark, x, 39, w, 1);
  if (open) { box('#4a3526', x + 2, y + 1, w - 4, 5); for (const [s, a] of [[-1, x - 5], [1, x + w - 3]]) for (let j = 0; j < 6; j++) box(j ? light : dark, a - s * ceil(j / 2), y - 3 + j, 8, 1); }
}
/** The picture of one, `css` wide. `rock()` shakes it for a moment. */
export function parcelArt(h, i, css, open = false) {
  const c = h('canvas', { width: 48, height: 42, 'aria-hidden': 'true', class: 'parcel', style: { width: `${css}px`, height: `${Math.round((css * 42) / 48)}px` } });
  parcel(c, i, { open });
  c.rock = () => { const from = performance.now(); (function step() { const t = (performance.now() - from) / 1000; parcel(c, i, { turn: t < 0.6 ? sin(t * 42) * (1 - t / 0.6) : 0 }); if (t < 0.6 && c.isConnected) requestAnimationFrame(step); })(); };
  return c;
}

/** How many tokens you have, as a few of them in a row with the number beside it. */
export const tokens = (h, n) => h('span', { class: 'tokens' }, h('i', { 'aria-hidden': 'true' }), `${n} token${n === 1 ? '' : 's'}`);
