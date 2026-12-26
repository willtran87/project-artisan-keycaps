// Cases for the artisans that are not on your keyboard. A case comes along to the
// meetup, so what is in it adds a little Clout, and it keeps caps from getting scuffed.
//
// The cases are real, and so are their places, what each cost new and how well it sold.
// "research_notes/Artisan cases/README.md" says where each fact is from. How much Clout a case
// adds is made up, and so is what people ask for a used one where we found no real price.
//
// Deskworks          the ones that are still made, or were made in numbers, new. They always come
// r/mechmarket       used ones, and most of them you can't get any other way. A new seller may never ship
// MechMarket Discord used ones for a bit more. You can haggle, and everybody ships
// a meetup           now and then somebody has one with them, to sell or to swap. See tables.js
//
// Nobody has to pack it: it always holds your best spare caps. No DOM in here.

import { dice, hash } from '../season/chance.js';
import { MM, isNew } from '../season/mechmarket.js';
import { isShow } from '../season/express.js';

export const CASE_RULES = {
  scuff: 0.04,           // what a loose cap loses of its worth each week
  back: 0.5,             // what Deskworks gives you for your old case when a new one comes, as a share of its price
  posts: 0.7,            // how often somebody has one on r/mechmarket in a week
  chat: 0.6,             // and in the Discord
  rare: 0.8,             // how often it is one that is sold out everywhere else
};

/**
 * `share` is how much of a cap's Presence still counts when it is shown in the case: the better you can
 * see them, the more. `used` is what one goes for second-hand, next to its price. `stock` ones are still
 * sold new. `cols` is how the places lie, and the rest of `look` is for caseart.js. Where a grid has a
 * badge or a screw instead of a place, its number is in `gap`, counted from the top left.
 */
