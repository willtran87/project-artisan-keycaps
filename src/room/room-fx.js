// The marks drawn over the player, like those in a comic: music notes, sweat, a rain
// cloud. Which move shows which is in moves.js.

const { floor, max, min, round, sin, cos, PI } = Math;
const INK = '#2b2034', PALE = '#fffaf3', WATER = '#7fd0ff', GREY = '#c9c3de';

const ART = {
  note: ['..##', '..#.', '..#.', '###.', '###.'],
  pair: ['.#####', '.#...#', '.#...#', '##..##', '##..##'],
  heart: ['.#.#.', '#####', '#####', '.###.', '..#..'],
  drop: ['.#.', '.#.', '###', '###', '.#.'],
  star: ['..#..', '..#..', '#####', '..#..', '..#..'],
  spark: ['.#.', '###', '.#.'],
  dot: ['#'],
  puff: ['.##.', '####', '####', '.##.'],
  cloud: ['.....#####.......', '...########.###..', '.###############.', '#################', '#################', '.###############.'],
};

/** One mark, centred, with an outline so that it stands clear of what is behind it. */
export function stamp(ctx, name, x, y, colour, edge = INK) {
  const rows = ART[name], w = rows[0].length, x0 = round(x - w / 2), y0 = round(y - rows.length / 2);
  const dots = (put) => rows.forEach((row, j) => { for (let i = 0; i < w; i++) if (row[i] === '#') put(x0 + i, y0 + j); });
  if (edge) { ctx.fillStyle = edge; dots((i, j) => { ctx.fillRect(i - 1, j, 3, 1); ctx.fillRect(i, j - 1, 1, 3); }); }
  ctx.fillStyle = colour;
  dots((i, j) => ctx.fillRect(i, j, 1, 1));
}

/** A straight line of pixels from one distance to another, at an angle. */
function ray(ctx, [x, y], angle, from, to, colour) {
  for (const [grow, c] of [[1, INK], [0, colour]]) {
    ctx.fillStyle = c;
    for (let r = from; r <= to; r++) ctx.fillRect(round(x + cos(angle) * r) - grow, round(y + sin(angle) * r) - grow, 1 + grow * 2, 1 + grow * 2);
  }
}

/** The letter Z, for anyone asleep. */
export function zed(ctx, x, y, size, colour) {
  x = round(x); y = round(y);
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, size, 1);
  ctx.fillRect(x, y + size - 1, size, 1);
  for (let j = 1; j < size - 1; j++) ctx.fillRect(x + size - 1 - j, y + j, 1, 1);
}

const mid = ({ head: [x, y] }) => [x, y + 20];            // the middle of the head

/**
 * Each is given the drawing and { t, age, at, kit, cat, shelf, sign }: the time in
 * seconds, how long this has been showing, where the head, face and hands are, the
 * week's keyset, where the cat and the shelf's caps are, and the letter held up.
 */
