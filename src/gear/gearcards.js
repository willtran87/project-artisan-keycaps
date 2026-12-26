// What there is to say about somebody's keyboard besides its caps: the keyboard itself, what is
// underneath, the switches in it and the mat it lies on. closeup.js shows one of these at a time.
//
// The facts are in realboards.js, switches.js and deskmats.js.

import { ramp } from '../render/color.js';
import { gapsOf } from './boards/casework.js';
import { pixelsOf } from '../ui/legend.js';
import { KINDS } from './switches/switches.js';
import { drawMat, hasArt, matAlt, matCredit, matDots, matLine } from './mats/deskmats.js';

const { floor, max, min, round } = Math;
const css = (c) => `rgb(${c.join()})`;

/** The pages of the card, in order. */
export const TABS = [['caps', 'Caps'], ['set', 'Keyset'], ['board', 'Board'], ['switch', 'Switches'], ['mat', 'Mat'], ['case', 'Case']];

// --- pictures ------------------------------------------------------------------------------

const canvasOf = (h, w, tall, by, label, draw) => { const c = h('canvas', { width: w, height: tall, role: 'img', 'aria-label': label, style: { width: `${w * by}px`, height: `${tall * by}px` } }); draw(c.getContext('2d')); return c; };

/** One switch from the side, in its own colours, with the stem up. 34 by 38 dots. */
export function drawSwitch(ctx, { colours, long }, down = 0) {
  const tones = (hex, clear) => ramp(hex ?? '#8d929c', clear).map(css), top = tones(colours.top, colours.clear), low = tones(colours.bottom, colours.clear), stem = tones(colours.stem), box = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  ctx.clearRect(0, 0, 34, 38);
  // The stem, with its cross on top.
  const y = 1 + down;
  box(stem[1], 9, y + 7, 16, 9); box(stem[4], 10, y + 7, 14, 8); box(stem[5], 10, y + 7, 14, 1); box(stem[2], 22, y + 8, 2, 7);
  box(stem[1], 13, y, 8, 8); box(stem[4], 14, y, 6, 8); box(stem[6], 14, y, 6, 1); box(stem[2], 16, y + 1, 2, 7);
  // The top half narrows towards the stem, and the bottom half has a pin on it.
  for (let j = 0; j < 11; j++) { const in_ = max(0, 6 - floor(j * 0.62)); box(top[1], in_ + 1, 12 + j, 32 - 2 * in_, 1); box(top[4], in_ + 2, 12 + j, 30 - 2 * in_, 1); box(top[5], in_ + 2, 12 + j, 2, 1); box(top[2], 29 - in_, 12 + j, 3, 1); }
  box(top[6], 9, 12, 16, 1); box(top[3], 11, 17, 12, 4); box(top[2], 11, 17, 12, 1);
  box(low[1], 0, 23, 34, 3); box(low[5], 1, 23, 32, 1); box(low[4], 1, 24, 32, 1);
  box(low[1], 3, 26, 28, 7); box(low[3], 4, 26, 26, 6); box(low[4], 4, 26, 3, 6); box(low[2], 26, 26, 4, 6);
  box(low[1], 14, 33, 6, 4); box(low[3], 15, 33, 4, 3);
  box('#d6a24a', 8, 33, 2, 4); box('#d6a24a', 24, 33, 2, 3);
}

/** The points its force line runs through: measured ones, or what the maker prints. One point is no line, so then there's no graph. */
const forceLine = ({ force: f, curve }) => curve ?? [[0, f.start], ...(f.peak ? [[f.peakAt, f.peak]] : []), [f.pre, f.actuation], [f.travel, f.bottom]].filter(([a, b]) => a != null && b != null).sort((a, b) => a[0] - b[0]);