export const CASES = {
  evil: { name: 'Evil Artisan Acrylic Box', price: 30, places: 35, share: 0.25, used: 0.6, stock: true, about: 'Clear acrylic, and a lot of places for the money.', demand: 'Drop sold 2,083 of them', look: { shell: '#a9c7d1', bed: '#e4eef0', cols: 7, clear: true } },
  keebmonkey: { name: 'KeebMonkey Acrylic Case', price: 32, places: 15, share: 0.3, used: 0.65, stock: true, about: 'Acrylic, on a stand that tips it 17 degrees towards you.', demand: 'Drop, June 2022', look: { shell: '#8fb3c4', bed: '#d3e2e8', cols: 5, clear: true, stand: true } },
  collector: { name: 'KBDfans Artisan Collector', price: 35, places: 15, share: 0.35, used: 0.65, stock: true, about: 'An open tray with a steel bar in it for weight.', demand: 'KBDfans, 2025', look: { shell: '#4c5159', bed: '#3b3f47', cols: 5, bar: '#b9c0c6' } },
  bliss: { name: 'KBDfans Bliss Artisan Tray', price: 69, places: 24, share: 0.5, used: 0.75, stock: true, about: 'Two kilos of aluminium under tempered glass.', demand: 'KBDfans, 2025', look: { shell: '#c3c7cb', bed: '#4d5159', cols: 8, glass: true } },
  zomowood: { name: 'ZOMO Wood Collector Box', price: 30, places: 18, share: 0.35, used: 0.9, about: 'Walnut with a window. Buyers said the lid sits a little proud.', demand: '44 sold in 2018, and 248 people asked for more', look: { shell: '#96603a', bed: '#54423a', cols: 6, wood: true, glass: true } },
  fatcat: { name: 'Fat Cat AX-09A', price: 35, places: 9, share: 0.4, used: 1.1, about: 'Nine sloped places in aluminium. They stack.', demand: 'Sold out', look: { shell: '#8d9298', bed: '#4a4e54', cols: 3, slope: true } },
  zomometal: { name: 'ZOMO Aluminum & Acrylic Box', price: 48, places: 18, share: 0.45, used: 1.15, about: 'Milled aluminium with a clear lid and a stand.', demand: '126 sold in 2018, and 442 people asked for more', look: { shell: '#4a7cc0', bed: '#3f4654', cols: 6, glass: true, stand: true } },
  whiskey: { name: 'MK 4-Key Backlit Display', price: 49, places: 4, share: 0.75, used: 0.9, about: 'Cut from a whiskey barrel in Tennessee, with a white light under every cap.', demand: 'Sold out', look: { shell: '#875230', bed: '#5a3820', cols: 4, wood: true, lit: '#fff3cf' } },
  tx: { name: 'TX Artisan Case x32', price: 80, places: 32, share: 0.6, used: 0.75, about: 'Aluminium on a stand, and it glows underneath. The colours have a remote.', demand: 'Sold out', look: { shell: '#40444d', bed: '#474c57', cols: 8, glass: true, stand: true, glow: true } },
  frontier: { name: 'Keycadets Frontier', price: 110, places: 28, share: 0.65, used: 0.85, about: 'Black aluminium, a glass panel and a brass badge.', demand: 'Drop sold it for two weeks, in December 2021', look: { shell: '#393b42', bed: '#474a53', cols: 7, glass: true, badge: '#c9a24a' } },
  // Still sold new.
  osume: { name: 'Osume Wooden Artisan Tray', price: 22, places: 5, share: 0.4, used: 0.7, stock: true, about: 'A sloped block of maple, with a groove for a pen.', demand: 'Sold since 2024. All 29 reviews gave it five stars', look: { shell: '#f3dfba', bed: '#dcc096', cols: 5, wood: true, wedge: true, groove: true } },
  capsmiths: { name: 'Capsmiths Keycap Storage Box', price: 40, places: 100, share: 0.2, used: 0.5, stock: true, about: 'Printed, ten by ten. Its lid doubles as a stand.', demand: 'Still made, in six colours', look: { shell: '#9fd0bd', bed: '#7fb8a2', cols: 10, print: true, stand: true } },
  nest: { name: 'NR Designs Nest', price: 45, places: 12, share: 0.45, used: 0.75, stock: true, about: 'A small open tray, for the few that you want in front of you.', demand: 'Sold since 2023. In copper it costs $55', look: { shell: '#5b5560', bed: '#47424c', cols: 4 } },
  chronoslite: { name: 'Archetype Chronos Lite', price: 75, places: 40, share: 0.42, used: 0.7, stock: true, about: 'A printed Chronos, with the same glass that keeps caps from yellowing.', demand: 'Archetype, October 2026', look: { shell: '#5d6168', bed: '#474b52', cols: 8, print: true, glass: true, stand: true } },
  gothbox: { name: 'Goth Box', price: 150, places: 50, share: 0.6, used: 0.55, stock: true, about: 'Frosted polycarbonate with an engraving, under a polished lid.', demand: 'World of Gothcaps, 2025', look: { shell: '#cfd3da', bed: '#e3e6eb', cols: 10, frost: true, glass: true, etched: '#8b8f9a' } },
  // Hayter's, of HaytCo, and one that they helped to design.
  hayt1: { name: 'Hayt Artisan Case v1', price: 97, places: 35, share: 0.6, used: 1.05, about: 'The first one. Thick frosted acrylic, with two thumb screws to hold the lid.', demand: '50 made, and a draw decided who could buy one, in 2018', look: { shell: '#d3e0e6', bed: '#eaf1f4', cols: 7, frost: true, glass: true, screws: '#4a4d55' } },
  hayt2: { name: 'Hayt Artisan Case v2', price: 148, places: 54, share: 0.68, used: 1.2, about: 'Frosted acrylic under a lid that keeps out UV light, with a stand and travel foam.', demand: 'One group buy in 2019, and all 200 shipped', look: { shell: '#d3e0e6', bed: '#eaf1f4', cols: 9, frost: true, glass: true, stand: true, ring: '#8a9097' } },
  hayt25: { name: 'Hayt Artisan Case v2.5', price: 198, places: 54, share: 0.72, used: 1.1, about: 'A thicker edge, a steel ring, and a stand that takes it upright or on its side.', demand: '43 shipped, at most two to a buyer, in 2020', look: { shell: '#c6d6de', bed: '#eaf1f4', cols: 9, frost: true, glass: true, stand: true, ring: '#f4f6f8' } },
  tenbyten: { name: 'Artisan Collector 10x10 Box', price: 135, places: 100, share: 0.5, used: 0.85, about: 'Room for a hundred, under a lid that slides. HaytCo helped to design it.', demand: 'One group buy of over 200, shipped in 2022', look: { shell: '#d9e2e6', bed: '#edf2f4', cols: 10, frost: true, glass: true } },
  // The rest of the group buys, and what small shops made.
  icebox: { name: 'Robot Candy Ice Box', price: 100, places: 70, share: 0.55, used: 1.2, about: 'Frosted polycarbonate with elastic bands for the road. Caps for Topre boards fit, too.', demand: 'Two group buys, in 2019 and 2020', look: { shell: '#aeb4bb', bed: '#c6cbd1', cols: 10, frost: true, glass: true, stand: true, bands: '#3b78c9' } },
  chronos: { name: 'Archetype Chronos', price: 185, places: 40, share: 0.7, used: 1.15, about: 'Aluminium that shuts with magnets, under glass that keeps out UV light.', demand: 'Four rounds, the last in 2026', look: { shell: '#3d4046', bed: '#4b4f57', cols: 8, glass: true, badge: '#e8743b' } },
  naptime: { name: 'Naptime Artisan Case', price: 195, places: 40, share: 0.65, used: 0.75, about: 'A kilo and a half of black aluminium that leans towards you.', demand: '20 at first, sold by raffle. Then a second round for everybody, in 2021', look: { shell: '#33353b', bed: '#474a52', cols: 8, glass: true, wedge: true } },
  historia: { name: 'Historia Artisan Box', price: 150, places: 49, share: 0.58, used: 0.75, about: 'Aluminium. Its steel badge comes off and props it up, though one owner says the magnet is too weak.', demand: 'A group buy for up to 500, in 2021', look: { shell: '#6d6f8c', bed: '#4c4e63', cols: 7, glass: true, badge: '#dfe3e6' } },
  wongbox: { name: 'MAK WongBox', price: 35, places: 49, share: 0.3, used: 0.75, about: 'Printed, seven by seven, in almost any colour you could want.', demand: 'A group buy in 2020', look: { shell: '#a879c4', bed: '#8a5fa6', cols: 7, print: true, clear: true } },
  wongplus: { name: 'MAK WongBox+', price: 110, places: 49, share: 0.55, used: 0.8, about: 'The WongBox again, in aluminium, with a band to keep it shut.', demand: 'Two group buys, both in 2021', look: { shell: '#b9bec4', bed: '#6c7178', cols: 7, glass: true } },
  wongmini: { name: 'MAK WongBox Mini', price: 21, places: 9, share: 0.35, used: 0.75, about: 'Printed, three by three. For a small collection, or for only the grails.', demand: 'A group buy in 2020', look: { shell: '#4a4c53', bed: '#383a40', cols: 3, print: true, clear: true } },
  sisi: { name: 'Sisi Artisan Box', price: 70, places: 32, share: 0.48, used: 1.25, about: 'Six by six in aluminium, with a screw in each corner.', demand: 'A group buy in 2019 that was open for 72 hours', look: { shell: '#6fc3bd', bed: '#4b5a60', cols: 6, glass: true, gap: [0, 5, 30, 35], mark: 'screw' } },
  sisi2: { name: 'Sisi R2 Artisan Box', price: 130, places: 60, share: 0.58, used: 1.15, about: 'Bigger, with magnets where the screws were, and brass in the bottom.', demand: 'A group buy in August 2020', look: { shell: '#7d5aa8', bed: '#4d4560', cols: 8, glass: true, gap: [0, 7, 56, 63], mark: 'magnet' } },
  kalam: { name: 'Kalam Artisan Box', price: 99, places: 16, share: 0.75, used: 1.2, about: 'Every place has a light of its own, under a cover of quartz glass.', demand: 'The first run was 10 of these, and one in titanium for $399', look: { shell: '#8f959c', bed: '#33363d', cols: 4, glass: true, lights: true } },
  bas1c: { name: 'Bas1c Box', price: 120, places: 20, share: 0.42, used: 1.4, about: 'Black aluminium with a lid that slides, for taking them to a meetup.', demand: 'The second run closed at 20 orders, in 2019', look: { shell: '#33353a', bed: '#45484f', cols: 5, glass: true } },
  shield: { name: 'Gray Studio Artisan Shield', price: 99, places: 21, share: 0.54, used: 0.8, stock: true, about: 'Aluminium with its corners cut off, under a deep acrylic lid.', demand: 'Gray Studio, since 2019', look: { shell: '#e0ab27', bed: '#b98516', cols: 7, glass: true, cut: true } },
  bugerbox: { name: 'ZOMO x Buger Work Metal Keycap Box', price: 109, places: 45, share: 0.52, used: 0.8, about: 'No grid at all. Caps stand on 45 magnetic feet that you put where you like.', demand: 'ZOMO, December 2021', look: { shell: '#b8443f', bed: '#54575e', cols: 9, glass: true, open: true } },
  bongobox: { name: 'Bongo Artisan Box', price: 40, places: 25, share: 0.34, used: 0.7, stock: true, about: 'Nine layers of frosted acrylic, and one end of it is the cat.', demand: 'A group buy in October 2021', look: { shell: '#e4e4df', bed: '#cfd6db', cols: 5, frost: true, clear: true, cat: true } },
  t19a: { name: 'Krypton Alpha T19A', price: 85, places: 19, share: 0.55, used: 0.9, about: 'An open tray, with a brass badge where the twentieth cap would go.', demand: 'The first run sold out, and the second was about 15 of each', look: { shell: '#6b4a9a', bed: '#523878', cols: 5, gap: [19], mark: 'badge' } },
  gothtray: { name: 'Carolina Mech x Goth Caps Tray', price: 77, places: 14, share: 0.52, used: 1.1, about: 'Bare aluminium, with a pentagram where the fifteenth cap would go.', demand: 'On sale for 48 hours, in February 2022', look: { shell: '#c8ccd0', bed: '#b3b8bd', cols: 5, gap: [7], mark: 'star' } },
  palmetto: { name: 'Palmetto Artisan Tray', price: 60, places: 15, share: 0.48, used: 0.8, about: 'Cut from cherry wood and oiled.', demand: 'Carolina Mech, 2022. In aluminium it was $75', look: { shell: '#a65f3a', bed: '#7d4226', cols: 5, wood: true } },
  fragment: { name: 'Fragment R Artisan Tray', price: 120, places: 15, share: 0.55, used: 0.75, about: 'It has magnets in its walls, so two of them join up into one.', demand: 'A group buy in the winter of 2022', look: { shell: '#c23f3f', bed: '#8f2c30', cols: 5, joins: '#e8ecef' } },
  kostka: { name: 'kostka', price: 25, places: 1, share: 0.9, used: 0.9, about: 'One place, for people who would only want to fill a bigger one.', demand: 'A group buy for up to 100, in 2022', look: { shell: '#b4b9bf', bed: '#7a7f86', cols: 1, glass: true, wedge: true } },
  rdabox: { name: 'RSHAPE Diamond Artisan Box', price: 66, places: 24, share: 0.5, used: 0.8, about: 'Aluminium, with edges made so that the caps in the corners come out easily.', demand: 'A group buy from Vietnam, in 2022', look: { shell: '#5f87b8', bed: '#46536a', cols: 6, glass: true } },
  pandora: { name: 'KBDfans Pandora Artisan Tray', price: 55, places: 24, share: 0.46, used: 0.8, about: 'Clear acrylic and aluminium, on a base of walnut.', demand: 'KBDfans, around 2023', look: { shell: '#c3c7cb', bed: '#3e4148', cols: 6, glass: true, base: '#7a4a2b' } },
  nrtray: { name: 'NR Artisan Tray', price: 60, places: 15, share: 0.48, used: 0.8, about: 'The bar along the front comes off, so you can change its colour.', demand: 'Nuxros, 2023', look: { shell: '#4a9fb5', bed: '#37788a', cols: 5, bar: '#d8a24a' } },
  // The third round. First what B.O.B sells, a keycap shop in Hong Kong that makes some and gathers the rest.
  cabin9: { name: 'Cabin9 Keycap Box', price: 10, places: 9, share: 0.24, used: 0.6, stock: true, about: 'Nine in a row, printed, and tipped 45 degrees.', demand: 'Sold since 2024, from Hong Kong to Chile', look: { shell: '#6d7080', bed: '#565968', cols: 9, print: true, slope: true, cut: true } },
  puff32: { name: 'Puff32 Keycap Box', price: 20, places: 32, share: 0.2, used: 0.6, stock: true, about: 'Printed, with a window in its lid.', demand: 'B.O.B, since 2024', look: { pale: true, shell: '#e6dfc6', bed: '#cfc7ab', cols: 8, print: true, clear: true } },
  cheese: { name: 'Cheese Keycap Box', price: 25, places: 12, share: 0.33, used: 0.7, stock: true, about: 'A block of cheese, holes and all, with a slice on a chain.', demand: 'B.O.B, July 2025', look: { pale: true, shell: '#f3ecd9', bed: '#e2d8bd', cols: 4, clear: true, holes: '#cdbf98', charm: '#f2c13a' } },
  nova9: { name: 'B.O.B Spacecraft Box', price: 25, places: 9, share: 0.36, used: 0.7, stock: true, about: 'Built like a lander, in two colours.', demand: 'B.O.B, October 2025', look: { pale: true, shell: '#e9ebee', bed: '#e58a4e', cols: 3, clear: true, cut: true, fins: '#e58a4e' } },
  keystone: { name: 'Keystone Eight-Grid Plate', price: 26, places: 8, share: 0.38, used: 0.7, stock: true, about: 'A plate of zinc alloy, for two rows of four.', demand: 'B.O.B, since 2024', look: { pale: true, shell: '#b9b3b8', bed: '#a39da4', cols: 4 } },
  bobtray: { name: 'B.O.B Keycaps Tray', price: 30, places: 11, share: 0.36, used: 0.7, stock: true, about: 'Black aluminium. A screw at the back sets how far it tips.', demand: 'The last of one batch, from 2022', look: { shell: '#3a3c42', bed: '#2c2e33', cols: 4, gap: [3], mark: 'spark' } },
  terminal: { name: 'Data Protocol Terminal', price: 30, places: 4, share: 0.5, used: 0.75, stock: true, about: 'An old computer, and your caps are on its screen.', demand: 'Designed by Moon, and sold by B.O.B since 2025', look: { pale: true, shell: '#bdbbb0', bed: '#77766e', cols: 2, print: true, terminal: '#d99a3c' } },
  glow9: { name: 'B.O.B Wireless Light Box', price: 38, places: 9, share: 0.46, used: 0.75, stock: true, about: 'Nine places in a ring of warm light, and no wire.', demand: 'B.O.B, September 2025', look: { shell: '#8d9095', bed: '#5a5c61', cols: 3, print: true, clear: true, ringlight: '#ffcf6e', knob: '#d9ab4e' } },
  tilt4: { name: 'B.O.B Tilted Keycap Rack', price: 39, places: 4, share: 0.6, used: 0.75, stock: true, about: 'A block of aluminium that leans back to show off four.', demand: 'B.O.B, December 2025', look: { shell: '#7b7c80', bed: '#616266', cols: 2, wedge: true, slope: true, pins: '#c9ccd0' } },
  magbox40: { name: 'B.O.B Magnetic 4x10 Box', price: 45, places: 40, share: 0.32, used: 0.65, stock: true, about: 'White resin over a strip of light that needs no wire.', demand: 'B.O.B, September 2025. Without the light it is $35', look: { pale: true, shell: '#eceef0', bed: '#dfe2e6', cols: 10, clear: true, base: '#7a63bd', lightbar: '#f4e9ff' } },
  bobwalnut: { name: 'B.O.B Walnut Keycap Box', price: 65, places: 16, share: 0.56, used: 0.75, stock: true, about: 'Walnut and glass, with a floor of brass.', demand: 'B.O.B, May 2026. The floor also comes in steel', look: { pale: true, shell: '#6e4529', bed: '#c9a044', cols: 4, wood: true, glass: true, knob: '#e3bd63' } },
  plant100: { name: 'Plant100 v2 Keycap Box', price: 79, places: 64, share: 0.38, used: 0.7, stock: true, about: 'A hibernation cabin for 64 caps, with vents and pipes.', demand: 'B.O.B, August 2025', look: { pale: true, shell: '#7d8052', bed: '#4a4c3c', cols: 8, print: true, clear: true, panel: true } },
  bobten: { name: 'B.O.B Box 10-A', price: 119, places: 10, share: 0.7, used: 0.4, stock: true, about: 'Aluminium with a magnetic lid. Its nameplate lights up.', demand: 'Two of its five colours are still sold', look: { pale: true, shell: '#a9b8a6', bed: '#6d7a6c', cols: 7, glass: true, gap: [5, 6, 12, 13], plate: [5, 0, 2, 2] } },
  // And from other shops and small makers that still sell them.
  lume: { name: 'Lume Stackable Artisan Tray', price: 15, places: 16, share: 0.24, used: 0.6, stock: true, about: 'Printed so that they stack, for when you need another.', demand: 'LumeKeebs, since 2022', look: { pale: true, shell: '#3a5ec0', bed: '#2f4ea6', cols: 4, print: true } },
  choco: { name: 'Capsmiths Chocolate Bar', price: 16, places: 15, share: 0.27, used: 0.65, stock: true, about: 'A bar of chocolate, three squares by five.', demand: 'Capsmiths, since February 2024', look: { shell: '#6f4632', bed: '#6a4230', cols: 5, slab: true } },
  gameboy: { name: 'Gameboy Artisan Tray', price: 33, places: 4, share: 0.58, used: 0.8, stock: true, about: 'Four caps where the screen would be, in aluminium.', demand: 'Custom KBD, in Melbourne. Each is made to order', look: { pale: true, shell: '#d3d7db', bed: '#a7acb2', cols: 2, chin: true } },
  chuck: { name: 'Gray Studio CHUCK', price: 46, places: 10, share: 0.46, used: 0.75, stock: true, about: 'Two rows of five in aluminium, with a ribbed plate below.', demand: 'Pantheonkeys, in Singapore, August 2026', look: { pale: true, shell: '#a4a8ad', bed: '#8b8f95', cols: 5 } },
  nebula: { name: 'Nebula Effects Resin Tray', price: 47, places: 15, share: 0.48, used: 0.75, stock: true, about: 'Cast in resin, like the caps that go in it.', demand: 'Nebula Effects, in Spain, since 2023', look: { pale: true, shell: '#f0761f', bed: '#ffae2b', cols: 5, swirl: '#fff1b3' } },
  smktray: { name: 'SMK Artisan Tray 5x10', price: 60, places: 49, share: 0.34, used: 0.65, stock: true, about: 'Layers of acrylic on brass screws, tipped a little.', demand: 'SM Keyboards, since 2021. The smallest is $25', look: { pale: true, shell: '#9fd3e6', bed: '#c4e4ef', cols: 10, clear: true, gap: [0], mark: 'spark', pins: '#d9ab4e' } },
  smkbox: { name: 'SMK Artisan Box', price: 85, places: 34, share: 0.46, used: 0.7, stock: true, about: 'Frosted acrylic on a stand that tips it 30 degrees.', demand: 'SM Keyboards, since 2022', look: { shell: '#dfe4e6', bed: '#eef1f2', cols: 7, frost: true, glass: true, stand: true, gap: [0], mark: 'spark', pins: '#4a4d6a' } },
  // Sold out, all of them.
  cosmo: { name: 'Space Cables Cosmo Case', price: 15, places: 12, share: 0.28, used: 0.8, about: 'Layers of acrylic, tipped like a small macropad.', demand: 'Drop, 2023', look: { pale: true, shell: '#f0b3c6', bed: '#f7d3de', cols: 4, clear: true, wedge: true } },
  snack: { name: 'Dwarf Factory Snack Station', price: 29, places: 6, share: 0.48, used: 0.85, about: 'A carton for six scoops, cast in resin.', demand: 'Drop, 2024, in six flavours', look: { pale: true, shell: '#a8c66f', bed: '#8aab54', cols: 3, drip: '#fff3d9' } },
  zepsody: { name: 'Zepsody Display 15', price: 40, places: 15, share: 0.42, used: 0.75, about: 'Aluminium that leans 10 degrees, made to cost less than the others.', demand: 'A group buy in April 2023, at $30', look: { shell: '#2f3136', bed: '#3d4046', cols: 5, wedge: true } },
  alchemy: { name: 'Rubrehose x Alchemy Box', price: 135, places: 17, share: 0.6, used: 1.1, about: 'Aluminium on a brass foot, with a badge held on by a magnet.', demand: 'A group buy in three colours. One was sold on for $200', look: { shell: '#1f9db0', bed: '#187f90', cols: 6, gap: [5], mark: 'badge', roll: '#cfa24a' } },
  artivan: { name: 'Win Keys ArtiVan', price: 150, places: 22, share: 0.56, used: 0.75, about: 'A little keyboard with no Win keys, in aluminium and brass.', demand: 'A group buy in November 2021', look: { shell: '#5b5e64', bed: '#44474d', cols: 6, gap: [19, 22], mark: 'badge', wedge: true } },
  luxe: { name: 'Alchemy x Luxe Cables Box', price: 155, places: 17, share: 0.62, used: 0.95, about: 'The Alchemy box again, speckled by hand.', demand: 'A group buy, around the start of 2022', look: { pale: true, shell: '#ddd2b8', bed: '#c9bd9f', cols: 6, gap: [12], mark: 'badge', roll: '#cfa24a', speckle: '#4a453b' } },
  // The first three were made up. A season that has one keeps it, but nobody sells them now.
  tin: { name: 'Foam-lined tin', price: 20, places: 4, share: 0.25, old: true, about: 'It held mints once. Nobody will notice it, but nothing rattles.', look: { shell: '#7f8b97', bed: '#33363f', cols: 2 } },
  acrylic: { name: 'Acrylic box', price: 45, places: 8, share: 0.4, old: true, about: 'Clear lid, one post for each cap.', look: { shell: '#bfe3ee', bed: '#eef6f8', cols: 4, clear: true } },
  walnut: { name: 'Walnut case', price: 80, places: 12, share: 0.6, old: true, about: 'Oiled wood under a glass lid. People ask who made it.', look: { shell: '#7a4a2b', bed: '#2e2320', cols: 4, wood: true, glass: true } },
};
/** Every case you can still find, the ones Deskworks has first. */
export const CASE_IDS = Object.keys(CASES).filter((id) => !CASES[id].old);
export const STOCK = CASE_IDS.filter((id) => CASES[id].stock);

