// The title screen, and the menus over it and over the season. A menu is a small
// keyboard: a key for each thing you can do, and a display that says what it does.
// The season itself is started, stopped and drawn by play.js.

import * as G from '../season/season.js';
import { colorwayOf, sculptName } from '../caps/caps.js';
import { KITS, kitFor } from '../season/kits.js';
import { frame, sharpen } from './frame.js';
import { keysOf, letterKey } from './pixels.js';
import { LOUDEST, setVolume, thock, volume, wake } from '../sound/sound.js';
import { musicGenre, musicVolume, nextGenre, nowPlaying, setGenre, setMusic } from '../sound/music.js';
import { GENRES } from '../sound/genres.js';
import { setMotion, still, stilled } from './motion.js';
import { MM } from '../season/mechmarket.js';
import { logo } from './logo.js';
import { dressingRoom } from '../room/dressing.js';

export const NAME = 'Resin Lyfe';
const { RULES } = G;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const DOING = { drops: 'Choosing raffles', mail: 'Opening the mail', market: 'At the market', meetup: 'At the meetup' };

/** Nothing has happened yet, so starting over loses nothing. */
export const untouched = (S) => S.week === 1 && S.phase === 'drops' && S.hours === RULES.hours && S.cash === RULES.cash && !S.drops.some((d) => d.entered || d.done);

/**
 * `game` gives the menus play.js's building blocks, and what they can ask for:
 * begun()   is there a season to go back to?      resume()  go back to it
 * deal()    start a new one                       replay()  start the same one again
 * quit()    show the title screen                 escape()  Esc was pressed with no menu open
 * say(text) say something in the corner           bop()     they nod along to the music in their room
 * film()    play the opening film                 forget()  delete the season and the collection, and load the page again
 * look(), wear(look)  what the player has on, and changing it       seen()  they have changed, and are back in their room
 * collection          everything they have found, in every season: see collectionscreen.js
 */