/** How hard you have to press, from the top of a key's travel to the bottom. The dot is where it types. */
function drawForce(ctx, w, tall, s, ink) {
  const { force: f } = s, points = forceLine(s);
  const far = 4.2, most = 100, x = (mm) => 1 + (mm / far) * (w - 3), y = (g) => tall - 2 - (min(most, g) / most) * (tall - 4), dot = (a, b, c, size = 1) => { ctx.fillStyle = c; ctx.fillRect(round(a), round(b), size, size); };
  for (const g of [25, 50, 75]) for (let i = 0; i < w; i += 3) dot(i, y(g), ink.faint);
  ctx.fillStyle = ink.soft; ctx.fillRect(0, 0, 1, tall); ctx.fillRect(0, tall - 1, w, 1);
  const at = (to) => { const mm = min(to, points.at(-1)[0]), i = max(1, points.findIndex(([a]) => a >= mm)), [a, p] = points[i - 1], [b, q] = points[i]; return p + ((q - p) * (mm - a)) / (b - a || 1); };
  const from = points[0][0], to = points.at(-1)[0];
  let was = null;
  for (let i = round(x(from)); i <= round(x(to)); i++) {
    const v = round(y(at(((i - 1) / (w - 3)) * far))), a = was === null ? v : min(v, was), b = was === null ? v : max(v, was);
    ctx.fillStyle = ink.line; ctx.fillRect(i, a, 1, b - a + 2);
    was = v;
  }
  if (f.pre != null) { const a = round(x(f.pre)), b = round(y(at(f.pre))); ctx.fillStyle = ink.back; ctx.fillRect(a - 3, b - 2, 7, 7); ctx.fillStyle = ink.accent; ctx.fillRect(a - 2, b - 1, 5, 5); }
}

/**
 * What a real keyboard has round its keys, painted on the picture of it from above: the case between the
 * keys where there are gaps, its knob, its screen and its badge. `art` is how many dots a key is wide.
 * The keys start at 0, 0, and what is on the border round them is to the left of that, above it, or past the last key.
 * What stands up higher than the keys is painted after them, `last`, because it can be in between them.
 */
export function paintCase(ctx, layout, { shell, lid = 1.4, extras = [] }, art, last = false) {
  const tones = ramp(shell).map(css), box = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(round(x), round(y), round(w), round(h)); }, by = art / 16;
  if (!last) for (const g of gapsOf(layout, extras)) box(tones[4], ...[g.x, g.y, g.w, g.h].map((v) => v * art));
  for (const e of extras) {
    if (last !== !!(e.over && e.high > OVER_KEYS)) continue;
    const [x, y, w, h] = [e.x, e.y, e.w, e.h].map((v) => v * art), least = min(w, h), hex = e.hex ?? (e.kind === 'screen' ? '#1a1720' : '#b9bec7'), own = ramp(hex).map(css);
    const r = max(1.5, least / 2 - ((e.inset ?? 1.4) / 19.05) * art);
    if (e.kind === 'knob' && least < 12 * by) {
      // A small one is a button or a light, with no grip to draw.
      const [cx, cy] = [x + w / 2, y + h / 2].map((v) => round(v - r) + r);
      for (let j = 0.5 - r; j < r; j++) for (let i = 0.5 - r; i < r; i++) if (Math.hypot(i, j) < r) box(own[i + j < -r * 0.7 ? 6 : i + j > r * 0.7 ? 2 : 4], cx + i - 0.5, cy + j - 0.5, 1, 1);
      continue;
    }
    if (e.kind === 'knob') {
      const cx = x + w / 2, cy = y + h / 2;
      for (let j = -r; j < r; j += by) for (let i = -r; i < r; i += by) { const d = Math.hypot(i + by / 2, j + by / 2); if (d < r) box(d > r - 1.6 * by ? own[(floor((Math.atan2(j, i) + 4) * 6) & 1) ? 1 : 2] : own[i + j < -r * 0.5 ? 6 : i + j > r * 0.6 ? 3 : 4], cx + i, cy + j, by, by); }
      continue;
    }
    const [i, j] = [round(x), round(y)], a = max(1, round(x + w) - i), b = max(1, round(y + h) - j);
    // What is printed on the case, or lies on it as thin as a sticker, has no edge to see.
    if (like(hex, shell) || (e.over && e.kind !== 'screen' && (e.high ?? lid) - lid < 1)) box(own[4], i, j, a, b);
    else if (least < 5 * by) {
      // Something this thin would be all outline, so it only has its light and its dark side.
      box(own[4], i, j, a, b);
      if (b > 3) { box(own[5], i, j, a, 1); box(own[2], i, j + b - 1, a, 1); }
      if (a > 3) box(own[2], i + a - 1, j, 1, b);
    } else { box(own[1], x + by / 2, y + by / 2, w - by, h - by); box(own[4], x + by, y + by, w - 2 * by, h - 2 * by); box(own[5], x + by, y + by, w - 2 * by, by); }
    if (!e.text) continue;
    // A pattern, which is one sign over and over, goes on for as long as there is room.
    let words = String(e.text).toUpperCase();
    if (words.length > 3 && new Set(words).size === 1) while (words.length > 3 && pixelsOf(words).width > w - 2 * by) words = words.slice(1);
    const { dots, width } = pixelsOf(words), one = max(1, floor(min((w - 2 * by) / width, (h - by / 2) / 9, ((e.most ?? 2) * by) / 2))), left = round(x) + round((w - width * one) / 2), top = round(y) + round((h - 9 * one) / 2);
    if (width * one < w) for (const [i, j] of dots) if (top + j * one >= round(y) && top + (j + 1) * one <= round(y + h)) box(e.ink ?? (e.kind === 'screen' ? '#bfe9ff' : '#2a2630'), left + i * one, top + j * one, one, one);
  }
}

