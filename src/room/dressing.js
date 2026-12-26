// Your look: a mirror, and what there is to wear. One of the menus in menus.js. The player is
// drawn from wear/mirror.bin, which has them turning round, and everything they can have on
// (see wardrobe.js). Most clothes are only colours (see looks.js).

import { BEARDS, CUTS, DYES, HAIRS, SKINS, WEAR, anyLook, dressed } from './looks.js';
import { colours, drawLive, findLive, lightAt, paintPlanes } from './room-paint.js';
import { kitFor } from '../season/kits.js';
import { wearing, worn } from './wardrobe.js';

const { floor, round } = Math;
const TABS = { you: 'You', hair: 'Hair', head: 'Head', eyes: 'Eyes', shirt: 'Shirt', pants: 'Pants', shoes: 'Shoes' };
const MIRROR = { x: -34, y: -84, w: 68, h: 94 };         // how much of the art shows, measured from between the player's feet
const FACE = { x: -19, y: -76, w: 38, h: 39 };
const CLOSE = { you: { x: -19, y: -69, w: 38, h: 34 }, hair: FACE, head: FACE, eyes: { x: -19, y: -65, w: 38, h: 28 }, shirt: { x: -17, y: -42, w: 34, h: 28 }, pants: { x: -15, y: -26, w: 30, h: 28 }, shoes: { x: -11, y: -14, w: 22, h: 18 } };
/** How many there is room for at once, in two rows. */
const SHOWN = { wide: { hair: 14, head: 14, eyes: 8, shirt: 10, pants: 12, shoes: 10 }, tall: { hair: 15, head: 10, eyes: 8, shirt: 10, pants: 10, shoes: 10 } };