export const EFFECTS = {
  /** Lines round the head, for a fright. */
  shock(ctx, { age, at }) {
    if (age > 0.32) return;
    for (const a of [-2.6, -2.1, -1.57, -1.05, -0.55]) ray(ctx, mid(at), a, 25 + age * 14, 30 + age * 20, PALE);
  },
  /** Something hits the desk. */
  bang(ctx, { age, at }) {
    if (age > 0.25) return;
    const [x, y] = at.hands[1];
    for (const a of [-2.5, -1.9, -1.25, -0.6]) ray(ctx, [x + 2, y - 2], a, 6 + age * 20, 9 + age * 30, PALE);
  },
  sparks(ctx, { age, at, kit }) {
    const [x, y] = mid(at);
    for (let i = 0; i < 6; i++) {
      const p = (age * 1.6 + i * 0.37) % 1, lap = floor(age * 1.6 + i * 0.37), a = i * 1.05 + lap * 2.4 + 3.4, r = 31 + ((i * 7 + lap * 5) % 11);
      if (p > 0.8) continue;
      stamp(ctx, p < 0.2 || p > 0.6 ? 'spark' : 'star', x + cos(a) * r, y - 4 + sin(a) * r * 0.75, ['#ffe58a', PALE, kit.accent][(i + lap) % 3]);
    }
  },
  notes(ctx, { age, at, kit }) {
    const [x, y] = mid(at);
    for (let i = 0; i < 3; i++) {
      const p = (age * 0.6 + i / 3) % 1, s = i % 2 ? -1 : 1;
      if (age * 0.6 + i / 3 < 1 && i) continue;                // they start one after another
      stamp(ctx, i % 2 ? 'pair' : 'note', x + s * (23 + p * 9) + sin(p * 9 + i) * 2, y - 4 - p * 26, [PALE, kit.accent, '#ffe58a'][i]);
    }
  },
  hearts(ctx, { age, at, cat }) {
    for (const [i, [x, y]] of [cat, at.face].entries()) {
      const p = (age * 0.8 + i * 0.45) % 1;
      if (p < 0.8) stamp(ctx, 'heart', x + (i ? -14 : 2) + sin(p * 8) * 2, y - 8 - p * 18, '#ff5d86', PALE);
    }
  },
  sweat(ctx, { age, at }) {
    const [x, y] = mid(at);
    for (let i = 0; i < 2; i++) {
      const p = (age * 1.5 + i * 0.5) % 1, s = i ? -1 : 1;
      stamp(ctx, 'drop', x + s * (21 + p * 9), y - 12 - sin(p * PI) * 7 + p * 12, WATER);
    }
  },
  tears(ctx, { age, at: { face: [x, y] } }) {
    for (let i = 0; i < 4; i++) {
      const p = (age * 1.7 + i / 4) % 1, s = i % 2 ? -1 : 1;
      ctx.fillStyle = WATER;
      ctx.fillRect(round(x + s * (10 + p * 12)), round(y + 3 - sin(p * PI) * 9 + p * 22), 2, 2);
    }
  },
  /** A small cloud of one's own, over whatever is held up. */
  cloud(ctx, { t, age, at: { head: [x, y] }, sign }) {
    const top = y - (sign ? 30 : 12) + round(sin(t * 2)), grown = min(1, age * 4);
    for (let i = 0; i < 6; i++) {
      const p = (t * 1.8 + i * 0.29) % 1;
      ctx.fillStyle = WATER;
      ctx.fillRect(round(x - 13 + ((i * 11) % 27)), round(top + 5 + p * (sign ? 26 : 12)), 1, 3);
    }
    if (grown > 0.3) stamp(ctx, 'cloud', x + sin(t) * 2, top, GREY);
  },
  steam(ctx, { age, at }) {
    const [x, y] = mid(at);
    for (let i = 0; i < 4; i++) {
      const p = (age * 1.5 + i * 0.25) % 1, s = i % 2 ? -1 : 1;
      stamp(ctx, p < 0.65 ? 'puff' : 'spark', x + s * (22 + p * 8), y - 10 - p * 13, PALE);
    }
  },
  /** Three dots, one after another, in a bubble. */
  dots(ctx, { age, at: { head: [x, y] }, sign }) {
    const w = 19, h = 11, left = round(x + (sign ? 12 : 8)), top = round(y - (sign ? 14 : 10)), n = floor(age * 3) % 4;
    ctx.fillStyle = INK;
    ctx.fillRect(left + 1, top - 1, w - 2, h + 2);
    ctx.fillRect(left - 1, top + 1, w + 2, h - 2);
    ctx.fillRect(left, top, w, h);
    ctx.fillRect(left - 3, top + h - 1, 4, 4);
    ctx.fillStyle = PALE;
    ctx.fillRect(left + 1, top, w - 2, h);
    ctx.fillRect(left, top + 1, w, h - 2);
    ctx.fillRect(left - 2, top + h, 2, 2);
    ctx.fillStyle = INK;
    for (let i = 0; i < n; i++) ctx.fillRect(left + 3 + i * 5, top + 4, 3, 3);
  },
  zeds(ctx, { t, at }) {
    const [x, y] = mid(at);
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.4 + i / 3) % 1;
      if (p < 0.88) zed(ctx, x + 14 + p * 12 + sin(p * 8) * 2, y - 16 - p * 22, 3 + floor(p * 3), '#ffffff');
    }
  },
  /** The caps on the shelf catch the light. */
  shelf(ctx, { age, shelf }) {
    const i = floor(age * 4) % max(1, shelf.length), p = (age * 4) % 1;
    if (shelf[i] && p < 0.7) stamp(ctx, p < 0.2 || p > 0.5 ? 'spark' : 'star', shelf[i][0] + 6, shelf[i][1] - 17, '#ffe58a', PALE);
  },
};