/** A switch with no keycap on it, from above, where a key would be. `art` is how many dots a key is wide. */
export function bareSwitch(ctx, x, y, w, art) {
  const by = art / 16, X = round(x + (w - 14 * by) / 2), box = (c, a, b, p, q) => { ctx.fillStyle = c; ctx.fillRect(X + a * by, round(y) + b * by, p * by, q * by); };
  ctx.fillStyle = '#1d1826'; ctx.fillRect(round(x), round(y), round(w), art);
  box('#4a4458', 1, 2, 12, 12); box('#8d86a0', 2, 3, 10, 10); box('#aaa3bd', 2, 3, 10, 1); box('#6a6380', 4, 5, 6, 6);
  box('#e2463f', 6, 5, 2, 6); box('#e2463f', 4, 7, 6, 2); box('#ff8a7a', 6, 5, 2, 1);
}

const OVER_KEYS = 6;                                   // millimetres: whatever is higher than this stands up between the keys

/** How far the picture of a real keyboard goes on past its keys, in dots: as far as its case, and past that if something sticks out of it. */
export function edgesOf(layout, { rim, extras = [] }, art) {
  const [side, back, front] = rim.map((mm) => mm / 19.05), far = (least, of) => Math.ceil(max(least, ...extras.map(of)) * art);
  return { left: far(side, (e) => -e.x), right: far(side, (e) => e.x + e.w - layout.w), top: far(back, (e) => -e.y), bottom: far(front, (e) => e.y + e.h - layout.h) };
}

/** Whether two colours are so close that one doesn't show on the other. */
const like = (a, b) => [1, 3, 5].every((i) => Math.abs(parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)) < 10);

// --- the pages ---------------------------------------------------------------------------------

const grams = (n) => `${round(n)} g`;
// What the switches need that keycaps in the game don't fit on, or that don't work in any keyboard.
const FITS = { 'Hall effect': 'Keyboards that read magnets', Optical: 'Keyboards that read light', Inductive: 'Keyboards that read metal', 'Low profile': 'Thin keyboards', 'Its own': 'Only its own keyboards', 'Buckling spring': 'Only its own keyboards', 'Beam spring': 'Only its own keyboards', Alps: 'Alps keyboards and caps', Topre: 'Topre keyboards', Choc: 'Thin keyboards, thin caps', 'Hi-Tek': 'Only its own keyboards', Marquardt: 'Only its own keyboards', 'Micro Switch': 'Only its own keyboards',
  'Alps SKCC': 'Only its own keyboards', 'Alps SKFS': 'Only its own keyboards', Mitsumi: 'Only its own keyboards', NEC: 'Only its own keyboards', Futaba: 'Only its own keyboards', 'Cherry ML': 'Only its own keyboards', 'Rubber dome': 'Only its own keyboards', Capacitive: 'Only its own keyboards', 'Leaf spring': 'Only its own keyboards' };
const cost = (n) => (n == null ? null : n < 5 || n % 1 ? `$${n.toFixed(2)}` : `$${n}`);
const list = (...parts) => parts.filter(Boolean).join(', ');

