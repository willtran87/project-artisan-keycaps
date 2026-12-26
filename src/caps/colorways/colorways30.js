// Colorways matched by eye to archive photos, for the sculpts in models58.js and
// models59.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED30 = {
  // --- Jelly Key: Shangri La Flows series
  k755c79dc: [
    { name: 'The Deity’s tear Lake', art: 'shangrilake', finish: { body: '#d0d0d4', crack: '#50525a', stone: '#a4a5ab' } },
    { name: 'Hymning Stream', art: 'shangristream', finish: { body: '#eca45c', crack: '#a04228', stone: '#d87c40' } },
  ],
  // --- Jelly Key: Vicious Orc
  kf9a4a0a8: [
    { name: 'Grey/Pink', finish: { body: '#77787b', hair: '#f58c90', eye: '#f08a8e', tusk: '#f58c90', socket: '#2c2b2e' } },
    { name: 'Salted Orc/Green', finish: { body: '#38a866', hair: flaked('#4a2220', '#8a4a3c', 0.12), brow: '#2a2829', eye: '#5a1418', tusk: '#f1efec', socket: '#123c26' } },
  ],
  // --- Jelly Key: Umbrella
  kdb0a8a5a: [
    { name: 'Black', finish: { body: '#2c1014', panel: '#f4f2ee', glow: '#c01a1c' } },
    { name: 'White', finish: { body: clear('#f0203c', 0.45), panel: '#c4caca', seam: '#8a7c7c', glow: clear('#ff8a68', 0.5) } },
  ],
  // --- Jelly Key: W
  kffbb34f3: [
    { name: 'Red - White', finish: { body: '#f0eff0', block: '#d2d8dc', line: '#b4bcc2', ink: '#cc1238', clot: '#780c26' } },
    { name: 'Cyan - White', finish: { body: '#f0eff0', block: '#d6dadb', line: '#b8bfc2', ink: '#62c8bc', clot: '#94d8ce' } },
  ],
  // --- Jelly Key: Trass & Lava
  kc8425860: [
    { name: 'Cherry', finish: { body: '#1d1a1d', smoke: '#ecccca', haze: '#94666c', dim: '#4c3038', ember: '#e42840' } },
    { name: 'Topre', finish: { body: '#1c1c1f', smoke: '#dcdce0', haze: '#8a8a90', dim: '#434348' } },
  ],
  // --- Jelly Key: Artifact series: Infinite Abyss
  k24db7f4e: [
    { name: 'Infinite Abyss', finish: { body: '#f6e0bc', seam: '#cea87a', char: '#9c7448', pool: '#f41c9c', mid: '#b41464', deep: '#782430' } },
  ],
  // --- Jelly Key: Artifact series: Raindance Temple
  k27060b85: [
    { name: 'Raindance Temple', finish: { body: '#f0e2c4', moat: '#5c4440', teal: '#2c94a0', deep: '#1c5870', red: '#d84440', orange: '#ec8038', tan: '#b88c64' } },
  ],
  // --- Jelly Key: Canada Flag
  kb5f4a1e8: [
    { name: 'Canada Flag', finish: { body: '#f0f0f0', band: flaked('#d0101c', '#ff5a5a', 0.1), leaf: '#c00c24' } },
  ],
  // --- Jelly Key: Charming Mermaid
  kcb92f2d3: [
    { name: 'Charming Mermaid (never sale before)', finish: { body: flaked('#7898ac', '#b4ccd8', 0.2), rim: { c: ['#4c6438', '#7c8040', '#b89c50'], mix: 'marble', scale: 2 }, sea: marble('#14484e', '#2c8088', '#4c9ca0'), hair: '#c8e4ea', skin: '#d4e0d4', band: '#c42438', tail: flaked('#b82c24', '#ff8a50', 0.25), scale: flaked('#7838b0', '#d8a0ff', 0.3) } },
  ],
  // --- Jelly Key: Crystal Chronicles
  ke57d67f0: [
    { name: 'Crystal Chronicles', finish: { body: { c: ['#30d4dc', '#20a8d8', '#1c80c0', '#1a70b0'], mix: 'fade', axis: 'z', clear: 0.4 }, scale: '#bc5c36', core: '#d07450', edge: '#142840' } },
  ],
  // --- Jelly Key: First Light
  k998e759c: [
    { name: 'First Light (never sale before)', finish: { body: marble('#d89014', '#eca820', '#f0b83c'), light: '#fcd45c', ember: marble('#d84c14', '#e87818'), wood: '#ecc48c', grain: '#cc9458', bark: '#7c4a24' } },
  ],
  // --- Jelly Key: Golden Rooster Emblem
  k47518269: [
    { name: 'Golden Rooster Emblem (Limited Edition)', finish: { body: flaked('#e0ac1c', '#fff0a0', 0.2), comb: clear('#e4183c', 0.35), eye: '#17151a', blush: '#b8281c' } },
  ],

  // --- Jelly Key: Honored Samurai
  k37c86f9b: [
    { name: 'Honored Samurai (never sale before)', finish: { body: { c: '#c46c7c', clear: 0.35, flake: '#f0c0cc', density: 0.08 }, gold: { c: ['#b87c34', '#d89c48', '#a4682c'], mix: 'marble', flake: '#ffe08c', density: 0.12 }, mask: '#9c1428', cloth: '#e42436', hair: '#f6eeea', crest: '#fcd070', mouth: '#2a0a10', edge: '#f0cc98' } },
  ],
  // --- Jelly Key: Hypercube
  kfc790aee: [
    { name: 'Hypercube (never sale before)', finish: { body: '#222126', bar: { c: '#dc1880', clear: 0.4 }, shine: '#b8b8c0' } },
  ],
  // --- Jelly Key: Japan Flag
  k7c791d5: [
    { name: 'Japan Flag', finish: { body: { c: '#f2f2f3', clear: 0.2 }, coat: clear('#f8f8fa', 0.45), sun: '#ff4a54' } },
  ],
  // --- Jelly Key: Jelly Hazard (
  kcee5526a: [
    { name: 'Jelly Hazard V1 (04/2017)', finish: { body: clear('#d2ccb6', 0.25), top: { c: '#d8ccb6', matte: true }, heart: clear('#b8ae90', 0.3), foot: clear('#c8b8a8', 0.45) } },
  ],
  // --- Jelly Key: Jelly Saga: Christmas Treat
  ked967530: [
    { name: 'Jelly Saga – Christmas Treat', finish: { body: '#f4f2f6', red: { c: '#ff2a28', clear: 0.15 } } },
  ],
  // --- Jelly Key: JingleKey
  kd511a7b9: [
    { name: 'JingleKey', finish: { body: clear('#b4d8a0', 0.5), leaf: clear('#74c840', 0.4), pine: clear('#1c7450', 0.2), red: { c: '#ff2a30', clear: 0.15 }, rim: '#ffbc80', swirl: '#ff9468', line: '#0e3c30' } },
  ],
  // --- Jelly Key: Justice 4 Medusa
  k7d8ab78d: [
    { name: 'Justice 4 Medusa', finish: { body: clear('#dcdcd6', 0.4), stone: clear('#cce6d8', 0.55), face: '#4460dc', hair: '#28282c', flower: '#e04c30' } },
  ],
  // --- Jelly Key: Minion Orc
  kf924b5d8: [
    { name: 'Minion Orc', finish: { body: '#243870', face: '#8c2030', armor: '#ceac74', tooth: '#f6f0e0', eye: '#26080e', gum: '#561420', crack: '#4c3418' } },
  ],
  // --- Jelly Key: Pitbull Dog
  k567db300: [
    { name: 'Pitbull Dog (never sale before)', finish: { body: '#909092', ear: '#78787a', eye: '#17161a', nose: '#1e1d20', jowl: '#f8f8f8', crease: '#525254' } },
  ],
  // --- Jelly Key: Reindeer Fiesta
  k96f2ad60: [
    { name: 'Reindeer Fiesta (not for sale)', finish: { body: clear('#1c9c3c', 0.35), snow: '#f6f6f8', fur: '#7c4030', nose: '#f43034', antler: '#b86c44', star: '#fccc2c' } },
  ],
  // --- Jelly Key: Retro TV series: Pac Man
  k62161f39: [
    { name: 'Pac Man (not for sale)', finish: { body: '#98989a', rim: '#b4b4b6', screen: '#141316', wall: '#2468bc', pac: '#f4cc24', ghost1: '#f6ece8', ghost2: '#c81c24', ghost3: '#f88434', button: '#d4d4d6', vent: '#2c2c30' } },
  ],
  // --- Jelly Key: Rooster Emblem
  ke7f76072: [
    { name: 'Rooster Emblem', finish: { body: '#f4f4f6', comb: '#f42028', eye: { c: '#0e0d11', matte: true }, beak: '#fcd434', blush: '#d81c24' } },
  ],

  // --- Jelly Key: Starry Night
  kfb6e94c0: [
    { name: 'Starry Night', art: 'starrynightdust', finish: { body: { c: ['#141d3e', '#1c2850'], mix: 'marble', clear: 0.35, flake: '#b8ccff', density: 0.1 } } },
  ],
  // --- Jelly Key: Terix
  kee21dfd1: [
    { name: 'Terix (never sale before)', finish: { body: { c: '#e9e9ee', clear: 0.3 }, red: '#ec3454', yellow: '#f4d81e', blue: '#1c9cd8', cyan: '#14b8d0', green: '#48c838', pink: '#e88ab8', purple: '#6a4a90' } },
  ],
  // --- Jelly Key: The Abandoned Maze
  kd26b28ad: [
    { name: 'The Abandoned Maze (04/2018)', finish: { body: metal('#a8765a'), groove: { c: '#4a3026', matte: true } } },
  ],
  // --- Jelly Key: USA Flag
  k67618eff: [
    { name: 'USA Flag', finish: { body: '#efe6de', glitter: flaked('#cc1c24', '#ff7a68', 0.3), red: '#96141e', white: '#f8f4f0', blue: fade('y', '#1c5cb8', '#1a2a6a'), star: '#fbf6ec' } },
  ],
  // --- Jelly Key: Uzumaki
  k4ce22361: [
    { name: 'Uzumaki', finish: { body: { c: ['#d85a5e', '#eeb0ae'], mix: 'marble', clear: 0.3 }, white: '#fbe8e8', red: '#e6242c', pink: '#f04aa8', pale: '#f6b4c0', line: '#c88a94', dark: '#8c1018', strand: '#ff7420' } },
  ],
  // --- Jelly Key: Uzumaki Princess
  k24db5823: [
    { name: 'Uzumaki Princess', finish: { body: { c: ['#f4eff6', '#e4dcee'], mix: 'marble', clear: 0.15 }, red: '#d4163a', roll: '#efe2ea', line: '#c0a4b8', dark: '#8c0a26', smoke: '#e88aa4' } },
  ],
  // --- Jelly Key: League of Legends: Kindred
  k5044316: [
    { name: 'Kindred (never sale before)', finish: { body: { c: '#b8b0b2', clear: 0.2 }, mask: { c: ['#2c78c0', '#1c4a98'], mix: 'marble', metal: true }, eye: '#a890c8', rim: '#18224e', horn: '#2a3cc8', fur: { c: ['#8450b0', '#5c3890'], mix: 'marble' }, shade: '#33205c', wolf: { c: '#2468a8', metal: true }, ear: '#8a6a9c', jaw: '#7a3a98', mouth: '#2c1440', tooth: '#b89ac8' } },
  ],
  // --- Jelly Key: Daruma Doll series
  k6ab5f4d6: [
    { name: 'Daruma Doll (not for sale)', art: 'darumacloud', finish: { body: { c: ['#c048a4', '#cc50a8'], mix: 'marble' }, rim: '#efe2d0', face: '#ecdcc2', brow: '#f2e6cc', pit: '#8c2a6c', nose: '#f0e2c6', eye: '#ece0c8', lip: '#c050a8', leaf: '#dc78cc' } },
  ],
  // --- Jelly Key: Arowana
  ke2d521ed: [
    { name: 'Arowana (not for sale)', finish: { body: { c: ['#e2ea90', '#d2e27c'], mix: 'marble', clear: 0.35 }, fish: metal('#c08a20'), fin: '#c87820', foam: '#f2f6e0', deep: '#dcdc74', petal: '#fbf6ee', bud: '#f4a8a4', pool: { c: '#dfe2b4', clear: 0.35 }, silt: '#8c6a34', back: { c: ['#e8b080', '#dcb070'], mix: 'marble', clear: 0.35 } } },
  ],
  // --- Jelly Key: Jelly Saga series
  k1d293e2c: [
    { name: 'Jelly Saga (never sale before)', finish: { body: '#f4ecec', cloud: { c: ['#efe8da', '#e2dcc8'], mix: 'marble', clear: 0.2 }, blush: { c: ['#f8a498', '#f8c0b0'], mix: 'marble', clear: 0.2 }, ink: '#f03428', dark: '#a01420', rust: '#d8782c', sky: '#4a9ac0', smoke: '#faf6ee' } },
  ],
  // --- Jelly Key: Mono Kaleidoscope gaming kit
  ke231682e: [
    { name: 'Red Velvet', finish: { body: { c: '#dc2a2a', matte: true }, groove: '#8c1216' } },
    { name: 'Golden Prism', finish: { body: { c: '#d89a24', matte: true }, groove: '#8a5610' } },
    { name: 'Prussian Vector', finish: { body: { c: '#5a4694', matte: true }, groove: '#2c1e5c' } },
    { name: 'Baby Blue', finish: { body: { c: '#129ae8', matte: true }, groove: '#0a5ca4' } },
    { name: 'Silvery', finish: { body: { c: '#a8b0aa', matte: true }, groove: '#66706a' } },
  ],
  // --- Jelly Key: Puptopia Artisan Keycap Series: First of many
  k804f429f: [
    { name: 'Year of the Dog', finish: { body: { c: '#d8a648', flake: '#fff0b0', density: 0.05 }, box: '#f0566c', inner: '#d83c54', nose: '#f08078', paw: '#d8a648', badge: '#f0dc9c', word: '#2a2226' } },
    { name: 'Puptopia 1 (never sale before)', art: 'puptopiafawn', finish: { body: '#f8ead4', box: '#f0566c', inner: '#ec7078', leaf: '#3f9c3a', paw: '#f6ebdc', badge: '#ffc638', word: '#c07a14' } },
    { name: 'Puptopia 3 (never sale before)', art: 'puptopiafox', finish: { body: '#f8f0e2', box: '#f0dcc0', gap: '#a87450', inner: '#c86a2c', nose: '#a8a4a4', leaf: '#b4d43c', paw: '#f4e2cc', badge: '#f6b82c', word: '#c07a14' } },
    { name: "Valentine's Adora-box 1", finish: { body: '#f6f2ee', box: '#f0566c', inner: '#f8a4bc', nose: '#f49ab0', leaf: '#f050a8', paw: '#f6f2ee', badge: '#f6c42c', word: '#c07a14' } },
    { name: 'Puptopia 7 (never sale before)', art: 'puptopiapatch', finish: { body: '#f8f4ec', box: '#eab888', inner: '#d87a34', nose: '#a8a4a4', leaf: '#b8d640', paw: '#f6f0e6', badge: '#e8445a', word: '#8c1c30' } },
  ],
  // --- Jelly Key: Special holiday keycaps for Christmas
  kebb01460: [
    { name: 'Balsam Fir', finish: { body: '#b07a44', leaf: '#249048', orb: { c: ['#8cd0f0', '#b4e4f8'], mix: 'marble', clear: 0.2 }, gift: '#d0202a', parcel: '#18a0b0', present: '#8c80d0', ball: metal('#209048'), bauble: metal('#c02430'), bulb: metal('#e04890'), roof: '#1a94a4' } },
    { name: 'Fraser Fir', finish: { body: '#13604a', leaf: '#249048', orb: { c: ['#8cc4f4', '#b0dcfc'], mix: 'marble', clear: 0.2 }, gift: '#d0202a', parcel: '#f0b41c', present: '#18acc4', ball: metal('#c02430'), bauble: metal('#c4c4cc'), bulb: metal('#46a048'), roof: '#1a9cb0' } },
    { name: 'Nordmann Fir', finish: { body: '#1c4a48', rope: '#d42c34', stripe: '#d42c34', leaf: '#f4f2f0', orb: { c: ['#f08420', '#f8a840'], mix: 'marble', clear: 0.2 }, gift: '#d0202a', parcel: '#f0b41c', present: '#f0b41c', ball: metal('#c8c0c4'), bauble: metal('#c4a46c'), bulb: metal('#c8c8d0'), roof: '#1a9cb0' } },
    { name: 'Red Palette from Santa', finish: { body: '#dc2a24', leaf: '#2c8c3c', stripe: '#d8505c', parcel: '#f0c424', ribbon: '#ecc02c', hood: { c: '#e6dcda', clear: 0.4 }, frost: { c: '#ec98a4', clear: 0.2 }, bezel: '#1c1416', screen: '#4a2218' } },
    { name: "Season's Greetings", finish: { body: '#dc2a24', leaf: '#2c8c3c', stripe: '#dc3a3c', parcel: '#f0c424', ribbon: '#ecc02c', hood: { c: '#e6dcda', clear: 0.4 }, frost: { c: '#ec98a4', clear: 0.2 }, bezel: '#10201a', screen: '#12603c' } },
  ],

  // --- Jelly Key: The year of the cat (rabbit)
  kee4f0e30: [
    { name: 'Wealth Giver Cat (Royal Arctic)', finish: { body: '#f4ece0', patch: '#f08c28', ear: '#f4ece0', inner: '#e0484c', eye: '#24509c', mark: '#dc3438', pad: '#f0909c', hat: '#dc3030', brim: '#24489c', suit: '#24489c', flower: '#d83034', bow: '#4cb0d4', bag: '#d03034', button: '#f0a030' } },
    { name: 'Longevity Mouser (Fire Flowers)', finish: { body: '#c41c24', patch: '#ec5c34', inner: '#d83038', eye: '#1c1a1e', white: '#f6ece2', mark: '#dc3438', pad: '#f0a0a0', hat: '#f4a4ac', brim: '#f0b048', flower: '#f090a0', bow: '#4c9c34', gold: '#f49c30', face: '#f0943c', lid: '#f8f0ea' } },
    { name: 'Lucky Tabby Queen (Royal Arctic)', finish: { body: '#f4eee6', patch: '#f08428', ear: '#24489c', inner: '#d83438', eye: '#24489c', mark: '#d8303c', pad: '#f0a0a4', brim: '#5cb8dc', suit: '#b82830', flower: '#dc3034', bow: '#4cb0d4', gold: '#f4bc30', cushion: '#24489c' } },
    { name: 'Kitty of Fortune (Marigold Dew)', finish: { body: '#f4ece4', patch: '#645450', ear: '#5c4c4a', inner: '#f09088', eye: '#1c1a1e', mark: '#d43c38', pad: '#f09494', brim: '#64c0dc', suit: '#d42c2c', flower: '#d42c2c', bow: '#3ca0cc', gold: '#f4ac20', lid: '#6cc0dc', face: '#c42428', cushion: '#f4b41c' } },
    { name: 'Wealth Giver Cat (Marigold Dew)', finish: { body: '#f4ece4', patch: '#6c5854', ear: '#5c4a48', inner: '#e86058', eye: '#1c1c20', mark: '#5c4a48', pad: '#ec5c54', hat: '#dc302c', brim: '#58bcd4', suit: '#cc2c2c', flower: '#f4bc28', bow: '#58b4d8', bag: '#f4b41c', button: '#f4bc30' } },
  ],
  // --- Jelly Key: Full Moon
  ke0bae835: [
    { name: 'Lucky - Qilin Dancing', finish: { body: '#dcdedf', base: '#d42420', pupil: '#d83028', lid: '#24508c', nose: metal('#c0c4c8'), stud: '#24508c', gem: metal('#d08838'), mouth: '#5c1014', tongue: '#d02c20', lip: '#e07c1c', ruffle: '#e8501c' } },
    { name: 'High Spirited - Lantern', finish: { body: { c: ['#5c0c10', '#98141c', '#3c0a10'], mix: 'marble', scale: 1.6, clear: 0.3, flake: '#ff5a48', density: 0.2 }, base: '#1c5c84', white: '#f4f4f2', lid: '#38a8d4', ring: '#ee8420', horn: '#f4b41c', collar: '#1c9c74', scale: '#e89428', tail: { c: '#d81c24', clear: 0.5 }, bubble: '#c4dce8' } },
    { name: 'Usa - Moon Cake', finish: { body: { c: '#fbfaf4', matte: true }, inner: { c: '#f0929c', matte: true }, eye: '#1c1c20', blush: { c: '#f08cac', matte: true } } },
    { name: 'Momo - Moon Cake', finish: { body: { c: ['#f6dcdc', '#f4c0c4', '#f2a8b0', '#f09ca6'], mix: 'fade', axis: 'z', matte: true }, inner: { c: '#ea8494', matte: true }, leaf: '#ccf050' } },
    { name: 'Kaou - Moon Cake', finish: { body: { c: ['#f89c9e', '#fcaeae', '#ffc6c2'], mix: 'fade', axis: 'z', matte: true }, inner: { c: '#e05c6c', matte: true }, seed: '#f4a814' } },
  ],
  // --- Jelly Key: Decade of Artistry
  k5d5331e: [
    { name: 'Wishy Slice', finish: { body: { c: '#f8bc1c', clear: 0.25 }, cake: { c: '#fffaf2', clear: 0.6 }, cherry: { c: '#ec6466', clear: 0.3 }, eye: '#f03830', cheek: '#f8b4b0', mouth: '#ecdcc0', toe: '#f08c3c', foot: '#f8f0e4', heel: '#f4a824', boot: '#f07c20', sole: '#cc2c20' } },
    { name: 'Cakey Flame', finish: { body: { c: '#fadccc', clear: 0.25 }, cake: { c: '#f8a42c', clear: 0.4 }, cherry: { c: '#ec5448', clear: 0.3 }, eye: '#4c9cd0', cheek: '#f8f0ea', mouth: '#e07c1c', toe: '#f4b43c', foot: '#f8b424', heel: '#2c1c1c', boot: '#f8f4ee', sole: '#2c1c1c' } },
    { name: 'Ribbon Wish', finish: { body: '#2a2426', stitch: '#e8e2da', lid: '#f0ece4', thread: '#2a2426', ribbon: { c: '#d01c24', clear: 0.2 }, hand: { c: '#f03028', matte: true }, grin: { c: '#ac1414', matte: true }, cream: '#f0e8dc', inside: '#4c1c1c' } },
    { name: 'Twilight Cake', finish: { body: { c: ['#a89cac', '#c4b4c4', '#d4c4d4'], mix: 'fade', axis: 'z' }, cake: '#3c2024', hand: { c: '#e81c78', clear: 0.2 }, grin: '#ac1050', cream: '#f8e8c8', pearl: '#f4e8c4', text: '#f8f2f0', candle: '#2a2428', flame: '#f8ecd0' } },
    { name: 'Jelly Anthem', finish: { body: { c: ['#8c74b8', '#7c88c8', '#34a4dc', '#34a4dc'], mix: 'fade', axis: 'z' }, cake: '#b83440', hand: { c: '#cc1c24', clear: 0.2 }, grin: '#8c1018', cream: '#f8ecd8', pearl: '#f6f4f0', bead: '#38a0d4', text: '#f8f4f0', letter: '#f08424', bow: '#a8b4e0', candle: '#eeeaf0', flame: '#f08c28' } },
  ],
  // --- Jelly Key: Midnight Mischief / Happy Halloween
  k9f775a: [
    { name: 'Candy Pumpkin', finish: { body: marble('#d4702c', '#ec9438', '#f4b058'), rib: marble('#6c2c48', '#a8587c', '#ecdcc0'), lid: '#f48cc4', stem: '#f4a8c0', hole: '#8c3c50', gem: { c: '#a41c24', clear: 0.3 }, leaf: '#f8c4d0', tip: '#1c6c3c', foot: '#5c4030' } },
    { name: 'Soul Bottle', finish: { body: { c: '#a4bcc8', clear: 0.35 }, cork: '#dca468', crumb: '#a86c38', slime: '#2c70c4', curl: '#44a0f0', skull: '#f0e8d8', socket: '#3c4038' } },
    { name: 'Cyclops Cat', finish: { body: '#8c84e4', inner: '#d81c2c', mask: '#5c5480', rim: '#ec3c1c', iris: '#c8e42c', pupil: '#181820', tongue: '#1c9c84', pad: '#f6f4fa' } },
    { name: 'Eyeball Spirit', finish: { body: '#5c5c54', inner: '#2c3488', mask: '#f6f4f2', rim: '#2c9c8c', iris: '#2c6cd0', pupil: '#14161e', mark: '#f4b4cc', tooth: '#a8b4c0', tongue: '#f07cb4', pad: '#5c64c4' } },
    { name: 'Witchy Pumpkin', finish: { body: '#9c80cc', rib: '#c4b0e0', goo: '#4c5428', skull: '#e058a4', socket: '#2c84c0', horn: '#2c7cac', bone: '#2c9cd8', twig: '#58c42c', iris: '#2c6cb4', vine: '#2c9c9c', sprig: '#c0a034' } },
  ],

  // --- Jelly Key: Yuletide Treasure
  kb6bba747: [
    { name: 'Jolly Snowman', finish: { body: '#f0e8d0', rim: '#b01c20', red: '#cc2028', white: '#f4eeec', gold: '#f0cc28', green: '#2a7a48', lime: '#48c860', snow: '#ffffff', glass: { c: '#8894a4', clear: 0.25 }, cookie: '#e07c28' } },
    { name: 'Merry Box', finish: { body: '#f2efe8', red: '#cc2024', gold: '#c89c5c', green: '#1c5c34', lime: { c: '#24a848', clear: 0.3 }, snow: '#e8e8e4', glass: { c: '#8c8884', clear: 0.3 }, skin: '#ecd4a4', dark: '#262222', cookie: '#7c3c24' } },
    { name: 'Classic Christmas', finish: { body: '#f0ece0', rim: clear('#ee2c28', 0.35), red: '#d42020', white: '#f4f2ee', gold: '#e8c040', green: '#1f5438', snow: '#f0b8b0', silver: metal('#a8a8ac'), frost: flaked('#ecc4c4', '#ffffff', 0.3) } },
    { name: 'Candy Cane', finish: { body: '#faf7f0', rim: '#a81418', red: '#d42420', white: '#f0ede4', gold: '#ecb420', green: '#103828', lime: '#38b448', dark: '#4c5458', cookie: '#c87c1c', silver: '#c4c4c4' } },
    { name: 'Santas Nap', finish: { body: '#ece0b4', red: '#d42420', white: '#f2f0ee', gold: metal('#a88444'), skin: '#f0b890', dark: '#2a2424', cookie: '#a85c20' } },
  ],
  // --- Goldenstar Keycap: Xiaoqinglin
  k5df8e008: [
    { name: 'Azure', art: 'xiaoqinglinblush', finish: { body: '#fbf5f1', muzzle: '#f8d0cc', hair: '#33282a', streak: '#c4e0e4', horn: { c: '#b8863a', metal: true }, flower: flaked('#c87cd4', '#f0c8f4', 0.2), eye: '#3a9cb4', lash: '#1c1a22', sleeve: flaked('#1ea0a4', '#8ce4e0', 0.15), cuff: '#b8b4d4', fan: '#f4e080', collar: '#1c7c8c' } },
    { name: 'Porcelain', art: 'xiaoqinglinporcelain', finish: { body: '#eeeef0', hair: '#3a28a0', streak: '#eceaf4', horn: '#eceef2', flower: '#a4dcdc', eye: '#ecebf4', lash: '#2c2690', sleeve: '#2468c8', cuff: '#e8ecf4', fan: '#e4e8f4', collar: '#2470d4' } },
  ],
  // --- Goldenstar Keycap: Voidreaver: Vessel
  kc681192e: [
    { name: 'Abyss', finish: { body: metal('#3c3b40'), lip: metal('#4a494e'), nose: metal('#55545a'), eye: '#26222e', tooth: '#4c4b50', cave: '#0f0e12', goo: { c: ['#2a2440', '#34305c'], mix: 'marble', flake: '#8c9ce8', density: 0.22 }, mane: metal('#4c4b50') } },
    { name: 'Cosmic Ember', finish: { body: metal('#4a3a34'), lip: metal('#7c5038'), nose: metal('#c07040'), eye: { c: ['#f0c828', '#f07818'], mix: 'fade', axis: 'x' }, tooth: '#5c5854', cave: '#171216', goo: { c: '#dc2c14', clear: 0.35, flake: '#f8b830', density: 0.12 }, mane: '#8c847c' } },
  ],
  // --- Goldenstar Keycap: Lexie
  k7855e5e7: [
    { name: 'Mistletoe', art: 'lexiedots', finish: { body: '#8cbc2c', shell: '#c41c24', gap: '#1c5c44', antler: '#8c5a2c', ear: '#ece8f0', brow: '#c8dc28', mask: '#f6ecd6', eye: '#1c1c22', shine: '#e8f0f8', blush: '#e88c9c', beak: '#a86c1c', claw: '#c02428' } },
    { name: 'Freedom', finish: { body: '#3c3a3e', shell: '#4c141c', gap: '#8c8e98', antler: '#ecc880', ear: '#9c9ca4', brow: '#8c8c94', mask: '#ecb850', eye: '#1c1a1f', shine: '#f0f0f0', blush: '#a82c2c', beak: '#a8a8ac', claw: '#e8b030' } },
  ],
  // --- Goldenstar Keycap: Mixie
  kfe373ef: [
    { name: 'Mistletoe', art: 'mixiemistletoe', finish: { body: '#80e094', face: '#f2d8b4', hat: '#c81c20', brim: '#f0eeee', horn: '#c81c20', tip: '#f4f2f0', knob: '#c4dc20', hair: '#443a36', eye: '#1c1a1f', nose: '#c87c20', mouth: '#8cb420' } },
    { name: 'Orange', art: 'mixieorange', finish: { body: '#7c5a44', face: '#f0d4b0', hat: '#40241c', brim: '#382820', horn: '#40241c', tip: '#e87428', knob: '#ecc890', hair: '#f07420', eye: '#2c2624', nose: '#8c7464', mouth: '#dc4c1c' } },
  ],
  // --- Goldenstar Keycap: Franky
  k4b4fc1: [
    { name: 'Magma', finish: { body: '#e06420', light: '#f09028', hollow: '#782014', hair: '#262226', eye: '#1c1418', tooth: '#f4dcc0', staple: '#8c7440' } },
    { name: 'Grinchy', finish: { body: '#2c8424', light: '#a8b428', hollow: '#143c18', hair: '#1c2422', eye: '#1c1a24', tooth: '#e0a81c', staple: '#7c7c84' } },
  ],
  // --- Goldenstar Keycap: Acedia
  ke361291e: [
    { name: 'Keki', art: 'acediadots', finish: { body: '#4c4d52', mask: '#eeeeee', gum: '#f07414', tooth: '#26252a', inner: '#26252a', tongue: '#5c5c60', eye: '#2c2824', mark: '#b41c2c' } },
    { name: 'Nero', finish: { body: '#5c90b8', mask: '#5c90b8', gum: '#e4e4c0', tooth: '#f2f2dc', inner: '#2c2830', tongue: '#8c706c', eye: '#22222c', mark: '#5c90b8' } },
  ],
  // --- Goldenstar Keycap: Pudge
  k6e3bf61: [
    { name: 'OG', finish: { body: '#ecb4a4', hair: '#1cac98', nose: '#7c6c60', eye: '#1c181c', rim: '#a85468', tooth: '#ece4dc', blood: '#cc1c24', dark: '#2c1618', strap: '#8c3428', plate: '#5c5458' } },
  ],

  // --- Goldenstar Keycap: Ridin’ Wolf
  k8f9f9c70: [
    { name: 'Y0 Grandma', art: 'ridindaisies', finish: { body: '#ec6c84', fur: '#aca2aa', face: '#e4e0dc', nose: '#8a4a3c', eye: '#b8922c', pupil: '#3a2a18', lip: '#c8203c', blush: '#f08c8c', clip: '#f0e084', cloak: '#e04458' } },
  ],
  // --- Goldenstar Keycap: Rorschach
  k9a564504: [
    { name: 'Unnamed 1', art: 'rorschachink', finish: { body: clear('#b0b8c0', 0.55), mask: '#eceef0', hair: clear('#c0c8d0', 0.5), wave: clear('#d4e0f4', 0.3), horn: clear('#c8d4e0', 0.35), eye: '#f8fafc', hoof: clear('#a4b2c0', 0.65) } },
  ],
  // --- Goldenstar Keycap: Let it Burn
  k6e96491d: [
    { name: 'Unnamed 1', finish: { body: '#b8281e', yellow: '#f0b420', green: '#30b860', blue: '#48a4e4', violet: '#8038a8', muzzle: '#5c2c74', white: '#f2f0ec', red: '#e03428', black: '#26242a', iris: '#a89828', ring: '#9438b4' } },
  ],
  // --- Goldenstar Keycap: Batcorn
  k5bf1ffa5: [
    { name: 'Unnamed 1', finish: { body: '#3a3e42', muzzle: '#e0b070', eye: '#e4e6ea', mane: '#8c5430', cape: flaked('#2c4c64', '#6aa0b8', 0.2), collar: flaked('#3c7088', '#8cc8d8', 0.3), chest: '#8a8880', badge: '#f0d838', bat: '#1e2022', hoof: '#2c2c30', crease: '#a86c30' } },
  ],
  // --- Goldenstar Keycap: Baby Blue
  k5f749d15: [
    { name: 'Unnamed 1', finish: { body: { c: ['#7a5430', '#5c4a34', '#3c6460'], mix: 'marble', flake: '#d8a850', density: 0.16 }, glass: { c: ['#34b8d4', '#c4f0ec', '#58ccdc'], mix: 'spots', scale: 1.2, flake: '#c8fcf0', density: 0.05 }, rim: '#34464e', bridge: '#5c6064', valve: '#2c4048', filter: '#f0406c', band: '#a4b028', hose: '#a8a8a4', horn: '#ec4070', ear: '#eca824', line: '#e4cc80' } },
  ],
  // --- Goldenstar Keycap: Darthcorn
  k5df6414a: [
    { name: 'Unnamed 1', finish: { body: { c: '#323038', matte: true }, mask: '#46444c', lens: '#8c1c1c', bar: '#77767c', slot: '#1c1b20', edge: '#8c8880', skin: '#dcc0a8', eye: '#ece8dc', iris: '#b08420', scar: '#b83a34', hoof: '#a81c1c', ear: '#6c1c20', horn: '#3c3a40' } },
  ],
  // --- Goldenstar Keycap: Corntrooper
  keaa3381d: [
    { name: 'Unnamed 1', finish: { body: '#ecebe6', band: '#232327', lens: '#242b58', mouth: '#222226', tooth: '#77777a', grille: '#1c1c20', hair: '#46464e', inner: '#1f1f23', tear: '#a49a90', slot: '#1c1c20' } },
  ],
  // --- Goldenstar Keycap: Hannyacorn
  k16cfaaef: [
    { name: 'Unnamed 1', finish: { body: '#2c6c90', horn: '#e0b430', hair: '#3c3c46', eye: '#f45a18', iris: '#f8ac68', pupil: '#1c1416', lip: '#a02024', orb: { c: ['#d8301c', '#48181a'], mix: 'fade', axis: 'z' }, gut: '#a04058', hand: '#3c9cb4', inner: '#20587c', ring: '#241618' } },
  ],
  // --- Goldenstar Keycap: Onicorn
  k53007f83: [
    { name: 'Unnamed 1', finish: { body: '#c83a1c', hair: { c: ['#2c3060', '#245c6c', '#3c2c5c'], mix: 'marble' }, trim: '#ecc828', horn: '#e4c038', eye: '#f8dc2c', ring: '#4c4038', tooth: '#e0d8a4', hoof: '#2a2a30', belly: '#28305c' } },
  ],
  // --- Goldenstar Keycap: Apex
  k201dc0a3: [
    { name: 'Unnamed 1', finish: { body: '#32363c', dome: '#6c737a', eye: metal('#c42860'), jaw: '#dccf90', tooth: '#e4dcc0', horn: '#e8dfc0', hose: '#33343a', clamp: metal('#c89c34'), claw: '#ece4cc' } },
  ],

  // --- Goldenstar Keycap: Gurokawa: Sweet Nightmare
  kff2ec11: [
    { name: 'Bimorphis - Guro', finish: { body: '#74d6cc', fur: '#ecdfee', ear: '#e2487e', eye: '#f6d4dc', iris: '#d0286c', lid: '#cc2c6a', nose: '#f0909a', tooth: '#f29aa6', mouth: '#7c1446', tongue: fade('z', '#f09464', '#c02c6c', '#b82468'), gut: '#a0185a', strand: '#e2cfe0', paw: '#d4dc5c' } },
    { name: 'Shigan - Kawa', finish: { body: '#f0acc6', fur: '#d8649a', ear: '#4cc4cc', eye: '#ffeef4', iris: '#e4206e', lid: '#dcd46c', nose: '#c81e66', tooth: '#ecf6f4', mouth: '#1f7f8c', tongue: fade('z', '#b0306c', '#d0a860'), gut: '#b01e62', strand: '#54c8cc', paw: '#b4d43c' } },
    { name: 'Optigon - Guro', finish: { body: '#bcea50', fur: '#6cdcc0', ear: '#f4aea6', eye: clear('#ece2e6', 0.25), iris: '#c8145c', lid: '#a81c5c', nose: '#c0185c', tooth: '#a4e4dc', mouth: '#b04c7c', gut: '#d8a4bc', strand: '#b81658', paw: '#c0e85c' } },
    { name: 'Eviscera - Kawa', finish: { body: '#d2ee50', fur: '#6ce0c4', ear: '#fa9c96', eye: '#fae4ea', iris: '#d42468', lid: '#e8606c', nose: '#cc2866', tooth: '#e8eee4', mouth: '#7a1240', tongue: '#fccad6', gut: '#e63c7c' } },
    { name: 'Eviscera - Gurokawa', finish: { body: '#ffb2be', eye: '#fbf6f2', iris: '#ec2c8c', gut: '#cc2474', strand: '#f6eef4', lid: '#faf0a0', tooth: '#ecd8ea', paw: '#a8dcd8' } },
  ],
  // --- Goldenstar Keycap: Cosmos: Expanse
  k2dbd2044: [
    { name: 'Hand of God', finish: { body: flaked('#34344a', '#a88cf0', 0.05), opal: flaked('#a4b4f4', '#f4e4ff', 0.3) } },
    { name: 'Butterfly Effect', finish: { body: flaked('#2c3a48', '#5cb0dc', 0.05), opal: flaked('#8cbcf0', '#f0ecd8', 0.32) } },
    { name: 'Nebulon', finish: { body: flaked('#38353c', '#e07a50', 0.06), opal: flaked('#5c9cf0', '#d8f0ff', 0.36), deep: flaked('#3c70d4', '#a0d0ff', 0.22) } },
    { name: 'Eye of Providence', finish: { body: flaked('#434248', '#c8c4d8', 0.06), opal: flaked('#b8bcf2', '#ffe4f4', 0.34) } },
    { name: 'Odyssey', finish: { body: flaked('#4a494e', '#b8c4d0', 0.06), opal: flaked('#9cc0f4', '#eefaff', 0.3), deep: '#5a8cdc' } },
  ],
  // --- Goldenstar Keycap: Santa
  kf52d0524: [
    { name: 'Santa', finish: { body: '#e02a26', fur: '#f4f3f0', skin: '#bc7448', tongue: '#9c5034' } },
    { name: 'Rudolph', finish: { body: '#cf2a2c', green: '#2f7a3a', skin: '#a4662e', fur: '#eef0f2', antler: '#e8b894', stick: '#dcb070', tongue: '#f46c66' } },
  ],
  // --- Goldenstar Keycap: Metal projects
  k80611223: [
    { name: 'Komanui #2', finish: { body: metal('#d8ae3c'), gem: '#0f6e56', deep: { c: '#3a2a10', matte: true } } },
    { name: 'Kerberus #2', finish: { body: metal('#9c9a9c'), gem: '#e8202c', deep: { c: '#1e1d20', matte: true } } },
    { name: 'Unnamed 5', finish: { body: metal('#d6a440'), gem: '#a8242c', deep: { c: '#3c2410', matte: true } } },
    { name: 'Doom', finish: { body: metal('#6c6870'), deep: { c: '#17151a', matte: true } } },
    { name: 'CK', finish: { body: metal('#948e86'), deep: { c: '#1b191a', matte: true } } },
  ],
  // --- DCcaps: MooMoo
  k3273417b: [
    { name: 'OG', art: 'moomooog', finish: { body: '#f8f7f5', muzzle: '#fbdccc', nostril: '#17161a' } },
    { name: 'Cocoa', art: 'moomoococoa', finish: { body: '#f6f3f1', muzzle: '#fcc6ca', nostril: '#1c1a1e' } },
  ],
  // --- DCcaps: Old Bloke
  k422188b5: [
    { name: 'Proto', finish: { body: '#36cccc', eye: '#46dada', nose: '#3cd0d0' } },
    { name: 'Original', finish: { body: '#686b78', beard: '#e4e0da', eye: '#24242c', nose: '#1e1e22' } },
  ],
  // --- DCcaps: Dog
  k414956d5: [
    { name: 'Unnamed 1', finish: { body: '#e09a40', blaze: '#f4e6cc', inner: '#e2a058', iris: '#a8641c', paw: '#f0dcb8', pad: '#f2a496', button: '#e0a868' } },
    { name: 'Hyperfuse', finish: { body: '#8c8c93', blaze: '#dadade', inner: '#aaa6ab', eye: '#e2f4e2', iris: '#961e60', tongue: '#7cec90', paw: '#c4c4c8', pad: '#f4f4f4', belly: '#6a1a4c', button: '#74e288' } },
    { name: 'Unnamed 2', finish: { body: '#f9c0d6', blaze: '#fbf5f7', inner: '#ee98bc', eye: '#9c3c58', iris: '#f0a4bc', tongue: '#f0687e', paw: '#f8eaf0', pad: '#fdf8fa', button: '#ea6c86' } },
  ],

  // --- DCcaps: Old Bloke v2
  ka182ea6: [
    { name: 'Original', finish: { body: '#8b8c91', beard: '#f1ece6', nose: '#1f1d20' } },
  ],
  // --- DCcaps: Stuart
  k6765298c: [
    { name: 'Original', finish: { body: '#fff01a', ring: metal('#b4b6ae'), strap: '#1d1c20', badge: '#2878e4' } },
  ],
  // --- DCcaps: Exoboy (Artkey x DCcaps)
  kf491a01a: [
    { name: 'Unnamed 1', finish: { body: { c: '#706e75', matte: true }, rim: { c: '#636168', matte: true }, eye: { c: '#151418', matte: true }, slot: { c: '#1c1b20', matte: true }, pad: { c: '#7c7a82', matte: true }, buckle: '#8c8a92' } },
  ],
  // --- DCcaps: Cat-Dog-Hamster
  k1e5f5829: [
    { name: 'Unnamed 1', art: 'catdogginger', finish: { body: '#f8f8f4', nose: '#e6a4c0' } },
    { name: 'Unnamed 2', art: 'catdogcalico', finish: { body: '#faf8f6', nose: '#f4b294' } },
    { name: 'Unnamed 3', art: 'catdogtiger', finish: { body: '#faf8f6', nose: '#f4b294' } },
    { name: 'Unnamed 4', art: 'catdoggrey', finish: { body: '#f8f8f6', nose: '#e4a0c8' } },
  ],
  // --- DCcaps: Chic Cap
  k2a8f7346: [
    { name: 'Unnamed 1', finish: { body: '#fcfaf8', comb: '#e41c24', wattle: '#ec242c', beak: '#f8601c' } },
  ],
  // --- DCcaps: Chipmunk
  k49aa52f5: [
    { name: 'Unnamed 1', finish: { body: { c: '#a48c6e', matte: true }, mouth: { c: '#4c3828', matte: true } } },
    { name: 'Unnamed 2', finish: { body: '#3c3843', hat: '#38343e', eye: '#2a2630', nose: '#3c3843', mouth: '#1c1a20' } },
  ],
  // --- DCcaps: Classic Van
  k87d16284: [
    { name: 'Unnamed 1', finish: { body: '#f8849c', glass: '#9a9eae', lamp: '#959aa6' } },
    { name: 'Unnamed 2', finish: { body: '#5cbcc8', glass: '#56648c', lamp: '#56628a', blinker: '#c0b850' } },
    { name: 'Unnamed 3', finish: { body: '#ee5a3c', glass: '#848a8e', lamp: '#76787c' } },
    { name: 'Unnamed 4', finish: { body: '#f6e44c', glass: '#505a88', lamp: '#505a86', blinker: '#f4c42c' } },
  ],
  // --- DCcaps: Cute Cthulhu
  kf9e8f025: [
    { name: 'Unnamed 1', finish: { body: { c: ['#1cd07c', '#1cd07c', '#20d886', '#b4f0d0'], mix: 'marble', clear: 0.3 }, eye: '#232126' } },
    { name: 'Unnamed 2', finish: { body: '#fc98bc', eye: '#f8f8f4' } },
  ],
  // --- DCcaps: Hipooo
  kde4df02f: [
    { name: 'Unnamed 1', finish: { body: '#60bef0', mouth: '#2c7cb0', socket: '#4498cc' } },
  ],
  // --- DCcaps: Mini Reaper
  k9d890d51: [
    { name: 'Unnamed 1', finish: { body: '#54ccbc', stamp: '#3aa496', skull: '#fae8e6', socket: { c: '#d8c2c4', matte: true } } },
    { name: 'Unnamed 2', finish: { body: '#2c5058', stamp: '#1c363c', skull: '#aeb9bd', socket: { c: '#8a969c', matte: true } } },
    { name: 'Unnamed 3', finish: { body: '#3a3a40', stamp: '#222226', skull: '#c0ec24', socket: { c: '#98c014', matte: true } } },
    { name: 'Unnamed 4', finish: { body: '#3c9cd4', stamp: '#2678ac', skull: '#6c48bc', socket: { c: '#523498', matte: true } } },
    { name: 'Unnamed 6', finish: { body: '#f2ead4', stamp: '#c2b69a', skull: '#f8869c', socket: { c: '#cc5c74', matte: true } } },
  ],

  // --- DCcaps: Orc
  kb51d1131: [
    { name: 'Unnamed 1', finish: { body: '#9a2f2c', socket: '#3a1416', eye: '#1b1719', tusk: '#efe9d8' } },
    { name: 'Unnamed 2', finish: { body: '#2f9a78', socket: '#17342e', eye: '#1b1719', tusk: '#f1ecdc' } },
    { name: 'Unnamed 3', finish: { body: '#5fb832', socket: '#26401a', eye: '#1b1719', tusk: '#efe6c4' } },
  ],

  // --- DCcaps: Sad Cat
  k5e2c8b7b: [
    { name: 'Unnamed 1', finish: { body: '#e6efec', left: '#7d7c55', right: '#7d7c55', nose: '#e2a3b8' } },
    { name: 'Unnamed 2', finish: { body: '#eef0f0', left: '#5e2c2a', right: '#f04a1e', nose: '#f0a88c' } },
    { name: 'Unnamed 3', finish: { body: '#eef0ee', left: '#4d5963', right: '#f0561f', nose: '#f0a88c' } },
    { name: 'Unnamed 4', finish: { body: '#93a7b6', rim: '#a8623e', nose: '#f0d6de' } },
  ],

  // --- DCcaps: Dickey
  ke2113d22: [
    { name: 'OG', finish: { body: '#7a5238', face: '#f3d2ac', ear: '#f0dcb8', brow: '#1b1918', eye: '#0b0a0d' } },
    { name: 'Unnamed 1', finish: { body: '#7a55c0', face: '#b9b3ba', ear: '#7a55c0', brow: '#242128', eye: '#c79fc4' } },
    { name: 'Hyperfuse', finish: { body: '#85858b', face: '#eeeef0', ear: '#85858b', brow: '#6a2a8c', eye: '#b4ead0' } },
  ],

  // --- P.Craft Studio: A1_Limited Raffle: Shinuki
  k89d7d192: [
    { name: 'Bento', finish: { body: '#1f6c9c', ear: '#eef0f4', teeth: '#f0605a', brow: '#eef0f4', white: '#154a70', streak: '#e4eaf2', flame: '#eef0f4' } },
    { name: 'Kabuki Cho', finish: { body: '#2c78ac', ear: '#86d4ea', teeth: '#dc3352', brow: '#f2b422', socket: '#f2b422', ridge: '#24355a', nose: '#f2b422', nail: '#f2b422', streak: '#3d8cc0' } },
  ],

  // --- P.Craft Studio: A3_Limited Raffle: Neko
  kbecc1cd3: [
    { name: 'Bento', art: 'nekobento', finish: { body: '#1f6c9c', mask: '#fbfbfd', skull: '#f0605a', spike: '#f0605a' } },
    { name: 'Kabuki Cho', art: 'nekokabuki', finish: { body: '#2c74a6', mask: '#8cd6ec', ear: '#dc3352', skull: '#f4b422', knob: '#2a3b60', spike: '#dc3352', pad: '#dc3352', ring: '#2a3b60', disc: '#dc3352', fore: '#f4b422', buckle: '#f4b422' } },
  ],

  // --- P.Craft Studio: A6_Limited Raffle: Unit M-S
  k37d470a1: [
    { name: 'Gundam', finish: { body: '#666874', wing: '#1f66ac', collar: '#1f66ac', horn: '#ec4038', strip: '#ec4038', block: '#f2e08a', guard: '#f0f0f4' } },
    { name: 'Dual Shot', finish: { body: '#77787e', collar: '#2cb0e4', horn: '#dc2c36', block: '#e0a848', tab: '#28b4b8', guard: '#2cb0e4', beak: '#dc2c36', lapel: '#e8b44c', maw: '#1d1d22', corner: '#e0a848' } },
  ],

  // --- P.Craft Studio: A7_Limited Raffle: Unit M-M
  ka3575683: [
    { name: 'Gundam', finish: { body: '#666874', shell: '#f8f8fc', slot: '#1f66ac', fin: '#f4e092', crest: '#ec4038' } },
    { name: 'Dual Shot', finish: { body: '#77787e', slot: '#26262c', fin: '#f2b43c', crest: '#dc2c36', strip: '#2cb0e4', mouth: '#2cb0e4', tongue: '#dc2c36', pad: '#dc2c36', paw: '#22b2b0', toe: '#22b2b0', cuff: '#2cb0e4' } },
  ],

  // --- P.Craft Studio: Limited Raffle: Wukong
  kb5dbe13e: [
    { name: 'Eclipso', art: 'wukongdusk', finish: { body: '#98e2f0', horn: '#4cdcc6', hair: '#1f5262', brow: '#1f5262', lid: '#2e3656', eye: '#b89af4', gem: '#c4aaf8', block: '#7fd8e2', robe: '#526a96', collar: '#22708a' } },
    { name: 'Viper', art: 'wukongspots', finish: { body: '#ecead2', horn: '#cbdc2e', hair: '#2f9248', brow: '#125e4c', lid: '#125e4c', eye: '#e8a09c', gem: '#2f9248', nose: '#cbdc2e', ear: '#1d5a58', hollow: '#174650', block: '#a0d81e', robe: '#2b687c', collar: '#2f9248' } },
  ],

  // --- P.Craft Studio: Limited Raffle: Sandy
  k48538713: [
    { name: 'Eclipso', art: 'sandydusk', finish: { body: '#92dff0', crown: '#b9a2f4', band: '#2f8ca0', brow: '#1f5e70', lid: '#2e3656', eye: '#b89af4', tip: '#44d2c0', lock: '#2c3352', collar: '#1f7290', robe: '#22607c', skull: '#3f9cba' } },
    { name: 'Viper', art: 'sandyspots', finish: { body: '#ecead8', crown: '#86c814', band: '#125e4c', brow: '#125e4c', lid: '#125e4c', eye: '#e8a8a4', cheek: '#2f9a48', tip: '#cbdc2e', lock: '#1d4c60', collar: '#2f9a48', robe: '#1d5a50', skull: '#1d4058' } },
  ],

  // --- P.Craft Studio: Limited Raffle: Pigsy
  kc0156a35: [
    { name: 'Eclipso', art: 'pigsymark', finish: { body: '#a0f4f0', brow: '#1f6c7c', snout: '#246e80', jowl: '#1f6878', horn: '#b496ec', hair: { c: '#38467a', matte: true }, eye: '#8c84d0', ear: '#84ecec', braid: '#2a3050', cuff: '#1f6474', wrap: '#3c5890', cloth: '#1f7484', slot: '#12323e' } },
    { name: 'Viper', art: 'pigsyblush', finish: { body: '#f8f4e0', brow: '#2c8c48', snout: '#349450', jowl: '#349450', horn: { c: ['#8cd020', '#5cb430', '#3a9a3c'], mix: 'marble' }, hair: { c: '#186466', matte: true }, eye: '#1c8478', ear: '#f4f0d8', tip: '#dce43c', braid: '#165058', cuff: '#2c8450', wrap: '#7cb838', cloth: '#30944c', slot: '#17502c' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Mumpi
  k79a71750: [
    { name: 'Bludsucker', art: 'mumpiblud', finish: { body: { c: '#c480c0', matte: true }, wrap: '#8c5c94', ear: '#a468a0', inner: '#5c3458', cloth: '#fc7430', shield: { c: '#34343a', matte: true }, ankh: '#f0cc2c', eye: '#f4b41c', tooth: '#f0c028', disc: '#2c2e34', dome: '#f0d428', lappet: '#fc7834', back: '#28282e', stripe: '#e8cc20', ring: '#8c4c84' } },
    { name: 'Poison', art: 'mumpipoison', finish: { body: { c: '#48cc80', matte: true }, wrap: '#6c78ac', ear: '#7068a0', inner: '#38c05c', cloth: '#6c6098', shield: { c: '#303044', matte: true }, ankh: '#4ce088', eye: '#f49c24', tooth: '#f4ac28', spike: '#3cc868', disc: '#28283a', dome: '#3cdc68', lappet: '#685c98', trim: '#48e06c', back: '#23323c', stripe: '#f0a42c', ring: '#6c5c98' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Vampi
  kb1ec710b: [
    { name: 'Bludsucker', art: 'vampiblud', finish: { body: '#d878bc', jowl: '#5c3454', hat: '#2c3438', band: '#ecd034', brow: '#dc90cc', ear: '#c870b0', eye: '#f0b820', pupil: '#2c2224', nose: '#30343a', stache: '#f86830', spike: '#f0c828', ring: '#f0cc30', stud: '#34343c', cape: '#262e34', hem: '#e8cc30', coat: '#a04888', collar: '#2a2c32' } },
    { name: 'Poison', finish: { body: '#34c47c', jowl: '#6c6098', hat: '#6c6498', band: '#4ce068', brow: '#54e078', ear: { c: ['#1f8c58', '#40d468'], mix: 'fade', axis: 'z' }, eye: '#d43c30', pupil: '#a8e4b0', nose: '#48dc70', stache: '#6c6298', spike: '#48e470', ring: '#f4a82c', stud: '#6c6298', cape: '#685e94', hem: '#5c5488', coat: '#665c94', collar: '#5c5488' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Debuto
  k82361d4c: [
    { name: 'Pharaoh', finish: { body: '#dce8fc', hair: flaked('#30384c', '#d0a850', 0.06), crest: flaked('#28343c', '#d8c040', 0.25), horn: metal('#d8b46c'), brow: '#2a3040', eye: '#e8c424', star: '#e4bc20', lip: '#2c3244', teeth: '#ecc428', tusk: metal('#c89c60'), beard: metal('#d0a868'), plate: '#2c3042', roll: '#2c3244', bead: '#e0c020', arc: metal('#e0c878') } },
    { name: 'Violetn', finish: { body: '#8c6cd0', hair: '#3a3662', crest: '#3a363e', horn: { c: ['#94e4cc', '#f43c38'], mix: 'split' }, brow: '#2c284c', eye: '#8ce8cc', star: '#ec3430', lip: '#2e2a4c', teeth: '#f43834', tusk: '#38385c', beard: '#e83834', ribbon: '#94e4cc', sash: '#94e4cc', arc: '#94e4cc', plate: '#6c54ac', roll: '#e83834', bead: '#e03430' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Grandmaster Rua
  kd4a77b94: [
    { name: 'Pharaoh', art: 'grandruaslit', finish: { body: '#a4b4bc', seam: '#2e3438', edge: metal('#d0ac58'), robe: '#343a3e', lid: metal('#d8b860'), eye: '#2c3034', band: '#343c40', plate: metal('#dcbc64'), strand: '#e8c420', stem: '#2c3034', tag: '#30363a' } },
    { name: 'Flame', art: 'grandruadots', finish: { body: { c: ['#fc6c28', '#38343a'], mix: 'split' }, seam: '#343238', edge: { c: ['#343238', '#fc6a28'], mix: 'split' }, robe: '#6c687c', lid: { c: ['#2c2a2e', '#f8743c'], mix: 'split' }, eye: '#f6f4f4', band: '#7c788c', plate: '#2a282c', beard: '#e8e2d8', hem: '#f4682c', strand: '#e4ded0', knob: '#fc6428', stem: '#343238', bag: '#2e2c32', tie: '#f07830', tag: '#4c4a54', hand: '#f8702c' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Rhino
  k34faa77: [
    { name: 'Violetn', art: 'rhinomail', finish: { body: '#7860d8', coat: '#2a2a50', mask: '#30305c', lens: '#8ce4e0', iris: '#ec3c40', horn: '#f43840', goggle: '#ec3038', pad: '#26264a', bone: '#88e4dc', eye: '#a8e8e4', mail: '#c4c4c4', strap: '#2c2c54' } },
    { name: 'Pharaoh', art: 'rhinomail', finish: { body: '#d4e0dc', coat: '#2a2e32', mask: metal('#e0b438'), lens: '#30343a', iris: '#3c4046', horn: metal('#dcb040'), lip: metal('#d4ac44'), goggle: metal('#e0b438'), pad: '#2c3036', skull: '#3a3e44', eye: '#3a3e44', bone: '#30363c', peg: '#2c3036', mail: '#f0a828', strap: '#2e3236', tuft: metal('#dcb444'), fur: '#2c3036' } },
  ],
  // --- P.Craft Studio: Limited Raffle: GoShaman
  kb11546f5: [
    { name: 'Carbon', finish: { body: '#566068', mask: '#f88c24', iris: '#3c4448', pupil: '#ece4cc', spike: '#4c5456', teeth: '#f4ecd4', eye: '#f0e8d0', grin: '#f0e8d0', ring: '#f08c28', lock: '#f0e6cc', band: '#f48c28', bone: '#f48c2c', cord: '#ece0c0', claw: '#f08828' } },
    { name: 'Deku', finish: { body: '#24aab8', mask: '#f4f2f2', iris: '#e82c3c', pupil: '#201c20', spike: '#e83040', teeth: '#ec4450', eye: '#d42c38', grin: '#e83c48', ring: '#f0eef0', lock: '#2c2a30', band: '#f2eef2', bone: '#e43040', cord: '#2c2a30' } },
  ],
  // --- P.Craft Studio: Limited Raffle: Keyborg
  kbd95b901: [
    { name: 'Carbon', finish: { body: '#e4e0d0', hair: '#f44424', eye: '#ec4020', patch: '#645c70', lens: '#f8602c', hood: '#a8a8bc', clasp: '#f45824', gun: '#605c6c', barrel: '#94929f', suit: '#5c5868', hub: '#a4a4b4' } },
    { name: 'Inferno', finish: { body: '#b0bccc', hair: '#f8d444', eye: '#c42c30', patch: '#2a2a32', lens: '#f8d83c', pod: '#c8343c', hood: '#b8303c', clasp: '#f4d040', gun: '#b8303c', barrel: '#26262e', strip: '#ecc83c', suit: '#2a2a32', rim: '#b43040', gear: '#e8c43c', hub: '#c03844' } },
  ],
  // --- P.Craft Studio: A5_Limited Raffle: Jester
  k2cd8f403: [
    { name: 'Kanketsu', art: 'jesterface', finish: { body: '#d83044', mask: { c: '#fcf6f0', matte: true }, frame: '#3c4256', nose: '#444a5c', gap: '#30344a' } },
  ],
  // --- P.Craft Studio: Limited Raffle: King Lionel
  k3e6d6318: [
    { name: 'Euler', art: 'kinglionscars', finish: { body: { c: '#f4f6fc', matte: true }, peak: { c: '#2a2a36', matte: true }, hoop: '#b8b8d0', fleece: '#22232c', hair: '#5c5c78', beard: '#34364a', socket: '#9c9cbc', eye: '#1c1c24', braid: '#3a3c54' } },
  ],
};