/** What one goes for second-hand. */
export const caseValue = (id) => Math.round(CASES[id].price * (CASES[id].used ?? 0.6));
/** One that somebody might be done with, and more often than not one that you can't buy new. Not one of `out`. */
export function usedCase(d, out = new Set()) {
  const rare = d.odds(CASE_RULES.rare), left = CASE_IDS.filter((id) => !out.has(id)), some = left.filter((id) => !CASES[id].stock === rare);
  return d.pick(some.length ? some : left);
}

export const caseOf = (S) => CASES[S.case] ?? null;

/** What your old one brings when the new one comes. */
export const caseBack = (S) => Math.round((caseOf(S)?.price ?? 0) * CASE_RULES.back);

// --- what is for sale this week -------------------------------------------------------------------

/**
 * Set out the week's cases. It has dice of its own, so it changes nothing else that a season deals. Nobody
 * sells you the one you have.
 */
export function openCases(S, { dark }) {
  const cases = { shop: [], reddit: [], discord: [] };
  const d = dice(hash(`cases/${S.seed}/${S.week}`)), out = new Set([S.case, ...(S.gear ?? []).map((g) => g.id)]);
  const take = () => { const id = usedCase(d, out); out.add(id); return id; };
  const one = (place, [low, high], more) => { const item = take(), value = caseValue(item); return { id: `case-${place}${S.week}`, item, value, price: Math.max(5, Math.round(value * d.in(low, high))), ...more }; };
  cases.shop = STOCK.map((id) => ({ id: `case-shop-${id}`, item: id, value: CASES[id].price, price: CASES[id].price }));
  // Both are always rolled, so a blackout doesn't change what the Discord has.
  const posted = d.odds(CASE_RULES.posts), trades = d.odds(0.35) ? d.int(0, MM.newcomer - 1) : d.int(MM.newcomer, 95), post = one('reddit', trades < MM.newcomer ? MM.cheap : MM.posts, { trades });
  if (posted && !dark) cases.reddit = [post];
  if (d.odds(CASE_RULES.chat)) cases.discord = [one('discord', MM.chat)];
  return cases;
}