/** Makes the pages out of play.js's building blocks. `line(name, ...what)` is a row of facts, as in closeup.js. */
/**
 * Puts `parts` on the card under `top`. The first part is the name, which is on every page. When the rest
 * is more than the card holds, as on a phone, it goes onto pages, with a button beside the name to turn
 * them. Nothing is cut off and nothing scrolls. `at.page` is the page you're on.
 */
export function dealCard(h, card, top, parts, at) {
  const [name, ...rest] = parts.filter(Boolean), list = rest.find((p) => p.tagName === 'DL')?.className;
  const units = rest.flatMap((p) => (p.tagName === 'DL' ? [...p.children].map((el) => ({ el, row: true })) : [{ el: p }]));
  const put = (some, extra) => {
    const out = [];
    for (const { el, row } of some) {
      if (!row) { out.push(el); continue; }
      if (out.at(-1)?.tagName !== 'DL') out.push(h('dl', { class: list }));
      out.at(-1).append(el);
    }
    card.replaceChildren(...top, extra ? h('div', { class: 'gear-top' }, name, extra) : name, ...out);
  };
  const fits = () => card.scrollHeight <= card.clientHeight + 1, pages = [[]];
  const button = (n, of) => h('button', { type: 'button', class: 'gear-page', 'data-key': 'card-page', 'aria-label': `Page ${n + 1} of ${of}, turn it`, onclick: () => { at.page = (n + 1) % of; show(); card.querySelector('.gear-page').focus({ preventScroll: true }); } }, `${n + 1} of ${of} ›`);
  const show = () => put(pages[at.page], pages.length > 1 && button(at.page, pages.length));
  const deal = () => {
    if (fits()) return;
    for (const u of units) {
      put([...pages.at(-1), u], button(0, 2));
      if (fits() || !pages.at(-1).length) pages.at(-1).push(u); else pages.push([u]);
    }
    at.page = Math.min(at.page ?? 0, pages.length - 1);
    show();
  };
  put(units);
  // It can only be measured once it's on the page. By then a button at the top may be the one in use, and it stays that.
  if (card.isConnected) deal(); else requestAnimationFrame(() => { if (!name.isConnected) return; const held = document.activeElement; deal(); if (held?.isConnected && held !== document.activeElement) held.focus({ preventScroll: true }); });
  return pages.length;
}