/** `game` gives it play.js's building blocks, and `look()` and `wear(look)` to read and change what the player has on. */
export function dressingRoom(game, redraw) {
  const { h, key, cx, wide } = game, back = [];                    // the looks before this one
  let tab = 'you', turn = 0, F = null, moved = false, page = null;

  /** Draw the player on a canvas that shows `view` of them. */
  function paint(canvas, look, view, facing = 0) {
    const g = canvas.getContext('2d'), kit = kitFor(game.S.week), s = F && wearing(F, String(facing), look);
    g.clearRect(0, 0, view.w, view.h);
    if (view === MIRROR) {                                  // on the rug from their room
      const all = colours(kit, dressed(look));
      for (let y = 0; y < view.h; y++) for (let x = 0; x < view.w; x++) { const r = Math.hypot((x + 0.5 + view.x) / 32, (y + 0.5 + view.y - 1) / 9); if (r < 1) { g.fillStyle = floor(r * 4) % 2 ? all.rugA : all.rugB; g.fillRect(x, y, 1, 1); } }
    }
    if (!s) return;
    const image = new ImageData(s.w, s.h), art = document.createElement('canvas');
    Object.assign(art, { width: s.w, height: s.h });
    paintPlanes(s, F.mats, colours(kit, dressed(look)), lightAt(0.1), image.data);
    drawLive(s, findLive(s, F.mats), { fairy: () => [255, 255, 255] }, 0, image.data);
    art.getContext('2d').putImageData(image, 0, 0);
    g.drawImage(art, s.x - view.x, s.y - view.y);
  }
  const picture = (look, view, props) => { const c = h('canvas', { width: view.w, height: view.h, ...props }); paint(c, look, view, view === MIRROR ? turn : 0); return c; };

  function change(look) {
    if (JSON.stringify(look) === JSON.stringify(game.look())) return;
    back.push(game.look());
    moved = true;
    game.wear(look);
    redraw();
  }

  function mirror(look) {
    const glass = picture(look, MIRROR, { class: 'glass', role: 'img', 'aria-label': 'You, in the mirror' }), to = (by) => { turn = (turn + by + F.turns) % F.turns; paint(glass, game.look(), MIRROR, turn); };
    let from = null;
    glass.onpointerdown = (e) => { if (!F) return; from = e.clientX; glass.setPointerCapture(e.pointerId); };
    glass.onpointermove = (e) => { if (from === null) return; const by = round((e.clientX - from) / 28); if (by) { from = e.clientX; to(by); } };
    glass.onpointerup = glass.onpointercancel = () => { from = null; };
    return h('div', { class: 'mirror' }, glass, h('div', { class: 'keys' },
      key('←', () => to(-1), { id: 'turn-left', mini: true, title: 'Turn left', disabled: !F }), key('→', () => to(1), { id: 'turn-right', mini: true, title: 'Turn right', disabled: !F })));
  }

  /** Colours to choose from. The week's own is split, since it will change. */
  const dyes = (title, id, list, now, pick) => h('section', { class: cx('dyes', `of-${id}`), 'aria-label': title }, h('h3', {}, title, h('span', { class: 'soft' }, list.find(([v]) => v === now)[1])),
    h('div', {}, list.map(([value, name]) => h('button', { type: 'button', class: cx('dye', value === 'week' && 'week'), 'data-key': `${id}-${value}`, title: name, 'aria-label': name, 'aria-pressed': String(value === now), onclick: () => pick(value),
      style: { '--dye': value === 'week' ? kitFor(game.S.week).accent : value } }))));

  /** Things to choose from, as [id, name], each with a picture of you in it. A tab with too many for its two rows has pages. */
  function cuts(list, now, look, pick) {
    const all = SHOWN[wide() ? 'wide' : 'tall'][tab] ?? list.length, pages = Math.ceil(list.length / all);
    page = Math.min(pages - 1, page ?? floor(list.findIndex(([id]) => id === now) / all));
    return h('div', { class: cx('cuts', tab), role: 'group', 'aria-label': TABS[tab], 'data-pages': pages }, list.slice(page * all, (page + 1) * all).map(([id, name]) => h('button', { type: 'button', class: 'cut', 'data-key': `cut-${id}`, 'aria-pressed': String(id === now), onclick: () => pick(id) },
      picture(look(id), CLOSE[tab], { 'aria-hidden': 'true' }), h('span', {}, name))));
  }

  function choices(look) {
    const bald = { ...look, head: ['bare', look.head[1]] };                // a hat would hide what is being chosen
    if (tab === 'you') return [dyes('Skin', 'skin', SKINS, look.skin, (skin) => change({ ...look, skin })), h('section', {}, h('h3', {}, 'Facial hair'), cuts(BEARDS, look.beard, (beard) => ({ ...look, beard }), (beard) => change({ ...look, beard })))];
    if (tab === 'hair') return [cuts(CUTS, look.cut, (cut) => ({ ...bald, cut }), (cut) => change({ ...look, cut })), dyes('Colour', 'hair', HAIRS, look.hair, (hair) => change({ ...look, hair }))];
    const [cut, dye] = look[tab];
    return [cuts(Object.entries(WEAR[tab]).map(([id, { name }]) => [id, name]), cut, (id) => ({ ...look, [tab]: [id, dye] }), (id) => change({ ...look, [tab]: [id, dye] })),
      !WEAR[tab][cut].plain && dyes('Colour', 'dye', DYES, dye, (to) => change({ ...look, [tab]: [cut, to] }))];
  }

  /** Keys for the other pages of a tab, if it has any. */
  function pager(shown) {
    const pages = Number(shown.find?.((el) => el?.dataset?.pages)?.dataset.pages ?? 1), go = (by) => { page = (page + by + pages) % pages; redraw(); };
    return pages > 1 && h('span', { class: 'pager' }, key('←', () => go(-1), { id: 'cuts-back', mini: true, title: 'Page before' }), h('span', { class: 'num' }, `${page + 1}/${pages}`), key('→', () => go(1), { id: 'cuts-on', mini: true, title: 'Next page' }));
  }

  return {
    draw(done) {
      const look = game.look(), shown = choices(look);
      if (!F) worn('mirror').then((file) => { F = file; redraw(); }, (e) => console.warn('The mirror could not be drawn.', e));
      return [mirror(look), h('div', { class: 'wardrobe' },
        h('nav', { class: 'keys', 'aria-label': 'What to change' }, Object.entries(TABS).map(([id, name]) => key(name, () => { tab = id; page = null; redraw(); }, { id: `tab-${id}`, mini: true, pressed: id === tab }))),
        h('div', { class: 'choices' }, shown),
        h('div', { class: 'keys last' }, pager(shown), key('Surprise me', () => { page = null; change(anyLook()); }, { id: 'surprise' }), key('Undo', () => { game.wear(back.pop()); redraw(); }, { id: 'undo', disabled: !back.length }), key('Done', done, { id: 'done', accent: true })))];
    },
    /** The menu has closed. Has anything changed? */
    leave() { const was = moved; moved = false; page = null; back.length = 0; turn = 0; return was; },
  };
}