/** One that is for sale, by the id of the listing. Deskworks also knows its own by name. */
export function forSale(S, id) {
  for (const [place, all] of Object.entries(S.market?.cases ?? {})) { const l = all.find((x) => (x.id === id || (place === 'shop' && x.item === id)) && !x.sold && !x.gone); if (l) return { place, l }; }
  return null;
}

/** Pay for one. It goes in the post, for the Mail Day of `week`. */
export function orderCase(S, id, week) {
  const { place, l } = forSale(S, id) ?? {};
  if (!l || l.item === S.case || S.cash < l.price) return false;
  S.cash -= l.price;
  l.sold = place !== 'shop';                                 // Deskworks has a pile of them
  S.gear.push({ id: l.item, week, ...(place !== 'shop' && { from: place, price: l.price }), ...(place === 'reddit' && { trades: l.trades }) });
  return true;
}

/** A parcel is due. False if whoever you paid on r/mechmarket never sent it, which nobody does to you before the convention. */
export const caseCame = (S, g) => !(!isShow(S) && g.from === 'reddit' && isNew(g) && dice(hash(`cases/${S.seed}/${S.week}/ships`)).odds(MM.ghost));

// --- what is in it ----------------------------------------------------------------------------------

/** The spare caps in the case, best first. `spare` is every cap that is not on the board. */
export const packed = (S, spare, presenceOf) => (caseOf(S) ? [...spare].sort((a, b) => presenceOf(b) - presenceOf(a) || a.uid - b.uid).slice(0, caseOf(S).places) : []);

/** What the caps in it add at the meetup. */
export const caseFlex = (S, caps, presenceOf) => Math.round(caps.reduce((a, c) => a + presenceOf(c), 0) * (caseOf(S)?.share ?? 0));

/** A week of sliding about in a drawer. */
export function scuff(caps) {
  for (const c of caps) c.value = Math.max(3, Math.round(c.value * (1 - CASE_RULES.scuff)));
}
