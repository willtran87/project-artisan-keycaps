# Resin Lyfe: concept v0.4

The game was called Grail Season until 24 December 2026. A quick web search found no game or keycap brand called Resin Lyfe, but nobody has done a trademark check. The keycap generator (section 6) and seasons of eight weeks, one after another, are built. The flex-off against rivals is not. Balance has been measured with bots, not with people.

**Pitch:** A cozy game about artisan keycap collecting that never ends. Enter raffles you might not be able to afford to win, build a board from the caps you land, and take it to a meetup every week. Eight weeks make a season, the big convention closes it, and then it all comes round again with other makers and other places. You can't lose, and nothing about it is meant to be difficult: Clout is there for fun, and for a prize now and then. Until 25 December 2026 it was planned as a roguelike, where you had three lives and a season could end badly.

This document was last checked against the game on 25 December 2026, in the evening. The [README](../README.md) is the short version, with how to run the game. The folders `research_notes`, `reports` and `dev` that are named here and in the code are working notes, and are not in the public repository.

**Three pillars**

1. The raffle is the gamble.
2. The board is the build.
3. The people are what stays with you.

---

## 1. What the culture gives us

| Real-world fact | What it becomes in the game |
|---|---|
| Winning a raffle gets you an invoice, not a cap. Multiple entries, unpaid invoices and instant flipping can get you banned by the maker. [1] | **The core gamble.** Winning too much is as dangerous as winning nothing. |
| Collectors run on three resources: reputation and network, time and effort, money and trade caps. Being short on one costs you more of the others. [2] | The economy: **Rep, Time, Cash**. |
| Makers use about ten sale types: raffle, flash, auction, group buy, puzzle, commission, giveaway, private and more. [1] | Each sale type is a different small gamble. |
| "Blind" sales give a random sculpt or colorway. "Gold bag" extras are slipped into winning packages. [1] | Mystery boxes and surprise bonus caps. |
| Selling or trading a giveaway cap is considered bad form. [1] | Giveaway caps are free, but selling one costs a lot of Rep. |
| Artisans traditionally sit on Esc and the F-row. "Gamer sets" cover WASD or arrows. [3] | The board's zones, with Esc as the showdown slot. |
| Knockoffs of popular sculpts circulate and are frowned upon. [1] Buyers are told to ask for timestamped photos. [4] | Clone caps are a bluffing tool. **"Timestamp?"** is how you call the bluff. |
| Flaunting wealth and overpaying in public hurts your reputation. [2] | Crushing a weak opponent costs Rep. |
| Rough price tiers: $30-60 entry, $60-100 mid, $100+ high, $500+ grail. [4] | Starting price bands. |

Not everything in this table is in the game. Clones, giveaways, puzzle sales, commissions and gold bags are not built, and neither is anything that needs rivals.

### What the archive data says

Read from the Keycap Archivist catalogue on 2026-12-24: **239 makers, 3,086 sculpts, 70,369 colorways.**

- **Colorways are the content, not sculpts.** The median sculpt has 9 colorways and the largest has 940 (Nightcaps, Eggface v2). A generator that separates sculpt from colorway matches how the hobby really works.
- **Tiny editions are normal.** About 16% of colorways list an edition size. Of those, the median is 7, 43% are 5 or fewer, 23% are one-of-ones, and under 1% are above 25. Edition size can be the rarity system, with no invented "Epic/Legendary" tiers.
- **Colorway names have their own voice:** Cherry, Blood, Droplet, Miami, Taro, Toxic, Midnight, Hyperfuse, Milk. That's a good model for a name generator.

---

## 2. The season

![A week of raffles, with one cap up close, your room and your keyboard](screenshots/drops.png)

