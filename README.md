# Resin Lyfe

A cozy browser game about collecting artisan keycaps. Enter raffles you might not be able to afford to win, build a keyboard out of the caps you land, and show it at a meetup every week. Eight weeks make a season, a big convention closes it, and then it starts again with other makers and other places. You can't lose.

**[Play it in your browser](https://willtran87.github.io/project-artisan-keycaps/)**. There is nothing to install, and it works on a phone too.

![The title screen: the name in marbled keycaps, and a room with a desk, a cat and a lot of parcels](docs/screenshots/title.png)

## A week in the game

| | |
|---|---|
| **Drops.** You have eight hours to spend on raffles, sales and group buys. Winning gets you an invoice, not a cap. | ![A week's raffles, with one cap up close and your keyboard beside it](docs/screenshots/drops.png) |
| **Mail and Market.** Open what came, pay for what you won, then buy, sell and swap. | ![Three caps for sale from other collectors, and your own caps below](docs/screenshots/market.png) |
| **Meetup.** Walk round, lean in over other people's keyboards, deal, talk, and show your own board. | ![A meetup in a sorting office full of people and keyboards](docs/screenshots/meetup.png) |

What your board is worth on the night is its **Clout**: how much presence the caps have, and how well they go together.

## At the meetup

Everybody brings a real keyboard with real keycaps, switches and a deskmat. You can turn it round, flip it over, and buy or swap parts of it.

![Somebody's keyboard up close, with the caps on it, what it is made of, and its owner behind it](docs/screenshots/keyboard.png)

Some places have an evening of their own:

| Nine Lives, the cat café | The Gallopers, the funfair |
|---|---|
| ![Three lost caps in a basket, and the three people who each miss one](docs/screenshots/cat-cafe.png) | ![A claw machine with six keycaps in it](docs/screenshots/claw-machine.png) |
| The cats have had three caps off people's keyboards. Work out whose is whose. | Win tokens, and spend them at the prize stall or on a claw machine full of keycaps. |

At The Sorting Office you can fetch next week's post early, at The Pour House you cast a cap of your own, and in Studio B switches count for more.

## The collection

Everything you see or own is kept in the collection, which lasts from one season to the next.

![The collection, with caps that are owned, seen online or still in the shadows](docs/screenshots/collection.png)

| What there is to find | |
|---|---:|
| Artisan sculpts, by more than 300 makers | 3,566 |
| Colorways of those | 71,557 |
| Switches | 2,471 |
| Keycap sets | 675 |
| Keyboards | 536 |
| Deskmats | 426 |
| Artisan cases | 67 |
| Meetup places | 36 |

## On a phone

<img src="docs/screenshots/phone.png" alt="The same close look at a keyboard, on a phone" width="270">

## Run it yourself

You need [Node](https://nodejs.org) 24. The game has no dependencies, and needs no build step to run.

```
npm run dev
```

Then open <http://localhost:5210>. Your season is saved in the browser.

| Command | What it does |
|---|---|
| `npm run dev` | Serves the game from the source |
| `npm test` | Runs the tests, which takes a few minutes |
| `npm run bundle` | Packs the game into `dist` for a web host. It needs [Bun](https://bun.sh) |

Every push to `main` packs the game and publishes it, see [pages.yml](.github/workflows/pages.yml).

### Where things are

The pages are in the top folder: `index.html` is the game (`play.html`, where it used to be, leads there), `tray.html` shows every cap, `sets.html` every keycap set, and `turn.html` one cap from all sides.

| Folder | |
|---|---|
| `src` | The game, as plain JavaScript modules, sorted as below |
| `styles` | The style sheets |
| `assets` | Everything drawn ahead of time: rooms, places, people, clothes and deskmats, with the typeface and the icon |
| `data` | The catalogue of makers, sculpts and colorways |
| `tools` | Draws what is in `assets`, serves the game and packs it |
| `test` | The tests |
| `docs` | [The design of the game](docs/concept.md), and these screenshots |

The script of each page is directly in `src`. `play.js` is the game's. Everything else has a folder:

| In `src` | |
|---|---|
| `season` | The rules: weeks, money, raffles, prices and trading. No drawing in here |
| `caps` | The artisans: their shapes in `models`, `wide`, `found` and `sirius`, their colours in `colorways`, and painted pictures in `art` |
| `gear` | Real keyboards, keycap sets, switches, deskmats and cases |
| `render` | Turns a shape into pixel art, in workers |
| `meetup` | The meetups: the places in `hall`, things to do in `stands`, and what people say in `talk` |
| `room` | Your room, and you in it |
| `shops` | The screens where you buy and sell |
| `collection` | The collection |
| `story` | The opening, the film and the closing |
| `sound` | Music, sounds and voices |
| `ui` | Menus, the stage, and what the screens share |

Everything you see is drawn in code. The keycaps are small 3D models that are turned into pixel art in the browser, and the music is played live.

## Whose keycaps these are

Resin Lyfe is a fan project. **Sculpts and names belong to their makers, who did not make or endorse this game**, and neither did the shops, forums and brands that are named in it. If something of yours is in here and you'd rather it wasn't, [open an issue](https://github.com/willtran87/project-artisan-keycaps/issues) and it comes out.

- **Artisans:** Makers, sculpts, colorways and run sizes come from [Keycap Archivist](https://keycap-archivist.com/) ([database](https://github.com/keycap-archivist/database)), [matrixzj's keycap archive](https://matrixzj.github.io), [Geekhack](https://geekhack.org/), [Artisan Collector](https://artisancollector.com/), and maker or vendor pages linked from each cap's card. No photos ship with the game.
- **Switches:** Most switch names, kinds and force curves are from [ThereminGoat](https://www.theremingoat.com/) ([force-curves](https://github.com/ThereminGoat/force-curves) and his switch collection list). Remaining measured force curves are from [SwitchesDB](https://www.switchesdb.com) ([repo](https://github.com/heralden/switchesdb)), [HaaTa](https://chart-studio.plotly.com/~haata) ([kiibohd/force](https://github.com/kiibohd/force)), and [bluepylons](https://github.com/bluepylons/Open-Switch-Curve-Meter).
- **Keycap sets and geometry:** Set metadata, run sizes and kit colours come from [matrixzj's keycap archive](https://matrixzj.github.io) ([repo](https://github.com/matrixzj/matrixzj.github.io)). Keycap profile and stem dimensions reference [KeyV2](https://github.com/rsheldiii/KeyV2), [Keycap Playground](https://github.com/riskable/keycap_playground), [keycaps.info](https://keycaps.info), [cherry-mx-keycaps](https://github.com/endeavoursc/cherry-mx-keycaps), and [Z-Butt OpenSCAD](https://github.com/yatara-cc/z-butt-openscad).
- **Deskmats:** Some deskmats show old paintings, prints and photographs that are free to use, redrawn in pixels. The game names the source of each on its card. One of them is *Cosmic Cliffs in the Carina Nebula* by NASA, ESA, CSA, and STScI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), changed for this game.
- Prices and resale values are estimates, and raffle odds are softened. The people and their posts are invented.

The code is released under the [MIT License](LICENSE).
