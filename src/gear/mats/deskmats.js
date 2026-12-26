// Real deskmats, for the keyboards at the meetups to lie on: who made each one, what is on it and what
// there is to know about it.
//
// Most deskmats have art on them that belongs to somebody, and nobody has said that a game may use it.
// Those are `reserved`, and their art is not to be redrawn. Each has a drawing of the game's own on the same theme, from
// tools/mats/ours/, and its card says so. ourmats.js lists what is on those. The first of them are here and
// the others in moremats.js and moremats2.js. The rest have `art` that is free to use: old prints and paintings
// that a museum has given away, and one picture from a space telescope that asks for a credit. Those are
// drawn again by hand for the game, in its own dots, in tools/mats/. The second lot of them is in paintedmats.js, and the third in moremats2.js.
// What each licence says and where the originals are is in research_notes/Keyboards, switches and deskmats/.

import { mix } from '../../render/color.js';
import { MORE } from './moremats.js';
import { DRAWN, MORE2 } from './moremats2.js';
import { OURS } from './ourmats.js';
import { PAINTED } from './paintedmats.js';

/** The ones that are drawn, which tools/mats.mjs bakes into mats/. A mat with `art` only turns up once its drawing is there. */
const PICTURED = new Set(['kat-great-wave-print', 'nk-masters-wivenhoe', 'up-red-fuji', 'up-washington-delaware', 'up-sharaku-actor', 'zz-strawberry-thief', 'zz-kanbara-snow', 'zz-koson-tiger', 'zz-kuniyoshi-cats', 'zz-star-chart', 'zz-farmhouse-provence', 'zz-cosmic-cliffs', 'zz-haeckel-hummingbirds', 'zz-haeckel-jellyfish', 'zz-audubon-curlew', 'zz-bronckhorst-insects', 'zz-homer-gulf-stream', 'zz-cassatt-blue-armchair', 'zz-monet-parasol', 'zz-turner-parliament', 'zz-ruysch-flowers', 'zz-saturn-eclipse', 'zz-earthrise', 'zz-cape-cod-chart', 'zz-morris-peacock-dragon', ...Object.keys(PAINTED), ...Object.keys(DRAWN)]);

/** Where to look on a drawing first, in dots, on a phone, which only has room for a piece of it close by. The others show their middle. */
const LOOK = {
  'kat-great-wave-print': [105, 40], 'up-red-fuji': [138, 30], 'up-sharaku-actor': [105, 38], 'zz-kanbara-snow': [100, 80], 'zz-koson-tiger': [100, 32], 'zz-farmhouse-provence': [60, 40],
  'zz-earthrise': [133, 26], 'zz-audubon-curlew': [145, 35], 'zz-bronckhorst-insects': [105, 35], 'zz-cassatt-blue-armchair': [165, 35], 'mp-frog': [62, 44], 'mp-skeleton-spectre': [128, 36],
  'mp-dragon-king': [92, 34], 'mp-sagami': [180, 32], 'mp-fuji-cherry': [112, 34], 'mp-wu-li': [205, 82], 'mp-phaeton': [195, 35], 'mp-pollice-verso': [88, 52], 'mp-last-buffalo': [180, 58],
  'mp-sierra-nevada': [150, 100], 'mp-apollo': [165, 48], 'up-scream': [92, 26], 'zz-grande-jatte': [190, 35], 'zz-magpie': [50, 48], 'kn-buckling-spring': [157, 60], 'kn-protected-keyboard': [128, 40],
  'kn-toy-water-gun': [70, 50], 'vm-mucha-biscuits': [226, 34], 'vm-mucha-cigarettes': [208, 44],
};