A **season** is 8 weeks and ends at a keyboard convention, the big show. After it the next season begins, and you keep everything you own: see [one season after another](#one-season-after-another). Each week has four steps.

1. **Drops.** The feed shows 7 raffles plus a flash sale, a blind box or a group buy. Spend Hours to enter raffles and camp flash sales. Setlist, a fourth kind of site, sells keycap sets.
2. **Mail Day.** What you bought, and what you won and paid for last week, comes in the mail. Then raffles resolve and invoices arrive.
3. **Market.** Sell, trade, or flip caps, on the swapmeet, r/mechmarket and the MechMarket Discord. Buy a keyboard, a deskmat, switches or a case. Rearrange your board. Every cap on offer says how much Clout it would add to your board, as keycap sets and gear do. The figure (`tryCap` in `src/season/season.js`) counts caps already in the post, but not what is in a blind box, because that would give it away.
4. **Meetup.** Show your board. People hope for a certain amount of Clout, and if your board has it there is a $25 door prize, or $100 at the convention. If it doesn't, there is no prize that evening, and that is all.

| Resource | Gained by | Spent on |
|---|---|---|
| **Cash** | Payday, selling what you own, door prizes, the raffle at a meetup | Invoices, shops and the Market, group buys, deals at the tables, casting a cap |
| **Hours** | Refills to 8 weekly | Entering raffles, camping flash sales, posts and swap offers, forum threads |
| **Rep** | Taking the trade offer, paying every invoice, a charity raffle, good answers on the forum | Not spent. Every point makes sales pay a little more, and from 7 up there is a private raffle each week. Falls when you flip a raffle win or walk away from an invoice. At 2 or less there are two raffles fewer |

### The invoice dilemma

You start with $170 and get $110 a week. A cap costs what its maker really charges, roughly $40 to $150, plus $12 shipping. Six makers run the season's raffles: one everybody chases, two in demand and three you can realistically win from. Each of them brings up to three of their sculpts (`rangeOf` in `src/season/season.js`), the first twice as often as the others. Every week each maker has a raffle before anybody has a second one, and no sculpt is there twice while its maker has another. With raffles at about $85 and 28% odds, two are affordable:

| Raffles entered | Win nothing | Win 1-2 | Win 3+ and can't pay |
|---|---|---|---|
| 2 | 52% | 48% | 0% |
| 4 | 27% | 66% | 7% |
| 6 | 14% | 64% | 22% |
| 7 | 10% | 59% | 31% |

Entering more is always tempting and gets steadily more dangerous. If you can't pay, you can sell caps in a hurry at 55% of their worth, borrow $85 and repay $105 from your next payday, or walk away. Walking away costs 2 Rep, and that maker stops selling to you for the season. In the last week everything comes by express, so you have what you won as soon as you pay for it: see [everything is there for the convention](#everything-is-there-for-the-convention).

### Nothing you buy or swap for is yours on the spot

Whatever you pay for, or give a cap for, comes on the next Mail Day. What changes hands at a meetup is yours at once, for as long as you haven't shown your board. After that it goes home with you when the evening ends.

| Bought | Comes |
|---|---|
| In Drops: a flash sale, a blind box, a keycap set in stock | On Mail Day, the same week. Nobody knows what is in a box until then |
| On Mail Day: a raffle win, or a cap somebody offers after your search | Next week's Mail Day |
| At the Market: caps, second-hand sets, keyboards, deskmats, switches and cases | Next week's Mail Day |
| At a meetup: caps, keycap sets, keyboards, deskmats, switches and cases, bought or swapped for | When you leave, in time for next week |
| A swap on the Discord, or a trade offer you accept | Next week's Mail Day. What you give leaves the same day |
| Group buys | When they are made, 2 weeks later or more |

So the Market is for next week's meetup, not tonight's. **A swap goes by post both ways:** your cap leaves your board today, so it's one short at tonight's meetup, and the new one goes to the same place if that is still free when it comes. The game says what that costs you tonight before you agree. The rule is `nextMail` in `src/season/season.js`.

### Everything is there for the convention

Week 8 is the exception, so that a season ends with everything you were saving up for on your board.

| In the week of the convention | |
|---|---|
| What is still in the post, group buys too | Comes on that week's Mail Day, however long it was meant to take |
| A group buy you join that week | Comes on the same Mail Day, if enough people join |
| What you win, buy or swap for after that | Is yours the same day, so it can go on your board before you leave |
| Late factories, sellers who never ship, and the cheaper shop closing with your money | Don't happen that week. New sellers carry no risk in week 7 either, because what they send comes in week 8 |
| Your own post on r/mechmarket | Is still answered on the next Mail Day, which is in the next season |

**The game says why.** The whole hobby is packing for the big show, so makers, shops and sellers all send by express. A notice says so at the start of the week, and what it means for you. The market says it again under the page, and so do prices, letters and what you read after paying. Something due in week 8 says "in time for the convention" from the day you order it. The rule and its words are in `src/season/express.js`.

### One season after another

The convention is a finish without being the end. The recap says how the season went, and its first key starts the next one (`nextSeason()` in `src/season/season.js`).

| Comes with you | Begins again |
|---|---|
| Your caps, keyboards, keycap sets, mats, switches and case | The makers. Nobody you could buy from last season is in the next one |
| Cash, a loan, Rep and your r/mechmarket flair | The route. It goes to the places you haven't been to, or not for longest |
| The people you know, and their vouches | The makers who had stopped selling to you, and the news |
| Whatever is still in the post, which comes as many weeks later as it said | |

- **They hope for more every season**, and for less than you have at first. Season 1 has the targets in `RULES.targets`. A later one begins at 80% of the last convention and climbs to a bigger one: 610, 865, 1055, 1220 and so on, 610 times the root of the season (`targetsOf()`). So the steps get smaller, and there is always a next one.
- **The caps get rarer too.** Four line-ups of makers take turns, with bigger names in the later ones, and caps are somewhat more often from a small run, up to season 4 (`LINEUPS` and `RARER`). Door prizes at the raffle are worth a little more each season, up to the fifth. Other people's keyboards keep up with the first few seasons and then fall behind, so somebody who has been at it for ten years has the best board in the room.
- **A target is what people hope for**, not what you need. A board without enough Clout costs you nothing: there is no prize that evening, and that is all. Nobody walks off, the music goes on, and people come over for a chat instead of a cheer.
- A game that ended before this, by running out of lives or with the convention, goes on from where it was (`upgrade()`).

### Prices, odds and resale

These follow the report in `reports/Artisan keycap prices and demand.md`. The numbers are in `src/season/market.js`, along with a table of 47 makers.

| Tier | New | Odds for a run of 10 | Usual resale |
|---|---|---|---|
| Grail | $80-150 | 2.5% | $665 |
| Flagship | $80-120 | 7% | $250 |
| In demand | $65-95 | 18% | $130 |
| Established | $55-85 | 28% | $100 |
| Small maker | $45-70 | 34% | $72 |
| Entry level | $40-60 | 60% | $45 |
| Mass market | $12-35 | 90% | $14 |

- **What is real and what isn't.** Prices and the resale of 19 sculpts come from the research. Makers it didn't cover count as "Small maker", which is a guess about their market and not a judgement of their work. Real raffle odds are often 1% to 7%, which is too harsh for eight weeks, so the game's are kinder.
- **Colorways differ more than sculpts.** Each one is worth between 0.4 and 10 times its sculpt's middle, most of them 0.75 to 1.3 times. The same colorway is always equally wanted. No cap is worth more than $3,500 before its run size is counted.
- **Makers sell below market value.** That is why flipping tempts people and why makers hate it. Selling a raffle win within 3 weeks of winning it costs 1 Rep. Do it twice to one maker and they ban you.
- **Rare caps cost more.** A run of 3 is worth 1.55 times a run of 10, and a one-of-one 2.7 times. They were 1.3 and 2 while their Presence is 1.8 and 3.3 times, which made rare caps by small makers the best buy in the game.
- **Sales pay 85% to 97%** of a cap's worth, more with a good name.
- **News** changes almost half of weeks 2 to 7: customs rules, a closing shop, a resin shortage, a charity raffle. Each is based on a real event and told without naming a maker.

### Sale types for the first version

| Sale | The gamble |
|---|---|
| **Raffle** | Known odds, but a win is a bill, and the cap comes a week later. A cap you won has 50% more Presence |
| **Flash sale** | Spend extra Hours for a better chance. No invoice surprise |
| **Blind box** | Cheap, random sculpt and colorway |
| **Group buy** | Pay now, guaranteed, arrives 2 weeks later, or in time for the convention if that is sooner |
| **Auction** | Sealed bids against rivals whose tastes you know. Not built yet: it needs rivals |

Later: commissions (choose sculpt and colorway), puzzle sales, giveaways. A private raffle for people with enough Rep is built.

---

## 3. The board

You start on a plain black 75% keyboard, a Keychron K2 V2 with brown switches: 12 slots in four zones, following how people really place artisans. Its 11 big keys take artisans as well, if those are the right size, and so does every other key, though a cap counts for less there. It adds no Clout, because everybody at a meetup has had one. On paper it is worth $45, but you can only sell it once you have another. It wears the keycaps it came with, and under it lies a basic mat, KBDfans' Cork Keyboard Pad V2, the cheapest one in the game. Those add nothing either (`STARTER_MAT` in `src/gear/deskgear.js`). The first mat you get takes its place.

| Zone | Slots |
|---|---|
| WASD | 4 |
| Arrows | 4 |
| F-row | 3 |
| Esc | 1, the grail slot |
| Big keys | 11: Backspace, Tab, `\`, Caps Lock, Enter, both Shifts, three at the bottom left, and the space bar |
| Other keys | The other 61, all 1u. No sets, and 20% of the Presence |

### Which cap goes on which key

Makers cast some designs for bigger keys. Every cap has a width, and most have none but 1u.

1. **A cap goes on a key of exactly its width.** A 1.75u cap goes on Caps Lock and not on Enter.
2. **It should be from the same row.** Most profiles lean differently in every row. An Enter cap fits on left Shift, but shows 25% less there. Droplet, Naked and Cubic caps are the same in every row, and so don't mind.
3. **A 1u cap goes on any 1u key**, letters and all, because nearly everybody puts those wherever they look best.
4. **A cap that was only made with a Topre stem goes on a Topre keyboard.** On any other it can only be shown in a case, sold or swapped.

- **Keyboards differ.** Right Shift is 1.75u on a 65% or 75% and 2.75u on a 60%, an Alice or a TKL. An Alice has two short space bars, and the 40% has one of 2u and no other big key. The 536 real keyboards have the keys they really have, most of them with a 6u, 6.25u or 7u space bar. A few old or odd ones have keys of other widths, such as 4u or 5.5u, that nobody casts artisans for, so they take none. Nine have a 6.5u bar, like the Corsair K70, and Jelly Key made 67 caps for that one.
- **You choose the size** where a maker sells a design in more than one. The maker's page says which key of yours each is for, or that you have none. Wider ones cost more, at Jelly Key's own prices, and have that much more Presence. In a group buy you can order one for each key.
- **Big keys are a zone of their own**, and an extra: nobody fills them all, so there is no prize for that. A pair counts x1.5, a trio x2, and three of one design x3. A keyboard's own bonus counts here, too.
- **Stems.** About 1% of the colorways only came with a Topre stem, and 17 of the real keyboards are Topre. Every page that offers such a cap says what it needs before you enter, pay or swap. The other way round there is no rule: the slider under a Topre key can be swapped for one with a cross, and people do that for their artisans, so a Topre keyboard takes every cap. If you have a cap that needs one, or one on its way, and no such keyboard, one of the three at Deskworks is always Topre. No season starts with a cap like that, and none of its six makers is one who only made them. Old keyboards with Alps or buckling spring switches still take ordinary artisans, which real ones don't.
- Rivals wear them as well, and so do the caps on the tables at a meetup.
- When you change keyboards, a cap goes to the same key if there is one, then to any other it fits, and otherwise to your spares. A season saved before this existed gets its caps sorted the same way.

`src/caps/sizes.js` has the rules and reads the sizes from the names, `src/caps/stems.js` says which stem a cap has, and `src/caps/fit.js` has the words. `research_notes/Keyboards, switches and deskmats/Key sizes.md` says where the facts are from.

### Outside the zones

At first a cap only went on the keys in the zones and on the big ones. Now it goes on every key of its width.

- **There it counts for 20% of its Presence** (`RULES.elsewhere` in `src/season/season.js`), in no set. A keyboard's own bonus doesn't count either, so a small one gains no more by it than a large one. A keycap set that suits the cap still adds its bit.
- **It's safe there.** Only a cap that is neither on the keyboard nor in a case gets scuffed.
- **20% is what the weakest case gives.** So a case is always at least as good, and most are much better. At 50% or more, most cases would add nothing. It hardly changes how much Clout people end up with, see "[What the bots found](#what-the-bots-found)".
- **Nobody puts a cap there for you**, except Auto-arrange. That fills the zones, then a case that shows more than 20%, and then the other keys. A cap that is on one of those already keeps its key, unless it's needed elsewhere. New caps go on a free place in a zone or to your spares, as before.
- **On another keyboard** it looks for the same key, and then for any other that is free.
- The other keys are a zone called `rest` in `src/gear/boards/boards.js`. Their places are numbered after all the others, so a season saved before this has every cap where it was. Other people only use their zones and big keys, as before.
- The keys light up while you hold a cap that fits them. At other times they're ordinary keys, and pressing one picks the keyboard up. A phone lists the places in the zones first, and the other keys on the pages after that.

### Other keyboards

Deskworks, an invented shop in the Market, sells five more. One you buy comes next Mail Day. You keep them all and can change between them whenever you like. A small keyboard makes every zone count for more, so it suits a few matching caps. A TKL has room for a large collection.

| Keyboard | Price | Slots and big keys | Zones | Every zone |
|---|---|---|---|---|
| 40% | $80 | 4 + 1 | 3 thumb keys, Esc | x1.55 |
| 60% | $90 | 5 + 15 | WASD, Esc | x1.5 |
| 65% | $120 | 9 + 11 | WASD, arrows, Esc | x1.25 |
| 75% | - | 12 + 11 | WASD, arrows, F-row, Esc | x1 |
| Alice | $160 | 8 + 13 | WASD, 3 macro keys, Esc | x1.25 |
| TKL | $150 | 19 + 15 | WASD, arrows, 4 F-row keys, 6 nav keys, Esc | x1.1 |

Caps move to the same zone on the new keyboard when it has one, and to your spares when it doesn't. The layouts are in `src/gear/boards/boards.js`.

#### Real keyboards, deskmats and switches

You can also own the 536 real keyboards and 426 real deskmats that people bring to meetups. A real keyboard has the places and zones of its size, as in the table above, and adds Clout of its own on top. The one you start with is one of them, and the only one that adds nothing. 2,124 of the 2,471 real switches are for sale as well, in bags of 90. On the 51 keyboards with more keys than that, the last few keys keep their old ones.

| Where | What there is each week | Price |
|---|---|---|
| **Deskworks** | 3 keyboards of up to $260, 5 mats and 4 bags of switches, one of them $36 or less | What they cost new. They always come |
| **r/mechmarket** | 2 keyboards, a mat and 2 bags of switches | The lowest. A seller with fewer than 5 confirmed trades has a 15% chance of never shipping, and then you get your money back |
| **MechMarket Discord** | A keyboard, 2 mats and 2 bags of switches | A little more, but everybody ships, and you can haggle once |
| **A meetup** | About one keyboard in four, and two mats in five, of the ones on the tables. 3 people in 10 have a spare bag of the switches in theirs | Close to what they are worth used. See [the meetups](#the-meetups) |

- **Price.** A used one is worth about 85% of what it cost new. Keyboards of which 500 or fewer were made keep their full price, because nobody can buy a new one. New prices are real; what people ask for a used one is made up. Most of the switches have no price that we could find. Those cost $0.65 each, which is what the others mostly cost.
- You keep everything you buy and can change between them on the [**Loadout** tab](#your-loadout). Your keyboard shows in its own case and colour wherever it is drawn. Sell one on Mail Day, at the Market, or to somebody at a meetup. If it was the keyboard you were using, your caps move to the best of the others.
- **Switches.** Your first bag goes straight into your keyboard if it is better than what came with it. After that you choose, on the Loadout tab. A bag of yours goes along when you change keyboards, unless it doesn't fit there or the other keyboard has better ones. The ones that a keyboard came with stay in it, and are sold with it. 100 keyboards only work with their own switches (`takes` in `src/gear/boards/realboards.js`). Your keys sound like whatever is in there.
- What you buy in the last week comes at the start of the next season.

`src/gear/deskgear.js` has the rules and `src/shops/deskshop.js` the screens. The week's gear has dice of its own, so it changes nothing else in a season.

### Your loadout

The **Loadout** tab, next to your board, has four slots: keyboard, keycaps, switches and mat. Under them is everything you own for the slot you picked, each with its picture, its whole name and the Clout you would gain or lose by using it. What is still in the post is there too, with the week it comes. You can change any of it whenever you like, also while you set up your table at a meetup, and it costs nothing.

- **Keycaps can be mixed.** The letters, the modifiers and the accents can each come from another set you own, if the sets have the same shape (`profile`). The keys that came with the keyboard have a shape too. A whole set always goes on.
- **What a mix is worth.** Each set's own Clout counts for the part it has on the board: 50% for the letters, 35% for the modifiers and 15% for the accents (`SET_RULES.parts`). So by itself a mix never beats the best set in it. What it can do is go with more of your caps, because the colours of all three parts count. The bonuses for a cap named after the set and for the mat made for it go by the letters.
- **Wear.** An evening wears every set that has keys on the board. Sell one of them and the letters' set takes its place.
- **No mat** is a choice as well.
- Somebody with 2 to 5 sets gains about 1% of what the next meetup expects by mixing, half of the time nothing, and now and then a lot. So it is mostly for the looks.

`src/ui/loadout.js` is the page, and `src/season/setmarket.js` has the rules for a mix.

### Storage cases

Spare caps used to do nothing. A case brings your best ones to the meetup, where each adds part of its Presence. It also protects them: loose spares lose 4% of their worth a week.

| Case | Price new | Caps | Presence that counts | Where |
|---|---|---|---|---|
| Cabin9 Keycap Box | $10 | 9 | 24% | Deskworks |
| Lume Stackable Artisan Tray | $15 | 16 | 24% | Deskworks |
| Capsmiths Chocolate Bar | $16 | 15 | 27% | Deskworks |
| Puff32 Keycap Box | $20 | 32 | 20% | Deskworks |
| Osume Wooden Artisan Tray | $22 | 5 | 40% | Deskworks |
| Cheese Keycap Box | $25 | 12 | 33% | Deskworks |
| B.O.B Spacecraft Box | $25 | 9 | 36% | Deskworks |
| Keystone Eight-Grid Plate | $26 | 8 | 38% | Deskworks |
| Evil Artisan Acrylic Box | $30 | 35 | 25% | Deskworks |
| B.O.B Keycaps Tray | $30 | 11 | 36% | Deskworks |
| Data Protocol Terminal | $30 | 4 | 50% | Deskworks |
| KeebMonkey Acrylic Case | $32 | 15 | 30% | Deskworks |
| Gameboy Artisan Tray | $33 | 4 | 58% | Deskworks |
| KBDfans Artisan Collector | $35 | 15 | 35% | Deskworks |
| B.O.B Wireless Light Box | $38 | 9 | 46% | Deskworks |
| B.O.B Tilted Keycap Rack | $39 | 4 | 60% | Deskworks |
| Capsmiths Keycap Storage Box | $40 | 100 | 20% | Deskworks |
| Bongo Artisan Box | $40 | 25 | 34% | Deskworks |
| NR Designs Nest | $45 | 12 | 45% | Deskworks |
| B.O.B Magnetic 4x10 Box | $45 | 40 | 32% | Deskworks |
| Gray Studio CHUCK | $46 | 10 | 46% | Deskworks |
| Nebula Effects Resin Tray | $47 | 15 | 48% | Deskworks |
| SMK Artisan Tray 5x10 | $60 | 49 | 34% | Deskworks |
| B.O.B Walnut Keycap Box | $65 | 16 | 56% | Deskworks |
| KBDfans Bliss Artisan Tray | $69 | 24 | 50% | Deskworks |
| Archetype Chronos Lite | $75 | 40 | 42% | Deskworks |
| Plant100 v2 Keycap Box | $79 | 64 | 38% | Deskworks |
| SMK Artisan Box | $85 | 34 | 46% | Deskworks |
| Gray Studio Artisan Shield | $99 | 21 | 54% | Deskworks |
| B.O.B Box 10-A | $119 | 10 | 70% | Deskworks |
| Goth Box | $150 | 50 | 60% | Deskworks |
| Space Cables Cosmo Case | $15 | 12 | 28% | used |
| MAK WongBox Mini | $21 | 9 | 35% | used |
| kostka | $25 | 1 | 90% | used |
| Dwarf Factory Snack Station | $29 | 6 | 48% | used |
| ZOMO Wood Collector Box | $30 | 18 | 35% | used |
| Fat Cat AX-09A | $35 | 9 | 40% | used |
| MAK WongBox | $35 | 49 | 30% | used |
| Zepsody Display 15 | $40 | 15 | 42% | used |
| ZOMO Aluminum & Acrylic Box | $48 | 18 | 45% | used |
| MK 4-Key Backlit Display | $49 | 4 | 75% | used |
| KBDfans Pandora Artisan Tray | $55 | 24 | 46% | used |
| Palmetto Artisan Tray | $60 | 15 | 48% | used |
| NR Artisan Tray | $60 | 15 | 48% | used |
| RSHAPE Diamond Artisan Box | $66 | 24 | 50% | used |
| Sisi Artisan Box | $70 | 32 | 48% | used |
| Carolina Mech x Goth Caps Tray | $77 | 14 | 52% | used |
| TX Artisan Case x32 | $80 | 32 | 60% | used |
| Krypton Alpha T19A | $85 | 19 | 55% | used |
| Hayt Artisan Case v1 | $97 | 35 | 60% | used |
| Kalam Artisan Box | $99 | 16 | 75% | used |
| Robot Candy Ice Box | $100 | 70 | 55% | used |
| ZOMO x Buger Work Metal Keycap Box | $109 | 45 | 52% | used |
| Keycadets Frontier | $110 | 28 | 65% | used |
| MAK WongBox+ | $110 | 49 | 55% | used |
| Bas1c Box | $120 | 20 | 42% | used |
| Fragment R Artisan Tray | $120 | 15 | 55% | used |
| Sisi R2 Artisan Box | $130 | 60 | 58% | used |
| Artisan Collector 10x10 Box | $135 | 100 | 50% | used |
| Rubrehose x Alchemy Box | $135 | 17 | 60% | used |
| Hayt Artisan Case v2 | $148 | 54 | 68% | used |
| Historia Artisan Box | $150 | 49 | 58% | used |
| Win Keys ArtiVan | $150 | 22 | 56% | used |
| Alchemy x Luxe Cables Box | $155 | 17 | 62% | used |
| Archetype Chronos | $185 | 40 | 70% | used |
| Naptime Artisan Case | $195 | 40 | 65% | used |
| Hayt Artisan Case v2.5 | $198 | 54 | 72% | used |

These are real cases, with their real prices and places. `research_notes/Artisan cases/README.md` says where each fact came from, what sold and what didn't, and which parts are made up.

- **Deskworks** always has the 31 that a shop still sells, or that were made in numbers. The other 36 only turn up used. On its shelf come yours, then what is for sale, then what is sold out, each from cheap to dear.
- **r/mechmarket** has one in about 7 weeks of 10. It is usually one that is sold out everywhere else. Sellers with few trades ask less, and 15% of them never ship.
- **The Discord** has one in about 6 weeks of 10, for a little more. You can haggle once.
- **At a meetup** about 3 people in 10 would part with one. Some of those are empty (`TABLE.case` in `src/meetup/tables.js`), and some have the owner's caps in them, which don't come with it (`TABLE.cased`). It lies beside their keyboard, with a page of its own on their card. Buy it, or swap a cap or something from your desk for it. They'd buy yours, too. As with everything else there, it changes hands when you go home.
- A case comes with the next mail, like everything else. Deskworks then takes your old one back for half its price, because you have one at a time.
- **Look inside** on the Case tab opens it, with your caps in their places. They are seen square on, as on your keyboard, and each fills the recess that is drawn for it (`stowed()` in `src/play.js`). A wide cap takes one place like the others, so it's drawn smaller. Pick one up there to put it on your board. Of a case with many rows you only see the ones with caps in them, so that a phone has room for places you can tap.
- The first three cases (a tin, an acrylic box and a walnut case) were made up. A season that has one keeps it.

Some grids have a screw, a badge or a pentagram where a place would be (`gap` in `src/gear/cases.js`). `src/gear/cases.js` has the rules, `src/gear/caseart.js` draws the cases and `src/shops/caseshop.js` has the screens. The week's cases have dice of their own, so they change nothing else in a season.

### Your keyboard beside the page

The panel under your room shows your whole keyboard, with every key of the set that is on it. Click a cap and then a key to move it, or take it off. A phone has the same picture, and larger places to press while you hold a cap, a page of them at a time.

**Pick it up** and you can turn it and flip it over, as you can at a meetup (`src/ui/pickup.js`). A click on the keyboard on the desk in the room does the same. The player takes it off the desk, turns round and shows it to you until you put it down.

### Every cap has five traits, and all five are visible in the art

| Trait | Role in play |
|---|---|
| **Maker** | Family bonus |
| **Sculpt** | Base **Presence** and one ability |
| **Colorway** | Colour matching |
| **Technique** | Modifier: solid, marble, translucent, glitter, glow, encapsulated, metal |
| **Edition** | Rarity: open, /25, /10, /3, 1/1 |

Sculpt, colorway and edition do what it says here. The family bonus, the abilities of sculpts and what a technique changes are not built.

### Scoring: Clout = Presence x Cohesion

Clout is what the score is called on screen. The code calls it `flex`.

**A cap you won from its maker has 50% more Presence** than the same cap bought or swapped for, because anyone can buy one. It says so wherever its Presence is shown, and raffle pages show what the cap will have if you win it. It sells for no more, and only makers' raffles count: not a flash sale, the blind bag or the raffle at a meetup. `RULES.won` in `src/season/season.js` is the size of it.

Cohesion comes from sets, which work like poker hands and mirror how people really collect.

| Set in a zone | Example | Multiplier |
|---|---|---|
| Pair | Two of the same sculpt | x1.5 |
| Trio | Three of the same sculpt | x2 |
| Colour match | All caps share a colour family, zone full | x2 |
| Rainbow | One sculpt, mixed colours, zone full | x3 |
| Full set | One sculpt and one colorway family, zone full | x5 |

The Esc slot always doubles its cap. Maker family (all one maker, x2.5) is not built. It was put off while each maker had only one sculpt in a season, which made it the same as Rainbow. Since 25 December 2026 they bring up to three, so it would mean something now.

This creates the main build tension: a pile of expensive one-offs has high Presence and no Cohesion, while a matched set of cheap caps can beat it.

### What is on your desk

Four things add Clout of their own, whatever caps you have. The Zones tab and the verdict at the meetup show the sum.

| What | How much |
|---|---|
| **A real keyboard** | From 3 for a $20 one to 142 for a $5,500 one: twice the square root of its price when new, less 6. Half of them add 26 or less. The six plain layouts and the one you start with add nothing |
| **The switches in it** | 4 to 12, and mostly 8: the square root of what a bag of 90 costs new. It makes no difference whether they came with the keyboard or you put them in. Cherry MX Nixies, at $11 each, add 31 |
| **A deskmat** | 3 to 10, by its price when new. Twice that under the keycap set it was made for |
| **People who vouch for you** | 4 for each person you have dealt with at a meetup, and 2 for each trade that went well on r/mechmarket or the Discord |

In the last week that is about 11 for the keyboard, 7 for the switches, 5 for the mat and 18 for the vouches, for a bot that uses all four. Most of a board's Clout still comes from its caps: a bot that has only gear and deals, and never enters a raffle, had enough at the convention in 26% of its seasons.

### The keycap set under the caps

Your keyboard also wears a keycap set, the ordinary keys around the artisans. You start with Stock Black, which adds nothing. The game has 671 real sets and 5 plain ones, including the starter. A better set adds Clout in three ways:

| What | How much |
|---|---|
| The set itself | 8 for a $15 set, 11 for a $40 one, up to 32 for a $410 one |
| Caps that go with it | 35% of the cap's Presence again if it matches one of the set's colours, or all of it if the two share a name, such as an Olivia cap on GMK Olivia |
| Its shape | 20% more Clout in one zone: Cherry suits the F-row, SA suits Esc, KAT and MT3 suit WASD, DSA and XDA suit the arrows. On a keyboard without those keys it adds nothing, and the set's page says so |

| Where to get one | Good | Bad |
|---|---|---|
| **Group buy** | The widest choice of new sets at the original price | You pay now and wait 2 weeks or more. It can be cancelled with a refund, or run late. A cheaper invented shop charges 20% less, but has a 4% chance each week of closing with your money |
| **In stock** | Comes on Mail Day, the same week, and is never late | Only plain sets, and leftovers of sets that were made in bulk |
| **Second-hand** | Any real set, including ones that sell for far more than they first cost | You pay today's price, and used ones may already be shiny |
| **At a meetup** | About one table in four sells the set on its keyboard, and you've seen it in use. It's yours the same evening | What's there is luck, and an ABS set may be shiny |
| **A swap on the Discord** | For something of yours that's worth about as much | You can only offer one thing a week |

No shop sells you a set that you own already, or that is on its way to you, because a second one would add nothing. Keyboards, mats and switches work the same way. The raffle can still hand you one that you have, and you can sell it.

ABS sets lose 10% of their own Clout at every meetup they are used for, down to 60%. PBT never does. So PBT keeps its Clout all season, while most of the famous sets are ABS.

Sets have their own dice, so buying one never changes the raffles and drops a season deals.

The research behind this is in `reports/Keycap sets, demand and rarity.md`, and `sets.html` shows every set.

---

## 4. Trading

![The Market: caps from other collectors, and your own to sell](screenshots/market.png)

Two real places, both open in the Market. During Drops and Mail they show as closed tabs that say when they open, so that nobody thinks they are missing. They are separate communities, and the game doesn't speak for either one: every person, post and price on them is invented, and the Credits say so. The rules are in `src/season/mechmarket.js`.

| | r/mechmarket | MechMarket Discord |
|---|---|---|
| **Buying** | Below or around market price. Comes next Mail Day. A seller with fewer than 5 confirmed trades has a 15% chance of never shipping, and then you get your money back | A little above market price, but everybody ships. Comes next Mail Day. Haggle once: 15% off if they agree, sold to somebody else if they don't |
| **Your side** | One post a week, for 1 hour. Sell a cap, a keycap set, a keyboard, a deskmat or switches at a price you choose, or ask for a sculpt you want | One offer a week, for 3 hours. Offer any one of those, and three people say what they'd swap for it |
| **Closed** | During a subreddit blackout | Never |

- **Asking price is the gamble.** A quick sale asks 102% of a cap's worth and sells 85% of the time. After fees that's a little more than Swapmeet pays on the spot, in return for the wait and the risk. A fair price is 108% and 60%, a high one 135% and 25%. Buyer protection takes 3%.
- **What decides it** is the most that anybody would pay that week (`topOf` in `src/season/mechmarket.js`), which nobody tells you. A post sells if it doesn't ask more. It is drawn so that each of the three asks works exactly as often as it says.
- **Confirmed trades** build up like flair does on the real subreddit, and make your posts sell and your searches succeed more often.
- **Swaps are like for like:** a cap from a run of 10 gets you another from a run of 10. Without that rule, a bot that did nothing but swap finished every season. The one offer that comes to you each week is also for a cap worth about as much as yours. It used to be any cap from the same size of run, and 65% of offers were for a dearer one, by $133 on average.
- Trading has its own dice, so it never changes the raffles and drops a season deals. Colorways you are offered in the chat, or that answer a post of yours, aren't crossed off as used either, so one of them can turn up again later.
- **Everything you own trades by the same rules.** What you post stays in use until somebody pays for it. If you sell or swap it some other way, the post comes down. When it goes, the best of your others takes its place: another set or keyboard, or the keys that came with your keyboard.
- **For something that isn't a cap**, two of the three people have another of the same kind, worth about as much. The third may have a cap or something of another kind instead, if that is worth between half and twice as much. Nobody offers you what you already have, and if you buy the same thing somewhere else before you take the swap, it's off (`haveOffered` in `src/season/season.js`): you can own only one, so yours would be gone for nothing.

### The price check thread

r/mechmarket, Geekhack and Deskthority all have a thread where you show what you own and others say what it would fetch. Deskthority's began in 2011 and has one rule: price checks only, no deals. The game has it as **Price check** on r/mechmarket, free and once a week (`src/season/pricecheck.js`).

Pick something of yours, and three of five regulars name a price. What they are talking about is the most that anybody would pay this week. One or two of the three are right or a little under it, and never above it. The others are at least 20% off. You can post it at any price they named, for the usual hour.

| Eye | What they say |
|---|---|
| Follows every sale | Always right |
| Knows expensive things | Right from $120 up, and too high below that |
| Knows cheap things | Right below $120, and too low above that |
| Always hopes | 20% to 50% too much |
| Wants a bargain | 20% to 40% too little |

- **Who has which eye** changes every season and is never said. A week later you see what the best offer was and who had it right, and each name keeps a record: "right 2 of 3".
- **The middle price isn't always the safe one.** It is right 64% of the time, because two people who are wrong the same way can look as if they agree.
- **What it's worth.** Before fees, a quick sale brings in 87% of what a thing is worth on average. The middle price from the thread brings in 96%, the regular with the best record 99%, and 103% by weeks 5 to 7. Knowing who to believe from the start would bring in 115%.
- There is no thread when Reddit is dark.
- The season remembers every thread as `S.checks`: `{ week, id, top, it, said: [{ who, price, line }] }`.

---

## 5. The flex-off

This is the plan from before the game became a cozy one, and nothing of it is built. If it ever is, it should be a friendly game at a table that you can walk past, because nobody loses anything here any more.

**It plays like poker where you built your hand over the whole season.** Both boards start under a cover. You both ante.

1. Pick a zone to reveal (WASD, arrows, or F-row). Your rival reveals the same one, and both score.
2. After each reveal: **Hold**, **Raise**, **Fold**, or call **"Timestamp?"**
3. **Esc is always revealed last.** One cap, able to swing everything.
4. Highest total Clout takes the pot.

- **Folding** loses only what you've put in, so a weak board can survive a strong rival.
- **"Timestamp?"** challenges a clone. If you're right, you win the pot. If you're wrong, you pay a penalty.
- **Clones** are cheap and score at full value unless challenged. They're the player's bluff too.
- **Crowd taste** is shown at the start of the week ("tonight they love skulls"), so you can draft towards it.
- **Gloating:** raising hard on an opponent you've clearly beaten wins more Cash but costs Rep.

### Rivals

| Rival | How they play |
|---|---|
| The Flipper | No attachment to anything, folds fast, sells you what you need at a markup |
| The Completionist | Full sets, weak Esc |
| The Whale | Huge Presence, no Cohesion, raises constantly |
| The Old Head | Few caps, all early vintage. Never bluffs |
| The Influencer | Crowd taste counts double for them |
| The Plug | Sometimes running clones |
| **Final boss** | The convention's best-in-show winner, using a board built from caps you passed on this season |

---

## 6. Art: procedural high-res pixel art

**Status: working.** Run `npm run dev` and open http://localhost:5210. All 3,086 sculpts and 70,369 colorways of the archive are there, and [481 artisans it doesn't have](#artisans-that-the-archive-doesnt-have), searchable, with a button that rolls new ones. To check caps against the real ones, open http://localhost:5210/dev/compare.html, which shows each one beside its archive photo. The photos load from Keycap Archivist and are not saved; `dev/photoids.js` only has their ids, and `tools/import.mjs` makes it.

**How it works.** Each sculpt is a 3D shape described by formulas. It's rendered into a buffer of angles, depth, thickness and edges, with no colour. A colorway is then painted on in seven shades per resin, with dithering between them. The low resolution is deliberate: 96x96 for the display cap, the shop and the tray, and 64x64 on the board. Details that a sculpt doesn't have are never added. Hand-painted artwork, such as a face, a scene or a pattern, is a separate layer in `src/caps/art/art.js`.

**How faithful is it?** That depends on the cap, and the tray says so for each one.

| | Sculpts | Shape | Colours |
|---|---|---|---|
| Modelled from photos | 3,044 | Modelled by eye from archive photos | 13,452 colorways matched by eye and 56,473 read from their archive photos. Another 2 are still guessed from their names, because the archive has no picture of them |
| Stand-ins | 42 | One of 55 shape families, picked for each sculpt by eye, with its own variations | Guessed from their names |

Where colours are guessed, about half of the names contain a word that says something about colour ("Blood Moon", "Olivia"). The rest get a palette of their own that never changes. The modelled sculpts hold 99% of the colorways in the archive. To make a stand-in real, model it in `src/caps/models/models80.js` under its maker and archive name, and the stand-in disappears. Use its archive id, as the last 2,986 do, so that caps in saved games still find it. Its colours are guessed from names until its photos are read into `data/photocolors.js`. Don't rename the parts of a modelled sculpt, because the photo colours are stored by part.

- **Shape and colour are separate**, like the hobby itself. A sculpt takes about a quarter of a second to compute once. Each colorway then takes a few milliseconds. That makes large numbers of colorways cheap.
- **One name, several shapes.** Some archive names cover two or more real sculpts, such as the round and square Happy Hippo, or a cap that wears another costume in one colorway. Those have extra shapes under the same id: 1,863 on 268 sculpts, worn by 2,394 colorways. Some archive names are a maker's whole bag of one-off caps, with a shape for almost every cap. A shape that another sculpt already has is borrowed from it with `borrow` or `lend` (`src/caps/borrow.js`). In those bags, caps nobody could make out in the photo, or that show a character we left out, are plain keys in the main color of the cap, and are listed in `LEFT_OUT` in `src/caps/caps.js` so that the tray says so. Pictures painted on a plain key are outlines traced from the photo and laid on its faces with `onKey` and `traced` from `src/caps/art/faces.js`. Each one is listed under `shapes` in the options of its `model(…)`, with an `of` that says which colorways wear it. `shapeOf(id, colorway)` in `src/caps/sculpts.js` gives the shape to draw. Saves keep only the sculpt and colorway, so they need no change. Artkey's Sirius has by far the most: 291 costumes for 295 of its 477 colorways, one file for every dozen (`src/caps/sirius/sirius-a.js` to `sirius-y.js`), gathered in `src/caps/sirius/costumes.js`. They are all built on the dog in `src/caps/sirius/sirius.js`, and a costume says what it wears instead of the parts it covers. Of the other 182, one more has a bare face (`osiris`), and 82 have a picture painted on their glass dome: 76 pictures in `src/caps/sirius/sirius-dome.js`, each traced from the photo of the real cap, in flat matte paint that no glare washes out. The last 99 look out from under plain, swirled or glittering glass. `test/shapes.test.mjs` checks that every shape is worn by some colorway, that no colorway matches two shapes, and that each shape really looks different.
- **Caps turn.** All 24 angles come from the same recipe, so a package-opening spin is free.
- **Resin effects:** solid, matte, translucent, marble, fade, speckle, stripes, glitter, metal and glow-in-the-dark.
- **Rolled caps** are stored as a sculpt plus a seed number.
- It runs on the processor, not the graphics card, so it gives the same result in the browser and in command-line tools (`npm run sheet`).

- **Wide caps** are not stretched: makers put more in them, such as more koi in the pond, and so do we. 1,974 colorways on 96 sculpts are wider than 1u. 57 of those sculpts are sold in several sizes, or have one wide cap among the others, and have a scene in `src/caps/wide/wide1.js` to `src/caps/wide/wide7.js`, `src/caps/wide/wide80.js` or `src/caps/wide/wide81.js` that is told how wide to be. The other 39 were only made in one wide size; most are in `src/caps/wide/casts1.js` to `src/caps/wide/casts3.js` and `src/caps/wide/casts80.js` to `src/caps/wide/casts82.js`. Sizes come from the names in the archive. Where a name says nothing, the width was measured in the photo (`SEEN` and `CAST` in `src/caps/sizes.js`). `shapeOf` answers with an id like `edenflow~2.25u` for them. A sculpt without a scene has its middle repeated (`src/caps/wide/wide.js`), and `test/sizes.test.mjs` says so.
- **One design, one set of colours.** All sizes of a design take the colours of the one that was matched by eye, or else of the 1u one (`alike` in `src/caps/colorways/colorways.js`). Give a colorway `only: true` if its colours are for that size alone.

The 42 stand-ins are left that way on purpose: 27 show something sexual or the likeness of a real person, one is a racist caricature (Zayking), and 14 are made up entirely of film, television or game characters.

#### Artisans that the archive doesn't have

Keycap Archivist lists sculpted resin caps, and hardly any metal, ceramic or wooden ones. The research in `research_notes/What to add next/Artisans.md` found 525 more, and 481 of them are in the game since 2026-12-25: 1,188 colorways by 122 makers, 352 of them in metal, 43 wider than 1u or sold in several sizes, and one for Topre only. The other 44 are listed there with the reason. Most of those show a licensed character or nothing but a brand's logo, and of a few no usable picture exists.

- **Facts** are in `data/found.js`: maker, name, year, price, how many were made, width, stem and the page they come from. What a page didn't say is left out there, and the game then guesses as it does for any small maker.
- **Shapes and colorways** are in `src/caps/found/found1.js` to `src/caps/found/found47.js`, each with `found(id, parts, fallbacks, map, options)` from `src/caps/found/found.js`. Ids are the maker and the name. Caps in saved games point at an id and a place in its colorway list, so never rename one or change the order. Add new colorways at the end. Colorways without a name of their own are named after their colours.
- **Metal caps** mostly are a plain key with something cut into it or standing on it. `src/caps/models/metal.js` has the body, in several profiles, and `raised` and `sunk` for what is on it. The finish `satin` is metal that has been blasted and anodised, and `metal` is polished.
- **In a season** these makers don't run the raffles, because we don't know how they sell. Their caps turn up as the third cap for sale each week, in mystery boxes, in trades and on other people's tables at meetups. Retail is what the maker asked, from $5 to $150. Metal caps and others of which 16 or more were made are never a rare edition, and you can't cast a metal one at the Pour House.
- **To check one**, open it in the tray or in `dev/compare.html`. There is no photo beside it, but a link to the page it comes from.

**The archive data** is in `data/`. To refresh it, download `catalog.json` from the archive's database repo and run `node tools/import.mjs path/to/catalog.json`. New sculpts need a family in `data/shapes.txt`. Names are kept as the archive has them. Some are crude, and they are shown as they are, without a filter.

### Sculpt body plans

From a small sample of popular sculpts in the archive, most fall into a few families. Each becomes a template with variable parts.

1. Relief face pressed into a cap (skulls, faces)
2. Animal or creature head with ears or horns
3. Little figure with limbs
4. Organic mass (tentacles, folds)
5. Big-eyed blob
6. Flat cap with inlaid emblem
7. Plain blank, where the resin is the art
8. Scene sealed in clear resin
9. Window or visor with something inside
10. Armoured or robot panels

These grew into the 55 families in `src/caps/families.js`.

### The room and the four sites

The player's room is a small baked diorama that acts out what happens on the page. It is decoration: the game plays the same without it. The hours left in the week set the time of day in the room. `tools/room.mjs` bakes the scene into `assets/room.bin`, and `src/room/room.js` and `src/room/room-paint.js` draw it. Run `npm run room` only after changing `tools/room.mjs` or `tools/poses.mjs`; it takes ten to twenty minutes, nearly all of it for what the player can wear. `ONLY=cap,afro npm run room` draws just those layers again, over the art there already is, and `ONLY=layers` draws all of them. Then run `npm run life`, whose bake is measured against `assets/room.bin`. If the player's shape or `MATS` changed, also run `ONLY=folk,crowd,mirror npm run hall`.

The rest of the room has a life of its own, in `src/room/room-life.js`. `tools/life.mjs` bakes its drawings into `assets/life.bin`. Without that file the cat sleeps where it is painted.

- **The cat** sleeps by its tree, sits with the player, watches from the window or loafs on the parcels. Every 10 to 26 seconds it does something else. After a loss it comes over to sit with the player. It can be clicked.
- **The robot vacuum** goes out for a round now and then, and gives the cat a lift between the player and the parcels. Clicking it sends it out.
- **The weather** is picked for each week: clear, cloudy, rain or snow, with more snow from December to February. It changes how much sun gets into the room. A train, birds, a plane and the lights opposite pass by outside.
- **The fairy lights** run round after a win and dim after a loss.

It means nothing for the rules, and none of it moves when animation is turned off.

**Change your look** opens a wardrobe: skin and facial hair, a haircut, something for the head, glasses, a shirt, pants and shoes, each in its own colour. Everything goes with everything. One of the colours follows the week's keyset. The look is the same at the desk, at the meetups and in the opening film, and it's saved apart from the season, so starting over keeps it.

- `src/room/looks.js` lists what there is to wear, and `src/room/dressing.js` is the screen. `cast()` in `looks.js` dresses the people at meetups, in the crowd and in the film from the same wardrobe.
- Clothes need no art of their own. The player is baked in one outfit that is cut into zones, such as a stripe, a forearm or an ankle, and a shirt says which colour each zone gets. A T-shirt is a hoodie with skin on its forearms. So a new shirt is a line in `looks.js`.
- Haircuts, facial hair, glasses, things for the head, skirts, aprons and open jackets have a shape. Everybody is baked in one plain outfit with a bare head, and each of these is a layer: only the pixels it changes. `src/room/wardrobe.js` puts the layers of a look together, so a new haircut goes with every hat without drawing the two together.
- A new shape goes in `LAYERS` and `person()` in `tools/room.mjs` and in `looks.js`. Then run `ONLY=<its name> npm run room` and `ONLY=folk,crowd,mirror npm run hall`. Hair that stands up needs its name in `UPRIGHT` in `looks.js`, which gives it a second, flat layer for under a hat. A hat that sits low goes in `FLAT`.
- New materials go at the end of `MATS`, so that their numbers in the art there already is still mean the same. One that the player wears also goes in `YOURS` there and in `tidy()` in `src/room/room-life.js`, or the cat brings bits of it along.
- The layers for the desk are in `assets/wear/`, and only fetched once worn. `src/room/wardrobe.js` says what each file is for.

The player acts out what happens to them. `tools/poses.mjs` lists every pose, and the baker saves them to `assets/you.bin` as the pixels that differ from the room. `src/room/moves.js` strings poses together into moves, `src/room/room.js` plays them, and `src/room/room-fx.js` draws the marks that go with them, such as music notes and rain clouds. A page asks for a move with `react(name, sign)`:

| When | Move |
|---|---|
| Entering a raffle, asking who has a cap | `hope` |
| Opening a result | `tense` |
| Winning, losing | `cheer`, `slump` (three versions of each) |
| Buying or trading for something, a cap coming in the mail | `yes` |
| A blind box, the first cap of the story | `wow` |
| Picking up your keyboard, putting it down | `hold`, which goes on as `show`, and `putDown` |
| Haggling well, flipping a cap | `sly` |
| Being outbid while haggling | `grump` |
| A wrong answer | `puzzled` |
| Walking away from an invoice | `despair` |
| Ordering, paying, posting | `enter` |

Left alone, the player breathes, scrolls, types, sips coffee, stretches, nods along to music and so on. They yawn and doze off late at night, bite their nails while they owe money, and wave from the title screen.

Drops arrive through four invented sites. They stand for kinds of site, not for real ones (the two trading places in section 4 are real):

| Site | What it carries |
|---|---|
| Capfeed | Raffles |
| Clacker | Flash sales and the private raffle |
| Thockboard | Group buys, the weekly help thread and interest checks |
| Lucky Dip | Blind boxes |

**The help thread** (`src/season/community.js`): once a week, spend 1 hour answering a newcomer's question. Pick the right one of three answers and you gain 1 Rep. There are 30 questions, in `src/season/threads.js`. New ones go at the end: `S.threads` is how many there were when a season began, and it keeps to those. The season remembers the reply as `S.helped`: `{ week, pick, right }`.

**Interest checks** (`src/season/interest.js`): before a real group buy, somebody posts an [IC] thread to find out who would buy the set. Every week has one, about a real set that isn't on sale that week. All of them have been sold before, so the thread asks about another run, and whoever posts it is invented. Two weeks later the group buy opens on Setlist and the thread is locked with a link to it, as on Geekhack, or not enough people said yes and the set isn't made. A thread from the last weeks of a season is settled in the next one.

Filling in the form takes 1 hour, and you say one thing:

| Answer | What it does |
|---|---|
| I'd buy one | 20 points likelier to open |
| Make the kit smaller | 20% cheaper if it opens, and it sells for 20% less later |
| They do look the same | Somebody in the thread says it looks just like another set, and the page shows both. If that's so, you gain 1 Rep, and the set is 35 points less likely to open. If not, the hour is gone |

- **Do they look the same?** `gapOf` compares the colours of the letters, modifiers, accents and legends as the eye sees them. Below 12 counts as the same. The others are always 22 or more apart, so it's never a close call.
- A set costs what it did the first time. One that now sells for much more costs more, so that no group buy is a sure profit.
- The group buy that opens takes the place of one of that week's two, so there is no more to buy than before. `S.ics` remembers every thread.

### The meetups

![A meetup at The Sorting Office](screenshots/meetup.png)

Every meetup is a place you walk round: a room with tables, everybody's keyboards on them, and people wandering about, looking, talking and taking pictures. Click a keyboard for a closer look, and put your own board on show when you like.

They get bigger over the season. There are 36 places, and each season visits eight of them: two of size 1, three of size 2, two of size 3 and then the convention, which is held in one of five. Three or four of the first seven are places with a rule of their own, which are described below. The season's seed picks them, so two seasons rarely share more than a few. The card at the start of each week says where that week's is and what it is like.

| Size | Meetup | Other people's keyboards |
| --- | --- | --- |
| 1 | Hot Swap Coffee, a coffee shop | 5 |
| 1 | The Key Shop, a keyboard shop | 5 |
| 1 | Spin Cycle, a laundromat | 5 |
| 1 | B-Side Records, a record shop | 5 |
| 1 | Midnight Noodles, a noodle bar | 5 |
| 1 | The Night Mail, a train at night | 6 |
| 1 | Nina's Garage | 4 |
| 1 | The Old Oak, a treehouse | 3 |
| 1 | The Pour House, a resin workshop (cast your own cap) | 5 |
| 1 | Nine Lives, a cat café (find out whose cap is whose) | 6 |
| 2 | City Library | 9 |
| 2 | Insert Coin, an arcade | 7 |
| 2 | Student Union Lawn, a college campus | 9 |
| 2 | Solder Point, a makerspace | 9 |
| 2 | Strike Twelve, a bowling alley | 7 |
| 2 | Up on Nine, a rooftop at night | 9 |
| 2 | The Glasshouse, in a botanic garden | 9 |
| 2 | South Pier, at sunset | 9 |
| 2 | Hilltop Observatory | 8 |
| 2 | The Old Baths, an empty swimming pool | 10 |
| 2 | Studio B, a recording studio (switches count five times) | 9 |
| 2 | The Sorting Office (get your post early) | 9 |
| 3 | Community Hall | 12 |
| 3 | The Grand Hotel, a ballroom | 15 |
| 3 | The Deep End, an aquarium | 12 |
| 3 | Natural History Museum, after hours | 12 |
| 3 | Lantern Street, a night market | 12 |
| 3 | Powder Lodge, a ski lodge | 11 |
| 3 | Ravenstone Castle, in its courtyard | 14 |
| 3 | The Old Playhouse, on the stage of a theatre | 16 |
| 3 | The Gallopers, a funfair (win tokens and spend them) | 12 |
| 4 | Keycap Con, a convention center | 21 |
| 4 | Keycap Con, in an old railway station | 21 |
| 4 | Keycap Con, on the deck of a cruise ship | 20 |
| 4 | Keycap Con, in an aircraft hangar | 24 |
| 4 | Keycap Con, at an ice arena | 22 |

Most are square rooms, but not all: the observatory, the arena, the treehouse and the ship have round walls, and the ski lodge goes round a corner. Each place has things in it that move, such as washing, fish, steam or a game of bowling, and two or three of the people there say something about where they are.

A season saved when there were only eight places keeps the route it had.

**The regulars.** 26 people have a name that comes back: 22 who may be anywhere, and four who live far away, two of whom come to each convention. Each week a different mix of them has the tables, and everybody walking round is new or somebody you got on with.

- **You know them by their face.** Each has their own skin, hair and beard, and something they always wear, like Bea's cat ears or Kofi's yellow glasses. The rest of their clothes change every week. They look the same at their table, up close, behind your board and in the story after the convention.
- **They have one keyboard a season**, one that suits them, with the switches they like: Sixty has a 60%, Otto keys in a grid, Gus a gasket mount, Tina tactile switches. No two have the same, and the next season they have another, all but Henrik.
- **Their caps stay and grow.** More than nine in ten of the caps from last time are still there, with better ones added. What had to make room goes in their case or is for sale. Keysets and mats change, as they do for real people.
- **What you got from them they don't have any more.** `S.parted` keeps that until the season is over. Whoever sold you their keyboard has another one.
- **Where it is:** faces and tastes are in `src/meetup/regulars.js`, and `src/meetup/theirs.js` deals what they own, once a season, a little at a time while you are at the market. Somebody new needs a line in both `PEOPLE` and `INTROS`; `test/regulars.test.mjs` checks that nobody could be taken for somebody else.

- **Keyboards** are real ones, any of the 536, from 35% to full size, each with its own keys, case, colours and weight. Each has a real keycap set and artisans, and is scored by the same rules as yours. Up close you see every key, and picking an artisan shows it turning, with its maker and Presence. The best one of the night has the stand with the lights.
- **Cases** make people different. About 45 in 100 have one in use beside their keyboard, some full and some with room, and no two at one meetup have the same (`another()` in `src/meetup/theirs.js`). The rest only have the artisans on their keyboard, and everybody has at least one there. A case adds to their Clout as yours does to yours, so whoever has one has a little less on the keyboard. Press it and it lies open on their mat. You can look at each cap in it, and the ones they'd part with have a price or "Swap" on them. Yours lies on your own table in the same way.
- **Tabs on the card** tell you about the rest: the keyboard (who made it, what it is made of, how it is mounted, what it cost), its switches (how hard they are to press all the way down, drawn as a line, and how they sound) and its deskmat. Press a key and it sounds like that switch. Somebody else's gear changes their score, and yours changes yours: see [what is on your desk](#what-is-on-your-desk).
- **Deal** with whoever is at the table. See below.
- **Turn a keyboard** any way you like, or flip it over to see its underside. Some have a weight there, in brass, copper or mirror steel. A few hide theirs inside, and the card says so.
- **Makers** show what they raffle next week, with the real prices and odds. At the convention those are the first raffles of the next season.
- **The switch tester**, at the keyboard shop and everywhere of size 2 or more, has four trays of 12 real switches to press, a few of them old ones that no artisan fits. The first tray has the ones we know most about, and the other three are drawn from the 2,362 that ThereminGoat measured. Those are different at every meetup.
- **Your table** has your own keyboard on it, on your own mat. Until you show it you can still change it: **Adjust** has your board and its drawers beside your table as the others are going to see it. You can move caps, and use another keyset, keyboard, mat or bag of switches that you own. What you win, buy or swap that evening is yours at once, so it can count as well (see Dealing). Only the board you show counts, however often you changed it (`judgeAgain()` in `src/season/season.js`). If you load the page again before that, you are back in the hall. When you show your board, everyone comes over.
- **The raffle** has prizes on the table and a drum with the tickets.

A place wider than the window follows you as you walk. You can also drag it, and the small map shows where everybody is. Then the screen moves in on your keyboard. The crowd reacts as each zone lights up. If your board has the Clout they hoped for they cheer, and if it doesn't they smile, take pictures and stay for a chat. Nobody walks off. Afterwards you can go back and look round some more, and if you had enough, people crowd round your table.

Looking round costs nothing. Only dealing, the raffle, the casting bench and what you ask people change the season.

#### Places with a rule of their own

![The cat café: three lost caps, and the three people who each miss one](screenshots/cat-cafe.png)

![The funfair: a claw machine with six caps in it](screenshots/claw-machine.png)

Every season goes to the cat café, the sorting office and the funfair, one early on, one in the middle and one late. Half of all seasons go to The Pour House or Studio B as well, in week 3 or later. The card at the start of the week before says which is coming and what its rule is, and so does the Market, because what you order there takes until the next Mail Day. None of them can be lost, and if you leave them alone nothing happens.

- **The Pour House**, in week 3, has a casting bench. For $30 you can cast one cap of your own. The bench belongs to one maker, one of the three you can realistically win from this season, and only their own sculpts are on it. You pick one of three moulds, one or two of twelve colours, one of six ways to pour them, and a name. You watch it being poured, and a lamp sets it. Until you have shown your board it lies with your spares, and a key at the bench takes you to your own table with the cap in your hand, so it can count that same evening. If you cast it after that, it comes home with you and can go on next week.
  - One mould is the sculpt they sell this season, unless that is a mixed bag. The other two are picked from their eight most cast ones that impress no more than that. Mixed bags, collaborations and commissions are never on the bench, and the maker is not behind a second table that evening.
  - Its Presence is 18 before the sculpt's own Clout, as much as an average cap from a run of ten.
  - Others would pay about $26 for it, less than the resin cost, so casting caps to sell them loses money. Nobody offers you a maker's cap for it like for like.
  - It is kept as a seed, like a generated colorway, so it looks the same wherever it is drawn. It never counts as a find in your collection, even if you name it after a real colorway.
- **Studio B**, in week 3, 4 or 5, has a microphone over every keyboard. The Clout of your switches counts five times that evening, and so does everybody else's. What a listing says it adds is for the week that it comes in time for.
- **The cat café**, in week 2, has a basket with three caps that the cats have knocked off people's keyboards. You work out whose each one is and give it back. Nobody sells or swaps the caps that say whose it is, and with their cap back their keyboard has its Clout as well.
  - Three keyboards have a gap. A cap belongs with another by the same maker, and if nobody there has one of those, with the one of the same colour. Exactly one person always fits, and the game checks that when it deals them. Nearly all of them are from what the owner has anyway (`hoard` in `src/meetup/theirs.js`), so you may see the cap on their keyboard another week. With it back nobody is better than the best keyboard of the night.
  - Each of the three has their own way to say thank you: $25, a /25 cap, or their good word, which means that they vouch for you from the next week on. If they vouch for you already you get money.
  - If it isn't theirs they say so, and nothing else happens. All three right at once is worth another ticket for the raffle.
- **The Sorting Office**, in week 3, 4 or 5, is where your post is. All that would come next Mail Day is at the counter: caps, sets, keyboards, mats, switches and the case. The Market says so that week, beside every price. Pick it up before you show your board and it can count that evening. Afterwards it comes by post as usual. It is exactly what Mail Day would have brought, so somebody who never sent anything hasn't sent it here either, and you get your money back. Nobody can say yet when a group buy will come.
  - **The shelf** has five parcels that nobody has come for. You may keep one. The labels have come off, but the ledger says what was sent, how it was packed, what postage was paid and where it was posted. Weigh them, shake them and read the postmarks, and the ones that it can't be are crossed out. One look is never enough to find the best one, and all three always are.
- **The funfair**, in week 6 or 7, gives you three tokens at the gate. You win more at two stalls and spend them at two others. What is left at the end is changed for $2 each.
  - **The claw machine** costs two tokens a go. Six real caps lie in it. The claw sways a little, and holds what is right under it. With reduced motion it hangs still. If it comes up empty you get one token back.
  - **Guess the weight:** three real keyboards, one after another. Within 5% is worth four tokens, and a wild guess still gets one.
  - **Find the heaviest switch:** two trays of five grey switches, with their real weights. Push harder and see how far each one goes down. The heaviest is worth four tokens, the next heaviest two, and any other gets one.
  - **The prizes** are two caps, a deskmat and a keycap set that you don't have, for 6 to 12 tokens. If you get the same mat or set somewhere else that evening, the one on the shelf stays there.

What you get at any of these is yours at once until you show your board, and comes home with you after that, as everywhere (`award()` in `src/season/season.js`). `S.event` has the evening while it lasts.

| | Rules | Screens |
| --- | --- | --- |
| The Pour House | `src/meetup/stands/workshop.js` | `src/meetup/stands/pourstand.js` |
| Cat café | `src/meetup/stands/strays.js` | `src/meetup/stands/straystand.js` |
| The Sorting Office | `src/meetup/stands/unclaimed.js`, `collectPost()` in `src/season/season.js` | `src/meetup/stands/poststand.js` |
| Funfair | `src/meetup/stands/fair.js` | `src/meetup/stands/fairstand.js` |

A place has a rule if it has `weeks` in `src/meetup/hall/venues.js`. With `event` every season goes there, and with `rare` half of them go to one of those. `EVENT` there has the tables that nowhere else has. `test/evenings.test.mjs` checks these three, and `test/places.test.mjs` the older two.

#### Something to do that evening

Every evening has one thing more to do, and never two. A season has two or three cards with things to find and two swaps that go round. The places with a rule of their own have that instead. Week 1 or 2 has a card, and the convention always has one. Nothing is announced the week before, because you can't prepare for either. Leave them alone and you lose nothing.

**A card with things to find.** They give it to you at the door. It asks for three to five things, by how many keyboards there are: silent switches, a weight hidden inside, a cap by a certain maker, a keyset from before 2016. Look closely, turn keyboards over and read the tabs, then ask whoever has it to sign.

- Everybody can be asked once, whether they have it or not, so a guess costs you that person.
- Three signatures are worth another ticket for the raffle. On a card with four or five things, a full one is worth one more.
- It closes when you start the draw.
- Every card can be filled with a different person for each thing. Something that the game doesn't know for sure about anybody there is never asked for.

**A swap that goes round.** Five or six people have one cap to swap, in a pocket and not on the table. Each wants one particular cap that somebody else there has, and no two of them can help each other. Three can. You find out by talking: what they are after, what else about it, what they have for it, and who else is looking. A colour and a maker together always say which cap it is, and one of them alone often doesn't.

- Your notes show everybody you've talked to. Pick three and introduce them. If it's wrong, you hear who went without, and you can try twice in all.
- The three thank you with one thing: $30 to $50, a /25 cap worth about $40 to $60 (up to about $100 in later seasons), or their good word. That last one means that all three vouch for you from the next week on, for 4 Clout each.
- If you go home without choosing, you get the money.

| Bot, 160 first seasons | Has enough at the convention |
| --- | --- |
| Newcomer who does neither | 43% |
| Newcomer who fills every card and finds every swap | 54% |
| Skilled, all of them | 90% |

Nobody does better than those bots, so a real first-timer ends up in between.

`src/meetup/evening.js` says which evening has what, `src/meetup/hunt.js` has the rules for the card, `src/meetup/threeway.js` those for the swap, and `src/meetup/notes.js` the screens for both. Both have dice of their own, so they change nothing else in a season.

#### What people say

People talk about where they are, the week, themselves and what they brought, and never repeat each other in one evening. Come back to a table and its owner says something else.

- **The words** are in `src/meetup/talk/sayings.js`, one line to a row, so that is the file to change them in. What people say about a place is with the place in `src/meetup/hall/venues.js`.
- **Who says what** is in `src/meetup/talk/talk.js`. A list is gone through in an order that belongs to the season, so a line doesn't come back until the others have been said. It has dice of its own and saves nothing, so new lines never change a season in progress.
- **Lines about a keyboard are true.** Somebody only talks about their one of one, their arrow keys or a favourite maker if it's there on the table. The same goes for a cap you pick: for sale, only to swap, staying where it is, or yours already.
- **Regulars** have six lines each that only they say. The first time you meet one they tell you their name first (`INTROS`). Once you have dealt with somebody, they greet you as somebody they know.
- **Walking past.** People also say things on their own: about the board they are looking at, about your hat, or to you. Now and then somebody has something to say to you. Click the bubble, or press Talk.

**Conversations.** You can talk to everybody who has a table, everybody who walks round and whoever works there. You pick what to say, and they answer.

- **Four ways to answer:** a joke, something kind, something straight, or a question. Everybody likes two of them and one goes down badly. You find out which by talking, and then it is on their card. Three hearts show how well you get on. A bad answer never takes away more than a bit of that, and nothing is locked.
- **What comes up:** regulars tell you their own story, one chapter a visit, and what they think of each other. Visitors are one of 22 kinds of people. There are topics for the news, the place and how your evening is going, about 90 for anybody, and nearly 100 that you can ask about. Eleven small games come up in between: guess the price or the maker, tell two switches apart, spot the lie, or pick a cap for somebody's Esc.
- **People remember.** What you say about yourself, such as having a cat, gets round, and somebody else may bring it up. Pass on what one regular said about another, and that one has an answer. Visitors you got on with may be back.
- **Friends** with a table ask 10% less for their caps. That is all that talking is worth, so nobody has to do it.
- **It stays fresh.** Nothing written comes up twice in a season. A list of what you have heard is kept apart from the season, and people start with what is not on it. With five talks an evening, about 5 in 100 topics of the second season are ones you know, a fifth in the third, and most in the fourth. By then you heard them two or three seasons ago.
- **Where it is:** the words are in `src/meetup/talk/chats.js` (which explains how to write one), `chats-more.js`, `chats-folk.js` for the regulars, `chats-guests.js` for the visitors and `chats-play.js` for the games. The rules are in `src/meetup/talk/chatting.js` and what you see in `src/meetup/talk/chatview.js`. It has dice of its own, so talking never changes the rest of a season.
- **Overheard.** While you walk past, two visitors who stand together say something to each other, over their heads. One pair talks at a time. It never covers the map or the buttons, stops while you look at a table or the raffle is drawn, and isn't read to a screen reader.

A line has to fit its box in the narrow layout. `test/talk.test.mjs` checks the lengths, that nothing is there twice, and that what people say is so.

#### Dealing at the tables

![Somebody else's keyboard up close, with its owner and what it is made of](screenshots/keyboard.png)

Everybody at a meetup is a collector too. Up close, a cap says whether its owner would sell it, only swap it, or keep it. You can do three things with each person, on one evening:

| Deal | How often | Terms |
|---|---|---|
| **Buy** what they'd part with | As often as you like | Caps at 98% to 122% of their worth. Whoever has the lights asks a fifth more. Some sell the keyboard, the keycap set on it, the mat, a spare bag of switches or a case |
| **Sell** them something | One thing for each person | 78% to 90% of a cap's worth, or 102% to 112% if it is what they are looking for. A keyboard, a keycap set, a mat, switches or a case get 72% to 86%. They can't pay more than they have on them, which is $70 to $150 and $25 more each week |
| **Swap** | One swap for each person | A cap for a cap from the same size of run, and one of you adds cash to make it even. For something that isn't a cap they take anything, and the other way round |

- Everybody is looking for something, either a colour or a maker, and says so.
- Nobody sells the best cap on their keyboard.
- Cash changes hands at once. Until you have shown your board, so does everything else there and then (`strike()` in `src/season/season.js`). A cap lies with your spares, or in the place of the one you swapped for it, and is gone from their table. A key on their card takes you to your own table with it in your hand. Of anything else they have a second one with them, so theirs stays where it is. The Clout on the card is what a deal does for you tonight. They don't take back what you got from them.
- The prize for tonight may be in `S.cash` before anybody has told you, and it goes again if you change your board. So whatever costs money at a meetup asks `purseOf()` what you can spend.
- You can part with the keyboard you're using, as long as you have another one. When it goes, you move to whichever of yours does best with your caps, also after the convention. The end of a season counts the caps that you go home with (`capsAtHome()`).
- Once they have seen your board, you only shake on the rest: it changes hands when you go home, so what you sold stays on your board until then, and the Clout on the card is next week's.
- Everybody you deal with vouches for you from the next week on. A second deal with the same person adds no more.
- They deal at the convention as well.
- A set you bring home goes on your keyboard if you had none, and a mat or switches do the same. If you had one already, the game says which page of your board to open to use the new one.
- If a bag of switches doesn't fit the keyboard you use, the card says so next to the price.
- Selling a raffle win soon after you won it costs Rep here too.

`src/meetup/tables.js` has the rules and `src/meetup/dealing.js` the screens. What people sell comes from the season's seed and has dice of its own, so reloading doesn't change it, and neither does anything else in the season.

#### The raffle

Everybody gets one ticket for coming. It is free, as it usually is at real meetups, and there are no more to buy. On some evenings a [card with things to find](#something-to-do-that-evening) gets you one or two more. You start the draw when you like, before or after showing your board, and one number is called for each prize. A ticket wins once at most.

There are always at least three prizes, and one more for each size of venue:

| Size | Tickets other people have | Prizes |
| --- | --- | --- |
| 1 | 14 to 19 | $20, a /25 cap and a /10 |
| 2 | 24 to 31 | $25, a /25, a keycap set and a /10 |
| 3 | 34 to 42 | $35, a /25, a keycap set, a /10 and a /3 |
| 4 | 52 to 63 | $50, a /25, a keycap set, a /10, a /3 and a 1/1 |

- Cash is yours as soon as it is drawn. So are caps and sets, if you haven't shown your board yet: the raffle's card has a key that takes you to your own table with the cap in your hand. After that they come home with you when the week ends. If you leave before the draw, it goes on without you and you still get what you win.
- The numbers are settled by the season's seed, so reloading doesn't change them. The raffle has its own dice, so it never changes what else happens in a season.
- Every prize has a highest price, so that one lucky number doesn't make a season. You win about one prize a season.
- Tickets used to be for sale. In a season saved back then, a raffle that hasn't been drawn yet pays back what you spent and sets out new prizes.

`src/meetup/stands/raffle.js` has the rules and `src/meetup/stands/rafflestand.js` the table, the drum and the draw.

- `src/meetup/hall/venues.js` has the 36 floor plans, what people say at each and the season's route. `src/meetup/hall/hall-map.js` works out from a floor plan where people can stand and walk, and `outline()` there has the shape of the room.
- `src/meetup/meetup.js` works out from the save who is there, and `src/meetup/theirs.js` what they have.
- `src/gear/boards/realboards.js`, `src/gear/switches/switches.js` and `src/gear/mats/deskmats.js` are the real things people bring, and `src/gear/gearcards.js` has their cards. The longer lists have files of their own: `src/gear/boards/moreboards.js` puts the packs `src/gear/boards/realboards21.js` to `realboards70.js` together, `src/gear/mats/moremats.js`, `src/gear/mats/moremats2.js`, `src/gear/keysets/moresets.js` and `src/gear/keysets/moresets2.js` have most of the mats and keycap sets, `src/gear/switches/moreswitches.js` has the switches that only one kind of keyboard takes, `src/gear/mats/paintedmats.js` has 29 more mats with a picture on them, and `src/gear/switches/measured.js` has the 2,362 switches from ThereminGoat's force curves, a line each. `src/gear/boards/casework.js` works out a case and its underside. Where the facts came from is in `research_notes/Keyboards, switches and deskmats/`. A mat's own art is only used when it is free to use, and never as a photo: `tools/mats/` draws each one again by hand in the game's own dots. The others have a scene of our own on the same theme, from `tools/mats/ours/`, and their cards say so. `npm run mats` bakes both kinds into `assets/mats/`. See [the collection](#your-collection).
- `src/meetup/hall/hall.js` moves and draws the people, `src/meetup/hall/hall-boards.js` paints the keyboards onto the tables and `src/meetup/hall/hall-colours.js` has each place's colours. `src/meetup/hall/hall-life.js` draws what else moves there.
- `src/meetup/hall/hallscreen.js` is the page around it and `src/meetup/closeup.js` is the closer look.
- `tools/hall.mjs` bakes `assets/venues/*.bin`, `assets/folk.bin`, `assets/crowd.bin` and `assets/filmfolk.bin`. Run `npm run hall` after changing that file, a floor plan, or the solids and people in `tools/room.mjs`. `ONLY=coffee,folk` bakes only those.

With animation off, everything stands still and you get to a table at once. If the place can't be drawn, there is a list of its tables instead.

### The title screen and the menus

![The title screen](screenshots/title.png)

The game opens on its title screen every time. The name is cast in resin: each letter is an empty mould, and the week's colours are poured in and go on swirling. Clicking a letter pours it again in another week's colours.

A menu is a small keyboard, with a key for each thing you can do and a display that says what it does. The title screen has Continue, New game, Collection, How to play, Opening film, Options and Credits. The Menu key in the top bar, or Esc, pauses the season and offers the same collection, help and options, plus Start over and Title screen. Starting over asks first, unless nothing has happened yet.

- **How to play** is five short pages, and takes its numbers from the rules, so it can't fall out of date.
- **Options** are the volume, the music and its genre, animation and full screen. Turning animation off does the same as asking the computer for less motion. **Reset all progress** is there too. It asks first, then deletes the season and the collection. Your look and the options stay.
- Replaying a season gives the same makers and the same first week. Later weeks depend on what you do.
- **New game** begins from nothing, and so does Start over. You don't need either to go on, so both ask first.
- Saves still use the game's first name (`grail-season`), so older seasons load. `play.html?play` skips the title screen and the opening story, for testing.

Pressing a key twice quickly only counts twice if it is still the same key. Otherwise a double-click on "Go to the market" would land on "Go to the meetup", which takes its place. Holding Enter down counts as one press.

### Your collection

![The collection](screenshots/collection.png)

The collection is what all your seasons come to. It is a checklist of everything there is to find: 3,566 artisans, 675 keysets, 2,471 switches, 536 keyboards, 426 deskmats, 67 artisan cases and the 36 places where meetups are. It is saved apart from the season (`resin-lyfe-collection`), so nothing in a season can take anything off it.

Everything starts in the shadows, with only its shape and a clue, such as how big its maker is or what layout it has. There are three steps up from there, and each one lifts the shadow a little and tells you more:

| Step | How you get it | What it shows |
| --- | --- | --- |
| Seen online | It was on a site that you opened | Its name, and a dim picture without colour |
| Seen at a meetup | You leaned in over the table it was on | Its colours, and the facts about it |
| Owned | It has been yours, even if you sold it since | It is lit up |

Places have two steps, because nobody sells you one: **been there**, and **beat the target**, which is when your keyboard had the Clout they expected. The second is only noted once you have been told.

- Each step is noted by itself, with the season and week. Something you bought unseen can still be found at a meetup.
- **Artisans** are listed by maker, the ones you know first. A sculpt counts once, and its card counts the colorways you have found. 481 of them are not in Keycap Archivist, and their cards link to the page where we found them.
- **Switches** come in bags or inside a keyboard, and a listing names the ones in it. 347 don't take these keycaps, or only work in the keyboard they were made for, and aren't sold loose. 68 of those come inside a keyboard, and the switch tester is as far as the others go. The long lists open in groups: switches by brand, keyboards by size, and keysets and deskmats by who makes or sells them.
- **Everything else that you have seen can be turned** on its card: artisans, keysets, switches, keyboards and cases. Drag it, or use the arrow keys. Left alone, it rocks a little so that you can see it is solid. Keys on a keyboard go down with their sound, and so does a switch. Something you have only seen online turns as well, but stays dim. A keyboard has your own keycaps on it, and a keyset is on the same plain 75% board as on the keyset pages.
- **Zoom in** on the card shows it as large as the page allows, and you can turn it there in the same way. The wheel, two fingers, or the keys Closer and Further go up to three times nearer, to where you point. It is drawn again with more dots, so there is more to see and not just larger dots.
- `src/collection/turntables.js` makes all of these, and `src/ui/closer.js` does the going nearer. A switch is modelled in `src/render/solidswitch.js`, which has seven bodies: MX, low profile, Choc, Alps, dome, buckling spring and one plain old one for the rare vintage ones. A case is modelled in `src/render/solidcase.js` from the same `look` as its flat picture. How deep a case is isn't always known, so that is an estimate, and lids lie shut. Both are drawn by `src/render/facets.js`. A switch with a new kind of body, or a case with a new part in its `look`, needs that part there as well.
- **Deskmats** are always shown whole, in the list, on the card and in the shops. A mat with art on it can be pressed on its card, which shows it as large as the page allows. A phone shows it whole with a frame on it, and the piece in the frame large underneath. Drag either of them to look around.
- **The art on them** comes in three kinds. 62 real mats have old prints, paintings and photos on them that are free to use, and those are drawn again by hand in the game's own dots. The art on 343 others belongs to somebody, so each of those has a drawing that was made up for the game. It has the theme and the colours of the real mat, with another scene, and its card says so and tells you what is on the real one. The last 21 are plain in real life too. All of the drawings are code: `tools/mats/` has the first kind and `tools/mats/ours/` the second, `npm run mats` bakes them into `assets/mats/`, and it writes down what is on ours in `src/gear/mats/ourmats.js`. A new mat with art that is not free needs a drawing there. It must not look like the real one, and has no characters, logos or words of anybody's.
- **Cases** count where they are for sale. Deskworks has a page for the sold-out ones too, and that doesn't count. At a meetup it is the case somebody would part with.
- **Places** are listed from the smallest to the convention, which is in a different building every year, and each building counts. A season goes to eight, so nobody sees them all in one. The picture on the card of a place you have been to can be pressed to zoom in: it fills the stage, the wheel, two fingers or Closer and Further go nearer until every dot is easy to see, and dragging or the arrow keys look round. `node tools/views.mjs` makes their pictures from the baked rooms, with `assets/venues/near/` for the zoom, and has to be run again when a venue is added or changed.
- The keycaps your keyboard came with and Deskworks' own plain keyboards are not on it. Neither are the few sculpts that can never turn up.
- What has moved up since you last looked is marked as new, and shown first.
- **Your seasons** are added up beside the list, or behind the Stats key on a phone: how many you played, how many conventions and meetups you had enough Clout for, the most Clout your board had at one, raffles won, and your most valuable cap. A season counts from when you open the bag, and a verdict once you have been told. Playing the same season again is another one. Seasons from before this was kept only count as played, with the last week in which they found something.
- It gives you no Clout, money or odds. It is only there to fill and to look at.

The rules are in `src/collection/collection.js`, and the screen is in `src/collection/collectionscreen.js`.

### The opening film

Every time the game is opened, an 86-second film plays before the title: caps are cast, posted and wanted by thousands, you lose nine raffles in a row, win one, seat it on Esc, take it to a meetup, and then see the next one. It ends as the title is poured. It is on the title menu as well. Any key starts it, because browsers need a key press before they allow sound, and Esc or Skip ends it. It does not start by itself with animation off, or with `?play`.

- `src/story/film-shots.js` has the 15 shots. There are no captions: the pictures, and the words in them, tell the story. Each shot is a function of time, in beats of a 96 bpm score, so any moment can be drawn by itself. `src/story/film.js` is the camera and the player. The picture is wide, or tall in an upright window. A phone on its side gets the wide one, although the game itself uses its tall stage there. Check both after changing a shot.
- About forty caps are in it, listed under `CAPS` in `tools/film.mjs`, and only two come back. The one everybody wants is also the first one you lose, and the one you win goes from the parcel to your board to the meetup. A test checks this.
- `src/story/film-score.js` is the score, played by the band in `src/sound/band.js`. The drums are the game's own keyboard. It is recorded a few bars ahead while the film plays, so there are no sound files.
- `npm run film` bakes the six sets and the caps into `assets/film.bin`, from the same sculpts, key shapes and legends as the game. Bake again after changing a sculpt that is in the film. The room, the player and the cat come from `assets/room.bin`, `assets/you.bin` and `assets/life.bin`. The crowd is `assets/filmfolk.bin`, from `ONLY=filmfolk npm run hall`: the people of `assets/crowd.bin`, but standing and down to their shoes, because in the film no keyboard hides their legs. Bake again after changing the OEM key shapes in `src/gear/keysets/keysets.js` too.
- Nothing remembers that the film was seen, so it is there on every load. Scripts that need the title screen press Esc first, and `play.html?play` goes past both.

**What they say about your board.** When you show it, the people from the hall come over, and strangers with them, and they talk about what is on it.

- **While it is scored:** three or four of them say something quick as a part of the score lights up, about that part: the keyset, a cap on WASD, Esc. The key that they mean has a light on it. Those parts take a second longer, and a click still skips all of it.
- **Afterwards** they go on for as long as you stay, up to 13 more, sometimes two or three people in turn.
- **What they notice:** `sights()` in `src/meetup/talk/onlookers.js` lists what is so tonight, about 115 things: the cap on Esc, editions, what a cap is worth, what it is (a cat, a skull, a robot, by its name), two that go together, colours, makers, full zones, the set and what it was named after, its height, the mat and what is on it, the switches and how they sound, the keyboard and what is special about it, the case, the place, and what has changed since the last meetups (`S.shown` has four of those).
- **Who says it:** the regulars and the visitors have lines of their own, by what they care about. Tina finds the bump, and Barbara only looks at the space bar.
- **Fresh:** about a thousand lines in `src/meetup/talk/onlookers-words.js`, and the browser keeps which ones have been said, over all seasons. New ones come first. Lines with a set, a mat or a keyboard in them count as new for each one.
- Nobody is unkind, least of all when you had less Clout than they hoped for.

### Voices

Everybody with words in a speech bubble also says them, in gibberish: at the tables, at the raffle and the casting bench, overheard across the room, and in both stories. Each syllable of the text becomes a short, soft hum with its own vowel and a small hop in it, and a line hops about on five notes that sound well together. Everybody is high (235 to 470 Hz) with a small mouth, because it should sound cute. Questions go up at the end, full stops go down, capitals are louder, and a long line stops after 2.4 seconds, because reading it is quicker.

- `src/sound/voices.js` makes the sound, and nothing is recorded. A voice comes from somebody's name, so the people you know sound the same everywhere.
- The volume of the sound is also theirs. The little bubbles with only a picture in them stay silent, because there are a dozen at a time.
- A new speech bubble calls `speak(text, who)`. `sampleVoice()` renders one to measure: about -36 dBA for a whole line, a little under the music. Measure it the way an ear hears it (dBA), because a high voice sounds louder than a low one with the same level.

### From one scene to the next

You never cut from one scene to another. Something that belongs to where you are going covers the old scene, the page is drawn again behind it, and then it opens. It is drawn in the big pixels of the desk mat and in the colours of the week, by `src/ui/between.js`:

| Where to | What you see |
|---|---|
| A new week | Its desk mat is rolled out over the old one, and the card with the week lies on that same mat |
| Drops | Resin runs down the screen and off it again |
| Mail | The flaps of a box fold shut, tape goes over them, and it is cut open |
| Market | Posts slide past from both sides |
| Meetup | You step back out of your room and its doors fall shut, on the front of the place you are going to. Both keys on them, MEET and UP, go down, light comes out, and you walk in between them |
| Your board in front of everybody | The camera goes in on your keyboard, and it comes through big, from the middle |
| The opening film | The lights go down |
| Out of the title screen and back to it | Keycaps go on one after another, with "Week 3" or "Resin Lyfe" in the middle, and come off again |
| The recap, and from the meetup to your room in the opening story | A hole in the shape of a keycap gets smaller |
| The next scene of a story, and your own table at a meetup | The picture goes dark a dot at a time |

- One takes a little over a second, and going to your own table and back only half of one. You go from one to the next all evening, so none of them dawdles.
- The way into a meetup takes longer, 1.7 seconds, because you only go there once a week. Every venue has a front of its own in `src/meetup/hall/entrance.js`: what it is built of, how its doors are made and what colour they are. The colours come from `hall-colours.js` and the light from the hour it is there, so it looks the same from outside as inside. Its name is over the door and people walk past behind the glass. Its music is on already when you get there, muffled, and it clears up as the doors open. Then the hall comes a little closer, and you walk in at its door. A new venue needs a line in `FRONTS`, and `test/between.test.mjs` says so if it is missing.
- They come from the other side every second week, and what is random about them, such as the drips and the posts, is different every week.
- What moves on the new scene waits until it can be seen, so cards land and words are typed after the cover has gone. It stays shut a little longer if the picture of a meetup is still coming.
- You can't press anything on a scene that is going. As soon as the cover opens you can, except in the two stories, where the key comes later: see "How it begins". Their covers are slower as well.
- The music dies away with the old scene, in 0.8 seconds, and the new tune comes up out of the silence in 1.8 (0.5 and 1 on the way into a meetup). The new one is recorded while the old one goes. If both scenes have the same tune, it just goes on, as from the card with the week to the drops. Another genre comes in the same way, but faster.
- The last night is the exception: see "How the story ends". There the lights go down slowly.
- With animation turned off there is only a cut, and the music still fades.
- A new phase or place needs a cover in `WAYS` in `src/play.js`, and a scene is only ever changed with `go()`. `test/between.test.mjs` checks that a cover hides every dot, and that it moves without a jump.

### The music

There is a tune for the title, the opening story, each of the four steps of a week, the recap of a season, and the closing story. There are six genres to hear them in, each with its own eight tunes. The game starts with lo-fi:

| Tune | Where | How it sounds |
|---|---|---|
| Resin Lyfe | Title screen | The film's music box, slowly |
| Blind bag | Opening story, once you are home | Quiet, with a clock ticking |
| One more raffle | Drops | A lazy beat, late in the evening |
| Sunday post | Mail | Light and plucked |
| What's your best price | Market | A bossa nova |
| Show and tell | Meetup | Upbeat, with four kicks to the bar |
| The convention | The recap after a season | The parade from the film |
| Same table next year | The closing story, after the first season | A slow piano |

They are in F and D minor, and the film's tune comes back in most of them. Every week is moved to another key, so the same four tunes don't sound the same for eight weeks.

The other genres have tunes of their own for the same screens. The one for the title is always the film's tune, played their way:

| Genre | Title screen | How it sounds |
|---|---|---|
| Jazz | Live at the Blue Switch | A piano trio with a walking bass, a clarinet and vibes |
| City pop | Plastic Lyfe | Slap bass, bright electric piano, brass and a clap |
| Synthwave | Cast in neon | Arpeggios, a bass in sixteenths and a gated snare |
| Drum and bass | Fast cure | Broken drums at 170 beats a minute under slow chords |
| Chiptune | Press any key | Two pulses, a triangle and noise, without any echo |

The note in the top bar opens the **Music** menu, where you pick a genre and set how loud it is. It is under Options as well, for the title screen. **M** plays the next genre from anywhere, and says which one it is. The player nods along when you change it. The choice is kept in localStorage as `resin-lyfe-genre`, and a reset leaves it alone.

- `src/sound/genres.js` lists the genres, `src/sound/tunes.js` has the lo-fi notes and `src/tunes-*.js` the others, `src/sound/band.js` has the instruments, and `src/sound/music.js` decides what to play. A new genre needs a file with all eight tunes and a line in `genres.js`. The `id` there is saved, so it can't change. There are no sound files: a tune is recorded in memory, two bars at a time, and then goes round.
- The music has its own volume, under the main one. It starts at 3 of 5, so that a key you press is always louder than it.
- It goes quiet while your board is judged, and comes back with the verdict, whatever that is. It stops for the film, and while the tab is hidden.
- After changing an instrument, compare its loudness with the others. The first bass was 17 dB louder than everything else, and small speakers hide that. The tunes of a screen are about as loud in every genre, which is what their `gain` is for.

### How it begins

A new game opens with a short story in nine scenes, told by `src/story/opening.js`. Nobody looks at your keyboard twice, you see what they look at instead, and you go home with two of your own. It gives the two caps you start with a reason to be there, and gives you a reason to want more:

1. **Saturday, 8 pm.** You walk in at the first venue on the season's tour, and every table but yours has something on it.
2. **Your table.** Everyone comes over. "Oh, a Keychron!" They've all had one, so then almost all of them leave.
3. **The next table.** This is what they went to see: one artisan, on Esc. It is always on a 75% without a screen or lights above the keys, because you only see the corner. It is the season's most wanted sculpt.
4. **The raffle.** They call your number, a digit at a time, and you win a blind bag.
5. **Home, 10 pm.** The bag rattles.
6. **It's one of those.** You tear the bag open, and the first cap goes on the shelf.
7. **And another one.** So does the second.
8. **You only meant to look up one thing.** Pages open by themselves until it is 4:02 am: what they are, what they're worth, how many there are, and how to buy one.
9. **Sunday, 9 am.** You have a list of the six sculpts on sale this season, $170 and eight weeks. The one from the meetup is at the top, with a ring round it.

- `src/meetup/firstmeetup.js` works out the evening from the season's seed: the venue, the other tables, whose keyboard has the crowd, and your ticket. It changes nothing in the season. The keycap set round the cap is one it stands out from.
- The venue, the crowd and the raffle drum are the ones the weekly meetups use, so the story shows you how those go before you play one.
- The meetup has the meetup's tune. The quiet one with the clock starts when you get home.
- It takes its time. The words come one at a time, with a pause after every sentence. The key to the next scene comes up together with the last word on this one, whether it's told or somebody says it. Until then neither a click nor Enter does anything.
- `src/story/pace.js` has the pace of both stories. `TEMPO` there makes all of it faster or slower at once, and nothing gets out of step. The other times are what they would be at a tempo of 1. A scene in `src/story/opening.js` or `src/story/closing.js` says when its words begin (`hold`). What `styles/opening.css` moves on it has to stop before the last of them, which `test/pace.test.mjs` checks. With animation turned off everything is there at once, and so is the key.
- The caps are the ones the season deals you, so what comes out of the bag is what is on your shelf and your board. Until it is open (`S.bag`), the title screen keeps the shelf empty.
- Skip, or Esc, goes straight to week 1. If you close the game halfway, Continue starts the story again.
- Replaying a season skips it, since you have already seen what is in that bag.

### How the story ends

After the first convention there is a second story, in eight scenes, told by `src/story/closing.js`. It is the opening seen from the other side of the table, and it sends the player off with something to look forward to, and it says what the game is about: meeting people and having fun, and not Clout, or even keycaps. Then the recap comes, and the game goes on.

1. **Saturday, 10 pm.** They turn the lights off, a row at a time. "Your board had 716 Clout tonight. By Tuesday nobody will remember the number, and that includes you."
2. **Your table.** Three people you know come to say goodbye. One of them remembers where you met.
3. **By the door.** It is somebody's first meetup. They have a Keychron, and everybody has said something nice and moved on. You sit down.
4. **One blind bag.** You had a spare one on you. It costs them nothing, but they have to come back next time.
5. **Noodles, 11:40 pm.** Nine of you at a table for six, with the keyboards next to the bowls, and nobody says the word Clout.
6. **2:11 am.** In the opening you were still up at this hour, looking up keycaps. Now the new one is. The bag is open, there is a cap where their Esc key was, and they want to know if there are more.
7. **Sunday, 9 am.** In week 1 there was a list of six keycaps on your desk, with a ring round one. Now there is a list of six people, with a ring round the new one. "When somebody asks you what the best part was, you find that you're telling them about people."
8. **Saturday, 8 pm.** The same words that the opening begins with. You come in at the door of the first place of the next season, with your keyboard on the table this time, and somebody asks if anybody is sitting there. "Pull out a chair. The best part hasn't happened yet."

- It plays once in a game, whether your board had enough Clout or not. The recap has a key to see it again. Skip, or Esc, goes straight there, and if you close the game halfway it starts again.
- `src/story/lastnight.js` works out who is there, from the season's seed and the people you know (`S.met`: when, where and how often you met). If you know fewer than five, the rest are regulars from the forum. A save from before the game kept that has their names, but not the places.
- The lights go down slowly before it and come up slowly after it (`slowly()` in `src/play.js`), and one scene fades into the next. With animation turned off there is only a cut.
- It is told a little more slowly than the opening.
- The page itself also begins in that dark, with five keys that somebody is typing on (`#boot` in `play.html`), until `src/play.js` has drawn the first screen. Nothing else may show before that: without the code there are no colours and no keycaps, so any words on the page would lie about on white. If the code doesn't come, it says so.
- `src/story/story.js` tells both stories: the scenes, the keys, the words that come one at a time, and the crowd and the halls behind them. A new story is a list of scenes for it.
- `play.html?closing` plays it by itself, and `play.html?opening` the other one, with a made-up game (`src/story/preview.js`). Nothing about it is saved, and your own game isn't touched. Add `&seed=5` for other people, places and keycaps.

---

## 7. Real makers

**Decision (2026-12-24): the game uses real makers, sculpts and colorway names.**

How that's handled:

- **Interpretation, not copying.** Sculpts are modelled by eye in code. No archive photos ship with the game. Since v0.4 the game does carry the archive's names and run sizes, and for the modelled sculpts also colours read from its photos.
- **Credit everywhere.** Every cap names its maker and links to their archive page. Rolled colorways are labelled as never released.
- **Real places, invented people.** r/mechmarket and the MechMarket Discord are named, but nobody from them is, and no real post is quoted.
- **Real makers are never the villain.** Rivals, scams, clones and drama use fictional people. Bans and sale rules are generic game rules, not claims about how a named maker behaves.

**Permission, still to do:** the game has been public on GitHub since 26 December 2026, and none of this has been asked yet. Get each maker's permission, and ask the moderators of r/mechmarket and of the Discord about using their names. Sculpts are their artwork and names are their brands, and the archive's database shows no licence, so ask the Keycap Archivist team as well, because `data/` is made from it. Sculpts are separate entries in the code, so any maker who says no can be removed on their own. (Not legal advice.)

Some real colorways also reference other companies' characters, such as Shrek (HP), Eva 01, Zero Two Pink and Nekobasu. A maker can't clear those for you, so they should be swapped out.

---

## 8. Competition

Checked on Steam, 2026-12-24.

| Game | What it is | Overlap |
|---|---|---|
| [Func Key](https://store.steampowered.com/app/4268590/Func_Key/) | Word-spelling roguelike deckbuilder. Released Nov 2026, Very Positive (156 reviews) | Keyboard as build, keycaps buff their neighbours |
| [Keycap Rogue](https://store.steampowered.com/app/3844050/Keycap_Rogue/) | Typing side-scroller with pixel graphics. Due Dec 29, 2026 | Name, look, collecting keycaps |
| [KIKICAPS](https://store.steampowered.com/app/2514910/) | Action roguelike, in early access | Theme only |
| [KEYKRUNCHER](https://store.steampowered.com/app/4887630/KEYKRUNCHER/) | Horror comedy with a keycap gumball machine | Random keycap pulls |

**Our space:** none of these are about artisan collecting, raffles or rival collectors. So:

- No typing or word mechanics.
- Don't choose keyboards as classes, since Func Key owns that. Choose a **collector type** instead: Newcomer (more Cash), Lurker (more Time), Regular (more Rep), Flipper (sells high, bleeds Rep).
- Avoid "Keycap" and "Rogue" in the title.

**Age rating:** Balatro was rated PEGI 18 for gambling imagery, then cut to 12 on appeal because of its fantastical elements. PEGI still gives an automatic 18 for teaching or glamorising simulated gambling. [5] Raffles for in-game money are further from casino play than poker, but the betting in flex-offs should be checked early. No real-money pulls, ever.

---

## 9. Build order

Each step answers one question. Stop and rethink if the answer is no.

1. **Cap generator gallery.** Built, at `tray.html`. *Do you want to own these?*
2. **Raffle loop.** Built, at `play.html`, which the front page opens. *Does over-entering feel tempting and dangerous?* The numbers say yes (below). Whether it feels that way needs people to play it.
3. **One flex-off** against one rival. *Is there a real choice at every reveal?*
4. **Join them into seasons that go on.** Built, without the rivals. *Do you want to come back next season?*

### What the bots found

**Since seasons go on (25 December 2026).** Nobody can lose, so these numbers are no measure of how hard the game is. They show whether there is still something to work towards later: how often a board has as much Clout as people hope for at the convention, and how much that is. 24 games of 6 seasons each, so give or take 10 points:

| Season | Hoped for | First-timer | Their Clout, the middle one | Bot that takes a 20% risk | Its Clout, the middle one |
|---|---|---|---|---|---|
| 1 | 610 | 42% | 570 | 54% | 673 |
| 2 | 865 | 58% | 882 | 100% | 1068 |
| 3 | 1055 | 71% | 1108 | 96% | 1329 |
| 4 | 1220 | 71% | 1376 | 92% | 1397 |
| 5 | 1365 | 83% | 1485 | 92% | 1597 |
| 6 | 1495 | 75% | 1597 | 83% | 1749 |

At the smaller meetups they have enough more often: a first-timer at 5 or 6 of the 8 meetups in season 1, and at 7 or 8 in the later ones. With the same makers and prices every season their Clout stopped growing after the third, which is why both get better.

`npm run playtest 24 newcomer 6` measures that: how many games, which bots, and how many seasons.

**From here on, the numbers are from when a season could be lost.** "Finished" means that a season had enough Clout at the convention, and hadn't run out of lives before it.

`npm run playtest` plays hundreds of seasons with bots that differ in how much risk of an unpayable bill they accept each week. These bots also use flash sales, boxes, group buys, trade offers and keycap sets. 300 seasons each, so each result can be off by about 5 points:

| Risk accepted | Seasons finished | Invoices walked away from |
|---|---|---|
| 0% | 60% | 0 |
| 10% | 84% | 0.08 per season |
| 20% | 84% | 0.25 |
| 30% | 82% | 0.36 |
| 45% | 83% | 0.74 |
| Enter everything | 27% | 2.38 |

A simpler bot that accepts 20% finishes 80%. Selling every spare cap right away makes no difference to that (80%), so flipping is not an exploit.

Trading, keyboards and cases, added to the bot that accepts 20%:

| What it adds | Seasons finished |
|---|---|
| Nothing | 84% |
| r/mechmarket and the Discord | 89% |
| Keyboards, buying whichever suits its caps | 79% |
| A case | 84% |
| All of them | 84% |
| One small or large keyboard, bought as soon as it can | 53% to 79%, depending on which |

Real keyboards, mats and dealing at meetups came later. They are measured with bots that play more like people (300 seasons each):

| Bot | Finished |
|---|---|
| Skilled, accepts 20% | 83% |
| The same, and buys gear for its desk | 86% |
| The same, and deals at the tables (120 seasons) | 88% |
| First-timer | 44% |
| First-timer who buys gear | 33% |
| First-timer who deals at the tables | 59% |
| First-timer who does both | 47% |
| Only gear and deals, no raffles (120 seasons) | 22% |
| Only vouches (120 seasons) | 3% |

Then switches went on sale and began to add Clout. The same bots, before and after, on the same day (300 seasons each):

| Bot | Without switches | With them |
|---|---|---|
| Skilled, and buys gear for its desk | 83% | 79% |
| Skilled, and deals at the tables | 88% | 87% |
| First-timer, who buys none | 42% | 42% |
| First-timer who buys gear | 30% | 28% |
| First-timer who deals at the tables | 60% | 61% |
| First-timer who does both | 44% | 41% |
| Only gear and deals, no raffles | 27% | 26% |

Each of those is closer than two runs of the same bot can be, so the targets stayed as they were.

Then the big keys began to take artisans, a cap had to fit its key, and makers sold sizes. Before and after, on the same day:

| Bot | Every cap on every key | Caps that have to fit |
|---|---|---|
| First-timer (700 seasons) | 44% | 43% |
| Skilled, accepts 20% (150 seasons) | 83% | 88% |
| Skilled, and trades (150 seasons) | 86% | 91% |
| Skilled, uses everything (150 seasons) | 89% | 93% |

A good player gains a little from the extra keys and a first-timer nothing, so the targets stayed as they were again.

Then keycap sets joined the deals at the tables, and posts and offers took anything you own. The same bots, before and after, on the same day (300 seasons each):

| Bot | Before | After |
|---|---|---|
| Skilled, and buys gear for its desk | 83% | 83% |
| Skilled, and deals at the tables | 85% | 85% |
| Skilled, uses everything | 92% | 91% |
| First-timer | 38% | 38% |
| First-timer who deals at the tables | 51% | 51% |
| First-timer who does both | 44% | 44% |
| Only gear and deals, no raffles | 20% | 21% |
| Lives off reselling: buys all gear and sets below their worth, and posts the dearest (120 seasons) | - | 5% |

Most of these bots have a set before they meet anybody who sells one, so for them little changes. They don't post or offer gear, apart from the last one. The targets stayed as they were.

The two places with a rule of their own came next (800 to 1,000 seasons each, so give or take 2 points). Bots that take no notice of them finish exactly as often as before. "Uses the places" casts a cap at The Pour House and buys switches in time for Studio B, when they are worth the price:

| Bot | Before | After | Uses the places |
|---|---|---|---|
| First-timer | 41% | 41% | 46% |
| First-timer who deals at the tables | 57% | 57% | - |
| First-timer who does both | 42% | 42% | - |
| Skilled, accepts 20% | 87% | 87% | 88% |
| Skilled, and buys gear for its desk | 82% | - | 84% |
| Never enters a raffle, and lives off the places | - | - | 1% |

The places are worth a small detour and not a plan of their own, so the targets stayed as they were.

Then the lists grew to 230 keyboards, 2,446 switches, 262 keycap sets and 261 deskmats, and you began to start on a Keychron K2 V2. The same bots, before and after, on the same day (300 seasons each, and 600 for the first two):

| Bot | Before | After |
|---|---|---|
| First-timer | 42% | 43% |
| First-timer who deals at the tables | 58% | 52% |
| First-timer who buys gear | 30% | 43% |
| First-timer who does both | 45% | 60% |
| Skilled, and deals at the tables | 87% | 84% |
| Only gear and deals, no raffles | 22% | 23% |

Buying gear early used to lose a first-timer more seasons than it won. With so many more keyboards, Deskworks nearly always has one for less than $140, and that is worth its money. First-timers still finish about half their seasons, and raffles are still what a season is won with, so the targets stayed as they were. The Keychron has an artisan place on F1 to F3 and not on F4, as other 75% keyboards do. With four in that row a set there is harder to complete, and first-timers finished 33%.

The 24 deskmats with pictures that came after that, 285 in all, changed nothing you can measure (300 seasons each): a first-timer finishes 43%, one who buys gear 45%, one who does both 61%, and a skilled one who deals at the tables 86%.

The next 65 deskmats, 350 in all, changed nothing either, though 46 of them were made for a keycap set and count twice under it. On the same 300 seasons, without and with them: a first-timer finishes 39% and 38%, and one who buys gear 39% and 40%. With them, a skilled one who deals at the tables finishes 88%.

Then came the price check thread and the interest checks (400 seasons each). Bots that leave the forum alone finish exactly as often as before. "On the forum" fills in every form, and asks for prices before it posts:

| Bot | Before | After | On the forum |
|---|---|---|---|
| First-timer | 42% | 42% | 41% |
| Skilled, accepts 20% | 84% | 84% | 86% |
| Skilled, and trades | 90% | 90% | 89% |
| Never enters a raffle, and lives off the forum and buying cheap | - | - | 2% |

They change what a week is about and not how hard it is, so the targets stayed as they were.

Then the lists grew again, to 536 keyboards, 676 keycap sets, 426 deskmats and 2,471 switches. That changed nothing you can measure (200 seasons each, without and with them, so a few points are chance):

| Bot | Before | After |
|---|---|---|
| First-timer | 40% | 40% |
| First-timer who buys gear | 40% | 41% |
| First-timer who deals at the tables | 51% | 51% |
| First-timer who does both | 52% | 52% |
| First-timer on the forum | 38% | 41% |
| Skilled | 87% | 84% |
| Skilled, and deals at the tables | 86% | 87% |
| Skilled, and does everything | 94% | 97% |

The new keyboards sell for what the old ones did, and the old and rare ones among them never come to Deskworks, so the targets stayed as they were.

Then every key began to take a cap, for 20% of its Presence outside the zones. The same seasons before and after (400 each):

| Bot | Before | After |
|---|---|---|
| First-timer | 42% | 42% |
| First-timer who deals at the tables | 51% | 52% |
| First-timer who buys gear | 42% | 42% |
| Skilled, accepts 20% | 84% | 85% |
| Skilled, with a case | 84% | 85% |
| Never leaves a 60% keyboard | 60% | 63% |
| Never leaves a TKL | 78% | 78% |

First-timers rarely have more caps than the zones hold, so they notice nothing. The targets stayed. In an earlier run of 200 seasons, 50% and 100% changed little for first-timers either, but took a bot on a 60% keyboard from 68% to 74% and 80%, and most cases would have added nothing.

Then every maker got a turn each week and brought up to three sculpts. Before that each of the six had one, so a season dealt the same six over and over, and a meetup had 7 different sculpts on a hundred caps. Now a season has about 19, no sculpt is in one week's raffles twice, and the people at a meetup hardly ever have the same one. With fewer alike, sets are harder to complete, and with the old targets a first-timer finished 23% instead of 40%. So the last three targets came down. On 240 seasons that they weren't chosen with:

| Bot | Before | After, with the new targets |
|---|---|---|
| First-timer | 47% | 45% |
| First-timer who deals at the tables | 58% | 55% |
| Skilled, accepts 20% | 82% | 85% |
| Never enters a raffle | 2% | 11% |

Of 60 seasons of the skilled one, 52 were won, and 11 of those could have stopped after week 5. Before it was 6 of 49.

So dealing with people helps a first-timer most. While there were only 50 real keyboards, one bought early cost more seasons than it won, because the cash was missing for caps. Making them stronger didn't change that, so they stayed as they were. Cheaper ones did. A win is no safer early than before: 25% of the winners could have stopped after week 5. The targets didn't change either.

The weekly targets are 25, 65, 110, 170, 240, 315, 430 and 610. The last three were 330, 470 and 710 until makers brought more than one sculpt. All of them came down when everything you buy began to come by post, because a weak board can't be patched on the night of the meetup any more. With the targets before that (40, 80, 130, 195, 270, 365, 510 and 760), a first-timer's bot that buys no keycap set lost a life in week 1 every time, and finished 19% of its seasons.

Two starting caps score 19 as they are dealt and 29 once they are arranged, so week 1 asks you to arrange your board and nothing more. The figure for a case says little: these bots put every cap they have on the board, so they hardly ever have a spare one to put in a case, and don't buy one. What a case is worth is worked out instead: with four middling spares the best one for sale adds about 28 Clout for up to $30, 34 for up to $60 and 39 for up to $150. Changing keyboards often costs the bot more than it gains.

When swaps and trade offers began to come by post as well, the targets stayed as they were: first-timers don't swap, and finish as often as before. The numbers here are from after that change.

**A season stays open to the end.** With the convention as one more meetup, a season could be finished without passing it, and about half the seasons a first-timer's bot finished were. A strong player's win was also safe early: after week 5, 78% of its winners could have stopped spending. Now it is 19%. In trials with bots that play more like people (200 seasons each, so give or take 7 points), one that enters a few cheap raffles, buys the odd cap and one keycap set finishes 48%, and 36% without the set. One that buys whatever adds most Clout per dollar finishes about 85%.

The raffle at the meetups is a small help. With one free ticket and at least three prizes, bots win about one prize a season, up from 0.6 when the smaller venues had fewer prizes. Those extra prizes took the skilled bot that accepts 20% from 68% to 71% (400 seasons each, before raffle wins came by mail). One that lives off the meetup raffle alone never finishes.

**Raffles are worth entering.** The good bot with trading finishes 89% with raffles and 19% without them. Without trading either, it finishes 2%, and one that only buys low and sells high finishes 8%. Even one that never enters a raffle and buys whatever adds most Clout per dollar finishes about 25%. When wins came a week later but had no extra Presence, skipping raffles was as good as entering them (86% both ways). Asking 20% to 40% more on r/mechmarket and the Discord hardly changed that (90% and 85%, 60 seasons each), and neither did better raffle odds. Extra Presence for a win did (57% without raffles), and dearer rare caps and a convention that has to be passed did the rest.

Keycap sets help, but can't replace caps either:

| How the bot treats keycap sets | Seasons finished |
|---|---|
| Buys them when they are worth it | 80% |
| Ignores them | 65% |
| Buys them before caps | 22% |
| Buys only sets, never caps from raffles | 0% |
| Skilled bot, with sets | 84% |
| Skilled bot, without | 76% |

**Still simple:** the weekly meetups are places to walk round, but the result only compares your Clout with what people hope for. A friendly flex-off (step 3) could give it more, if the game wants one at all. Technique bonuses and sculpt abilities are not in yet either.

Stack so far: plain JavaScript modules in the browser with no dependencies. Can be wrapped for Steam later.

The files were sorted into folders on 26 December 2026, and kept their names. The [README](../README.md#where-things-are) says what is in each folder. Only the pages are in the top folder. `src/assets.js` has to stay directly in `src`, because the packed game keeps its code one folder deep as well.

| Command | What it does |
|---|---|
| `npm run dev` | Serves the game on http://localhost:5210 as it is in the folder, with nothing to build |
| `npm test` | Runs every test in `test/` |
| `npm run bundle` | Packs the game for players into `dist`, which can go on any web host as it is. It opens in about half the time. Run it again after a change, and never edit anything in `dist` |
| `npm run playtest` | Plays seasons with bots, see [above](#what-the-bots-found) |
| `npm run room`, `life`, `hall`, `film`, `mats`, `views` | Bake the pictures again. The sections about them say when |

The browser keeps finished cap shapes between visits (`src/render/saved.js`), in a database apart from the season. If anything goes wrong there, they are worked out again.

**Cut from the first version:** sound tuning, multiplayer, commissions, puzzles.

---

## 10. Open questions

1. Does a cozy game need the flex-off at all?
2. Tone: affectionate satire (assumed here), or played straight?
3. Is this for Steam, for the keyboard community, or for yourself?

---

## Sources

1. [Artisan Collector: Retail Sales](https://artisancollector.com/guides/collecting-artisans-retail/)
2. [Artisan Collector: The Three Artisan Collector Resources](https://artisancollector.com/guides/3-artisan-collecting-resources/)
3. [Artisan Collector: What are Artisan Keycaps?](https://artisancollector.com/guides/what-are-artisan-keycaps/)
4. [Switchyard: Artisan Keycaps Guide](https://switchyard.club/learn/artisan-guide)
5. [PC Gamer: Balatro escapes its 18 rating](https://www.pcgamer.com/games/card-games/balatro-finally-escapes-its-silly-18-age-rating-pegi-promises-a-more-granular-set-of-classification-criteria-for-gambling-themed-games-in-the-future) (read as a search summary, not the full article)

Prices, demand and market events: `reports/Artisan keycap prices and demand.md` lists its own sources and marks the ones that could not be opened. `reports/Keycap sets, demand and rarity.md` does the same for keycap sets.

Also used: [Keycap Archivist](https://keycap-archivist.com/) and its [database repo](https://github.com/keycap-archivist/database), and Artisan Collector's [history timeline](https://artisancollector.com/artisan-keycap-history/). The hobby guides date from 2020, so sale norms may have shifted.
