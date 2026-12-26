// The game is laid out on a stage of a fixed size, and the stage is scaled to
// fit the window. So everything keeps its place at any resolution, and nothing
// ever scrolls. There are two stages: a wide one, and a tall one for phones held
// upright and other narrow windows. What is left of the window is desk mat.

/**
 * Sizes are in stage pixels.
 * page   the inside of the browser window      hero   the cap on show in it
 * words  room for a name beside that cap       name   how tall a name may get
 * long   for a cap's name too long for that: the smallest keys it may be typed in, the size to aim for, and the
 *        height and the size of the words when the end of it goes underneath in plain text
 * sized  the same for a cap sold in several sizes, which has a row of those to fit in as well
 * cards  how many go in a row before you leaf  thumb  the cap on a card
 * slot   one key of your board
 * spares how many caps show off the board      room   where the middle of the diorama is
 */
export const SHAPES = {
  wide: { w: 1440, h: 810, page: 912, hero: 250, words: 586, name: 76, long: { least: 1.5, good: 2, tall: 78, text: 16 }, sized: 56, cards: 7, thumb: 112, slot: 64, spares: 12, room: 250 },
  tall: { w: 432, h: 768, page: 406, hero: 150, words: 382, name: 37, long: { least: 1, good: 1.5, tall: 54, text: 13 }, sized: 37, cards: 4, thumb: 84, slot: 60, spares: 6, room: 216 },
};

export const frame = { shape: 'wide', scale: 1, left: 0, top: 0, ...SHAPES.wide };

const LEGIBLE = 0.55;                 // any smaller than this and the wide stage cannot be read
const NEAT = [1, 1.5, 2, 3];          // art pixels come out whole at these scales

/** Which stage suits a window, how much to scale it, and where it goes. `legible` is the smallest scale at which the wide one will do. */
export function place(w, h, dpr = 1, legible = LEGIBLE) {
  const scaleOf = (s) => Math.min(w / SHAPES[s].w, h / SHAPES[s].h), wide = scaleOf('wide'), tall = scaleOf('tall');
  const shape = w > h * 1.15 && (wide >= legible || wide >= tall) ? 'wide' : 'tall';
  const most = shape === 'wide' ? wide : tall, scale = NEAT.find((s) => most >= s && most < s * 1.035) ?? most;
  const middle = (all, used) => Math.floor(Math.max(0, (all - used * scale) / 2) * dpr) / dpr;      // on a whole screen pixel
  return { ...SHAPES[shape], shape, scale, left: middle(w, SHAPES[shape].w), top: middle(h, SHAPES[shape].h) };
}

/** Fit the stage to the window as it is now. */
export function fit(el) {
  Object.assign(frame, place(innerWidth, innerHeight, devicePixelRatio || 1));
  el.style.transform = `translate(${frame.left}px, ${frame.top}px) scale(${frame.scale})`;
  document.body.dataset.shape = frame.shape;
}

/** How many screen pixels one stage pixel covers. */
export const density = () => frame.scale * (devicePixelRatio || 1);

/** How many times to enlarge art before the browser scales it to `css` stage pixels. */
export const enlarge = (art, css) => Math.max(1, Math.ceil((css * density()) / art - 0.02));

/**
 * Pixel art shown at an uneven scale gets pixels of different sizes. Enlarging it
 * by a whole number first, and letting the browser shrink that, keeps them even.
 */
export function sharpen(canvases) {
  const sized = [...canvases].map((c) => [c, c.clientWidth]).filter(([c, css]) => css && !c.dataset.sharp);
  for (const [c, css] of sized) {
    const by = enlarge(c.width, css);
    c.dataset.sharp = by;
    c.style.imageRendering = 'auto';
    if (by === 1) continue;
    const small = document.createElement('canvas'), { width, height } = c;
    small.width = width;
    small.height = height;
    small.getContext('2d').drawImage(c, 0, 0);
    c.width = width * by;
    c.height = height * by;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(small, 0, 0, c.width, c.height);
  }
}