export function gearCards({ h, wide }, line) {
  const soft = (...what) => { const all = what.flat().filter(Boolean); return all.length ? h('span', { class: all.join('').length > 22 ? 'soft long' : 'soft' }, all) : null; };
  const facts = (...rows) => h('dl', { class: 'closer-facts gear' }, rows.filter(Boolean).map(([name, main, ...more]) => line(name, main, ...more.filter(Boolean))));
  const title = (name, about) => h('div', { class: 'gear-name' }, h('h3', {}, name), about && h('p', { class: 'soft' }, about));

  /** The keyboard, and what is under it when it is turned over. */
  function board(own, under) {
    const b = own.built, w = b.weight;
    if (under) return [title(b.name, 'From underneath'), w ? facts(['Weight', w.name, soft(w.about)], ['Built', `${b.kg} kg`, soft(b.kgAbout)].filter(() => b.kg)) : facts(['Weight', 'None', soft('What you see is the case.')], b.kg && ['Built', `${b.kg} kg`]), h('p', { class: 'story' }, b.below)];
    return [title(b.name, list(b.by && `by ${b.by}`, b.year)),
      facts(['Layout', b.kind, soft(b.note)], ['Case', b.made, soft(list(own.colour, b.kg && `${b.kg} kg built`))], b.layout.topre && ['Artisans', 'Topre, and Cherry MX', soft(b.stems ?? 'once you swap the slider')], b.mount && ['Mount', b.mount, soft(list(b.angle && `${b.angle}° slope`, b.plate))], b.price && ['Cost', cost(b.price), soft(b.priceAbout ?? (b.units ? `${b.units} made` : 'when it was new'))]),
      h('p', { class: 'story' }, b.story)];
  }

  function switches(s, { tester = false } = {}) {
    const f = s.force, ink = { faint: 'rgb(128 118 128 / .45)', soft: 'rgb(128 118 128)', line: s.colours.line ?? '#4d6fd0', accent: '#e4572e', back: '#fffaf3' }, w = wide() ? 104 : 92, tall = wide() ? 44 : 34, by = 2;
    return [title(s.name, list(s.kind === 'silent' && s.bump ? 'Silent, with a bump' : KINDS[s.kind].name, `by ${s.by}`, s.year)),
      h('div', { class: 'force' }, canvasOf(h, 34, 38, wide() ? 2 : 1.5, `A ${s.name} switch`, (ctx) => drawSwitch(ctx, s)),
        forceLine(s).length > 1 ? h('figure', {}, canvasOf(h, w, tall, by, [f.peak ? `A bump of ${f.peak} grams` : f.actuation && `It types at ${f.actuation} grams`, f.bottom && `${f.bottom} to press all the way down`].filter(Boolean).join(', '), (ctx) => drawForce(ctx, w, tall, s, ink)), h('figcaption', { class: 'soft' }, s.measured ? `Force on the way down, measured by ${s.measured}` : 'Force on the way down, as sold')) : !(f.peak || f.actuation || f.bottom) && h('p', { class: 'soft' }, 'We found no figures for how hard it is to press.')),
      facts(f.peak && ['Bump', grams(f.peak), soft(f.peakAt && `${f.peakAt} mm down`)], f.actuation && !(f.peak && s.fits) && ['Types at', grams(f.actuation), soft(f.pre && `${f.pre} mm down`)], f.bottom && ['Bottom', grams(f.bottom), soft(f.travel && `${f.travel} mm down`)], s.sound && ['Sound', s.sound], (s.stuff || s.made) && ['Made', s.stuff ?? `by ${s.made}`, soft(list(s.stuff && s.made && `by ${s.made}`, s.lubed && 'lubed'))], s.fits ? ['Fits', FITS[s.fits]] : !tester && s.price && ['Cost', `${cost(s.price)} each`]),
      h('p', { class: 'story' }, s.story), s.short && s.colours.known !== 'photo' && h('p', { class: 'soft' }, s.colours.known ? 'We found no photo, so its colours are taken from its name.' : 'We found no photo, so it is drawn in grey.')];
  }

  /** Where a mat's picture came from, or whose it is. A licence that has to be linked to is a link. */
  function credit(m) {
    const says = matCredit(m), { licence, link } = m.art ?? {};
    if (!link) return says;
    const [before, after] = says.split(licence);
    return [before, h('a', { href: link, target: '_blank', rel: 'noopener', style: { color: 'inherit' } }, licence), after];
  }

  function mat(m) {
    return [title(m.name, matLine(m)),
      facts([m.reserved ? 'Real art' : 'Shows', m.shows], m.size && ['Size', `${m.size[0]} × ${m.size[1]} mm`, soft(m.thick && `${m.thick} mm thick`)], m.for && ['Goes with', m.for], m.seller && ['Sold by', m.seller, soft([m.price && cost(m.price), m.art && m.year && `first sold in ${m.year}`].filter(Boolean).join(', '))]),
      h('p', { class: 'story' }, m.story), matCredit(m) && h('p', { class: 'soft credit' }, credit(m))];
  }

  /** The whole mat from above, with the keyboard on it to scale. */
  function onMat(m, small) {
    const [mw, mh] = m.size ?? [900, 400], one = floor((wide() ? 22 : 8) * min(1, 900 / mw, 420 / mh)), per = one / 19.05, c = h('canvas', { class: 'mat-art', role: 'img', 'aria-label': matAlt(m) });
    // Art keeps its own dots. They are 4 pixels on a wide page, and one and a half on a phone, where a plain mat has 2.
    const by = wide() ? 4 : hasArt(m) ? 1.5 : 2, [across, down] = hasArt(m) ? matDots(m.size) : [round((mw * per) / by), round((mh * per) / by)], w = across * by, tall = down * by;
    Object.assign(c, { width: across, height: down });
    c.style.width = `${w}px`; c.style.height = `${tall}px`;
    drawMat(c, m);
    // Hands on it are not on the keyboard, which is out of sight and would turn there.
    return h('div', { class: 'whole-mat', style: { width: `${w}px`, height: `${tall}px` }, onpointerdown: (e) => e.stopPropagation() }, c, small(one));
  }

  return { board, switches, mat, credit, onMat };
}