export function menuScreens(game) {
  const { h, key, cx, picture, typed, wide } = game;
  const el = document.getElementById('menu');
  const open = [];                                     // the menus open now, the last of them on top
  let opener = null, page = 0;                         // what to focus afterwards, and the page of How to play

  // --- a menu you pick from ---------------------------------------------------------------

  /** A cap that stands for the season: your best one, or one that is on sale in it. */
  function mascot() {
    const { caps, makers } = game.S, best = game.begun() && !game.S.bag && [...caps].sort((a, b) => b.value - a.value)[0];
    return best || { sculpt: makers[0], cw: { real: 0 }, name: sculptName(makers[0]) };
  }

  /** Keys down one side, and a display that describes the one you are on. A cap sits on that key. `first` is the one you start on. */
  function pad(items, first = 0) {
    const display = h('div', { class: 'display-panel', id: 'display' }), sitter = h('span', { class: 'sitter', 'aria-hidden': 'true' }, picture(mascot(), wide() ? 58 : 46));
    let on = -1;
    const describe = () => display.replaceChildren(...[items[on].show()].flat().filter(Boolean));
    const pick = (i) => {
      if (i === on) return;
      if (on >= 0) thock({ pitch: 1.5, gain: 0.25 });
      keys[on]?.classList.remove('on');
      on = i;
      keys[i].classList.add('on');
      keys[i].append(sitter);
      describe();
    };
    const keys = items.map(({ id, label, go, accent, pressed }, i) => {
      const k = key(label, go, { id: `menu-${id}`, accent, pressed });
      k.setAttribute('aria-describedby', 'display');
      k.onfocus = k.onpointerenter = () => pick(i);
      return k;
    });
    pick(first);
    return Object.assign(h('div', { class: 'pad' }, h('div', { class: 'pad-keys' }, keys), display), { describe });
  }

  const head = (text) => h('b', { class: 'num' }, text);
  const line = (...text) => h('p', {}, ...text);

  /** Where the season stands. */
  function progress() {
    const { S } = game, { flex } = G.scoreBoard(S), goal = G.target(S), best = [...S.caps].sort((a, b) => b.value - a.value).slice(0, 4);
    if (S.bag) return [head('Saturday night'), line('You\'re on your way to your first keyboard meetup.')];
    if (S.phase === 'over') return [head(`Season ${S.season}`), line(S.ending ? 'The convention is over, and they\'re turning the lights off.' : `It's over, and season ${S.season + 1} is about to begin.`)];
    return [head(`Season ${S.season}, week ${S.week}`),
      line(`${DOING[S.phase]}. `, h('span', { class: flex >= goal ? 'good' : '' }, `${flex} of the ${goal} Clout they hope for`)),
      line(`$${S.cash} and ${plural(S.hours, 'hour')} left`),
      wide() && best.length > 0 && h('div', { class: 'best' }, best.map((c) => picture(c, 64)))];
  }
  const collection = { id: 'collection', label: 'Collection', go: () => show('collection'), show: () => {
    const { n, all, found, places } = game.collection.total(), fresh = game.collection.fresh();
    return [head(`${found.toLocaleString('en-US')} of ${all.toLocaleString('en-US')} found`), line(found ? `${n[3]} owned, ${n[2]} seen at meetups, ${n[1]} seen online and ${places} ${places === 1 ? 'place' : 'places'} visited.` : 'Every artisan, keyset, switch, keyboard, deskmat, case and meetup place, in the shadows until you find it.'), fresh > 0 && line(h('span', { class: 'good' }, `${fresh} new since you last looked.`))];
  } };
  const how = { id: 'how', label: 'How to play', go: () => show('how'), show: () => [head('How to play'), line('Raffles, invoices, boards and trading, in five short pages.')] };
  const options = { id: 'options', label: 'Options', go: () => show('options'), show: () => [head('Options'), line(`Volume ${volume()} of ${LOUDEST}, music ${musicVolume() || 'off'} (${musicGenre().name}). Animation ${still() ? 'off' : 'on'}.`)] };
  const film = { id: 'film', label: 'Opening film', go: () => game.film(), show: () => [head('Opening film'), line('A minute and a half on why anyone would pay $97 for a keycap.')] };
  const credits = { id: 'credits', label: 'Credits', go: () => show('credits'), show: () => [head('Credits'), line('Whose keycaps these are, and what this game made up.')] };

  // --- the title screen ----------------------------------------------------------------------

  function title(fresh) {
    const { S } = game, playing = game.begun(), kept = playing && !untouched(S);
    return [
      logo(NAME, kitFor(S.week), { scale: wide() ? 4 : 2.5, fresh, onpour: () => { wake(); thock({ deep: 0.6 }); } }),
      pad([
        playing && { id: 'continue', label: 'Continue', accent: true, go: game.resume, show: progress },
        { id: 'new', label: 'New game', accent: !playing, go: () => (kept ? show('again') : game.deal()),
          show: () => [head(`Two keycaps, $${RULES.cash}`), line(kept && !wide() ? 'From your first meetup on.' : 'Everyone wants the same keycaps. Enter raffles you might not be able to afford, and build a board that turns heads.'),
            kept ? line(h('span', { class: 'bad' }, `This replaces your game, in week ${S.week} of season ${S.season}.`)) : wide() && line('Take your time. Nobody can lose, and there\'s always another season.')] },
        collection, how, film, options, credits].filter(Boolean)),
    ];
  }

  // --- the menus ----------------------------------------------------------------------------------

  const PAGES = [
    ['Your week', () => {
      const steps = [['Drops', `You have ${RULES.hours} hours. Spend them entering raffles.`], ['Mail', 'Your parcels arrive. Then see what you won, and pay for it.'],
        ['Market', 'Sell, swap and buy. What you get comes with the next mail.'], ['Meetup', 'Show off your board. The more Clout, the better.']];
      return [h('p', { class: 'big' }, 'Every week has four steps.'),
        h('ol', { class: 'flow' }, steps.map(([name, text], i) => h('li', {}, letterKey(String(i + 1), keysOf(kitFor(game.S.week))[i ? 'alpha' : 'accent']), h('div', {}, h('h3', {}, name), h('p', {}, text))))),
        h('p', { class: 'soft' }, `You get paid $${RULES.payday} at the start of every week after the first.`)];
    }],
    ['Raffles', () => {
      const sculpt = game.S.makers[1];
      return [h('div', { class: 'show' }, picture({ sculpt, cw: { real: 0 }, name: sculptName(sculpt) }, wide() ? 210 : 116), h('span', { class: 'badge e3' }, '/3'), h('span', { class: 'due' }, 'Payment due')),
        h('div', { class: 'text' }, h('p', { class: 'big' }, 'Winning gets you an invoice, not a cap.'),
          h('p', {}, 'Each raffle takes an hour to enter. Rarer caps are harder to win, but worth more money and more Clout. What you win and pay for comes with next week\'s mail, with half as much Presence again as a cap you buy.'),
          h('p', {}, `Can't pay for everything? Sell a cap in a hurry for ${Math.round(RULES.dump * 100)}% of its worth, borrow $${RULES.loan} and repay $${RULES.loanDue} next payday, or walk away.`),
          h('p', {}, h('b', { class: 'bad' }, 'Walking away costs 2 Rep, '), 'and that maker won\'t sell to you again this season.'))];
    }],
    ['Your board', () => {
      const sculpt = game.S.makers[2], twin = (n) => h('div', { class: 'twins' }, Array.from({ length: n }, (_, i) => picture({ sculpt, cw: { real: colorwayOf({ sculpt, cw: { real: i } }) ? i : 0 }, name: sculptName(sculpt) }, wide() ? 84 : 54)));
      const row = (a, b) => h('tr', {}, h('td', {}, a), h('td', {}, h('b', { class: 'num' }, b)));
      return [h('div', { class: 'show pairs' }, h('div', {}, twin(2), h('b', { class: 'num' }, '×1.5')), h('div', {}, twin(3), h('b', { class: 'num' }, '×2'))),
        h('div', { class: 'text' }, h('p', { class: 'big' }, 'Clout is Presence, multiplied by sets.'),
          h('p', {}, 'Rarer caps have more Presence, and so do caps you won. Each zone of your board multiplies its caps by its best set. ', `On any other key a cap counts for ${Math.round(RULES.elsewhere * 100)}%.`),
          h('table', { class: 'zones' }, h('tbody', {}, row('Two or three of a sculpt', '×1.5, ×2'), row('A full zone in one colour', '×2'), row('A full zone of one sculpt', '×3'), row('The Esc key, always', '×2'))),
          h('p', {}, 'Your keyboard, your deskmat and everyone you deal with add a little more.'),
          h('p', { class: 'soft' }, 'Auto-arrange places your caps for you. At a meetup you can still move them until you show your board.'))];
    }],
    ['Trading', () => {
      const places = [['Swapmeet', `Sell on the spot, or buy from collectors. Selling a raffle win within ${RULES.flipWeeks} weeks costs 1 Rep.`],
        ['r/mechmarket', `Ask what a thing would fetch, then sell it with a post, for ${plural(MM.post, 'hour')}. Answers come with the next mail.`],
        ['Discord', `Haggle over a price, or spend ${plural(MM.offer, 'hour')} finding someone to swap with.`],
        ['Meetups', 'Click a keyboard to buy, sell or swap. It changes hands when you go home.'],
        ['Setlist', 'Group buys for keycap sets. They cost less, but take weeks to arrive.'],
        ['Gear', 'New keyboards, switches, mats and cases. r/mechmarket and Discord have used ones.']];
      return [h('p', { class: 'big' }, 'What you can\'t win, you can trade for.'), h('dl', { class: 'places' }, places.map(([name, text]) => h('div', {}, h('dt', {}, name), h('dd', {}, text))))];
    }],
    ['Seasons', () => {
      const all = G.targetsOf(game.S.season), top = all.at(-1), now = game.begun() && game.S.phase !== 'over' ? game.S.week : 0;
      return [h('div', { class: 'targets', role: 'img', 'aria-label': `The Clout each meetup of season ${game.S.season} hopes for: ${all.join(', ')}` },
        all.map((n, i) => h('div', { class: now === i + 1 ? 'now' : '' }, h('b', {}, n), h('i', { style: { height: `${Math.round((n / top) * (wide() ? 170 : 92))}px`, background: KITS[i].mat[0] } }), h('span', {}, i + 1)))),
      h('div', { class: 'text' }, h('p', { class: 'big' }, 'Nobody can lose.'),
        h('p', {}, `Every meetup hopes for more Clout than the last. Have it and you win $${RULES.prize}. If you don't, you've still had a nice evening.`),
        h('p', {}, `Week ${RULES.weeks} is the convention, with $${G.prizeOf({ week: RULES.weeks })} to win. All you've ordered gets there in time. Then the next season begins, with other makers, rarer caps and more Clout. You keep all you have.`),
        h('p', {}, 'Every meetup has a raffle too, and your ticket is free. Until you show your board, whatever you win, buy or swap there can go on it at once. On some evenings there\'s a card to fill in, or a swap that needs your help.'))];
    }],
  ];

  const row = (name, about, ...controls) => h('div', { class: 'option' }, h('div', {}, h('h3', {}, name), h('p', { class: 'soft' }, about)), h('div', { class: 'keys' }, controls));
  const either = (id, on, set, disabled) => [['On', true], ['Off', false]].map(([label, value]) => key(label, () => { set(value); render(); }, { id: `${id}-${label}`, mini: true, accent: on === value, pressed: on === value, disabled }));

  /** How loud something is, with a key on either side to change it. */
  const dial = (name, now, set, [down, up]) => [
    key('−', () => { set(now - 1); render(); }, { id: down, mini: true, disabled: now === 0, title: `${name} down` }),
    h('span', { class: 'pips level', role: 'img', 'aria-label': `${name} ${now} of ${LOUDEST}` }, Array.from({ length: LOUDEST }, (_, i) => h('i', { class: i < now ? 'on' : '' }))),
    key('+', () => { set(now + 1); render(); }, { id: up, mini: true, disabled: now === LOUDEST, title: `${name} up` })];

  const musicDial = () => dial('Music', musicVolume(), setMusic, ['music-down', 'music-up']);
  /** Why there is nothing to hear, if there is not. */
  const unheard = () => (!volume() ? 'Turn the sound up to hear it' : !musicVolume() ? 'Turn the music up to hear it' : '');
  const playing = () => unheard() || (nowPlaying() ? `Playing "${nowPlaying()}"` : 'A tune for every part of the week');

  /** Is there anything to lose by resetting? */
  const progressed = () => game.begun() || game.collection.total().found > 0;

  const wardrobe = dressingRoom(game, () => { if (open.at(-1) === 'look') render(); });
  const MENUS = {
    look: () => ({ title: 'Your look', body: wardrobe.draw(back) }),
    collection: () => ({ title: 'Collection', kind: 'collection-menu', body: game.collection.draw(back, () => render(), () => show('closeup')), then: game.collection.snug }),
    closeup: () => ({ title: game.collection.kind(), kind: 'mat-closeup', body: game.collection.closeup(), then: () => sharpen(el.querySelectorAll('.flat')) }),
    music: () => ({ title: 'Music', body: [
      pad(GENRES.map((g) => ({ id: g.id, label: g.name, accent: g === musicGenre(), pressed: g === musicGenre(), go: () => { setGenre(g.id); game.bop(); render(); },
        show: () => [head(g.name), line(g.about), g === musicGenre() && line(h('span', { class: unheard() ? 'bad' : 'good' }, `${playing()}.`))] })), GENRES.indexOf(musicGenre())),
      row('Volume', wide() ? 'M plays the next genre, wherever you are' : 'How loud the music is', musicDial())] }),
    pause: () => ({ title: 'Paused', body: pad([
      { id: 'resume', label: 'Resume', accent: true, go: close, show: progress }, collection, how, options,
      { id: 'again', label: 'Start over', go: () => show('again'), show: () => [head('Start over'), line('A new game, from your first meetup on.')] },
      { id: 'quit', label: 'Title screen', go: () => { close(); game.quit(); }, show: () => [head('Title screen'), line('Your game is saved. Carry on whenever you like.')] }]) }),
    again: () => {
      const { S } = game, caps = S.caps.length;
      return { title: 'Start over?', body: [
        h('p', { class: 'big' }, `You're in week ${S.week} of season ${S.season}, with ${G.scoreBoard(S).flex} Clout${caps ? ` and ${plural(caps, 'cap')}` : ''}. Starting over deletes all of it for good.`),
        h('p', {}, 'Your collection stays. And you don\'t have to start over to go on: after every convention there\'s another season.'),
        h('div', { class: 'keys' }, key('Keep my game', back, { id: 'keep', accent: true }), key('New game', () => { close(); game.deal(); }, { id: 'deal' }))] };
    },
    how: () => {
      const [name, draw] = PAGES[page], go = (n) => { page = n; render(); };
      return { title: 'How to play', body: [
        h('nav', { class: 'keys', 'aria-label': 'Pages' }, PAGES.map(([label], i) => key(wide() ? label : i + 1, () => go(i), { id: `page-${i}`, mini: true, pressed: i === page, title: label }))),
        h('section', { class: cx('page', `page-${page}`), 'aria-label': name }, !wide() && h('h2', {}, name), draw()),
        h('div', { class: 'keys turn' }, page < PAGES.length - 1 ? key('Next', () => go(page + 1), { id: 'next', accent: true }) : key('Got it', back, { id: 'next', accent: true }))] };
    },
    options: () => ({ title: 'Options', body: [
      row('Sound', volume() ? 'Everything you hear' : 'Silent', dial('Volume', volume(), (n) => { const up = n > volume(); setVolume(n); if (up) { wake(); thock({ at: 0.05 }); } }, ['quieter', 'louder'])),
      row('Music', volume() && !musicVolume() ? 'Only the keys' : playing(), musicDial()),
      row('Genre', musicGenre().about, key(musicGenre().name, () => show('music'), { id: 'menu-music', mini: true, title: 'Pick another genre' })),
      row('Animation', stilled() ? 'Your computer asks for less motion, so it stays off' : 'Moving mats, landing caps and a busy desk', either('motion', !still(), (on) => { setMotion(on); game.stir(); }, stilled())),
      document.fullscreenEnabled && row('Full screen', 'Hide everything around the game', either('full', !!document.fullscreenElement, (on) => { (on ? document.documentElement.requestFullscreen() : document.exitFullscreen()).catch(() => {}); })),
      wide() && row('Keyboard', 'Arrows move, Enter picks, Esc opens the menu and M changes the genre'),
      row('Progress', progressed() ? 'Your game and your collection' : 'Nothing to reset yet', key('Reset all progress', () => show('reset'), { id: 'menu-reset', mini: true, disabled: !progressed() }))] }),
    reset: () => {
      const { S } = game, { found } = game.collection.total(), things = `${found.toLocaleString('en-US')} ${found === 1 ? 'thing' : 'things'}`;
      const lost = [game.begun() && `your game, in week ${S.week} of season ${S.season}`, found > 0 && `your collection, with the ${things} you've found`].filter(Boolean);
      return { title: 'Reset everything?', kind: 'again', body: [
        h('p', { class: 'big' }, `This deletes ${lost.join(' and ')}. You can't get ${lost.length > 1 || found > 0 ? 'them' : 'it'} back.`),
        h('p', {}, 'Your look and your options stay as they are.'),
        h('div', { class: 'keys' }, key('Keep my progress', back, { id: 'keep', accent: true }), key('Reset all progress', game.forget, { id: 'forget' }))] };
    },
    credits: () => {
      const ext = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
      return { title: 'Credits', body: [
        h('p', { class: 'big' }, 'Sculpts and names belong to their makers, who did not make or endorse this game.'),
        h('p', {}, 'Artisan details and run sizes come from ', ext('https://keycap-archivist.com/', 'Keycap Archivist'), ', ', ext('https://matrixzj.github.io', 'matrixzj'), ', ', ext('https://geekhack.org/', 'Geekhack'), ', ', ext('https://artisancollector.com/', 'Artisan Collector'), ', and pages linked on each cap\'s card. Keycap set details come from ', ext('https://matrixzj.github.io', 'matrixzj\'s keycap archive'), '.'),
        h('p', {}, 'Switch names and force curves come from ', ext('https://github.com/ThereminGoat/force-curves', 'ThereminGoat'), ', ', ext('https://www.switchesdb.com', 'SwitchesDB'), ', ', ext('https://chart-studio.plotly.com/~haata', 'HaaTa'), ', and ', ext('https://github.com/bluepylons/Open-Switch-Curve-Meter', 'bluepylons'), '. Profile and stem dimensions reference ', ext('https://github.com/rsheldiii/KeyV2', 'KeyV2'), ', ', ext('https://github.com/riskable/keycap_playground', 'Keycap Playground'), ', ', ext('https://keycaps.info', 'keycaps.info'), ', ', ext('https://github.com/endeavoursc/cherry-mx-keycaps', 'cherry-mx-keycaps'), ', and ', ext('https://github.com/yatara-cc/z-butt-openscad', 'Z-Butt'), '.'),
        h('p', {}, 'Free-to-use deskmat art is credited on each mat\'s card, including Cosmic Cliffs by NASA, ESA, CSA, and STScI (', ext('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0'), ', changed for this game).'),
        h('p', {}, 'Prices and resale values are estimates based on the real hobby, and raffle odds are softened. r/mechmarket and the MechMarket Discord are real, and have no part in this game. What\'s posted on them here is invented.'),
        h('p', {}, h('i', { class: 'rolled' }), 'Caps marked with a small square have generated colorways that were never released.'),
        h('p', {}, 'Look through ', h('a', { href: 'tray.html' }, 'the cap tray'), ' or ', h('a', { href: 'sets.html' }, 'the keycap sets'), '.')] };
    },
  };

  // --- opening and closing them -----------------------------------------------------------------------

  /** Enter should pick the first key as soon as the title screen shows. */
  const settle = () => document.querySelector('[data-view="cover"] .pad .key.accent')?.focus({ preventScroll: true });

  const others = () => [...el.parentElement.children].filter((e) => e !== el);

  function render(fresh = false) {
    const name = open.at(-1);
    if (!name) return;
    const at = document.activeElement?.dataset?.key, { title: text, body, kind = name, then } = MENUS[name]();
    document.body.dataset.menu = name;
    el.replaceChildren(h('section', { class: cx('sheet', kind, fresh && 'opening'), role: 'dialog', 'aria-modal': 'true', 'aria-label': text },
      h('header', {}, typed(text, { room: wide() ? 560 : 270, tall: wide() ? 54 : 36, max: 3, fresh }), name !== 'pause' && key('Back', back, { id: 'back', mini: true })),
      h('div', { class: 'sheet-body' }, body)));
    el.hidden = false;
    for (const e of others()) e.inert = true;
    sharpen(el.querySelectorAll('.typed canvas, .flow canvas, .cut canvas'));
    then?.();
    const find = (id) => id && el.querySelector(`[data-key="${CSS.escape(id)}"]:not(:disabled)`);
    for (const k of [!fresh && (find(at) || el.querySelector('.wardrobe nav [aria-pressed="true"]')), el.querySelector('.sheet-body .key.accent:not(:disabled)'), find('back')]) { k?.focus?.({ preventScroll: true }); if (k && document.activeElement === k) break; }      // one of them may not be shown on a phone
  }

  function show(name) {
    if (!open.length) opener = document.activeElement?.dataset?.key;
    if (name === 'how') page = 0;
    if (name === 'collection') game.collection.enter();
    open.push(name);
    render(true);
  }

  function close() {
    if (open.includes('collection')) game.collection.leave();
    open.length = 0;
    if (wardrobe.leave()) game.seen();
    el.hidden = true;
    el.replaceChildren();
    delete document.body.dataset.menu;
    for (const e of others()) e.inert = false;
    document.querySelector('[data-view="cover"] .browser .pad')?.describe();     // it may mention a setting that has changed
    document.querySelector(`[data-key="${opener}"]`)?.focus({ preventScroll: true });
  }

  function back() {
    const left = open.pop();
    if (left === 'collection') game.collection.leave();
    if (!open.length) { close(); return; }
    opener ??= null;
    render(true);
    el.querySelector(`[data-key="menu-${left}"]`)?.focus({ preventScroll: true });
  }

  /** Arrows go to the nearest key in that direction, on any of these menus. */
  const WAYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  function move([dx, dy]) {
    const within = open.length ? el : document.querySelector('[data-view="cover"] .pad'), here = document.activeElement;
    if (!within) return false;
    const keys = [...within.querySelectorAll('button:not(:disabled), a[href]')];
    if (!keys.includes(here)) { keys[0]?.focus(); return true; }
    const mid = (e) => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, [x, y] = mid(here);
    const near = keys.filter((k) => k !== here).map((k) => { const [a, b] = mid(k), along = (a - x) * dx + (b - y) * dy, off = Math.abs((a - x) * dy) + Math.abs((b - y) * dx); return { k, along, off }; })
      .filter((o) => o.along > 4 && o.along * 6 > o.off).sort((a, b) => a.along + a.off * 2 - b.along - b.off * 2)[0];
    near?.k.focus();
    return true;
  }
  /** Go to the next genre from anywhere, and say which one that is. */
  function skip() {
    nextGenre();
    game.bop();
    const { id, name } = musicGenre(), on = open.at(-1);
    if (on === 'music') el.querySelector(`[data-key="menu-${id}"]`)?.focus({ preventScroll: true });
    if (['music', 'options'].includes(on)) render(); else game.say(unheard() ? `${name}. ${unheard()}.` : `${name}: "${nowPlaying()}"`);
  }
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.(e.key === 'Escape' ? 'input:not([type="range"]), textarea, select' : 'input, textarea, select')) return;
    if (e.key === 'Escape') { if (open.length) back(); else game.escape(); e.preventDefault(); } else if (e.key.toLowerCase() === 'm') { if (!e.repeat && !document.body.classList.contains('filming')) skip(); } else if (WAYS[e.key] && move(WAYS[e.key])) e.preventDefault();
  });
  document.addEventListener('fullscreenchange', () => { if (open.at(-1) === 'options') render(); });
  // A click beside a menu closes it, as Esc does.
  el.onclick = (e) => { if (e.target === el) back(); };

  return { title, settle, show, close, redraw: () => render(), isOpen: () => open.length > 0 };
}