const ALL = {
  'kat-great-wave-print': { name: 'KAT Great Wave, the Print', by: 'Katsushika Hokusai', year: 2021, seller: 'Deskhero and Daily Clack', price: 29, size: [900, 400], thick: 4, for: 'KAT Great Wave',
    shows: 'Hokusai\'s print itself, wave at the left, boats under it, Fuji small in the middle, paper-coloured sky.', colours: ['#d7c3ab', '#e5ddce', '#a8aaa4', '#161944', '#656c73'], edge: null,
    art: { title: 'Under the Wave off Kanagawa (The Great Wave)', by: 'Katsushika Hokusai', year: 'about 1830-32', from: 'The Metropolitan Museum of Art', licence: 'Public domain' },
    story: 'Six mats came with this set, and one of them is simply the print. Hokusai was about seventy when he drew it. The men in the boats have been about to get wet for nearly two hundred years.',
    says: 'It is not a pattern. It is the actual wave.' },
  'nk-masters-wivenhoe': { name: 'Masters Series: Wivenhoe Park', by: 'John Constable', year: 2023, seller: 'NovelKeys', price: 25, size: [900, 400], thick: 4,
    shows: 'A lake in an English park, cows on the near bank, trees and a red house behind, big clouds.', colours: ['#3d4947', '#555a4b', '#768290', '#919ba5', '#83804a'], edge: '#181618',
    art: { title: 'Wivenhoe Park, Essex', by: 'John Constable', year: '1816', from: 'National Gallery of Art, Washington', licence: 'CC0' },
    story: 'NovelKeys called it the Masters Series and numbered it one. There does not seem to be a two. Constable painted the park for the man who lived there, cows included.',
    says: 'I put the board over the lake. The cows stay visible.' },
  'nk-randomfrankp-topo': { name: 'randomfrankp Topographic', by: 'randomfrankp and NovelKeys', year: 2019, seller: 'NovelKeys', price: 25, size: [900, 400], thick: 4,
    shows: 'Thin grey contour lines on black, like a map with no names on it, with a small RFP mark at the right.', colours: ['#302e35', '#232128', '#3c3941'], edge: '#252326',
    reserved: true,
    story: 'The contour-line mat people mean when they say topographic. It is from 2019, and it is still being restocked.',
    says: 'No, it is not a real place. I have checked.' },
  'nk-godspeed-v2': { name: 'Godspeed v2, Dark', year: 2020, seller: 'NovelKeys', price: 25, size: [900, 400], thick: 4, for: 'SA Godspeed',
    shows: 'The planets in thin white lines on near black, with a slice of the sun filling the left end.', colours: ['#24222c', '#d3d2d9', '#403e47', '#5e5d66'], edge: '#1b1a19',
    reserved: true,
    story: 'The second version of an early favourite. The shop\'s own note calls the changes minor, but one of them is that Pluto is on it. People have views about Pluto.',
    says: 'Count the planets. Go on.' },
  'nk-milkshake': { name: 'Milkshake, Colorful', by: 'biip', year: 2019, seller: 'NovelKeys', price: 25, size: [900, 400], thick: 4, for: 'Milkshake',
    shows: 'Small confetti of arrows, crosses and rings in pink, blue and yellow, scattered on navy.', colours: ['#1e284c', '#535574', '#b75699', '#6babc2', '#bac896'], edge: '#1c1b20',
    reserved: true,
    story: 'biip drew it to go with the Milkshake keycaps. There is a quiet version too, blue on blue. This is the loud one.',
    says: 'It hides crumbs very well.' },
  'nk-nasa': { name: 'NASA Logotype, Black', year: 2018, seller: 'NovelKeys', price: 25, size: [900, 400], thick: 4,
    shows: 'The curvy NASA lettering in white, very large, on black. Nothing else.', colours: ['#23252d', '#ebebf2', '#505259'], edge: '#211e1f',
    reserved: true,
    story: 'It came out in 2018, and NASA signed off on it. That is more paperwork than most deskmats get. It is one word, printed the width of a desk.',
    says: 'I do not work there. People ask.' },
  'ot-botanical-light': { name: 'Botanical Deskpad, Light', by: 'Hazzy', year: 2020, seller: 'Omnitype and Deskhero', price: 30, size: [900, 400], thick: 4, for: 'GMK Botanical',
    shows: 'Big teal leaves leaning in from both ends of a pale mint ground, with the middle left clear for the board.', colours: ['#d3e9e9', '#719d9f', '#568489', '#9abdbd', '#3b606b'], edge: null,
    reserved: true,
    story: 'Made to go with GMK Botanical, which is about jungles and gardens. The leaves stay at the edges, so the keyboard does not cover them. Somebody thought about where the keyboard goes.',
    says: 'It is the only plant I have not killed.' },
  'ot-meka-mat': { name: 'Meka Mat, Black', by: 'Omnitype', year: 2019, seller: 'Omnitype', price: 25, size: [900, 400], thick: 4,
    shows: 'Two rows of white hazard stripes on black, with "mecha keyboard" in huge katakana between them.', colours: ['#020202', '#efefef', '#393939'], edge: '#020202',
    reserved: true,
    story: 'It says what is on it. The big letters read mecha keyboard, and there is usually one parked on top of them. It comes in grey as well, for the shy.',
    says: 'It is a label, really.' },
  'bento-r2-torii': { name: 'GMK Bento R2: Torii', by: 'biip', year: 2020, seller: 'Deskhero and NovelKeys', price: 26, size: [900, 400], thick: 4, for: 'GMK Bento',
    shows: 'A salmon-red sun at the right end of a navy field, with the dark shape of a shrine gate in front of it.', colours: ['#14293c', '#e75d6b', '#8d4757'], edge: null,
    reserved: true,
    story: 'The keycaps are named after a packed lunch. The mat skips lunch and goes to the shrine. The other three in the series are plain wave patterns, for people who like less going on.',
    says: 'My mouse lives on the sun.' },
  'nk-masterpiece-wave': { name: 'GMK Masterpiece: Wave', year: 2021, seller: 'Deskhero and NovelKeys', price: 25, size: [900, 400], thick: 4, for: 'GMK Masterpiece',
    shows: 'Rows of small overlapping wave scales, teal on darker teal, from edge to edge.', colours: ['#115167', '#094d64', '#1b566b', '#2c5e72'], edge: '#1a2321',
    reserved: true,
    story: 'The set is about Japanese handwork, and so is the mat. It is one old pattern, repeated until the table runs out. The other version says Endgame in the margin, which is brave.',
    says: 'People think it is plain until they sit down.' },
  'ck-shanshui-karst': { name: 'GMK Shanshui: Karst', by: 'Elina Li', year: 2020, seller: 'CannonKeys and Deskhero', price: 22.99, size: [900, 400], thick: 4, for: 'GMK Shanshui',
    shows: 'Ink-wash towers of rock coming out of white mist, with a short line of Chinese writing.', colours: ['#f8f7f7', '#cecac9', '#a09795', '#2b2220', '#5c504e'], edge: null,
    reserved: true,
    story: 'The hills are real, and they stand along the Li River in south China. The writing says the scenery there is the best under heaven, which is the local opinion. There is a second mat with fishing rafts, by another painter.',
    says: 'It is mostly empty. That is the point of it.' },
  'kat-great-wave-ryujin': { name: 'KAT Great Wave: Ryujin', by: 'Dudeship and Bobasweatandtears', year: 2021, seller: 'Deskhero and Daily Clack', price: 29, size: [900, 400], thick: 4, for: 'KAT Great Wave',
    shows: 'The Great Wave with its crest turned into a dragon\'s head, and a large red sun, on navy.', colours: ['#151842', '#e8eaeb', '#91a6b1', '#e41c25', '#4b6077'], edge: null,
    reserved: true,
    story: 'Same set, same wave, one dragon. It takes a moment to see it, and then you cannot stop. There is also a version with cats.',
    says: 'Look at the foam. No, longer.' },
  'ck-great-wave-night': { name: 'CannonKeys Great Wave, Night', year: 2019, seller: 'CannonKeys', price: 23, size: [900, 400], thick: 4,
    shows: 'The Great Wave redrawn in flat shapes, white foam and bright blue water on a dark blue sky.', colours: ['#1e4b77', '#e8e8ed', '#397aaf', '#779bbc', '#e0d2b7'], edge: '#12416c',
    reserved: true,
    story: 'Hokusai\'s wave with the lines cleaned up and the lights turned off. It comes in six colours, and one of them is red. It has been on sale since 2019, which in deskmats is a long time.',
    says: 'Everyone has had this mat. I still have it.' },
  'deep-hackerman': { name: 'The Deep, Hackerman', by: 'catfromonomichi', year: 2021, seller: 'Deskhero and Daily Clack', price: 20, size: [900, 400], thick: 4,
    shows: 'Thin green lines on black that draw the inside of a box, so the desk looks like it has a hole in it.', colours: ['#070909', '#0b0e0d', '#202e19'], edge: null,
    reserved: true,
    story: 'The designer was tidying a desk and wished it were deeper, without buying another one. Over 1,900 people answered the survey. There have been three rounds so far.',
    says: 'I put my tea on it once and flinched.' },
  'tkc-nyap-time-calico': { name: 'Nyap Time, Calico', year: 2020, seller: 'TheKey.Company and Deskhero', price: 27, size: [900, 400], thick: 3,
    shows: 'A round calico cat asleep at the right end of a white mat, with three brown Zs drifting off it.', colours: ['#fcfcfc', '#e2e1e1', '#bbaa9c', '#cc8751', '#47403a'], edge: null,
    reserved: true,
    story: 'The artist gives the reasons as cats, naps and puns. The mat comes in eight versions. It is a millimetre thinner than most, which the cat has not noticed.',
    says: 'I try not to type loudly on that side.' },
  'dcs-mountaineering': { name: 'DCS Mountaineering: Mountains', year: 2022, seller: 'Deskhero and Daily Clack', price: 19, size: [900, 400], thick: 4, for: 'DCS Mountaineering',
    shows: 'One white line climbing and falling across pale blue, with snow on the peaks and small red marks along the way.', colours: ['#bdd6e5', '#f4f7f9', '#c5bdba', '#4f4f4f'], edge: null,
    reserved: true,
    story: 'It goes with a keycap set about climbing. The whole range is a single line with snow on top. The group buy ran a month, and the wait after it was the longer climb.',
    says: 'The space bar is base camp.' },
  'ck-transit': { name: 'Transit Deskmat', by: 'Lamp', year: 2024, seller: 'CannonKeys', price: 26, size: [900, 400], thick: 4,
    shows: 'Speckled grey all over, like the seat of a bus.', colours: ['#797579', '#817e80', '#706b70', '#8d8886'], edge: null,
    reserved: true,
    story: 'Modelled on the cloth they put on public transport seats. It has a texture, like the real thing. This is the third run, so it is not only one person\'s idea of a good time.',
    says: 'You get used to wanting your stop.' },
  'ck-stealth-navy': { name: 'CK Stealth, Navy', year: 2023, seller: 'CannonKeys', price: 26, size: [900, 400], thick: 4,
    shows: 'Plain navy, with a tiny cannon in the bottom left corner that you have to look for.', colours: ['#363c4f'], edge: null,
    story: 'The plain one. It has a rough top, stitched edges and six quiet colours. There is a smaller size, 675 by 300, for desks with other things on them.',
    says: 'It is a mat. It is under the keyboard.' },
  'up-red-fuji': { name: 'Fine Art: Red Fuji', by: 'Katsushika Hokusai', year: 2020, seller: 'Ultra PRO, for card games', price: 22.99, size: [610, 343],
    shows: 'Fuji in brick red under a blue sky of thin white clouds, dark green forest at its foot.', colours: ['#c37c69', '#42748d', '#eee0c4', '#515045', '#9f563f'], edge: null,
    art: { title: 'South Wind, Clear Sky (Red Fuji)', by: 'Katsushika Hokusai', year: 'about 1830-32', from: 'The Metropolitan Museum of Art', licence: 'Public domain' },
    story: 'It comes from the same series as the Great Wave. In that one the mountain is a small thing at the back. Here it finally gets the picture to itself.',
    says: 'The quieter one. I prefer it.' },
  'up-washington-delaware': { name: 'Fine Art: Washington Crossing the Delaware', by: 'Emanuel Leutze', year: 2020, seller: 'Ultra PRO, for card games', price: 22.99, size: [610, 343],
    shows: 'A crowded rowing boat among lumps of ice, one man standing up in it, a flag behind him, pale sky.', colours: ['#a0999c', '#3e342f', '#66503f', '#f4eff1', '#8f755c'], edge: null,
    art: { title: 'Washington Crossing the Delaware', by: 'Emanuel Leutze', year: '1851', from: 'The Metropolitan Museum of Art', licence: 'Public domain' },
    story: 'Sold for card games, and it does fine under a keyboard. A small board covers the boat and leaves the ice. Leutze painted it in 1851, and the man at the front has not sat down since.',
    says: 'The space bar goes over the oars.' },
  'up-sharaku-actor': { name: 'Fine Art: The Actor', by: 'Toshusai Sharaku', year: 2020, seller: 'Ultra PRO, for card games', price: 22.99, size: [610, 343],
    shows: 'An actor leaning forward with a hard stare and both hands spread, against flat dark grey.', colours: ['#6f6563', '#eed7bb', '#3c3d3b', '#917756', '#a8433c'], edge: null,
    art: { title: 'Kabuki Actor Otani Oniji III as Yakko Edobei', by: 'Toshusai Sharaku', year: '1794', from: 'The Metropolitan Museum of Art', licence: 'Public domain' },
    story: 'An actor from 1794, in the middle of a part. The part appears to involve wanting something of yours. Put a keyboard on him and only the hands show.',
    says: 'He is not looking at you. He is looking at the switch puller.' },
  'zz-strawberry-thief': { name: 'Strawberry Thief', by: 'William Morris', seller: 'Zazzle, printed to order', price: 39.51, size: [800, 394], thick: 3,
    shows: 'Speckled birds in pairs among leaves, flowers and strawberries on deep blue, repeating across the mat.', colours: ['#1b3649', '#253a4b', '#acadab', '#8c8b6e', '#cab18f'], edge: '#141414',
    art: { title: 'Strawberry Thief', by: 'William Morris', year: 'designed 1883', from: 'The Cleveland Museum of Art', licence: 'CC0' },
    story: 'It was a cloth before it was a mat. Morris drew the birds stealing the strawberries and then made them do it over and over. You will find a new bird about once a week.',
    says: 'That one there has the berry. They are all guilty.' },
  'zz-kanbara-snow': { name: 'Evening Snow at Kanbara', by: 'Utagawa Hiroshige', seller: 'Zazzle, printed to order', price: 39.51, size: [800, 394], thick: 3,
    shows: 'Three people bent over in deep snow on a village street at dusk, white roofs, grey hills.', colours: ['#cfc5aa', '#eadbbd', '#b7b099', '#a09886', '#68625e'], edge: '#141414',
    art: { title: 'Evening Snow at Kanbara', by: 'Utagawa Hiroshige', year: 'about 1833-34', from: 'The Metropolitan Museum of Art', licence: 'Public domain' },
    story: 'Nothing happens in it except snow and three people going home. The quietest mat on any table. It asks for silent switches.',
    says: 'I bought it in July.' },
  'zz-koson-tiger': { name: 'Tiger', by: 'Ohara Koson', seller: 'Zazzle, printed to order', price: 35.1, size: [800, 394], thick: 3,
    shows: 'A tiger lying down with its front paws out, looking to the right, on bare cream paper.', colours: ['#f1e5c5', '#dcccac', '#beae91', '#a2947c', '#7e7569'], edge: '#141414',
    art: { title: 'Tiger', by: 'Ohara Koson', year: '1900-1930', from: 'Rijksmuseum', licence: 'Public Domain Mark 1.0' },
    story: 'A tiger with nowhere to be. The print is only about 25 centimetres wide, so on a mat it is bigger than Koson ever saw it. It keeps an eye on the mouse.',
    says: 'It has watched me miss every group buy.' },
  'zz-kuniyoshi-cats': { name: 'Japanese Cats of the Edo Era', by: 'Utagawa Kuniyoshi', seller: 'Zazzle, printed to order', price: 35.1, size: [800, 394], thick: 3,
    shows: 'Dozens of cats eating, sleeping, scratching and hunting on pale pink, each with a small red label.', colours: ['#e8cdb6', '#cdb29b', '#aa8f7b', '#665d59', '#a96451'], edge: '#141414',
    art: { title: 'Cats Suggested as the Fifty-three Stations of the Tokaido', by: 'Utagawa Kuniyoshi', year: 'about 1850', from: 'Wikimedia Commons', licence: 'Public domain' },
    story: 'Other artists drew the stops on the road from Edo to Kyoto. Kuniyoshi drew cats and wrote the names of the stops beside them. It is one of the few pictures that already has the shape of a deskmat.',
    says: 'Pick a cat. Mine is the one in the basket.' },
  'zz-star-chart': { name: 'Star Chart', by: 'Frederik de Wit', seller: 'Zazzle, printed to order', price: 35.1, size: [800, 394], thick: 3,
    shows: 'Two round maps of the sky side by side, full of painted bears, crabs, snakes and a green whale, on dark blue.', colours: ['#dfd5b7', '#bcb295', '#978c6c', '#606d60', '#3a4e4d'], edge: '#141414',
    art: { title: 'Planisphaeri coeleste', by: 'Frederik de Wit', year: '1670', from: 'Wikimedia Commons', licence: 'Public domain' },
    story: 'The sky as it was sold in 1670, animals and all. The shop calls it Star Chart and leaves it at that. A mapmaker called Frederik de Wit did the work.',
    says: 'My Escape key is somewhere near the bear.' },
  'zz-farmhouse-provence': { name: 'Farmhouse in Provence', by: 'Vincent van Gogh', seller: 'Zazzle, printed to order', price: 39.51, size: [800, 394], thick: 3,
    shows: 'A yellow field with a man in it, a stone wall and farmhouse behind, bright turquoise sky.', colours: ['#c19d33', '#abe2da', '#978638', '#bdb4a1', '#466d55'], edge: '#141414',
    art: { title: 'Farmhouse in Provence', by: 'Vincent van Gogh', year: '1888', from: 'National Gallery of Art, Washington', licence: 'CC0' },
    story: 'Not the famous one with the stars. This one is a farm in the heat, with one man walking into the hay. It goes with anything yellow, and nothing else.',
    says: 'I had a grey desk. I got tired of it.' },
  'zz-cosmic-cliffs': { name: 'Cosmic Cliffs', by: 'the Webb telescope', seller: 'Zazzle, printed to order', price: 38.07, size: [800, 394], thick: 3,
    shows: 'Orange-brown clouds of gas like a ridge of hills, with blue sky and stars above.', colours: ['#7c554c', '#284783', '#a16d4e', '#4b3133', '#202537'], edge: '#141414',
    art: { title: 'Cosmic Cliffs in the Carina Nebula (NIRCam)', by: 'James Webb Space Telescope', year: '2022', from: 'ESA/Webb, weic2205a', licence: 'CC BY 4.0', link: 'https://creativecommons.org/licenses/by/4.0/', credit: 'NASA, ESA, CSA, and STScI' },
    story: 'The hills are gas, and the stars above them are new. The picture came out in July 2022. Now somebody rests a mouse on it.',
    says: 'It is the only landscape I own, and it is not land.' },
  'zz-haeckel-hummingbirds': { name: 'Hummingbirds', by: 'Ernst Haeckel', seller: 'Zazzle, printed to order', price: 37.13, size: [800, 394], thick: 3,
    shows: 'The same plate of hummingbirds among green leaves, three times in a row.', colours: ['#78815d', '#d2e4d5', '#2c2819', '#4f5636', '#9d512b'], edge: '#141414',
    art: { title: 'Trochilidae, Kolibris, plate 99 of Kunstformen der Natur', by: 'Ernst Haeckel, printed by Adolf Giltsch', year: '1904', from: 'Library of Congress', licence: 'No known restrictions on publication' },
    story: 'A printed plate from 1904, by a man who drew nature very tidily. The mat has it three times, in case you missed a bird. The keyboard usually covers the middle one.',
    says: 'Two out of three are visible. That is a good rate.' },
  'zz-haeckel-jellyfish': { name: 'Haeckel Jellyfish', by: 'Ernst Haeckel', seller: 'Zazzle, printed to order', price: 35.1, size: [800, 394], thick: 3,
    shows: 'Blue-green jellyfish with trailing tentacles, the same plate printed over and over on cream.', colours: ['#ebe1d4', '#abbbba', '#88a9ae', '#6797a2', '#3d8193'], edge: '#141414',
    art: { title: 'Leptomedusae. - Faltenquallen', by: 'Ernst Haeckel', year: '1904', from: 'Library of Congress', licence: 'No known restrictions on publication' },
    story: 'Haeckel was a zoologist first. In 1904 Adolf Giltsch turned this plate into a print on stone, every tentacle of it, which must have been a long week.',
    says: 'Tentacles go under the space bar. Best not to ask.' },
  'zz-audubon-curlew': { name: 'Long-billed Curlew', by: 'Robert Havell Jr after Audubon', seller: 'Zazzle, printed to order', price: 35.1, size: [800, 394], thick: 3,
    shows: 'Two brown curlews in tall green grass, a pale pinkish sky, Charleston small on the horizon.', colours: ['#b9ac9e', '#cec4b5', '#857d6c', '#6d685b', '#53514b'], edge: '#141414',
    art: { title: 'Long-billed Curlew', by: 'Robert Havell Jr after John James Audubon', year: '1834', from: 'National Gallery of Art, Washington', licence: 'CC0' },
    story: 'Plate 231 of Audubon\'s Birds of America, printed in 1834. The small town on the horizon is Charleston. The curlews came first in the picture and got all the room.',
    says: 'That bill could reach the function row.' },
  'zz-bronckhorst-insects': { name: 'Studies of Insects', by: 'Johannes Bronckhorst', seller: 'Zazzle, printed to order', price: 39.51, size: [800, 394], thick: 3,
    shows: 'A cicada, beetles, a red ladybird and a spider, set out one by one on cream paper.', colours: ['#e2d6c7', '#c7b49e', '#a48d7b', '#7e685e', '#413936'], edge: '#141414',
    art: { title: 'Studies of Insects', by: 'Johannes Bronckhorst', year: 'about 1665-1727', from: 'The Cleveland Museum of Art', licence: 'CC0' },
    story: 'Painted some time between 1665 and 1727, with a magnifying glass and a very fine brush. The real sheet is about the size of a laptop. Here everything has grown, including the spider.',
    says: 'Every bug on it was there when I bought it.' },
  'zz-homer-gulf-stream': { name: 'The Gulf Stream', by: 'Winslow Homer', seller: 'Zazzle, printed to order', price: 36.54, size: [800, 394], thick: 3,
    shows: 'A man lying on a broken boat in dark blue-green waves, with sharks in front.', colours: ['#233433', '#121819', '#37534e', '#9b9074', '#60402a'], edge: '#141414',
    art: { title: 'The Gulf Stream', by: 'Winslow Homer', year: '1899, reworked by 1906', from: 'The Metropolitan Museum of Art', licence: 'Public domain' },
    story: 'It is dated 1899, but Homer went back to it and was still changing it by 1906. That is seven years with the same sharks. The man in the boat is not looking at them.',
    says: 'My Mondays look like this, with fewer sharks.' },
  'zz-cassatt-blue-armchair': { name: 'Little Girl in a Blue Armchair', by: 'Mary Cassatt', seller: 'Zazzle, printed to order', price: 39.51, size: [800, 394], thick: 3,
    shows: 'A bored girl slumped in a turquoise armchair, a small dog asleep in the next one.', colours: ['#1a6670', '#458d94', '#50554a', '#1a3031', '#c9c6ba'], edge: '#141414',
    art: { title: 'Little Girl in a Blue Armchair', by: 'Mary Cassatt', year: '1878', from: 'National Gallery of Art, Washington', licence: 'CC0' },
    story: 'Degas helped with the background. The dog was Cassatt\'s own, a Brussels Griffon called Baptiste. He found the one correct way to sit for a portrait, which is asleep.',
    says: 'That is how I sit at my desk too.' },
  'zz-monet-parasol': { name: 'Woman with a Parasol', by: 'Claude Monet', seller: 'Zazzle, printed to order', price: 42.12, size: [800, 394], thick: 3,
    shows: 'A woman in white under a green parasol, against a windy blue sky full of torn cloud.', colours: ['#a1b6c7', '#869eb3', '#cbcecc', '#6486a4', '#385a42'], edge: '#141414',
    art: { title: 'Woman with a Parasol - Madame Monet and Her Son', by: 'Claude Monet', year: '1875', from: 'National Gallery of Art, Washington', licence: 'CC0' },
    story: 'This is Camille, Monet\'s wife, on a hill in 1875. He worked so fast that bits of bare canvas still show. Their son Jean stands behind her in the painting, but the mat cuts him off.',
    says: 'Full sun all day, and my keycaps never fade.' },
  'zz-turner-parliament': { name: 'The Burning of the Parliament', by: 'J. M. W. Turner', seller: 'Zazzle, printed to order', price: 39.51, size: [800, 394], thick: 3,
    shows: 'An orange blaze in the middle, the same blaze again in the Thames, grey-green sky all round.', colours: ['#706851', '#8d7f62', '#b6894a', '#956333', '#c0a671'], edge: '#141414',
    art: { title: 'The Burning of the Houses of Lords and Commons, 16 October 1834', by: 'Joseph Mallord William Turner', year: '1835', from: 'The Cleveland Museum of Art', licence: 'CC0' },
    story: 'Parliament burned on the night of 16 October 1834, and Turner was there to see it. He painted it twice. The one on this mat is in Cleveland, a safe distance from Westminster.',
    says: 'The warmest mat I own. Only to look at.' },
  'zz-ruysch-flowers': { name: 'Rachel Ruysch Still Life', by: 'Rachel Ruysch', seller: 'Zazzle, printed to order', price: 42.08, size: [800, 394], thick: 3,
    shows: 'Roses, poppies and an orange marigold crowded together on near-black.', colours: ['#201e1a', '#46382b', '#944324', '#9f816b', '#b3a899'], edge: '#141414',
    art: { title: 'Still Life with Flowers on a Marble Tabletop', by: 'Rachel Ruysch', year: '1716', from: 'Rijksmuseum', licence: 'Public domain' },
    story: 'More than ten kinds of flower, and they do not all bloom at the same time. The bunch could hardly have stood in one vase. Ruysch put it together in paint in 1716, where nothing wilts.',
    says: 'No vase, no water, no petals in the switches.' },
  'zz-saturn-eclipse': { name: 'Saturn Eclipsing the Sun', by: 'NASA/JPL-Caltech/SSI', seller: 'Zazzle, printed to order', price: 38.07, size: [800, 394], thick: 3,
    shows: 'Saturn as a dark ball lit from behind, gold rings round it and one wide faint blue ring on black.', colours: ['#07080b', '#191b25', '#2e3241', '#455074', '#5f5949'], edge: '#141414',
    art: { title: 'The Day the Earth Smiled (PIA17172)', by: 'Cassini spacecraft', year: '2013', from: 'NASA', licence: 'no copyright in the United States', credit: 'NASA/JPL-Caltech/SSI' },
    story: 'Cassini took it on 19 July 2013 from behind Saturn, with the Sun hidden. Seven moons are in it, and so is Earth, as one dot. If you were alive that day, you are on this mat.',
    says: 'I am on this one. You need good eyes.' },
  'zz-earthrise': { name: 'Earthrise', by: 'NASA, Apollo 8', seller: 'Zazzle, printed to order', price: 35.1, size: [800, 394], thick: 3,
    shows: 'Half of a blue and white Earth above the grey edge of the Moon, black all round.', colours: ['#000000', '#777877', '#959592', '#83a2c1', '#d9e1e6'], edge: '#141414',
    art: { title: 'Earthrise (AS08-14-2383)', by: 'Apollo 8 crew', year: '24 December 1968', from: 'NASA', licence: 'no copyright in the United States', credit: 'NASA' },
    story: 'Taken from Apollo 8 on Christmas Eve 1968, on the first trip people made round the Moon. They went to look at the Moon. This is the picture everyone kept.',
    says: 'Home row is somewhere in the blue part.' },
  'zz-cape-cod-chart': { name: 'Cape Cod Bay Chart 13246', by: 'NOAA Office of Coast Survey', seller: 'Zazzle, printed to order', price: 37.85, size: [800, 394], thick: 3,
    shows: 'White water full of tiny depth numbers, with the hook of Cape Cod in tan.', colours: ['#f9f9fa', '#e5e1d2', '#d0cfc0', '#bcbea9', '#736c6a'], edge: '#141414',
    art: { title: 'Chart 13246, Cape Cod Bay', by: 'NOAA Office of Coast Survey', year: 'August 2023 edition', from: 'NOAA', licence: 'free to use', credit: 'NOAA\'s Historical Map & Chart Collection' },
    story: 'A real chart, the August 2023 edition, from the people who measure the American coast. Every small number is a depth. It was meant for ships, and now a mouse goes aground on it.',
    says: 'I have run aground at Provincetown twice.' },
  'zz-morris-peacock-dragon': { name: 'Peacock and Dragon', by: 'William Morris', seller: 'Zazzle, printed to order', price: 42.08, size: [800, 394], thick: 3,
    shows: 'Pairs of peacocks and pairs of orange dragons among olive leaves, on gold and buff.', colours: ['#a98f6f', '#695e41', '#9f795c', '#826f52', '#9a563e'], edge: '#141414',
    art: { title: 'Peacock and Dragon', by: 'William Morris', year: '1878', from: 'The Cleveland Museum of Art', licence: 'CC0' },
    story: 'Morris made this pattern in 1878 for cloth, and the piece in Cleveland is the real thing. A mat is cloth too, so the birds and the dragons have not had to move far.',
    says: 'The dragons guard the Enter key. Badly.' },
  'oi-nautilus-2': { name: 'GMK Nautilus 2', by: 'Zambumon', year: 2020, seller: 'Oblotzky, Dixie Mech', size: [900, 400], thick: 4,
    shows: 'Deep sea blue, covered edge to edge by one fine maze-like line a shade lighter.', colours: ['#11233c', '#124666', '#113452'], edge: null,
    reserved: true,
    story: 'The pattern is a space-filling curve, a line that folds until it has been everywhere. The keycaps it goes with come from Twenty Thousand Leagues Under the Sea. Much the same plan.',
    says: 'Follow the line with a finger. See you in an hour.' },
  'dc-bingsu-r2-beans': { name: 'GMK Bingsu R2: Beans', by: 'Onefiftynine', year: 2021, seller: 'Daily Clack and others', size: [900, 400], thick: 4, for: 'GMK Bingsu R2',
    shows: 'Six plump red beans with small smiling faces, dark plum on dusty mauve. One is winking.', colours: ['#816d78', '#564250', '#362932', '#faf7fd'], edge: null,
    reserved: true,
    story: 'Bingsu is Korean shaved ice, and red beans go with it. The keycaps take their colours from the beans and the ice, with Korean letters on them. The mat skipped the ice and kept the beans.',
    says: 'The one at the end winks. I have stopped winking back.' },
  'kono-camping-r3': { name: 'GMK Camping R3', by: 'Kingnestea and Monkey6', year: 2021, seller: 'Kono, Daily Clack, Oblotzky', price: 17, size: [900, 400], thick: 4,
    shows: 'A red tent and a campfire by a river, green hills, a low orange sun and a pale cream sky.', colours: ['#f1e9de', '#083a3a', '#6c8c75', '#94b7bb', '#65373a'], edge: null,
    reserved: true,
    story: 'The third trip for this set, and the mat got a new design for it. There is a tent, a river and a fire, and nobody in sight. They have all gone back to the car for a charger.',
    says: 'No signal, no email. Just me and the tent.' },
  'dh-mizu-r2-koi': { name: 'GMK Mizu R2: Koi', by: 'Rensuya', year: 2025, seller: 'Deskhero, Oblotzky', price: 27, size: [900, 400], thick: 4, for: 'GMK Mizu R2',
    shows: 'Two pale koi circling the sign for water, with thin pale rings round them, on deep navy.', colours: ['#081f40', '#a9c2d7', '#dfe1e5', '#69819c', '#374e6a'], edge: null,
    reserved: true,
    story: 'Mizu is Japanese for water, and the sign between the two fish says the same. One koi is filled in and the other is only an outline, as if somebody drew the second from memory.',
    says: 'I feed them crumbs. They are very calm about it.' },
  'oi-dracula-v2-eye': { name: 'GMK Dracula V2: Eye', by: 'pikku-allu', year: 2021, seller: 'Omnitype, Oblotzky, others', price: 25, size: [900, 400], thick: 4, for: 'GMK Dracula V2',
    shows: 'Rows of small crossed-out eyes, dark on slate blue.', colours: ['#45485a', '#282b3a', '#373a4a'], edge: '#2e3140',
    reserved: true,
    story: 'Dracula is a colour scheme for code by Zeno Rocha, and the keycaps borrow it. The pattern is the crossed-out eye that sits beside password boxes. There is about one for every password you have.',
    says: 'It has seen my passwords. It says it has not.' },
  'dh-dmg-3-console': { name: 'GMK DMG 3: Console', by: 'futurecrime', year: 2021, seller: 'Deskhero, Oblotzky', price: 26, size: [900, 400], thick: 4, for: 'GMK DMG 3',
    shows: 'The top half of a grey handheld console: blank green screen, red power light, two thin stripes.', colours: ['#e0e3e3', '#818186', '#6c7f53', '#891654', '#eb4861'], edge: null,
    reserved: true,
    story: 'The keycaps take their colours from the old grey Game Boy, and the mat is the machine itself, grown to the width of a desk. It goes in the washing machine. The original did not.',
    says: 'I keep looking for the volume wheel.' },
  'dh-metropolis-2': { name: 'GMK Metropolis 2', by: 'Nephlock', year: 2021, seller: 'Deskhero, Oblotzky', price: 26, size: [900, 400], thick: 4,
    shows: 'Teal, yellow and red lines that branch like a train map, on near-black blue.', colours: ['#0f1f2d', '#52b2a6', '#ce4135', '#ebb84f', '#a2b890'], edge: null,
    reserved: true,
    story: 'The lines leave together on the left and part on the right, like trains or old friends. The shops also sold Midnight, the same map with every line in teal, which is how you lose a visitor.',
    says: 'The red line is always late.' },
  'ot-80082-hypno': { name: 'GMK 80082: Hypno 8008', by: 'Omnitype', year: 2020, seller: 'Omnitype, Oblotzky', price: 18, size: [900, 400], thick: 4, for: 'GMK 80082',
    shows: 'Pink, slate and near-black rings spreading out from a cloud shape in the middle.', colours: ['#6e7886', '#2c2f38', '#cf5069'], edge: null,
    reserved: true,
    story: 'One shop says the keycaps were inspired by a bra, and sells them with a straight face. The mat has nothing to add. It goes round and round in the same pink and grey.',
    says: 'Do not stare at it. I lost a lunch break.' },
  'nk-serika-2': { name: 'GMK Serika 2: Serika', by: 'Zambumon', year: 2020, seller: 'NovelKeys, Oblotzky, others', price: 25, size: [900, 400], thick: 4, for: 'GMK Serika 2',
    shows: 'Yellow and charcoal flower wheels in all four corners, pale grey with a faint pattern between.', colours: ['#d7d5db', '#ceccd2', '#515055', '#d9cc1f', '#8f883f'], edge: '#272729',
    reserved: true,
    story: 'Most mats put the picture in the middle, where the keyboard sits on it. Zambumon put this one in the corners. The keycaps are beige and yellow, and the yellow did not want to be missed.',
    says: 'The corners do the talking. The middle just works.' },
  'ck-1928': { name: '1928', by: 'Beesley', year: 2024, seller: 'CannonKeys', price: 23, size: [900, 400], thick: 4, for: 'NicePBT 1928',
    shows: 'A paddle steamer in black line at the left, puffing one black cloud. The rest is plain grey.', colours: ['#b7b6bc', '#14161d', '#d0d0d8', '#404148'], edge: null,
    reserved: true,
    story: 'The steamboat is where a certain mouse first turned up, in 1928. The shop does not say which mouse, only that he is famous. The mat came in January 2024, the month that film became free to use.',
    says: 'There is a mouse on it. It is wireless.' },
  'grovemade-wool-felt': { name: 'Wool Felt Desk Pad, Dark Grey', seller: 'Grovemade', price: 100, size: [965, 400], thick: 3.5,
    shows: 'Dark grey wool felt flecked with lighter fibres, with a small dark tag at one end.', colours: ['#605e65', '#626167'], edge: null,
    story: 'German merino wool, about three and a half millimetres of it. The maker says it is not for writing on, and for the mouse it suggests another pad. It is honest about being a blanket.',
    says: 'It is a jumper. My keyboard was cold.' },
  'ss-qck-5xl': { name: 'QcK 5XL', year: 2020, seller: 'SteelSeries', price: 99.99, size: [1600, 800], thick: 3,
    shows: 'Plain black cloth with a small white logo in one corner. Mostly you notice the size.', colours: ['#212122', '#0d0d0d', '#3b3d40'], edge: null,
    story: 'The first thing SteelSeries ever made was a mousepad. It says it tried 751 surfaces before this cloth. In 2020 it made one 1.6 metres wide, and a news site compared it with a bed.',
    says: 'I did not buy a mat. I carpeted the desk.' },
};

