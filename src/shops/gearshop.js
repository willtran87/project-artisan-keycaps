// The screens for keyboards and cases: the shop that sells them, and the letters when they come.
// Which keyboard is on your desk you choose in loadout.js, and what cases look like is in caseshop.js. play.js lends
// its own building blocks through `play`, so these pages look and work like the rest.

import * as G from '../season/season.js';
import { LAYOUTS, SIZES } from '../gear/boards/boards.js';
import { roomOn } from '../caps/fit.js';
import { CASES, caseOf } from '../gear/cases.js';
import { caseScreens } from './caseshop.js';
import { facts as setFacts, wornSet } from '../season/setmarket.js';
import { layoutArt } from '../gear/gearart.js';
import { arrived, comes, due, paid } from '../season/express.js';

/** An invented shop, like the others. */
export const GEAR = { id: 'gear', name: 'Deskworks', tab: 'Gear', tagline: 'Keyboards, switches, mats and cases' };

const lower = (s) => (/^(WASD|F-row|Esc)/.test(s) ? s : s.toLowerCase());
const list = (words) => `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;

export function gearScreens(play) {
  const { h, key, cx, act, stage, strip, cash, ui, picture, react, roll, celebrate, accent, desk } = play, box = caseScreens(play);

  const flat = (canvas) => { canvas.className = 'flat'; canvas.style.width = `${canvas.width}px`; canvas.style.height = `${canvas.height}px`; return canvas; };
  const board = (id, width) => { const own = wornSet(play.S); if (!LAYOUTS[id]) return desk.shot(play.S.owned.find((g) => g.id === id) ?? { id }, width); return flat(layoutArt(LAYOUTS[id], setFacts(own), { width, mark: accent(), shine: own.shine })); };

  const gain = (n, none) => h('p', { class: n > 0 ? 'good' : 'soft' }, n > 0 ? `${n} more Clout with the caps you have` : none);
  const zonesText = (l) => list(l.zones.filter((z) => z.id !== 'rest').map((z) => (z.slots.length > 1 ? `${lower(z.name)} (${z.slots.length})` : z.name))).replace(/^./, (c) => c.toUpperCase());

  /** What the page says instead of a price: that it is on its way. */
  const waiting = (id) => {
    const { S } = play, g = G.coming(S, id);
    return g ? h('p', { class: 'good' }, `Paid. It ${due(S, g.week, G.weekName(g.week))}.`) : null;
  };

  /** Keep showing what you have just bought, instead of moving on to the next one with its own Buy key. */
  const stay = (id) => { ui.pick = `gear${id}`; };
  const useIt = (id) => act(() => { const ok = G.useLayout(play.S, id); if (ok) { G.arrange(play.S); roll(6, 0.05); react('type'); } return ok; }, `The ${LAYOUTS[id].name} is on your desk.`);

  function layoutPage(id) {
    const { S } = play, l = LAYOUTS[id], mine = S.layouts.includes(id), inUse = S.layout === id, better = inUse ? 0 : G.tryLayout(S, id);
    return stage(null, { id: `layout${id}${mine}${!!G.coming(S, id)}`, name: `${l.name} keyboard`, view: board(id, play.wide() ? 240 : 146),
      label: [h('p', {}, h('b', {}, l.about)), h('p', { class: 'traits' }, h('span', {}, `Its zones: ${roomOn(l)}`), h('span', {}, l.boost > 1 ? `Every zone counts ×${l.boost}` : 'Zones count as normal')),
        h('p', { class: 'soft extra' }, zonesText(l)), !inUse && gain(better, 'Doesn\'t beat what\'s on your desk with the caps you have')],
      actions: inUse ? h('p', { class: 'good' }, 'It\'s on your desk.') : mine ? key('Use this one', () => useIt(id), { id: 'use', accent: true })
        : waiting(id) ?? [h('p', { class: 'price' }, cash(l.price), h('b', {}, comes(S)), h('span', { class: 'soft extra' }, 'You keep your old one')),
          key('Buy', () => act(() => { const ok = G.buyLayout(S, id); if (ok) { stay(id); roll(7, 0.05); celebrate(null); react('yes', '+'); } return ok; }, paid(S, `The ${l.name}`)), { id: 'buygear', accent: true, disabled: S.cash < l.price })] });
  }

  const card = (id, picked, { shot, name, tag, kind, on }) => h('div', { class: cx('tile', 'gear', picked && 'picked', on && 'entered') },
    h('button', { class: 'pick', 'data-key': `gear${id}`, 'aria-pressed': String(picked), onclick: () => { ui.pick = `gear${id}`; play.redraw(); } },
      h('span', { class: 'shot' }, shot, tag && h('span', { class: 'tag' }, tag)), h('span', { class: 'tile-name' }, name)), h('p', { class: 'tile-kind' }, kind));

  /** The whole page: what is on show, and the row of cards. */
  function page() {
    const { S } = play, cases = ui.shelf === 'cases', mats = ui.shelf === 'mats', loose = ui.shelf === 'switches', path = cases ? 'cases' : mats ? 'mats' : loose ? 'switches' : 'keyboards', real = cases ? [] : desk.shelf(path), sizes = path === 'keyboards' ? SIZES.filter((id) => LAYOUTS[id].price || S.layouts.includes(id)) : [], ids = cases ? box.shelf() : [...real.map((r) => r.id), ...sizes], asked = ids.find((id) => `gear${id}` === ui.pick);
    const star = asked ?? (cases ? box.star(ids) : real.find((r) => r.l && !G.coming(S, r.id))?.id ?? real[0]?.id ?? sizes.find((id) => !S.layouts.includes(id) && !G.coming(S, id)) ?? S.layout), found = real.find((r) => r.id === star);
    const turn = (shelf) => () => { ui.shelf = shelf; ui.pick = null; play.redraw(); };
    const title = h('div', { class: 'keys' }, key(play.wide() ? 'Keyboards' : 'Boards', turn('keyboards'), { id: 'shelf-keyboards', mini: true, pressed: path === 'keyboards' }), key('Switches', turn('switches'), { id: 'shelf-switches', mini: true, pressed: loose }), key('Mats', turn('mats'), { id: 'shelf-mats', mini: true, pressed: mats }), key('Cases', turn('cases'), { id: 'shelf-cases', mini: true, pressed: cases }));
    const cards = cases ? ids.map((id) => () => box.tile(card, id, id === star))
      : [...real.map((r) => () => desk.tile(card, r, r.id === star)), ...sizes.map((id) => () => card(id, id === star, { shot: board(id, play.wide() ? 112 : 86), name: `${LAYOUTS[id].name} keyboard`, on: S.layout === id, tag: !S.layouts.includes(id) && !G.coming(S, id) && cash(LAYOUTS[id].price), kind: G.coming(S, id) ? 'In the post' : S.layout === id ? 'In use' : S.layouts.includes(id) ? 'Yours' : roomOn({ small: LAYOUTS[id].small }) }))];
    const none = (mats || loose) && !real.length;
    return { top: none ? stage(null, { id: 'nomats', name: 'Sold out', label: h('p', {}, `There are no ${mats ? 'mats' : 'switches'} this week.`) }) : found ? desk.page(found) : cases ? box.page(star) : layoutPage(star), path,
      row: strip(`gear/${path}`, title, cards, { star: ids.indexOf(star), starred: star, note: cases ? box.note() : mats ? 'A mat counts twice under the keycaps it was made for.' : loose ? 'What\'s in your keyboard adds Clout, and changes how it sounds.' : 'Real ones add Clout. On small ones, each place counts for more.' }) };
  }

  // --- letters, on Mail Day ---------------------------------------------------------------------

  /** Add these to the mail, where they sit beside the raffle results. */
  const letters = () => [...desk.letters(), ...(play.S.mail.gear ?? []).filter((id) => LAYOUTS[id]).map((id) => ({ id: `gear${id}`, gear: { id, name: `${LAYOUTS[id].name} keyboard` } })), ...box.letters()];
  const other = (d) => (CASES[d.gear.id] ? box : desk);
  function letterPage(d) {
    const { gear: { id, name } } = d, { S } = play, l = LAYOUTS[id], inUse = S.layout === id;
    if (!l) return other(d).letterPage(d);
    return stage(null, { id: `came${id}`, name, view: board(id, play.wide() ? 240 : 146),
      label: [h('p', { class: 'big good' }, arrived(S, 'Your keyboard arrived')), h('p', {}, h('b', {}, l.about)), !inUse && gain(G.tryLayout(S, id), 'Doesn\'t beat what\'s on your desk with the caps you have')],
      actions: inUse ? h('p', { class: 'good' }, 'It\'s on your desk.') : key('Use this one', () => useIt(id), { id: 'use', accent: true }) });
  }
  const letterCard = (d, picked) => (LAYOUTS[d.gear.id] ? card(d.gear.id, picked, { shot: board(d.gear.id, play.wide() ? 112 : 86), name: d.gear.name, kind: 'Arrived', on: true }) : other(d).letterCard(card, d, picked));

  // --- what is on your desk ----------------------------------------------------------------------

  /** One line for the table of zones, if you have a case. */
  const line = () => { const { kept } = G.scoreBoard(play.S), c = caseOf(play.S); return c && { name: 'Case', flex: kept.flex, about: kept.caps.length ? `${kept.caps.length} of ${c.places}${play.wide() ? ' places' : ''}` : 'Empty' }; };

  /** What is in your case, for the drawer. */
  const drawer = () => (ui.inside && box.inside()) || box.stored();
  /** Put a keyboard of yours on your desk, a real one or one of the game's own. */
  const use = (id) => (LAYOUTS[id] ? useIt : desk.use)(id);

  /** The best few caps in your case, side by side for the meetup. */
  const shown = () => { const kept = G.inCase(play.S).slice(0, 7); return kept.length > 0 && h('span', { class: 'brought' }, kept.map((c) => picture(c, 32, 48))); };

  return { page, letters, letterPage, letterCard, line, drawer, use, board, shown, cases: box };
}
