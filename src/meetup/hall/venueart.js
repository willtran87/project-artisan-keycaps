// Pictures of the meetups' venues, for the Collection. tools/views.mjs bakes them: each place whole, with a
// keyboard on every table and nobody there yet. Run it again after a venue is added or changed.

import { PLACES } from './venues.js';
import { density } from '../../ui/frame.js';

/** How many dots across and down they are, on a card and in a list. In venues/all.png they are one under the other, in the order of PLACES. */
export const VIEW = [372, 222], SMALL = [132, 92];
const EDGE = 10;                                                     // how much room there is round a place that shows whole, in stage pixels

const files = {};
/** A picture, fetched once. If it can't be, the next one who wants it asks again. */
function load(name) {
  files[name] ??= new Promise((done, fail) => { const img = new Image(); img.onload = () => done(img); img.onerror = fail; img.src = `assets/venues/${name}.png`; });
  files[name].catch(() => { delete files[name]; });
  return files[name];
}

/** Draw a venue on a canvas once its picture is here. `big` is for a card. By then frame.js may have made the canvas larger. */
export function drawVenue(canvas, id, big) {
  const [w, h] = big ? VIEW : SMALL;
  Object.assign(canvas, { width: w, height: h });
  load(big ? id : 'all').then((img) => {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, big ? 0 : PLACES.indexOf(id) * h, w, h, 0, 0, canvas.width, canvas.height);
  }).catch(() => {});                                                // without it, the name still says where you've been
  return canvas;
}

/** A place with every dot it has at the meetup. Without that, its card's picture will do. */
const whole = (id) => load(`near/${id}`).catch(() => load(id));
/** Fetch that ahead of time. */
export const readyVenue = (id) => { whole(id).catch(() => {}); };

/**
 * A place to go nearer to, for closer.js, on a stage of `wide` by `tall` stage pixels. However many dots a place has,
 * the nearest you can get is when each of them takes up `dot` stage pixels.
 */
export function venueStage(id, { wide, tall, dot, name }) {
  const canvas = document.createElement('canvas'), part = document.createElement('canvas'), sharp = density();
  Object.assign(canvas, { width: Math.round(wide * sharp), height: Math.round(tall * sharp), tabIndex: 0 });
  Object.assign(canvas.style, { width: `${wide}px`, height: `${tall}px`, cursor: 'default' });
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `${name}. When you are closer, the arrow keys look round.`);
  let img = null, fit = 1, at = [1, 0, 0];
  /** Only what shows is drawn. As in frame.js, its dots are enlarged by a whole number first, so that they all come out the same size. */
  function draw() {
    if (!img) return;
    const [n, x, y] = at, by = fit * n * sharp, times = Math.max(1, Math.ceil(by - 0.02)), { width: W, height: H } = canvas;
    const left = Math.round((W - img.width * by) / 2 + x * sharp), top = Math.round((H - img.height * by) / 2 + y * sharp);
    const x0 = Math.max(0, Math.floor(-left / by)), y0 = Math.max(0, Math.floor(-top / by)), w = Math.min(img.width, Math.ceil((W - left) / by)) - x0, h = Math.min(img.height, Math.ceil((H - top) / by)) - y0;
    Object.assign(part, { width: w * times, height: h * times });
    const from = part.getContext('2d'), ctx = canvas.getContext('2d');
    from.imageSmoothingEnabled = false;
    from.drawImage(img, x0, y0, w, h, 0, 0, part.width, part.height);
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(part, left + x0 * by, top + y0 * by, w * by, h * by);
  }
  const it = { canvas, flat: true, near(n, x, y) { at = [n, x, y]; canvas.style.cursor = n > 1 ? '' : 'default'; draw(); } };
  whole(id).then((got) => {
    img = got;
    fit = Math.min((wide - 2 * EDGE) / img.width, (tall - 2 * EDGE) / img.height);
    Object.assign(it, { size: [img.width * fit, img.height * fit], most: Math.max(3, dot / fit) });
    draw();
  }).catch(() => {});
  return it;
}