export const MATS = Object.fromEntries(Object.entries({ ...ALL, ...PAINTED, ...MORE, ...DRAWN, ...MORE2 }).filter(([id, m]) => !m.art || PICTURED.has(id)).map(([id, m]) => [id, { id, ...m, ...(m.art && { picture: `assets/mats/${id}.png`, look: m.look ?? LOOK[id] }), ...(m.reserved && OURS[id] && { picture: `assets/mats/${id}.png`, ours: OURS[id] }) }]));

/** Who made it and when, for under its name. An old picture has its own year and not that of the mat. */
export const matLine = (m) => [m.by ? `by ${m.by}` : `from ${m.seller}`, m.art ? m.art.year : m.year].filter(Boolean).join(', ');

/** Is there anything on it to look at? The others are nothing but a colour, or a few of them, in real life too. */
export const hasArt = (m) => !!m.picture;

/** What a picture of it is, for somebody who can't see it. */
export const matAlt = (m) => (m.reserved ? `${m.name}, with a drawing of our own: ${m.ours}` : `${m.name}: ${m.shows}`);

/** What has to be said about the picture: where it came from, or why it is another one. */
export const matCredit = (m) => (m.reserved ? 'The art on the real one is not ours to copy, so this drawing is our own, on the same theme.' : m.art ? `Redrawn in pixels for this game. Original: ${m.art.credit ?? m.art.from}, ${m.art.licence.replace(/^(Public domain|No )/, (s) => s.toLowerCase())}.` : null);

/** How many dots a mat is across and down, from its size in millimetres. A dot is 4 stage pixels, as on the game's own mats, and a key is 22 of those. */
export const matDots = ([wide, tall]) => [wide, tall].map((mm) => Math.round((mm * 22) / 19.05 / 4));

const edgeOf = (m) => m.edge ?? mix(m.colours[0], '#17131c', 0.35);

/** The drawings, each fetched once. If one can't be, the next one who wants it asks again. */
const pictures = new Map();
function pictureOf(file) {
  if (!pictures.has(file)) { const img = new Image(); img.addEventListener('error', () => pictures.delete(file)); img.src = file; pictures.set(file, img); }
  return pictures.get(file);
}

/** The whole mat from above, with its stitched edge. Its art may turn up later, and by then frame.js may have made the canvas larger. */
export function drawMat(canvas, m) {
  const ctx = canvas.getContext('2d'), { width: w, height: h } = canvas, dot = (c, x, y, a = 1, b = 1) => { ctx.fillStyle = c; ctx.fillRect(x, y, a, b); };
  const stitch = () => { const edge = edgeOf(m), light = mix(edge, '#ffffff', 0.25); dot(edge, 0, 0, w); dot(edge, 0, h - 1, w); dot(edge, 0, 0, 1, h); dot(edge, w - 1, 0, 1, h); for (let i = 1; i < w; i += 3) { dot(light, i, 0); dot(light, i, h - 1); } for (let j = 1; j < h; j += 3) { dot(light, 0, j); dot(light, w - 1, j); } };
  const paint = (art) => { ctx.save(); ctx.scale(canvas.width / w, canvas.height / h); ctx.imageSmoothingEnabled = false; ctx.drawImage(art, 0, 0, w, h); stitch(); ctx.restore(); };
  // Cloth isn't quite one colour.
  const [ground] = m.colours, up = mix(ground, '#ffffff', 0.05), down = mix(ground, '#17131c', 0.06);
  dot(ground, 0, 0, w, h);
  let from = 0;
  for (const [share, c] of m.bands ?? []) { const to = from + share; dot(c, 0, Math.round(from * h), w, Math.round(to * h) - Math.round(from * h)); from = to; }
  if (!m.bands) for (let j = 0; j < h; j++) for (let i = (j * 7) % 5; i < w; i += 5) dot((i * 31 + j * 17) % 3 ? up : down, i, j);
  stitch();
  if (!m.picture) return;
  const img = pictureOf(m.picture);
  if (img.complete && img.naturalWidth) paint(img); else img.addEventListener('load', () => paint(img), { once: true });
}

/** The mat close by, under a keyboard, as hall.css paints it. Its dots get bigger by a whole number, until it is over all of a table of this size. */
export function matStyle(el, m, [wide, tall]) {
  el.style.setProperty('--mat-colour', m.colours[0]);
  el.style.setProperty('--mat-edge', edgeOf(m));
  if (m.bands) { let from = 0; el.style.setProperty('--mat-size', '100% 100%'); el.style.setProperty('--mat-picture', `linear-gradient(${m.bands.map(([share, c]) => { const at = from; from += share; return `${c} ${at * 100}% ${from * 100}%`; }).join()})`); }
  if (!hasArt(m)) return;
  const [w, h] = matDots(m.size), by = Math.ceil(Math.max(wide / w, tall / h));
  el.style.setProperty('--mat-size', `${w * by}px ${h * by}px`);
  el.style.setProperty('--mat-picture', `url("${new URL(m.picture, document.baseURI)}")`);
}
