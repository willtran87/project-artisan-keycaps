// Colorways matched by eye to archive photos, for the sculpts in models36.js and
// models37.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED19 = {
  // --- KUG: Space Whale
  k337b805b: [
    { name: 'Julycicle', finish: { body: '#86c8cc', lip: '#dceae8', band: '#7cc0c6', star: '#b8141c', eye: '#dceae8' } },
    { name: 'Normal', finish: { body: '#b0681c', band: '#efece4', star: '#efece4' } },
    { name: 'R', finish: { body: '#d41426' } },
    { name: 'SplashX', art: 'spacewhalesplash', finish: { body: { c: '#2c80c4', clear: 0.4 }, band: '#e8eef2', star: '#f48c1c', eye: '#58a4d8' } },
    { name: 'Millennium Unc', finish: { body: metal('#a8842c') } },
  ],

  // --- KUG: The Zaza
  kce181dea: [
    { name: 'Arcade Floor', art: 'zazaarcade', finish: { body: '#29282d' } },
    { name: 'Forgettaboutit', finish: { body: '#6c7278', cheese: '#8c9298', sausage: '#e02c20', mushroom: '#f2f2f0' } },
    { name: 'Flamin’ Hot Fusion', finish: { body: '#84301f', cheese: '#f2de28', crust: '#40306c', sausage: '#f08050' } },
    { name: 'Julysicle', finish: { body: '#74c0c4', cheese: fade('z', '#7cc4c6', '#eaf2f0', '#f0f6f4'), crust: '#c41824', sausage: '#c81824' } },
    { name: 'Deep Dish', finish: { body: '#c07454', cheese: '#9c161c', sausage: '#8c141a' } },
  ],

  // --- Sludgekidd: Baaaphomet
  kfb2d2a34: [
    { name: 'First Spawn', finish: { body: '#26252a', head: '#302e33', muzzle: '#a4a8a8', horn: '#e2ebde', fleece: '#8c9090', third: '#b41c20', eye: '#e8ece8', slit: '#17151a', star: '#cc2830', rune: '#7c161c', lid: '#b01c24' } },
    { name: 'Pizza Planet', finish: { body: '#54308c', head: '#b4e01c', horn: '#1c78e0', nub: '#b4e01c', eye: '#1c1b20', slit: '#131216', rune: '#6c9010' } },
    { name: 'Blue Steel', finish: { body: clear('#1c50dc', 0.4), head: metal('#b8bcc2'), horn: '#29292e', nub: metal('#a0a4aa'), eye: '#1d1c21', slit: '#131216', star: '#29292e', rune: '#29292e' } },
    { name: 'King of copper', finish: { body: { c: ['#c07a5c', '#ac6448', '#b87054'], mix: 'marble', metal: true }, rune: '#542414', slit: '#4c342c' } },
    { name: 'Blood Alter', finish: { body: '#b01c28', rune: '#54101a', slit: '#4c0e16' } },
  ],

  // --- Sludgekidd: Snotskull
  kb3d0f79b: [
    { name: 'Sweet Tooth', finish: { body: '#f47c1c', skull: '#f6f4f0', socket: '#e4601a', sponge: '#ec701a', hole: '#b84c10', base: '#f2d814' } },
    { name: 'Deep blue snot', finish: { body: '#26252a', skull: '#f2f0ee', socket: '#17161a', drop: '#323136', sponge: '#1c5ce4', hole: '#103a9c' } },
    { name: 'Total slimed', finish: { body: clear('#2cec44', 0.3), socket: '#14b42e', hole: '#1cc83a' } },
    { name: 'Laser', finish: { body: marble('#bc5c46', '#ac5040', '#bc5c46', '#705898'), socket: '#7c3c40', hole: '#7c3840' } },
    { name: 'Bloodsucker', finish: { body: '#27262a', skull: '#f4f1ea', socket: '#19181b', drop: '#2e2d32', sponge: '#c41c2c', hole: '#70101a' } },
  ],

  // --- Kaphaus: Keyogorath
  k1ec39782: [
    { name: 'Slimer’s Uncle', finish: { body: clear('#90dc28', 0.35), eye: '#b0d488', fan: clear('#a8d870', 0.3) } },
    { name: 'Peach Ring', finish: { body: { c: ['#fc2c10', '#fc3c14', '#fc7418', '#fcb41c'], mix: 'fade', axis: 'y', clear: 0.3 }, eye: '#fc5838', fan: clear('#fc3420', 0.3) } },
    { name: 'Seahawnks', finish: { body: '#1660bc', cowl: '#1cc04c', eye: '#1c50b8', fan: '#2454a0' } },
    { name: 'Quincy Squall', finish: { body: marble('#b4cc78', '#60b0dc', '#e888ac', '#b490cc'), fan: marble('#ec84a8', '#e898bc', '#c0c884') } },
    { name: 'Molochwalker', finish: { body: { c: ['#34343a', '#84888c', '#3c3c42'], mix: 'marble', clear: 0.25 }, cowl: marble('#38363a', '#c8beae', '#4c4844'), eye: '#f0efe8', fan: '#e8e6de', gill: '#5c5e62' } },
  ],

  // --- Kaphaus: Karkinos
  k51364de7: [
    { name: 'Cybergoth Red', finish: { body: '#282a34', brain: '#e02028', eye: '#fc3038', socket: '#191a20', mouth: '#14141a' } },
    { name: 'Hulk', art: 'karkinosbrows', finish: { body: '#3f9834', brain: '#29282d', eye: '#f2eeea', leg: '#8874cc', mouth: '#1f4a1c' } },
    { name: 'Party Bot', art: 'karkinosparty', finish: { body: metal('#80848c'), eye: '#b81c64', eyeR: '#1ca49c', mouth: '#33343a' } },
    { name: 'Brigid the Exalted One', art: 'karkinosbrigid', finish: { body: '#f0e0d0', eye: '#8c68cc', mouth: '#a08c80' } },
    { name: 'Ded Moroz', art: 'karkinosfrost', finish: { body: clear('#2674d8', 0.35), brain: '#e8eae4', eye: '#f2f2ee', mouth: '#143c84' } },
  ],

  // --- TXD: Scaredcrow
  kf4ea4e4f: [
    { name: 'Blueberry Milk', finish: { body: clear('#dce6ee', 0.2), face: '#5c94d0', eye: '#4488d8', beak: '#ecebe8', mouth: '#2c5c9c' } },
    { name: 'Hunter', finish: { body: '#1f4632', face: '#24382f', eye: '#f0481c', beak: '#24583a', mouth: '#e04c1c' } },
    { name: 'Sunrise', finish: { body: { c: ['#ffc04c', '#ff9048', '#ff7c50'], mix: 'fade', axis: 'z', clear: 0.3 }, face: '#ff6c5c', eye: '#f0a8b0', beak: '#ffb040', mouth: '#f04c40' } },
    { name: 'Laser', finish: { body: '#4e48e0', face: '#343094', eye: '#cc281c', beak: '#6058f0', mouth: '#a02038' } },
    { name: '495nm', finish: { body: clear('#1ca8a4', 0.4) } },
  ],

  // --- TXD: Care Bare v2
  kc034aea3: [
    { name: 'Neon Dreams', art: 'carebareneon', finish: { body: '#fc44ac', bear: '#949094', tongue: '#fc88cc', lip: '#8c888c', mouth: '#d42884' } },
    { name: 'Windbreaker', finish: { body: '#3cb4b0', bear: '#a084cc', eye: '#64c4d4', nose: '#dc84b0', tongue: '#f0d8a4', mouth: '#4c3c70' } },
    { name: 'Holy Milker', art: 'carebaremilk', finish: { body: '#e8e4e0', ear: metal('#b89038'), eye: '#5c4828', tongue: metal('#c09c44'), mouth: '#3c342c' } },
    { name: 'Sunken Treasure', finish: { body: clear('#1c34bc', 0.4), bear: metal('#2c6c74'), ear: metal('#2c6c74'), eye: '#141c5c', nose: metal('#b88c44'), tongue: metal('#b88c44'), mouth: '#101c2c' } },
    { name: 'Second Loser', finish: { body: metal('#a8664a'), eye: '#4c2a1e', mouth: '#3c2018' } },
  ],

  // --- C.Y.O Keycaps: Blanks
  kb3b91e40: [
    { name: 'Taro', art: 'cyotaro', finish: { body: '#28282c' } },
    { name: 'QoD', art: 'cyoqod', finish: { body: '#b8c0c8' } },
    { name: '9009', art: 'cyodots', finish: { body: '#dedcd4' } },
    { name: 'Baloo', art: 'cyobaloo', finish: { body: '#2e2c2e' } },
    { name: 'Hydro', art: 'cyohydro', finish: { body: clear('#2cb4a8', 0.4) } },
  ],

  // --- C.Y.O Keycaps: Packet Pilot v2
  kab5d5a8c: [
    { name: 'Greyscale', finish: { body: '#9896a0', face: '#48464e', visor: '#28262c', tongue: '#f4f2f2', lens: '#5c5a62', hole: '#3c3a42', mouth: '#242228' } },
    { name: 'Taro', finish: { body: '#27262b', face: '#c8b0e0', visor: '#ecd81c', tongue: '#5cc8c0', lens: '#5cc8c0', disc: '#c8b0e0', hole: '#17161a', mouth: '#5c4478' } },
    { name: 'Hydro', finish: { body: clear('#1cb8b0', 0.4), visor: '#f2f4f2', tongue: '#8cd8d0', hole: '#127c78', mouth: '#127c78' } },
    { name: 'Silver and bold', finish: { body: metal('#e08c1c'), visor: flaked('#ccc0b4', '#ffffff', 0.3), tongue: '#e4dcd4', lens: '#ece6dc', hole: '#8c500c', mouth: '#7c440c' } },
    { name: 'Baloo', finish: { body: '#28272b', visor: '#88c0c6', lens: '#f0f0ee', trim: '#f2f2f0', hole: '#17161a', mouth: '#17161a' } },
  ],

  // --- Clack Factory: Ogres
  kb7c7cf73: [
    { name: 'Hallow Rot', finish: { body: '#ec681c', mouth: '#1f1c22' } },
    { name: 'Queasyrot', finish: { body: '#30949a', mouth: '#1d1b1f', eye: '#d02018' } },
    { name: 'Gumrot (Black Mouth)', finish: { body: '#4a5a22', mouth: '#1f1c24' } },
    { name: 'Ragerot', finish: { body: '#3a2c48', mouth: '#19161c', eye: { c: '#fc4420', glow: '#fc4420' } } },
    { name: 'Gummyrot', finish: { body: clear('#bce040', 0.35), mouth: '#88ac24' } },
  ],

  // --- Clack Factory: Tri-Color Skulls
  k47271b6f: [
    { name: 'OG Tri', finish: { body: '#2a282c', skull: '#f0e8cc', eye: '#8c1c2c', nose: '#1c1a1e' } },
    { name: 'Candy Corn', finish: { body: '#ee4414', skirt: '#f2cc1c', skull: '#f8dcd8', eye: '#ee4414' } },
    { name: 'Herr Freitag', finish: { body: '#1c6430', skull: '#86d49c', eye: '#8c1c34', nose: '#1c5430' } },
    { name: 'Salute', finish: { body: '#1c4c94', skull: '#f2ede6', eye: '#8c2028' } },
    { name: 'Jack O’Lantern', finish: { body: '#2a2c3c', skull: '#e4481c', eye: '#d4d42c', nose: '#1c1a20' } },
  ],

  // --- Just Another Keymaker: MX Blanks
  k8b32d903: [
    { name: 'Purp Perp', art: 'mxsmirk', finish: { body: '#4c2c84', top: '#4a6cc0' } },
    { name: 'Sky Data', art: 'mxgrin', finish: { body: flaked('#145c84', '#5cc0e0', 0.12), top: flaked('#f4782c', '#ffb878', 0.12) } },
    { name: 'Dewy Grape', art: 'mxdewy', finish: { body: flaked('#48247c', '#d49ce8', 0.3), top: flaked('#a480c4', '#fbeefc', 0.5) } },
    { name: 'Watermelon Patch', art: 'mxpatch', finish: { body: flaked('#64786c', '#a8b49c', 0.15), top: '#f4748c' } },
    { name: 'Fused Depths', art: 'mxdepths', finish: { body: '#34207c', top: flaked('#30bcb4', '#8ceee4', 0.12) } },
  ],

  // --- Just Another Keymaker: Magic Fungkeys
  k60ec49da: [
    { name: 'Hydroponics', finish: { body: '#349cd8', spot: '#d8ecf0' } },
    { name: 'Noxious Trap', finish: { body: '#8ce43c', spot: '#e05cb0' } },
    { name: 'Strawberry-Banana', finish: { body: '#ee5450', spot: '#f4e4a4' } },
    { name: 'Hazardous', art: 'fungkeyblots', finish: { body: '#f47c14' } },
    { name: 'Radioactive Eggs 1/26', finish: { body: '#e8e8d8', spot: '#c0dc84' } },
  ],

  // --- Monstera Keycaps: Mortimer
  kc34f8f8f: [
    { name: 'Haku', art: 'mortimerhaku', finish: { body: '#d8e4e0', horn: '#d0a050', fringe: '#14b498', eye: '#1ca444', pupil: '#e4f4e8', socket: '#949ca0', mouth: '#eab4b0', belly: '#b4a0b8', hand: '#949ca0' } },
    { name: 'Catbus', art: 'mortimerbus', finish: { body: '#b87c34', horn: '#e4cc94', fringe: '#70381c', eye: '#f2c814', mouth: '#d09c58', hand: '#70381c' } },
    { name: 'Experiment 626', finish: { body: '#1c94d4', horn: '#ac84c4', fringe: '#1c4888', eye: '#1c1a24', pupil: '#f4f4f6', socket: '#64c0dc', mouth: '#f094a8', belly: '#68ccdc', hand: '#24548c', foot: '#202c5c' } },
    { name: 'Bagheera', art: 'mortimercat', finish: { body: '#2a2a2e', eye: '#f4cc14', mouth: '#e8e8ea', belly: '#50505a', foot: '#38383e' } },
    { name: 'Tom Nook', art: 'mortimernook', finish: { body: '#c4641c', fringe: '#d4742c', eye: '#f0eef0', mouth: '#7c3818', belly: '#ecac4c', hand: '#7c3818', foot: '#38241c' } },
  ],

  // --- Monstera Keycaps: Oakin
  kae6769d2: [
    { name: 'Diver', finish: { body: '#1e2c48', brow: '#1c4484', leaf: '#f8c42c', tail: '#3cc4e4', eye: '#f4b828', hand: '#1c4484', mark: '#3cc4e4', wart: '#f4b828', nose: '#3cc4e4' } },
    { name: 'Gailan', finish: { body: '#4cdc9c', brow: '#147c70', eye: '#1c1c20', hand: '#126458', mark: '#147c70', nose: '#126458' } },
    { name: 'Pumpkin', finish: { body: '#f4741c', brow: '#3c3c44', tail: '#f4741c', mark: '#3c3c44', eye: '#f4efe8', nose: '#f4efe8' } },
    { name: 'Galax', finish: { body: '#74767c', brow: '#48c8ea', leaf: '#5c2c58', mark: '#5c2c58', eye: '#f2efec', wart: '#7c98b0', nose: '#f2efec' } },
    { name: 'Caesar', finish: { body: '#e6e6de', leaf: '#4c8c68', tail: '#e6e6de', brow: '#e6e6de', mark: '#4c8c68', eye: '#d47c70', wart: '#ecece6' } },
  ],

  // --- Hellbent Caps: golden boy v3
  ka069e2f0: [
    { name: 'OG', art: 'goldenvlids', finish: { body: '#cc8c60', hair: '#583020', eye: '#f2f2f2', cheek: '#f07c9c', crease: '#6c3824' } },
    { name: 'Squarepants', art: 'goldenvpants', finish: { body: '#f4d01c', eye: '#f6f4f0', crease: '#a87c14' } },
    { name: 'Deadcreeps', finish: { body: '#dccfc4', hair: '#b8aabc', eye: '#1c1a1e', nose: '#1c1a1e', cheek: '#b4aabe', crease: '#7c6c68' } },
    { name: 'The Count', art: 'goldenvcount', finish: { body: '#7c6cd0', hair: '#26242e', eye: '#f2f0ee', crease: '#3c3078' } },
    { name: 'Greatest Trick', art: 'goldenvdevil', finish: { body: '#d02428', hair: '#80201c', eye: '#f2efec', crease: '#6c1418' } },
  ],

  // --- Hellbent Caps: dancin’ daisy
  k88efa7ef: [
    { name: 'OG', finish: { body: '#148464', petal: '#eceef0', face: '#f8c428', eye: '#f4f3f0', pupil: '#1c1a1c' } },
    { name: 'Beige Pop', finish: { body: '#cfc4b0', petal: '#2a282c', face: '#cfc4b4', eye: '#f2f0ec', pupil: '#1c1a1c' } },
    { name: 'IP Issues', finish: { body: '#f08cac', petal: '#981c28', face: '#f4a4c0', eye: '#f6e8ec', pupil: '#34c4a0', hand: '#f2eaec' } },
    { name: 'Kami', art: 'daisyrainbow', finish: { body: '#d2ccc0', petal: '#d22c30', face: '#f4b81c', eye: '#1e1c20', pupil: '#f4f2ee', mouth: '#d02c28', hand: '#efece8' } },
    { name: 'Toxic', finish: { body: '#4c2498', petal: '#8c2098', face: '#1c9444', eye: '#e8f4ec', pupil: '#1a1c1c', mouth: '#a4e0b8', hand: '#ecebf0' } },
  ],

  // --- LazyCaps: Lazy Blanks
  k6474cbb4: [
    { name: 'Ace Chemical Spill 1', finish: { body: '#94cc40', top: '#a8dc64', figure: '#54404c', crate: '#28262c' } },
    { name: 'Ace Chemical Spill 2', art: 'lazyblankspill', finish: { body: '#eceae8', figure: '#7c3c7c', crate: '#b4e44c' } },
    { name: 'Lavender Dreams', finish: { body: { c: ['#6434c0', '#a48cdc', '#a48cdc'], mix: 'fade', axis: 'z' }, top: '#c4b4f0', figure: '#b8a4dc' } },
    { name: 'Cupid’s Crossing', finish: { body: '#fa7c64', top: flaked('#f47c60', '#fcec84', 0.4), figure: '#f8dcd0', crate: '#dc2c24' } },
    { name: 'Mag', art: 'lazyblankmag', finish: { body: '#24282c', figure: '#d4e8d8' } },
  ],

  // --- LazyCaps: Lazy Daze
  k4d3bb483: [
    { name: 'Day Dreamin’', finish: { body: '#a8cc1c', figure: '#4c2c84', eye: '#f2f0f4', pupil: '#f2f0f4', flower: '#f8e02c', core: '#7c4420' } },
    { name: 'Day Dreamin’ Bindle', finish: { body: '#5cac24', figure: '#f8d81c', eye: '#f6f4ea', pupil: '#f6f4ea', flower: '#4c2c80', core: '#7c4a30' } },
    { name: 'I Got a Rock', art: 'lazydazecow', finish: { body: '#ec7c1c', figure: '#ece6da', foot: '#eab48c', eye: '#1e1a1a', flower: '#a4a09c' } },
    { name: 'The Rooted Roo', finish: { body: '#148434', figure: '#744424', belly: '#e8d8a0', eye: '#38201c', flower: '#ac88dc', core: '#d8a424' } },
    { name: 'Chu Totoro', art: 'lazydazechu', finish: { body: '#1c7c50', figure: '#3484bc', belly: '#f0e4c0', eye: '#f2f0ea', pupil: '#1c1c20', flower: '#6840ac', core: '#ecdc34' } },
  ],

  // --- Sonder Caps: The Alchemist
  k3e3d3c09: [
    { name: 'Pumpkin Spice Latte', finish: { body: { c: ['#e4e6e2', '#a8947c'], mix: 'spots', scale: 1.4 }, lining: '#c4bcb0', face: '#c08c6c', eye: '#f0861c', pupil: '#2c2c34', beard: '#84502c' } },
    { name: 'Dropped the Ball', finish: { body: flaked('#94742c', '#f0d470', 0.35), lining: '#5c4418', face: '#e8b48c', eye: '#f2efec', pupil: '#1c1a1e', beard: '#28282e' } },
    { name: 'Zooted', finish: { body: '#5c5468', lining: '#38323f', face: '#64c884', eye: '#f2f0ee', pupil: '#1c1a1e', beard: '#84848a' } },
    { name: 'Bumble', finish: { body: '#ece8dc', lining: '#c4bcac', face: '#2c94ec', eye: '#f6f3ee', pupil: '#1c1a1e', beard: '#d8d0bc' } },
    { name: 'Skeletor', finish: { body: '#48249c', lining: '#2c1864', face: '#dccc2c', eye: '#201c20', beard: '#2470dc' } },
  ],

  // --- Sonder Caps: Bird Brainz
  kc7337e21: [
    { name: 'crOw-G', finish: { body: '#4e4e56', eye: '#d8ac30', pupil: '#1a181c', beak: '#28282e', gape: '#84848c' } },
    { name: 'InSidious', finish: { body: { c: ['#9498a0', '#e03424'], mix: 'spots', scale: 1.3 }, skin: '#a4a8b0', stripe: '#9498a0', eye: '#d4a014', pupil: '#e02c1c', beak: '#28282c', gape: '#b4b4b8' } },
    { name: 'Radical', finish: { body: '#148c60', skin: '#1c68cc', stripe: '#1c68cc', eye: '#f4f0e8', pupil: '#1c1a1c', beak: '#f8cc24', gape: '#b07c1c' } },
    { name: 'Hellacious', finish: { body: '#148c60', skin: '#e0242c', stripe: '#e0242c', eye: '#f4f0e8', pupil: '#1c1a1c', beak: '#f8cc24', gape: '#b07c1c' } },
    { name: 'Avian Necrosis', art: 'birdrot', finish: { body: '#b8a4dc', eye: '#201c28', pupil: '#5cf484', beak: '#5c48a4', gape: '#3c2c78' } },
  ],

  // --- TinyMakesThings: Tux
  k8683551d: [
    { name: 'OG', finish: { body: '#404147', belly: '#aeb2b6', beak: '#efe052', foot: '#efe052', bow: '#e8345f', eye: '#d6dae2' } },
    { name: 'Hux Tux', finish: { body: '#6ba3d6', belly: '#f3dcdc', beak: '#f2cf1e', foot: '#f5d51c', bow: '#d81f2e', eye: '#24252c', wing: '#8dbbe2' } },
    { name: 'IronTux', finish: { body: flaked('#ad2c3a', '#d86a70', 0.1), belly: flaked('#a8604c', '#d8a070', 0.2), beak: '#b3a2a8', foot: flaked('#b0aab0', '#e4e0e6', 0.2), bow: '#e9e8ee', eye: '#dcd8e0', wing: '#c0343f' } },
    { name: 'VancouBrr', finish: { body: '#3554dc', belly: '#157aa2', beak: '#e9e6f2', foot: '#f3f1f4', bow: '#8d66dc', eye: '#cfc8f2' } },
    { name: 'Via', finish: { body: '#ee9f86', belly: '#e2b3a6', beak: '#322f36', foot: '#322f36', bow: '#322f36', eye: '#322f36', wing: '#f0ae98' } },
  ],
  // --- TinyMakesThings: Korby
  kb25afd8: [
    { name: 'OG', finish: { body: '#f1d2d6', mouth: '#efb3a6', eye: '#3c353b', foot: '#d8343c' } },
    { name: 'Mono', finish: { body: '#f1eee4', mouth: '#e6e0cf', eye: '#242326', foot: '#2b2a2e' } },
    { name: 'Twitchcon', finish: { body: '#b6b2ee', mouth: '#a69edd', eye: '#43209c', foot: '#6d4bcd' } },
    { name: 'Taste the Rain', finish: { body: '#22559c', mouth: '#1a4688', eye: '#6fe0b2', foot: '#667a99' } },
    { name: 'Fire', finish: { body: '#f4a86c', mouth: '#e8935a', eye: '#3a312e', foot: '#dc3350' } },
  ],
  // --- Zorbcaps: Blanks
  ke14cdd44: [
    { name: 'Chrysopoeia Fn', finish: { body: { c: '#b98a2c', metal: true, flake: '#e6c45e', density: 0.1 } } },
    { name: 'Dotty Esc (TMX)', art: 'blanksdotty', finish: { body: marble('#a4525a', '#b26066', '#944650') } },
    { name: 'Aluminum Plum (TMX)', finish: { body: { c: ['#7d7296', '#8a80a2', '#6c6284'], mix: 'marble', flake: '#b0a6c6', density: 0.09 } } },
    { name: 'Lagoon Fn (TMX)', art: 'blankslagoon', finish: { body: marble('#5e9fdc', '#a9cdec', '#e4eef6', '#86b8e4') } },
    { name: 'Fusion Esc & Fn (TMX)', finish: { body: marble('#d86a8c', '#eed4dc', '#6a86c0', '#e48ca4', '#8a5a86') } },
    { name: 'Chrysopoeia HHKB Set', finish: { body: { c: '#b98a2c', metal: true, flake: '#e6c45e', density: 0.1 } } },
    { name: 'Rusted HHKB Set', art: 'blanksrust', finish: { body: { c: ['#5e463e', '#6e5248', '#4a3934'], mix: 'marble', matte: true } } },
  ],
  // --- Zorbcaps: Metaljaw
  k8cfa9a62: [
    { name: 'Carbon', finish: { body: '#48474b', jaw: '#f47c1c', eye: '#f58a22', hole: '#2a292d' } },
    { name: 'Apprentice', finish: { body: '#5b3c9c', jaw: { c: '#b39683', metal: true }, eye: '#3fd0c0', hole: '#33205e' } },
    { name: 'Battlescarred', art: 'metaljawscars', finish: { body: '#14966a', jaw: '#e2303c', eye: '#26252a', hole: '#0c5a42' } },
    { name: 'Marble', finish: { body: marble('#eceae8', '#d8d6d6', '#f4f2f0', '#a6a4a8'), hole: '#77757c' } },
    { name: 'Chrysopoeia', finish: { body: { c: '#b8904e', metal: true }, hole: { c: '#70501f', metal: true } } },
  ],
  // --- Jusherhoe: Hoodie Bully
  k5b85cdc7: [
    { name: 'Chocolate Mint', art: 'bullymint', finish: { hood: '#2f86d6', body: '#a9663c', muzzle: '#eadcd4', nose: '#231d1e' } },
    { name: 'Want-Oh-One', art: 'bullyspots', finish: { hood: '#1668dc', body: '#efeeec', nose: '#1f1d20' } },
    { name: 'Cotton Candy Cupcake', art: 'bullycandy', finish: { hood: { c: ['#7a48b8', '#2f9c9c', '#ec8a76', '#3a64c0'], mix: 'marble', scale: 1.7 }, body: '#ecc3c8', muzzle: '#ecc3c8', nose: '#26242a' } },
    { name: 'No Face x Susuwatari', art: 'bullynoface', finish: { hood: '#333338', body: '#dfe1ea', muzzle: '#f1f0f2', nose: '#2c2a2f' } },
    { name: 'Pupper Van Goethem', finish: { hood: '#3e8232', body: '#c4742c', muzzle: '#cc7e34', nose: '#b0504a', eye: '#4a2a22' } },
  ],
  // --- Jusherhoe: Sir Ferret Glutton
  ka9a29959: [
    { name: 'Doraeble', art: 'ferretdora', finish: { body: '#1f86e0', ear: '#eef0f4', inner: '#e4e6ec', muzzle: '#f2f1f1', nose: '#e4293a', eye: '#d9dbe2', glint: '#d9dbe2', paw: '#f1f1f3', snack: '#9a6436', mouth: '#a8a6ae' } },
    { name: 'Sunshine', art: 'ferretsun', finish: { body: '#f3f1ee', ear: '#a8602c', inner: '#f0909c', nose: '#26242a', eye: '#2a2a30', snack: '#dc2c46', mouth: '#b4aaa6' } },
    { name: 'Kleptoparasitism', art: 'ferretmask', finish: { body: '#aaa29b', ear: '#77706c', nose: '#242428', eye: '#eceae6', glint: '#eceae6', paw: '#b8b0a8', snack: '#e2bc62', mouth: '#5c5450' } },
    { name: 'Howdy Clover', finish: { body: '#bfbb8c', ear: '#e2bfb2', inner: '#ecc6bc', nose: '#eba59c', eye: '#26262c', paw: '#e6bdb4', snack: '#7f4fb0', mouth: '#7c7850' } },
    { name: 'Ratatouille', art: 'ferretpupil', finish: { body: '#55525a', ear: '#e8747a', inner: '#ee8a8c', nose: '#ee7c82', eye: '#8f929c', paw: '#ec7078', snack: '#d8963a', mouth: '#302e34' } },
  ],
  // --- LandCaps: Streampaw
  k385af769: [
    { name: 'Bluesteam', finish: { body: '#c08838', hat: '#2f5a62', band: '#a8442c', gear: '#c87a50', goggle: '#b55c3c', lens: '#1d1c21', muzzle: '#eedcc4', nose: '#e09a92', collar: '#f2f0ea', bow: '#cf4524', suit: '#2a62ae', trim: '#dc9c34', ear: '#eab6b0' } },
    { name: 'Dracule', art: 'streampawslit', finish: { body: '#9fd2ee', hat: '#34363d', band: '#c02330', gear: '#a4a8b0', goggle: '#d02a32', lens: '#ee7030', pupil: '#231a1c', muzzle: '#d4e8f4', nose: '#a8c4d8', collar: '#f3f3f4', bow: '#38363c', suit: '#3b3038', trim: '#c42436', ear: '#6fb0dc' } },
    { name: 'Stellar', finish: { body: '#23568e', hat: '#205a92', band: '#a4a8a8', gear: '#f2882a', goggle: '#aeb1b4', lens: '#f4581c', muzzle: '#2a6098', nose: '#f29a30', collar: '#8f959b', bow: '#f27a22', suit: '#20446e', trim: '#8c949b', ear: '#1b3252', strap: '#7e858c' } },
    { name: 'Present', finish: { body: '#f2c8c2', hat: '#d2232c', band: '#e8e4e2', gear: '#d29a3c', goggle: '#d8a03c', lens: '#1ea0b2', pupil: '#1d1c20', muzzle: '#f0bcb8', nose: '#dc2430', collar: '#f4f3f2', bow: '#c8202c', suit: '#c4242e', trim: '#ecdccc', ear: '#f0a2b4', strap: '#a83a2c' } },
    { name: 'Hippo', finish: { body: '#74767c', hat: '#e4b2b0', band: '#54505c', gear: '#5c5e68', goggle: '#e6b6b4', lens: '#54515e', muzzle: '#55515f', nose: '#eab4b2', collar: '#e8b9b6', bow: '#70737a', suit: '#66636e', trim: '#e2b0ae', ear: '#5c5a66' } },
  ],
  // --- LandCaps: Wukong
  k3c6a3adf: [
    { name: 'Gray Fuse', finish: { body: '#85898e', band: '#3fc4b2', socket: '#e6e8ea', eye: '#7a1f94', muzzle: '#dfe1e2', mouth: '#8a8c90' } },
    { name: 'Hyper Teal', finish: { body: '#4fd2bf', band: '#7d868c', socket: '#e4ecec', eye: '#7a1f94', muzzle: '#dfe6e6', mouth: '#8fa2a2' } },
    { name: 'Two realm', finish: { body: { c: ['#4d9494', '#42a45a'], mix: 'split' }, socket: { c: ['#2f6466', '#2a7440'], mix: 'split' }, eye: { c: ['#7cc0bc', '#7cd088'], mix: 'split' }, mouth: '#1c4038' } },
    { name: 'Hanoman', finish: { body: '#d8d4b8', band: '#d08436', socket: '#a8503a', eye: '#f0eee6', muzzle: '#c0856c', mouth: '#7a3024', ear: '#a85a40' } },
    { name: 'Desert', finish: { body: '#b0562c', band: '#cfa63e', socket: '#7a5a50', eye: '#d8ecf4', muzzle: '#b5a096', mouth: '#4a3834' } },
  ],
  // --- Lilith Project: MECHA
  k96a88161: [
    { name: 'MECHA 01', finish: { body: '#8a47b8', mask: '#2fd43a', eye: '#f7f5fb', under: '#443c58', tab: '#35d840' } },
    { name: 'MECHA 03', finish: { body: '#34323a', mask: '#d8202c', eye: '#ee9c26', under: '#2a2730', tab: '#d8202c', handle: '#e9e6ea' } },
    { name: 'Dreams MECHA', finish: { body: '#4fa892', mask: '#f08e92', eye: '#eef0f0', under: '#4a3a7c', tab: '#4fa892', handle: '#e9ecea' } },
    { name: 'BoW MECHA', finish: { body: '#eeeae6', under: '#232226', eye: '#232226' } },
    { name: 'BRONZE', finish: { body: { c: '#b17a60', metal: true }, under: { c: '#5e3a2e', metal: true } } },
  ],
  // --- Lilith Project: M4illee
  kd6186329: [
    { name: 'Chaotic Love', finish: { body: clear('#fb3a78', 0.3), hair: '#f6b3b3', skin: '#fbd9d2', lash: '#f58088', patch: '#fb5a88', heart: '#fc86a4' } },
    { name: 'Blueee!', finish: { body: marble('#2a78d8', '#dce8f4', '#4a94e4'), hair: '#2482e6', skin: '#f3eeee', lash: '#2474d0', patch: '#2a7ad4', heart: '#e6eef4', ear: '#1d50b4' } },
    { name: 'Spot BoW', finish: { body: { c: ['#efece2', '#2a292d'], mix: 'spots', scale: 0.7 }, hair: '#2b2a2e', skin: '#ecc8b8', lash: '#26252a', patch: '#f0ede4', heart: '#232226' } },
    { name: 'Caroline (Collab Mitikeys)', finish: { body: '#fa961c', hair: '#2f8fa2', skin: '#f3c59c', lash: '#2a2828', patch: '#332f2f', heart: '#4c4644' } },
    { name: 'Christmas Candy', art: 'm4illeecandy', finish: { body: '#ecd2ac', hair: '#23301f', skin: '#eeb484', lash: '#26281f', patch: '#d8301f', heart: '#26241f' } },
  ],

  // --- Varsity Keys: Merlin
  kdb363ca5: [
    { name: 'WofB', art: 'merlinwofb', finish: { body: '#2a292d', ear: '#ece8e2', plate: '#242327', moon: '#f0ece6', face: '#ece8e2', nose: '#4a4446' } },
    { name: 'IMKG', art: 'merlinimkg', finish: { body: '#2a292e', ear: { c: ['#7c58b8', '#70d0dc'], mix: 'split' }, plate: '#242328', moon: '#6cd4e0', dot: '#e8d43c', face: '#ece8e4', nose: '#3a363a', mouth: '#dc3c44', bean: '#f4dc20' } },
    { name: 'Carbon', art: 'merlincarbon', finish: { body: '#ec5c18', ear: '#4c4d54', plate: '#5c5e64', moon: '#ec5c18', face: '#ece4cc', nose: '#2c2a2e', mouth: '#ec6c34', bean: '#54565e' } },
    { name: 'Samurai', art: 'merlinsamurai', finish: { body: '#b8344c', ear: '#a82c40', plate: '#e4c050', moon: '#2c2a2e', face: '#323136', eye: '#1c1b1f', nose: '#d4d2d4', mouth: '#e0b848', bean: '#2c2b2f' } },
    { name: 'Eva 01', art: 'merlineva', finish: { body: '#6438b0', ear: '#48dc64', plate: '#232226', moon: '#f89420', dot: '#58e0a0', face: '#8c68dc', nose: '#232226', mouth: '#f0a830', bean: '#8c68dc' } },
  ],
  // --- Varsity Keys: Helios
  k8aa840e: [
    { name: 'BofW', art: 'heliosbofw', finish: { body: '#ece6de', brow: '#28272b', beak: '#ece6de', beard: '#28272b' } },
    { name: 'IMKG', art: 'heliosimkg', finish: { body: '#2c2b30', brow: '#7c58b8', beak: '#8460c0', beard: '#f4dc1c', crest: '#8c8c90', lid: '#ecdc24' } },
    { name: 'Carbon', art: 'helioscarbon', finish: { body: '#ec5a1a', brow: '#54565e', beak: '#e4dcc4', beard: '#54565e', lid: '#ece4d0' } },
    { name: 'Samurai', finish: { body: '#b02440', brow: '#ecc84c', beak: '#ecc454', beard: '#b02440', crest: '#d07884', lid: '#8c1c34' } },
    { name: 'Eva 01', art: 'helioseva', finish: { body: '#5c3498', brow: '#8060c8', beak: '#8060c4', beard: '#54e07c', crest: '#54e08c', lid: '#54e08c' } },
  ],
  // --- Bad and Booj Keys: Dope King
  kc4b384d6: [
    { name: 'OG Dope King', finish: { body: '#9c7470', crown: '#dcc044', fur: '#8c6462', mouth: '#6c4846' } },
    { name: 'Angel Dust', finish: { body: '#eeecf2', crown: '#d08c24', eye: '#26242a', pupil: '#f2f0ee', tooth: '#d49c34', tongue: '#d8a040', mouth: '#c8c0d4', fur: '#dcd8e6' } },
    { name: 'Bland & Boujee', finish: { body: '#a09e9a', crown: '#6c6a6a', fur: '#8c8a86', mouth: '#605e5c', eye: '#dcdad6' } },
    { name: 'DMG Control', finish: { body: '#c4b8a8', crown: '#3c3480', fur: { c: ['#4c4848', '#b4a898', '#c4b8a8'], mix: 'marble', scale: 2 }, pupil: '#c03440', mouth: '#94887c', tongue: '#c44c50' } },
    { name: 'Luxray', finish: { body: '#38383e', crown: '#f4b81c', pupil: '#ecd428', nose: flaked('#2c5c9c', '#7cb4e4', 0.2), mouth: '#1c1b20', fur: '#303036' } },
  ],
  // --- Bad and Booj Keys: Blanks
  kf5ba586c: [
    { name: 'Dogtown', art: 'badpink', finish: { body: fade('z', '#3c2890', '#3c2890', '#3c2890', '#48b494', '#4cb894', '#4cb894'), skirt: '#3c2890' } },
    { name: 'Wolverine', art: 'badlilac', finish: { body: '#28242e', skirt: '#a8c84c' } },
    { name: 'Oasis', art: 'badpalm', finish: { body: '#e8d0b0', skirt: '#88c0dc' } },
    { name: 'Zebruh Cakes', art: 'badzebra', finish: { body: '#26242a', skirt: '#e4e2de' } },
    { name: "Cinco\u2019r Swim", art: 'badrainbow', finish: { body: '#74489c', skirt: '#ece8e0' } },
  ],
  // --- DustyCaps: Cherry Solar
  kedf5955e: [
    { name: 'Venus', art: 'solarvenus', finish: { body: clear('#a89c80', 0.45), planet: '#f0a01c' } },
    { name: 'Terra Americas', art: 'solarearthcherry', finish: { body: clear('#84989c', 0.45), planet: '#2f86d0' } },
    { name: 'Mars', art: 'solarmarscherry', finish: { body: clear('#a48c80', 0.45), planet: '#d8481c' } },
    { name: 'Jupiter', art: 'solarjupitercherry', finish: { body: clear('#a49c84', 0.45), planet: '#e8d4a4' } },
    { name: 'Uranus', art: 'solaruranus', finish: { body: clear('#90a09c', 0.45), planet: '#a0dcdc' } },
  ],
  // --- DustyCaps: SA Solar
  kfa6ecf49: [
    { name: 'Luna', art: 'solarluna', finish: { body: clear('#98a09c', 0.45), planet: '#a4aca4', edge: '#d4dcd8' } },
    { name: 'Terra Americas', art: 'solarearthsa', finish: { body: clear('#889a9e', 0.45), planet: '#2f86d0', edge: '#d4dcd8' } },
    { name: 'Mars', art: 'solarmarssa', finish: { body: clear('#a4948c', 0.45), planet: '#e8581c', edge: '#d4dcd8' } },
    { name: 'Jupiter', art: 'solarjupitersa', finish: { body: clear('#9c9c90', 0.45), planet: '#d8cc9c', edge: '#d4dcd8' } },
    { name: 'Neptune', art: 'solarneptune', finish: { body: clear('#8ca4b4', 0.45), planet: '#2c8ce4', edge: '#d4dcd8' } },
  ],
  // --- Hello Caps: Apawstle v2
  k5db3e60a: [
    { name: 'Undertaker', finish: { body: '#646c60', horn: '#b4e8cc', window: '#3c8c80', eye: '#3c8c78', paw: '#707c70', gem: '#3c9c88' } },
    { name: 'Basilisk', finish: { body: '#5c7480', horn: '#ecdcd4', window: '#b42c40', eye: '#b42c40', paw: '#8ca4b0', bean: '#dce4e8', gem: '#d83c58' } },
    { name: 'Glorp', finish: { body: '#f468a8', horn: '#ece87c', window: '#f0a4c8', eye: '#4c3c50', paw: '#ecec7c', bean: '#f4a4c0', stud: '#f8b4cc', chin: '#f468a8', rib: '#f8b46c', gem: '#e04488' } },
    { name: 'Easter Bunny', finish: { body: '#c0a4e0', horn: '#c4ecdc', window: '#a084cc', eye: '#7c64b4', face: '#ccb4e8', stud: '#d8c8f0', paw: '#ecec94', bean: '#f4f4b8', chin: '#c0a4e0', rib: '#c8b0e8', gem: '#ecec94' } },
    { name: 'Dust to Dust', finish: { body: '#4c484a', horn: '#dcd8d4', window: '#6c6868', eye: '#d83c38', paw: '#383638', bean: '#8c888a', rib: '#c8c4c4', gem: '#a8a4a4' } },
  ],
  // --- Hello Caps: Bongo Splat v2
  kde51009e: [
    { name: 'OG', finish: { body: '#eaf2ee', ear: '#f49cbc', pad: '#f49cbc', eye: '#1c1c34' } },
    { name: 'bee-con', art: 'bongobee', finish: { body: '#f0cc50', ear: '#c4dcf0', eye: '#3c2028', paw: '#54303c', pad: '#7c5468' } },
    { name: 'Tiger', art: 'bongotiger', finish: { body: '#f49434', ear: '#f4acb4', pad: '#f4acb4', muzzle: '#f2ece8' } },
    { name: 'Grookey', art: 'bongogrookey', finish: { body: '#94bc3c', ear: '#643820', pad: '#d85434', eye: '#2c2018' } },
    { name: 'Sobble', art: 'bongosobble', finish: { body: '#64acd4', ear: '#f4c034', pad: '#2c5498', eye: '#f0e8e4', muzzle: '#aac0cc' } },
  ],
  // --- Sublyme Keys: Introvert
  k636fd77d: [
    { name: 'OG', finish: { body: '#e42c3c', mask: '#f4f0ec', eye: '#1c1a1e', strap: '#a8845c' } },
    { name: 'Coolwater', finish: { body: clear('#28c0cc', 0.4), mask: { c: '#2c38b8', clear: 0.3 }, eye: '#64686c', wink: '#7c8ce0', strap: clear('#28b4c4', 0.4) } },
    { name: 'Caramel Apple', art: 'introvertcaramel', finish: { body: flaked('#7c5434', '#c8986c', 0.12), mask: '#f4eedc', eye: '#7cd83c', strap: '#8c5c3c' } },
    { name: 'Taro Milk', finish: { body: '#a88ce4', mask: '#242230', eye: '#30c4dc', wink: '#f4d420', mouth: '#c0a4f0', strap: '#9458c0' } },
    { name: 'Boba Boi', finish: { body: '#34284c', mask: '#b8a4ec', eye: '#24b4dc', mouth: '#f4c43c', strap: '#8044b8' } },
  ],
  // --- Sublyme Keys: Introvert v2
  k39e3c473: [
    { name: 'Tangerine Dream', art: 'introverttangerine', finish: { body: clear('#d8641c', 0.4), mask: '#e8eedc', eye: '#565c60', wink: '#f49c5c', strap: '#28262a' } },
    { name: 'Love Bandit', art: 'introvertbandit', finish: { body: fade('y', '#b8486c', '#c44c6c', '#e4586c', '#f0606c'), mask: '#f0aab0', eye: '#6c6468', strap: '#f8606c', mouth: '#7c7074' } },
    { name: 'Indigo Drip', art: 'introvertdrip', finish: { body: '#4a3490', mask: '#ecebe2', eye: '#3c4444', mouth: '#1c1a24', strap: '#8ca4b4' } },
    { name: 'J13 Die Boy', art: 'introvertdie', finish: { body: '#48683c', mask: '#ece4d4', eye: '#1c1618', strap: '#84502c' } },
    { name: 'Necropolis', art: 'introvertnecro', finish: { body: '#443888', mask: '#9484b8', eye: '#dce884', strap: '#28243c', mouth: '#d8e07c' } },
  ],
  // --- Stone Keys: Stump0
  k7ad0a3: [
    { name: 'Stump', finish: { body: '#5c3428', cut: '#d4bc9c', tooth: '#ecdc9c', eye: '#7cc45c', mouth: '#2c1814' } },
    { name: 'Shamrock Shake', finish: { body: { c: '#80dc98', clear: 0.25 }, cut: '#ece8ea', tooth: '#58d850', eye: '#5c1420', mouth: '#58b884' } },
    { name: 'Spring Chicken', finish: { body: { c: '#ffe614', clear: 0.35 }, cut: '#f0d4c4', tooth: '#fc7c84', eye: '#f4503c', mouth: { c: '#f0cc18', clear: 0.35 } } },
    { name: 'Sky Box', finish: { body: marble('#3c94f0', '#54a8f4', '#3c94f0', '#8cc8fc'), cut: '#1ca8f0', tooth: '#f4f4f4', eye: '#ecf0f8', mouth: '#2470cc' } },
    { name: 'NightShade', finish: { body: '#6438a4', cut: '#88ec4c', tooth: '#98f05c', eye: '#7cd850', mouth: '#38206c' } },
  ],
  // --- Text Styles: acrylic frame v1
  k7d6e5dfb: [
    { name: '“Bones” 2.25u', only: true, finish: { body: '#24262a', lining: '#2c2e32', cloth: '#dcecdc' } },
    { name: 'Lilac Blossom', art: 'stitchlilac', finish: { body: clear('#ccd0dc', 0.5), cloth: { c: '#eeebe0', matte: true }, lining: clear('#d8d0c0', 0.5) } },
    { name: 'Trogon Asiatic Lily', art: 'stitchlily', finish: { body: clear('#b8c8d4', 0.5), cloth: { c: '#e4e2e2', matte: true }, lining: clear('#c0c4c8', 0.5) } },
    { name: 'TWCKM`25 Blossom', art: 'stitchtwckm', finish: { body: '#34343a', cloth: { c: '#3a3a3e', matte: true }, lining: '#34343a' } },
    { name: 'Great Wave', art: 'stitchwave', finish: { body: clear('#b4b0cc', 0.5), cloth: { c: '#f0ede8', matte: true }, lining: clear('#bcb8cc', 0.5) } },
    { name: 'Starry Night', art: 'stitchstarry', finish: { body: clear('#a8acc8', 0.5), cloth: { c: '#4468ac', matte: true }, lining: clear('#98a0c0', 0.5) } },
  ],

  // --- DCcaps: NightOwl
  k1fcbb54b: [
    { name: 'Kurenai', finish: { body: '#34363e', socket: '#24262c', eye: '#e03038' } },
    { name: 'Hyperfuse', finish: { body: '#1ca4bc', socket: '#147c98', eye: '#6c40b4' } },
    { name: 'Minty-Strawberry', finish: { body: '#6ce0c0', socket: '#48b89c', eye: '#e8506c' } },
    { name: 'Burgundy', finish: { body: '#8c2430', socket: '#641c28', eye: '#f2efe8' } },
    { name: 'Hana', finish: { body: '#9c78d0', socket: '#7c5cb0', eye: '#f090b4' } },
  ],

  // --- Doohickeys: T-Bone
  ka1622bfc: [
    { name: 'Paleozoic Purp', finish: { body: '#5a44c4', bone: '#eeecf6' } },
    { name: 'Candy Corn', art: 'tbonecandy', finish: { body: '#f0b428', bone: '#f6f2ec' } },
    { name: 'Double Stuff’d', finish: { body: '#f2f0ec', bone: '#34343a', nostril: '#101014' } },
    { name: 'Fresh Meat', finish: { body: '#e4282c', bone: '#f4e8e4' } },
    { name: 'I Blue It', finish: { body: '#eef2f6', bone: '#74b0ec', skull: '#4c88d4' } },
  ],

  // --- Jibii: Kapone'
  k6a5e91e8: [
    { name: 'OG', finish: { body: '#a8383c', ear: '#efe8e0', face: '#f6efe6', brow: '#7c5a3c', cheek: '#f4d4c4', paw: '#6c5440' } },
    { name: 'Frosty', finish: { body: '#24648c', back: '#5ca0b8', ear: '#f2f0e8', face: '#f2f2ea', brow: '#5cb0d4', paw: '#4a94bc', cuff: '#b4e0ec', tail: '#a8dcec' } },
    { name: 'Cotton Candy', finish: { body: '#f08c98', back: '#f4bcb8', ear: '#84c0e8', face: '#f8f0e8', eye: '#f4a878', brow: '#f09ca8', paw: '#ec8494', cuff: '#f8d0b0', belly: '#f8e8dc', tail: '#8cc8ec' } },
    { name: 'MW-Paws', finish: { body: '#8450b8', ear: '#d4c4e8', face: '#f4f0f6', eye: '#4c1c34', brow: '#9c6cc8', cheek: '#c48ce0', paw: '#8454bc', belly: '#ece6f6', tail: '#c4b4ec' } },
    { name: 'Pika Pika', finish: { body: '#f4c01c', ear: '#2c2c34', face: '#f4f4ec', brow: '#c02c40', cheek: '#c02c40', paw: '#f4d020', cuff: '#9c2430', belly: '#f4c01c', tail: '#84685c' } },
  ],

  // --- AX Studio: Richard
  k346aa0a2: [
    { name: 'Pink', finish: { body: { c: '#f49c94', clear: 0.25 }, head: '#f08c8c' } },
    { name: 'Shrooms', art: 'richardspots', finish: { body: '#f6f2ec', head: '#e0202c' } },
    { name: 'Richie', art: 'richardbowtie', finish: { body: '#f2f1f0', foot: '#2a2a2e' } },
    { name: 'Slurp', art: 'richardslurp', finish: { body: '#a8d820' } },
    { name: 'Purple Nurple', art: 'richardspots', finish: { body: '#f2f0f2', head: '#9c80dc' } },
  ],

  // --- KeyCapCustoms: Alpacaps
  k48d7583a: [
    { name: 'Azure Alpacap', finish: { body: '#4c80b8', face: '#ecd498' } },
    { name: 'Rainbow Alpacap', art: 'alpacapsrainbow', finish: { body: '#ecb424', face: '#d0a468' } },
    { name: 'Pink Alpacap', finish: { body: '#ec80cc', face: '#dca064' } },
    { name: 'Silver Alpacap', finish: { body: '#c4c6ce', face: '#787a80', ear: '#a8aab2' } },
    { name: 'Red Alpacap', finish: { body: '#a82438', face: '#dcb070' } },
  ],

  // --- Namong: Lila
  ke76bb90f: [
    { name: 'Lunch box', finish: { body: '#2c6890', face: '#f6ece0', frame: '#f0604c', lens: '#28587c', eye: '#24587c', pupil: '#f4e4dc', lid: '#f0684c', belly: '#ec6450', inner: '#f0ece6' } },
    { name: 'Dandy', finish: { body: '#5c9478', face: '#f8f2ea', hat: '#f4eee2', frame: '#ecb42c', lens: '#2c7c5c', pupil: '#1c5440', eye: '#64a488', lid: '#8cbca4', inner: '#6ca488', nose: '#8cc4ac', mouth: '#e8dcd4', belly: '#ecb42c' } },
    { name: 'Maestro', finish: { body: '#34343a', face: '#f8f2ec', hat: '#c89458', frame: '#2c2a2e', lens: '#7c5c3c', horn: '#ecb444', eye: '#34302e', lid: '#e0ac64', nose: '#26262a', inner: '#f4ece4', mouth: '#d8a060', belly: '#d0a064', pupil: '#4c3828' } },
    { name: 'Handarbeit', art: 'lilahandarbeit', finish: { body: '#d02c2c', face: '#f8f0ea', hat: '#ecb430', frame: '#d8342c', lens: '#b45428', pupil: '#ec9450', horn: '#348c58', hornr: '#6c2c84', eye: '#3c9c5c', nose: '#2c64b4', inner: '#6c2c84', lid: '#348c58', mouth: '#dc6c58', belly: '#a4ccb4' } },
    { name: 'Purple-ish', finish: { body: '#b4a4e0', face: '#eeeaf4', hat: '#f8ec64', frame: '#8878c0', lens: '#c0bc54', horn: '#a08cd4', eye: '#4c4478', lid: '#a090d8', nose: '#9484cc', inner: '#b0a0e0', mouth: '#f0e440', belly: '#f4e858', pupil: '#8c8840' } },
  ],

  // --- Aero Keys: Lumin
  k67a0be60: [
    { name: 'Pink Sky', finish: { body: '#ecb0b0', block: '#3ca4d0', eye: '#2c80d8' } },
    { name: 'Blurple', finish: { body: '#60b4e0', block: '#7450c4', eye: '#26262c' } },
    { name: 'NBK Konpeito Yellow', finish: { body: '#dccc3c', block: '#f2f0ec', eye: '#f6f4ee' } },
    { name: 'NBK Konpeito Pink', finish: { body: '#ec38a8', block: '#f4eef2', eye: '#fcecf6' } },
    { name: 'NBK Konpeito Orange', finish: { body: '#f49414', block: '#f4f0ea', eye: '#fcf0dc' } },
  ],

  // --- BG Caps: Trapped
  kf1ae33c4: [
    { name: 'Café con leche', finish: { body: '#dc9c68' } },
    { name: 'Blue Dream', finish: { body: '#1890f0' } },
    { name: 'Proto Red', art: 'trappedproto', finish: { body: '#f2f2f0' } },
    { name: 'Bento', art: 'trappedbento', finish: { body: '#ccdcd0' } },
    { name: 'Island Boy', art: 'trappedisland', finish: { body: '#24386c' } },
  ],

  // --- Girlycaps Studios: Cattie
  k18d41fdc: [
    { name: 'Bliss', finish: { body: '#3a383c', face: '#f4d4c4', muzzle: '#4a484e', whisker: '#1c1a1e', nose: '#28262a', ear: '#f4d8c8', inner: '#3a383c' } },
    { name: 'Noel Pink', finish: { body: '#ec8894', face: '#f6f2ee', eye: '#20a4c4', nose: '#28a8c0', muzzle: '#64dcc4', whisker: '#3cb8a8', inner: '#5cd4bc', ear: '#f4ece4' } },
    { name: 'MagicGirl', finish: { body: '#94e0a4', face: '#f8f2ec', muzzle: '#f4a0b0', whisker: '#d87c94', ear: '#f4e0ac', inner: '#f4a4b4' } },
    { name: 'Bento', finish: { body: '#20709c', face: '#f8f0ea', eye: '#209cc8', nose: '#2470a0', muzzle: '#e85464', whisker: '#bc3448', ear: '#f0e8e2', inner: '#e4505c' } },
    { name: 'Galaxy', finish: { body: { c: ['#2c78d8', '#3c3cb4', '#5c2ca8'], mix: 'fade', axis: 'z', clear: 0.15 }, face: '#f8ecc4', muzzle: '#f48cb0', whisker: '#d86490', ear: '#f6e8c8', inner: '#f490b4' } },
  ],

  // --- KeyCravings: Uruk-Key / Art Series
  kdff9b7c: [
    { name: 'Sherwood Forest', art: 'urukartworn', finish: { body: '#84ac28', plate: '#5c8428', shade: '#28442c', horn: '#ece0bc', eye: '#8cc4d8', nose: '#4c7830', scar: '#ece8c4' } },
    { name: 'Zen Asagi', art: 'urukartasagi', finish: { body: '#80c8dc', plate: '#2c5080', shade: '#24406c', horn: '#f2ece6', eye: '#e43024', nose: '#4c94b4', scar: '#eef2f2' } },
    { name: 'Cyber Pink', art: 'urukartcyber', finish: { body: '#ec2c74', plate: '#2c7cb4', shade: '#6c2c80', horn: '#26242c', eye: '#64d0dc', tusk: '#2c5480', scar: '#f8b4cc', nose: '#d02c74' } },
    { name: 'Baked Beans', art: 'urukartbeans', finish: { body: '#f49c1c', plate: '#c8401c', shade: '#a43c18', horn: '#2c2426', eye: '#1c9c94', tusk: '#6c2c38', scar: '#f8e4b4', nose: '#f0a42c' } },
    { name: 'Vlad Vampuruk', art: 'urukartvlad', finish: { body: '#58545a', plate: '#3a383e', shade: '#2c282c', horn: '#28262a', eye: '#e42824', tusk: '#c8c0b8', scar: '#dcd4cc', nose: '#4c484c' } },
  ],

  // --- MFC: Coqui v1.5
  kc0eb47e1: [
    { name: 'Metal Frog Copper', finish: { body: metal('#84503c'), frog: metal('#a8684c'), eye: metal('#5c342c') } },
    { name: 'Bred', art: 'coquibred', finish: { body: '#30343c', frog: '#e0184c', eye: '#241c24' } },
    { name: 'Salem', finish: { body: '#5c5c78', frog: '#34323e', eye: '#b4d438', pupil: '#1d1c20' } },
    { name: 'Dying Light', art: 'coquiskull', finish: { body: '#2a2c36', frog: '#e4e0dc', eye: '#1d1c20' } },
    { name: 'Soniashnik', art: 'coquisunflower', finish: { body: '#2468b8', frog: '#f4dc3c', eye: '#24201c' } },
  ],
  // --- NibbNubb Keycaps: Ben Mazard
  k6df81fa: [
    { name: 'Green-eyed beast (Commission)', finish: { body: '#5c606c', fringe: '#7ce424', eye: '#54dc20', pupil: '#1a171a', tooth: '#d8f0cc', crack: '#1a171a' } },
    { name: 'MW Fright Night', finish: { body: '#f47c1c', fringe: '#48a430', eye: '#201c20', tooth: '#ec8c30', crack: '#2c1810' } },
    { name: 'Pink Blossom', art: 'mazardrose', finish: { body: '#f0a0a8', fringe: '#d8606c', eye: '#f8dcec', tooth: '#f8ece8', gap: '#a85c64', crack: '#d07c84' } },
    { name: 'Greed', art: 'mazardcash', finish: { body: '#147848', fringe: '#dcdce4', eye: '#f1efec', tooth: '#dcf0ec', crack: '#0c2c20' } },
    { name: 'Patina Copper', finish: { body: marble('#8c6450', '#8c6450', '#94705c', '#58b8b4'), fringe: marble('#44b0ac', '#7c6c60', '#58c4bc'), eye: '#24c4a4', tooth: marble('#94745c', '#94745c', '#50b4b0'), gap: '#3c2c28', crack: '#44b0ac' } },
  ],
  // --- Alee Keycaps: Olee
  kab33fee5: [
    { name: 'OG', finish: { body: '#34343c', face: '#fff0e2', horn: metal('#c4c8cc'), lash: '#24202a', cheek: '#f08c2c', mouth: '#d8a894', collar: '#58acb0' } },
    { name: 'Power', finish: { body: '#f4a430', face: '#fce0c8', horn: '#d82c2c', lash: '#543024', cheek: '#f8f4f0', mouth: '#d09c84', tie: '#24222a' } },
    { name: 'Cyberpunk', finish: { body: fade('x', '#7cb8dc', '#7cccd4', '#74d0c4'), face: fade('x', '#a88ce0', '#a8a8e4', '#a8c4e4'), horn: '#201e28', lash: '#201e28', cheek: '#c8f4b4', mouth: '#7c78bc', collar: '#dc4c9c' } },
    { name: 'Pekora', art: 'oleecarrot', finish: { body: '#94b8e8', face: '#fcece0', horn: '#f4f0f4', lash: '#84502c', cheek: '#f4943c', mouth: '#c8a090', tie: '#201e28' } },
    { name: 'Pretty in Pink', finish: { body: '#ec70d0', face: '#f0e0fc', horn: '#f89cdc', lash: '#8c30ac', cheek: '#f4a4ec', mouth: '#b490d0', collar: '#d84cb8', tie: '#c43c80' } },
  ],
  // --- Amano Studio: Oath
  k2db5511: [
    { name: 'Anastacia', art: 'oathanastacia', finish: { body: '#a0b0b0', hand: '#fcf0cc', sleeve: '#748488', hem: '#a0a8ac' } },
    { name: 'Quelana', finish: { body: '#4c5464', hand: { c: ['#a42830', '#c03828', '#e47434'], mix: 'marble', flake: '#b4e87c', density: 0.2 }, sleeve: '#30343f' } },
    { name: 'Proto (Dingy Robes)', art: 'oathdingy', finish: { body: '#b4b4cc', hand: '#fcc8a0', sleeve: '#80808c' } },
    { name: 'Kandy Kernel', art: 'oathkandy', finish: { body: '#f4d434', hand: '#fff4d0', sleeve: '#ecc42c', hem: '#f8ecec' } },
    { name: 'Verdigris', finish: { body: marble('#5cac98', '#50a08c', '#5c5448', '#78c4b0'), hand: marble('#6cb8a4', '#6c6050'), sleeve: '#3c4c44' } },
  ],
  // --- Bailong: Hamster
  kf2c8fad: [
    { name: 'Silver Element', art: 'hamstercross', finish: { body: flaked('#5c6068', '#d8dce4', 0.4), ear: '#c8d0d4', face: '#dce4e8', lid: '#8c989f', brow: flaked('#60646c', '#d8dce4', 0.4), mouth: flaked('#7c8088', '#e4e8ec', 0.4) } },
    { name: 'Embarrassing Rabbit', art: 'hamsterlash', finish: { body: '#a4dcf4', ear: '#e4f4fa', inner: '#f4bc3c', face: '#f0f4f8', lid: '#c0d4e0', brow: '#eef2f6', nose: '#28303c', mouth: '#d42434', dot: '#e4ecf2' } },
    { name: 'Spun Sugar', finish: { body: '#f46c88', ear: '#f8b8cc', face: '#f8c0d4', lid: '#dc84a0', brow: '#ec5470', nose: '#f0b030', mouth: '#e84468', dot: '#f8e8ec' } },
    { name: 'Clown', art: 'hamsterclown', finish: { body: '#40246c', ear: '#248c4c', face: '#f1efec', lid: '#28242c', brow: '#e8e4e4', nose: '#f1efec', mouth: '#f48c28', dot: '#dc2c2c' } },
    { name: 'Pikachu', art: 'hamstercheek', finish: { body: '#dc2430', ear: '#f8c42c', face: '#fcc428', lid: '#d08c14', brow: '#3c2820', mouth: '#f07824' } },
  ],
  // --- Mariotheguy: Doug
  kd5b54f69: [
    { name: 'Do you know how I got these…', finish: { body: '#f0fafc', brow: '#30bca4', eye: '#28282e', nose: '#dc3024', tongue: '#f090a8', grin: '#6c50b4', hole: '#a8a4a0' } },
    { name: 'Gray Gaze', finish: { body: '#7484a4', brow: '#3c3c44', eye: '#e8ecf0', nose: '#28262c', tongue: '#28262c', grin: '#eceef0', hole: '#1c1a20' } },
    { name: 'OG', finish: { body: '#fcf2cc', brow: '#7c6c70', eye: '#38a8b8', nose: '#a88880', tongue: '#f47c94', grin: '#bc9488', hole: '#e08c48' } },
    { name: 'Retro Enthusiast', finish: { body: '#8c484a', brow: '#b84448', eye: '#44bc4c', nose: '#a04a4c', grin: '#34a448', hole: '#3c2024' } },
    { name: 'Deep Blue', finish: { body: '#5c7090', brow: '#54a8dc', eye: '#64b4e0', hole: '#242c3c' } },
  ],
  // --- Zuno Studio: Oink Oink
  k9410f32: [
    { name: 'Oink Oink', finish: { body: '#f8c8b8', snout: '#f4a81c', ear: '#f8a084', cheek: '#f89484', hole: '#c47c14' } },
    { name: 'Dairy Cow', art: 'oinkcow', finish: { body: '#f4f2f0', snout: '#eca8cc', ear: '#f4acc4', hole: '#a86484' } },
    { name: 'Valentine', art: 'oinkvalentine', finish: { body: '#f4a4b4', snout: '#dc2c34', ear: '#d82c38', cheek: '#dc3444', hole: '#a41c24' } },
    { name: 'Justice Pao', art: 'oinkjustice', finish: { body: '#a44c34', snout: '#f0588c', ear: '#f06484', cheek: '#f4c02c', hole: '#a03058' } },
    { name: 'Serika Yellow', art: 'oinkserika', finish: { body: '#f4b41c', snout: '#eceae6', ear: '#28282c', hole: '#28282c' } },
  ],
  // --- Bad Magic Trick: Monstare
  kf6f71809: [
    { name: 'Monstare, Inc.', art: 'monstarespots', finish: { body: '#1cb0b0', horn: '#eceae4', eye: '#f1efec', iris: '#b88cdc', mouth: '#f08c98', gap: '#186c70' } },
    { name: 'MechMark', art: 'monstaremech', finish: { body: '#8454cc', horn: '#a4b0c4', tip: '#dc2838', eye: '#cc2030', iris: '#f4f2f0', pupil: '#f8e020', nose: '#dc2838', lip: '#28242c', tooth: '#28242c', mouth: '#d4f0fa', gap: '#38b0d8' } },
    { name: 'Calcifriend', finish: { body: fade('y', '#f4a820', '#f49420', '#f47820', '#f06018', '#ec5414'), horn: '#f46820', eye: '#f1efec', lip: '#f4b428', mouth: '#b4341c', gap: '#c85c18' } },
    { name: 'Blucifer', finish: { body: fade('y', '#7cd46c', '#98dca4', '#a4dccc', '#98d4dc', '#8cccdc'), horn: '#c4e4e8', eye: '#f47420', iris: '#f8d820', lip: '#c4a4e0', mouth: '#64508c', gap: '#2c2438' } },
    { name: 'OG Dark', art: 'monstareodd', finish: { body: '#a4a6b0', horn: '#34343c', eye: '#2880d0', iris: '#e8dc28', nose: '#f0708c', lip: '#f1efec', mouth: '#ec5070', gap: '#403c44' } },
  ],
  // --- Binirias: Mume
  k16168f51: [
    { name: 'OG Mume', finish: { body: '#8c74bc', crest: '#b0d8c4', ridge: '#7c5cac', eye: flaked('#a8742c', '#f0d078', 0.4) } },
    { name: 'Copper Boo Boo Mume', finish: { body: marble('#c4602c', '#c4602c', '#4c9c94', '#d87434'), crest: marble('#58a49c', '#c8703c'), ridge: '#58a49c', eye: flaked('#b4582c', '#f0a470', 0.3), ear: '#a85430', nose: '#4c9c94' } },
    { name: 'Blank Canvas', finish: { body: '#acb8e4', crest: '#c4cff0', eye: flaked('#94a0cc', '#e8e8f4', 0.35), ear: '#c4cff0' } },
    { name: 'Earth Mume', finish: { body: metal('#4c9c68'), crest: metal('#84b494'), ridge: metal('#5cac74'), eye: flaked('#74a88c', '#d8f0dc', 0.4), ear: metal('#58a884') } },
    { name: 'Fire Mume', finish: { body: marble('#c43c30', '#d85c44', '#a82c2c'), crest: '#948868', ridge: '#e8927c', eye: flaked('#b09c88', '#e8f0d8', 0.4), ear: metal('#5c8c70'), nose: metal('#b8907c') } },
  ],
  // --- Bungkee: Dink
  k98dda2d0: [
    { name: 'Sora', finish: { mouth: '#c8bca0', body: '#3c24a8', frill: '#f0dc70', face: '#f8f4e4', horn: '#e898bc', pin: '#f8eca8' } },
    { name: 'Viva', finish: { mouth: '#c8b4a8', body: '#ec98ac', frill: '#e07c98', face: '#f8f0e8', horn: '#d44058', eye: '#4c3450', pin: '#d8485c' } },
    { name: 'Crusty', finish: { mouth: '#c8bc9c', body: '#c8ac78', frill: '#f0cc6c', face: '#f8f4e4', horn: '#f0bc2c', eye: '#24303c', pin: '#ecbc50' } },
    { name: 'Deku', finish: { mouth: '#c4b48c', body: '#308c90', frill: '#b05030', face: '#f8f0d4', horn: '#34a0a8', eye: '#5c3c30', pin: '#b0482c' } },
    { name: 'Olivia', finish: { mouth: '#8c8c9c', body: '#34282a', frill: '#f4dcc4', face: '#ccccd8', horn: '#f0b48c', eye: '#24202a', pin: '#f0ac80' } },
  ],

  // --- Luna Keycaps: Cat Bento
  keabcfffa: [
    { name: 'Sushi', art: 'bentosushi', finish: { smile: '#1c1a1e', body: '#fbfcfe', ear: '#ecbcd8', first: '#2f9a4c', third: '#f4f4f2', fourth: '#e8842c' } },
    { name: 'Calcifer', art: 'bentocalcifer', finish: { body: { c: '#ea4416', clear: 0.25 }, eye: '#ea4416', shine: '#ea4416', smile: '#ea4416', first: '#a8442a', third: '#f6f2e6' } },
    { name: 'Dimsum', art: 'bentodimsum', finish: { body: '#dcac6c', ear: '#b08048', eye: '#3a2018', smile: '#b8342c', first: marble('#1c5434', '#2c7048', '#17462c'), third: '#eeb0a0', fourth: '#f0d0c4' } },
    { name: 'MOMS BDAY 2021', art: 'bentomoms', finish: { body: { c: '#a48cdc', flake: '#e4dcff', density: 0.14 }, eye: '#3a3c9c', first: '#ec98cc', third: '#c83ca4', fourth: '#c4c8d4' } },
    { name: 'Tea at Z’s', art: 'bentotea', finish: { body: '#25252a', eye: '#1c1a1e', first: '#d8302c', second: '#c89a5c', third: '#e8cc3c' } },
  ],
  // --- MUBAI: Fluid Corrosion Mask
  k38c83f7b: [
    { name: 'McDonald’s', art: 'corrosionmc', finish: { body: '#f4b01c', mask: '#ecebe4', flesh: '#c8202c', nose: '#d0202c', cross: '#f0c828', cap: '#d0202c', logo: '#f0c828', can: '#f4b01c', disc: '#cc2430' } },
    { name: 'HFO', art: 'corrosionhfo', finish: { body: '#4a3468', mask: '#b4b4dc', flesh: '#5cc0c8', cross: '#f0c020', nose: '#6cd0d4', cap: '#46305c', logo: '#c8c4dc', can: '#5cc8cc', disc: '#58c4c8' } },
    { name: '2077', art: 'corrosion2077', finish: { body: '#3a3a40', mask: '#3e3e44', flesh: '#d468cc', cross: '#38a8e4', nose: '#2e2e34', cap: '#38383e', logo: '#38a8e4', can: '#e82850', disc: '#f0d42c' } },
    { name: 'Impermanence White', art: 'corrosionwhite', finish: { body: '#2c2c32', mask: '#dcdce2', flesh: '#a02828', nose: '#a82a2a', logo: '#e8e8ec', cross: '#e8e8ec', cap: '#2e2e34', can: '#a82420', disc: '#302c30' } },
    { name: 'Toxic', art: 'corrosiontoxic', finish: { body: '#2a2a2e', mask: '#b0cc24', flesh: '#e4e0d0', cross: '#c4e020', nose: '#26262a', cap: '#2c2c32', logo: '#dcdcd8', can: '#c0dc28', disc: '#2c2c30' } },
  ],
  // --- Psycho Keycaps: Kathuloo
  k78be0f07: [
    { name: 'Snowy Kathuloo', finish: { body: '#f0f1f4', brain: { c: '#a4a8b0', clear: 0.6, flake: '#1c1c22', density: 0.4 } } },
    { name: 'Terror Kathuloo', finish: { body: '#4cd09c', brain: { c: '#3cb88c', clear: 0.6, flake: '#17503c', density: 0.3 } } },
    { name: 'Pharaoh Kathuloo', art: 'kathuloopharaoh', finish: { body: '#fcb044', brain: { c: '#6a4a24', clear: 0.6 } } },
    { name: 'Bluegene Kathuloo', art: 'kathuloobluegene', finish: { body: '#1c5cb8', brow: '#54d8cc', brain: { c: ['#2c4c98', '#a82c5c', '#7c2c6c'], mix: 'marble', clear: 0.5, flake: '#f8e0a8', density: 0.3 }, eye: '#d83058' } },
    { name: 'Budgie Kathuloo', art: 'kathuloobudgie', finish: { body: '#f0eee8', brain: { c: ['#3cb8a4', '#b8c848', '#f0b830'], mix: 'marble' }, eye: '#2c6c84' } },
  ],
  // --- Hot Keys Project: Skull Face
  k3d1ca2f6: [
    { name: 'Midnight', finish: { body: '#2c4a64', skull: '#d42034', eye: '#4a2844', mask: '#345874', nose: '#ece4d0' } },
    { name: 'Eletric Blue', finish: { body: '#1cb8c8', skull: '#b4b4b8', eye: '#34d44c', mask: '#4c5054', filter: '#24a4b8', nose: '#3c7480' } },
    { name: 'Darkness', finish: { body: '#34303c', skull: '#ecdcb0', eye: '#c42028', mask: '#36343e', filter: '#d82430', nose: '#ecebf0', lace: '#c01c24' } },
    { name: 'Dark Shadow', finish: { body: { c: '#34465c', flake: '#6c84a0', density: 0.1 }, skull: '#c42438', eye: '#38a0e0', mask: '#33404e', dial: metal('#c49c38'), filter: metal('#c49c38'), nose: metal('#c49c38'), lace: '#a42434' } },
    { name: 'Halloween', finish: { body: { c: ['#f8b41c', '#ff8c10', '#ff8c10'], mix: 'fade', axis: 'z', clear: 0.2 }, skull: '#e81c60', eye: '#fcb494', mask: '#98948c', dial: '#f49024', filter: '#fc8c1c', nose: '#f49024', lace: '#e01c7c' } },
  ],
  // --- Bludgeoned Kaps: Polyphemus
  k8b2f11f4: [
    { name: 'Mind Find', finish: { body: { c: '#7c3cac', clear: 0.5 }, skin: '#f49c98', eye: '#2c70b8', teeth: '#f0d848', tongue: '#d42434' } },
    { name: 'Blud Milk', art: 'polyphemusblud', finish: { body: { c: '#c8b4b8', clear: 0.5, flake: '#f8f8fc', density: 0.4 }, skin: '#f4d0cc', eye: '#f47468', gum: '#a81424', teeth: '#b81c2c', tongue: '#fc8478' } },
    { name: 'Cursed Gold', art: 'polyphemusgold', finish: { body: { c: '#94883c', clear: 0.5 }, skin: '#4c4a38', eye: '#d89c24', gum: '#5c5838', teeth: '#ece45c', tongue: '#6c683c' } },
    { name: 'Lumberhack', finish: { body: '#2c7c74', skin: '#2f8078', eye: '#3c94cc', iris: '#f0d060', lid: '#2c78b0', teeth: '#eeeae6', tongue: '#a8204c' } },
    { name: 'Home To Roost', finish: { body: { c: '#9484dc', clear: 0.4 }, skin: '#28262c', eye: '#5c40b0', teeth: '#f0eca0', tongue: '#78787c' } },
  ],
  // --- Emotikeys: Frowny
  k3d920504: [
    { name: 'Moondane', art: 'frownymoon', finish: { body: '#34343a', stitch: '#ecebe6', face: '#44444a', eye: '#24242a' } },
    { name: 'Dia de Muertos', art: 'frownydia', finish: { body: '#2c2c32', stitch: '#e8c44c', face: '#b8b8b8', eye: '#26262c', mouth: '#5c5c60' } },
    { name: 'Beige : Black with Rosary', art: 'frownyrosary', finish: { body: '#b8b4a0', stitch: '#ecebe4', face: '#7c7c7c', eye: '#f0efea', mouth: '#1e1e20' } },
    { name: 'SIMP Byote', art: 'frownysimp', finish: { body: '#b478b4', rim: '#f0b4c4', stitch: '#f4c8d4', face: '#7c4c8c', eye: { c: '#a8589c', clear: 0.4 }, mouth: '#6c3454', teeth: '#e4a4b8', finger: '#f4f2f0' } },
    { name: 'Patina Base', art: 'frownypatina', finish: { body: '#bc7258', rim: '#c4806a', stitch: '#4c4644', face: '#ccbc84', eye: { c: '#dcc878', clear: 0.4 }, mouth: '#4c4438', teeth: '#d8d0b4', finger: { c: '#b8b0a0', clear: 0.5 } } },
  ],
  // --- Kapsule Lab: Kurt
  ka6421a5b: [
    { name: 'Collab - GMK Cream Matcha', art: 'kurtmatcha', finish: { body: '#48b04c' } },
    { name: 'Tangerine', art: 'kurttangerine', finish: { body: { c: '#fcb068', clear: 0.2 } } },
    { name: 'Reindeer', art: 'kurtreindeer', finish: { body: '#c89878', nose: '#e0202c' } },
    { name: 'Superstar - Blue', finish: { body: { c: '#5cb4ec', clear: 0.25 }, eye: { c: '#2484b0', flake: '#a4ecff', density: 0.4 }, shine: '#b4f4ff' } },
    { name: 'No-Face', art: 'kurtnoface', finish: { body: { c: '#e4e4ea', clear: 0.35 } } },
  ],
  // --- RADcaps: Reticent Evil
  k6450f10d: [
    { name: 'Dimetapped', art: 'reticentdime', finish: { socket: '#64286c', body: '#dc6ce4', hide: { c: '#d464dc', matte: true }, horn: '#18a0ac', eye: '#1494a4' } },
    { name: 'Steel (Coldcast)', finish: { socket: '#403c32', body: { c: '#8c8878', metal: true }, hide: { c: '#7c7668', matte: true }, horn: '#c4c4d8', eye: '#c4c4d8' } },
    { name: 'Ashes of the Fallen', art: 'reticentashes', finish: { socket: '#6c687c', body: '#dcdae4', hide: { c: '#d4d2dc', matte: true }, horn: '#7c7c98', eye: '#8c90b4' } },
    { name: 'William', art: 'reticentwilliam', finish: { socket: '#0e5864', body: '#1cbccc', hide: { c: '#1cb4c4', matte: true }, horn: '#8c88a0', eye: '#a09cb0' } },
    { name: 'Vermillion Gabana', art: 'reticentvermillion', finish: { socket: '#402e2c', body: '#84706c', hide: { c: '#78645f', matte: true }, horn: '#ec3c2c', eye: '#f0402c' } },
  ],
  // --- Raw Studio: Chompy
  k6e201b6: [
    { name: 'OG', art: 'chompyog', finish: { body: '#dc7cb0', iris: '#58a848', horn: '#f06c30', stripe: '#38b4b0', hand: '#f4683c' } },
    { name: 'Purple C n’ P', art: 'chompypurple', finish: { body: '#6c3490', horn: '#90d8f0', stripe: '#5c2c84', hand: '#80ccec' } },
    { name: 'Cyan C n’ P', art: 'chompycyan', finish: { body: '#40c0cc', horn: '#6c3c94', stripe: '#a4dcec', hand: '#7c4ca0' } },
    { name: 'Warboys', art: 'chompywarboys', finish: { body: '#38383e', eye: '#c8ccbc', iris: '#6c7468', horn: '#303036', hand: '#2c2c30', tongue: '#d85c98', tooth: '#ece4c4' } },
    { name: 'Underworld', art: 'chompyunder', finish: { body: '#28262c', iris: '#24a4a8', horn: '#f4b02c', hand: '#f06c64', tongue: '#e86060' } },
  ],
  // --- alheckz: Gobblin
  kdcdbe399: [
    { name: 'Irredeemable', finish: { body: '#c0203c', eye: '#dce4f0', socket: '#6c1c34', mouth: '#5c1428', tooth: '#e8e0a0', tongue: '#302c64' } },
    { name: 'Gangreen', finish: { body: '#a8c898', eye: '#dcdcf0', socket: '#e06c58', mouth: '#5c8478', tooth: '#e8e484', tongue: '#fc3018' } },
    { name: 'Miasma', finish: { body: { c: ['#8c68bc', '#5c4c94', '#38366c', '#38366c'], mix: 'fade', axis: 'z' }, mouth: '#302a5c', tooth: '#e8e8ec', tongue: '#9c70bc' } },
    { name: 'Buck Flue', finish: { body: '#b8a878', socket: '#6c5c40', mouth: '#5c4c34', tooth: '#e8e8e4', tongue: '#1c4498' } },
    { name: 'Covalent', art: 'gobblincovalent', finish: { body: '#38343a', eye: '#f4ecdc', socket: '#fc9424', nose: '#38343a', mouth: '#1c1a1c', tooth: '#f0ece0', tongue: '#fc8c1c' } },
  ],

  // --- CYSM: Noic
  kdc920fe: [
    { name: 'Vanilla', finish: { body: '#f3e8d2', mouth: '#ecd8ac', tongue: '#fbf3e2', dot: '#eba596' } },
    { name: 'Salmon', finish: { body: '#d98274', mouth: '#b4604c', tongue: '#ec9d8c', dot: '#fbe9e2' } },
    { name: 'Jalapeño Pepper', finish: { body: flaked('#3f8f3a', '#9af0a0', 0.03), mouth: '#1f5a22', tongue: { c: '#a9e0a0', clear: 0.6 } } },
    { name: 'No Face', finish: { body: '#dfe3ec', mouth: '#c0c6d6', tongue: '#fbfbfd', dot: '#5560b4', spot: '#15141a' } },
    { name: 'Dolch & Gabanna', finish: { body: '#8092b0', mouth: '#4c5f7e', tongue: '#74cfe6' } },
  ],
  // --- Gooey Keys: Imperial
  k9c34e2e4: [
    { name: 'Soldier', finish: { body: '#f0f0f0', left: '#34343a', gap: '#a8a8b4' } },
    { name: 'Panels no.3', finish: { body: '#e81c34', left: '#1c44c4', short: '#48b0c4', right: '#f8d42c', block: '#2c5cf0', bar: '#ffe43c', strip: '#5cd4e8', gap: '#84101f' } },
    { name: 'Pop', finish: { body: '#6a4cae', left: '#8ce4c0', dot: '#e4e098', gap: '#3c2870' } },
    { name: 'Deadlight', finish: { body: '#3a3436', left: '#f8505c', vent: '#fc3c4c', gap: '#0c0a0c' } },
    { name: 'Bubbleyurm', art: 'imperialyurm', finish: { body: '#e05cc8' } },
  ],
  // --- KiyoKaps: Pengy
  kbef482a0: [
    { name: 'OG', finish: { body: '#2474d8', belly: '#f6f6fa', beak: '#f8b41c', crown: '#ffcc3c', hollow: '#d08018', gem: '#e4302c' } },
    { name: 'Mashu', finish: { body: '#2c282c', belly: '#f8f2e8', eye: '#7c6098', beak: '#ec9c94', crown: '#fcb4ac', hollow: '#b8645c', gem: '#74609c' } },
    { name: 'Superstar', art: 'pengystar', finish: { body: '#f8b4b8', belly: '#fdf6f6', eye: '#2a1a20', beak: '#d8285c', crown: '#6c44a4', hollow: '#2c1850', gem: '#d8285c' } },
    { name: 'Evil Eye', art: 'pengyevil', finish: { body: '#3490e0', eye: '#f8fafc', beak: '#1c4cb0', crown: '#f6f8fc', hollow: '#a4b0c0', gem: '#1c4cb0' } },
    { name: 'Delibird', art: 'pengydeli', finish: { body: '#e8402c', eye: '#f8f8f8', beak: '#fcc42c', crown: '#ffd040', hollow: '#d08818', gem: '#e4302c' } },
  ],
  // --- Phage Caps: Cycle (Encap)
  k4a498797: [
    { name: 'Shovel Face', art: 'encapspecks', finish: { body: '#fbdcc0', blade: fade('x', '#7c2434', '#7c2434', '#5c5a6c'), joint: '#6c6a7c', handle: metal('#6c5434') } },
    { name: 'Realm Annihilator (Commission)', finish: { body: '#f6f2f8', blade: fade('x', '#f0e420', '#f0e420', '#84c4f4', '#84c4f4'), joint: '#84c4f4', handle: fade('y', '#e42c30', '#e42c30', '#84c4f4', '#84c4f4') } },
    { name: 'δ Carina', finish: { body: flaked('#26242a', '#8c8a78', 0.06), pan: { c: ['#2c221c', '#d88020', '#fcd848', '#f4b030', '#d88020'], mix: 'marble', flake: '#fdf0a0', density: 0.12 }, blade: '#f0a838', handle: '#2a272c' } },
    { name: 'Blood Moon', finish: { body: flaked('#5c7088', '#c4d4e4', 0.14), front: flaked('#84202c', '#f04850', 0.16), blade: flaked('#d42834', '#fc7c80', 0.12), handle: flaked('#b4c0d0', '#ffffff', 0.12) } },
    { name: 'Glacial Pace', finish: { body: { c: '#a4cce4', clear: 0.45, flake: '#e8fcfc', density: 0.05 }, pan: { c: '#5cb0dc', clear: 0.3, flake: '#d8fcfc', density: 0.06 }, blade: flaked('#1c70cc', '#74c4fc', 0.2) } },
  ],
  // --- Vice Caps: Laundry
  k72c000d4: [
    { name: 'Laundry for Vice, OG', finish: { body: '#f4b0c0', second: '#1cd8c4', third: '#f4d0dc', button: '#f8f4f0' } },
    { name: 'Rasta', finish: { body: '#1ca03c', second: '#f4cc3c', third: '#c42838', button: '#1d1c20' } },
    { name: 'Posh', art: 'laundryposh', finish: { body: '#f4c4d4', second: '#3a2c60', third: '#f0bccc', collar: '#f8f6f6', button: '#f8f6f6' } },
    { name: 'Lumberjack', art: 'laundryplaid', finish: { body: '#d02c38', second: '#34302f', third: '#d02c38', lining: '#a0202c', button: '#f4f0f0' } },
    { name: 'Sully', art: 'laundrydots', finish: { body: '#2cc4b4', second: '#8464b4', third: '#2ca89c', button: '#d8f0ec' } },
  ],
  // --- BasilKeys: Astrogertie
  k921cc0a6: [
    { name: 'Classic', finish: { body: '#f2f0ec', ring: '#fbf9f6', arc: '#e43028', face: '#a4502c', beak: '#f0b41c', comb: '#7c8488', stud: '#d8d834', pad: '#f2f0ec', knob: '#2458d0', low: '#e84034', panel: '#a8aca8' } },
    { name: 'Unicorn', finish: { body: '#2494bc', ring: '#e4589c', arc: '#2c50a4', face: '#84d8e8', beak: '#e4b81c', comb: '#4c3c7c', stud: '#f0dc2c', pad: '#e4589c', knob: '#ecdc34', panel: '#4a3080', wing: '#d85ca4' } },
    { name: 'Vincertie', finish: { body: '#2a2428', ring: '#f070b0', arc: '#4c98e4', face: '#1c181c', eye: '#c8c02c', beak: '#ec74b0', comb: '#3c90dc', stud: '#ecc424', pad: '#f070b0', knob: '#ec7ca8', low: '#e8c42c', panel: '#4490e0', wing: '#f4f2ee' } },
    { name: 'Bakewell', finish: { body: '#d81c34', ring: '#ec2c34', arc: '#4c2024', face: '#f0e4cc', beak: '#e884c0', comb: '#3a2020', stud: '#d4b424', pad: '#d81c34', knob: '#f4c424', panel: '#4cd8ec', wing: '#8c1828' } },
    { name: 'Prism', finish: { body: { c: ['#5c7ce0', '#8c64d8', '#b45cd0'], mix: 'fade', axis: 'x' }, ring: '#94d8ec', arc: '#c874d4', face: '#f4f2e8', beak: '#f0d42c', comb: '#6c3cc8', stud: '#f4e8f8', pad: '#e47cc0', knob: '#e884c4', low: '#f4ecf0', panel: '#a4e0e4', wing: '#8cd0f0' } },
  ],
  // --- DELLA KEY: Old Hammy
  k9970607: [
    { name: '1. O.G.', finish: { body: '#f8acbc', ear: '#fc8488', nose: '#e8485c', nostril: '#c01c3c', cheek: '#d02844', scarf: '#2c282c', hand: '#fbf2ea' } },
    { name: '2. Oblivion red Hammy', finish: { body: '#625c6e', face: '#fbfafb', ear: '#fc7c78', cheek: '#f47068', nose: '#6a6474' } },
    { name: '4. Green tea Hammy', finish: { body: '#b8ecbc', face: '#fbf0ea', ear: '#7cd48c', brow: '#4ca864', eye: '#48a05c', nose: '#f8f8f4', nostril: '#58b46c', cheek: '#eef6fa', scarf: '#7cd490', hand: '#fbf0ea' } },
    { name: '5. Cocoa Hammy', finish: { body: '#c89c8c', face: '#e8d4cc', ear: '#a47060', brow: '#80504a', eye: '#8c5848', nose: '#dcc0b8', nostril: '#98685c', cheek: '#ecdcd8', scarf: '#98685c' } },
    { name: '6. Satellite Hammy', finish: { body: '#24406e', face: '#ecebee', ear: '#a4a4b0', brow: '#f0a848', nose: '#a09ca0', cheek: '#f0ac50', scarf: '#eca444' } },
  ],
  // --- NOT Caps: Float
  k42b4938a: [
    { name: 'Variety Pack', finish: { body: '#7cd83c', earl: '#5c30a8', earr: '#2458d0', balll: '#f08c1c', ballr: '#8cf0b4', brow: '#fcd020', eyel: '#dc2420', stripl: '#f470b0', stripr: '#2c98cc', sidel: '#d82424', sider: '#f08420', muzzle: '#6cdc44', nose: '#f46ca4', chin: '#f0b41c' } },
    { name: 'House of Balloons', finish: { body: '#d8d8da', earl: '#a8a8ac', earr: '#5c5c62', balll: '#808086', ballr: '#44444a', brow: '#ececee', eyel: '#f4f4f5', stripl: '#a4a4a8', stripr: '#78787e', sidel: '#48484e', sider: '#94949a', muzzle: '#c4c4c8', nose: '#28282c', chin: '#34343a' } },
    { name: 'Glacier Globe', art: 'floatspots', finish: { body: '#b4e4f8', earl: '#a8e0f8', balll: '#2c98dc', brow: '#3ca8e4', eyel: '#b0e4f8', stripl: '#3ca4e0', sidel: { c: '#1c84d4', clear: 0.4 }, muzzle: '#ace0f6', nose: '#1c84d0', chin: '#a4dcf4' } },
    { name: 'Good For Health', finish: { body: '#f6f5f2', earl: '#fc5cb0', earr: '#24b46c', brow: { c: ['#f8f6f4', '#c42430'], mix: 'split' }, stripl: '#f0b828', stripr: '#2880d0', sidel: '#e4e4e6', sider: '#c8c8cc', muzzle: { c: ['#c82430', '#2450b4'], mix: 'split' }, nose: '#f4f2ee' } },
    { name: 'Party Pack', finish: { body: '#f0b838', earl: '#b8e03c', earr: '#38a4e8', balll: '#e87c34', ballr: '#d82c2c', brow: '#2c2a30', eyel: '#948c88', eyer: '#fc3c98', stripl: '#a89cdc', stripr: '#f0f0ee', sidel: '#9450c0', sider: '#1c9450', muzzle: '#e8a438', nose: '#1c98b0', chin: '#8c64b0' } },
  ],
  // --- Omega Keycaps: HeartBroken King
  kd8b4adb3: [
    { name: 'Blues', finish: { body: '#b4d4ec', inner: '#f8dcd0', face: '#fbc4ac', nose: '#f8947c', beard: '#24283c', mouth: '#ec3c48', tear: '#f8d0c0', crown: '#fca82c', lash: '#24242c' } },
    { name: 'Y.Duck', finish: { body: '#f0d420', inner: '#f8f6f0', face: '#fbead8', nose: '#f4b4bc', beard: '#28304c', mouth: '#ec6430', tear: '#7cd4dc', crown: '#3cbce4', lash: '#24284c' } },
    { name: 'Pink Lady', finish: { body: '#f07c94', inner: '#fbf4f2', face: '#fbead8', nose: '#f06c84', beard: '#506478', mouth: '#ec343c', tear: '#f4e4dc', crown: flaked('#a8acb4', '#ffffff', 0.3), lash: '#5c6470' } },
    { name: 'Count Dracula', finish: { body: '#38302f', inner: '#d8242c', face: '#c8d8bc', nose: '#e4d0e0', beard: '#8c7c84', mouth: '#f0bcc8', tear: '#ec1c1c', crown: '#e0d8d4', lash: '#7c6c74', eye: '#b8f0c0', spot: '#38302f' } },
    { name: 'G.Frog', finish: { body: '#2c9c4c', inner: '#ecf2ec', face: '#fbccd4', nose: '#f47c34', beard: '#ecd46c', mouth: '#dc2c40', tear: '#3c90a4', crown: '#f4b81c', lash: '#f4dc7c' } },
  ],
  // --- Panduuh Caps: Blanks
  kd9a1ad77: [
    { name: 'Redrum', finish: { body: { c: ['#7c2c3c', '#8c3444', '#f8f0f0', '#8c3444', '#7c2c3c', '#f8f0f0'], mix: 'marble', flake: '#e8ccd0', density: 0.12 } } },
    { name: 'OMT', art: 'panduuhomt', finish: { body: '#f85ca0' } },
    { name: 'Flamin’ Hot', finish: { body: { c: ['#d83414', '#ec5020', '#f88828', '#e44018'], mix: 'marble', scale: 3.2 } } },
    { name: 'Satan’s Spinel', finish: { body: { c: '#8c1c5c', clear: 0.35 }, top: { c: '#6c1c48', clear: 0.15 } } },
    { name: 'Silly Rabbit', finish: { body: { c: ['#44b8d8', '#44b8d8', '#b47cc0', '#ec84ac'], mix: 'marble', flake: '#f0fcfc', density: 0.03 } } },
  ],
  // --- BasilKeys: Boots
  k69d67734: [
    { name: 'Spooky', finish: { body: '#26232a', earl: '#26232a', earr: '#f47c1c', muzzle: '#f4f0ec', nose: '#f4781c', eye: '#e8c424', whiskl: '#f47c1c', whiskr: '#f4f0ec', collar: '#f4781c' } },
    { name: 'Frost', finish: { body: flaked('#5cb0ec', '#c4ecfc', 0.05), muzzle: '#f4f6fa', nose: '#3c8cd8' } },
    { name: 'Gingerbread', finish: { body: '#e8801c', earl: '#bcb8a4', muzzle: '#fbf0e4', nose: '#f0a0b4', eye: '#8c3414', collar: '#dc2c34', browl: '#f4e8d8' } },
    { name: 'Daycare', finish: { body: '#f8f2cc', earl: '#f8b828', earr: '#f0a4d4', muzzle: '#fcfaf8', nose: '#ec5ca4', browl: '#f4b0d8', browr: '#f8c42c', whiskl: '#f0a8d8', whiskr: '#f4b824', collar: '#e8a8dc', bell: '#f4ac30' } },
    { name: 'Plum', finish: { body: '#b484dc', earl: '#7c60d0', earr: '#e4e4fc', muzzle: '#fbf6f4', nose: '#f48c2c', browl: '#e8dcf8', whiskl: '#7c60d0', whiskr: '#f4f0fc', collar: '#7c60d0' } },
  ],

  // --- Sinpra Caps: Torii
  k133c02bd: [
    { name: 'OG', finish: { body: '#26252c', rim: '#4a4a56', gate: '#e83448' } },
    { name: 'Taro', art: 'toriipearls', finish: { body: '#b0a0dc', rim: '#d0c8ee', gate: '#24b0d4', post: '#d0d838' } },
    { name: 'Retrowave', art: 'toriisun', finish: { body: '#4024a8', rim: '#6c54cc', gate: '#f0409c' } },
    { name: 'Midas Touch', finish: { body: clear('#eceef0', 0.3), rim: '#fafafa', gate: '#e0a024' } },
    { name: 'Tiffany', finish: { body: '#54d0bc', rim: '#a8ece0', gate: '#f6f4f0' } },
  ],
  // --- Sway Caps: Miz
  ke3672472: [
    { name: 'OG', finish: { body: '#a87860', face: '#d0a09c', hat: '#f0788c', ear: '#d8b4a8', eye: '#4c3030' } },
    { name: 'MIZ-01', finish: { body: '#5c3cb4', face: '#34a850', hat: '#f88830', ear: '#d42c34', eye: '#143c1c' } },
    { name: 'Lover Boi', art: 'mizheart', finish: { body: '#f0ead8', face: '#d0b088', hat: '#f47c80', ear: '#d0b088', eye: '#3c2c20' } },
    { name: 'EDG the Momkey', finish: { body: flaked('#38303c', '#a03c78', 0.12), face: '#3cd0d8', hat: flaked('#4828a8', '#8c6cf0', 0.2), eye: '#144c54' } },
    { name: 'Ziggy', art: 'mizziggy', finish: { body: '#2c9c58', face: '#d8aca0', hat: '#8c5848', eye: '#3c2420' } },
  ],
  // --- Tech. Stoned. Amish.: Digman v2
  k39e4df9: [
    { name: 'OG', finish: { body: '#8c7c7c', eye: '#24282e', lip: '#8c3c54' } },
    { name: 'Icy Gaze', finish: { body: '#2048c0', eye: '#ccdcf0', lip: BLACK } },
    { name: '#25 (GID, 1/1)', finish: { body: { c: '#f8d42c', glow: '#d8f060' }, eye: '#3c2014', lip: '#d8204c' } },
    { name: 'Good Fortune', finish: { body: '#d02034', eye: '#e8a868', lip: BLACK } },
    { name: 'Ecto Cooler (UV)', finish: { body: clear('#1c8450', 0.3), eye: '#d0743c', lip: '#c4683c' } },
  ],
  // --- Wildstory Caps: Wise Kissing Ape
  k2ac12ab5: [
    { name: 'Venous Vampire', art: 'apevampire', finish: { body: '#74e0a4', socket: '#686c70', eye: '#c02430', mouth: '#a01c28', muzzle: '#74e0a4' } },
    { name: 'Fiery Monkey', art: 'apefiery', finish: { body: '#e44c30', socket: '#4c3834', eye: '#f2efe4', mouth: '#7c2018', ear: '#a03428' } },
    { name: 'Beatles', finish: { body: '#34323a', muzzle: '#f0b490', brow: '#34323a', socket: '#e8a884', eye: '#4c4c58', mouth: '#7c3428' } },
    { name: 'Grinch', finish: { body: '#8c8058', muzzle: '#b0c890', brow: '#8c8058', socket: '#6c6444', eye: '#e0203c', nose: '#3c2c38', mouth: '#4c4c30' } },
    { name: 'Yeti', finish: { body: '#f4f0e8', muzzle: '#f0a4bc', socket: '#f0d4d4', eye: '#2494a4', mouth: '#8c3c50' } },
  ],
  // --- Win Keys: Voodoo
  kccb0fbf0: [
    { name: 'Aftermath', finish: { body: '#dcdadc', hair: '#74767e', eye: '#242328', nose: BLACK, tooth: '#ece8e4', tongue: flaked('#3c3c42', '#a4a4ac', 0.12), mouth: '#28262a' } },
    { name: 'Doh!nut', art: 'voodooglaze', finish: { body: '#c4a47c', hair: '#ecc41c', eye: '#e8e8ea', pupil: BLACK, nose: '#ec50c0', tooth: '#f0ece8', tongue: '#e440b4', mouth: '#7c2468' } },
    { name: 'Caniac', finish: { body: '#ecdcb8', hair: '#c49458', eye: '#ece8e4', pupil: '#5c2818', nose: '#a86030', tooth: '#f4f0ec', tongue: flaked('#e08850', '#5c3420', 0.08), mouth: '#7c4428' } },
    { name: 'Tiki', art: 'voodootiki', finish: { body: '#3c78cc', hair: '#5c3424', brow: '#2cacbc', eye: '#f4f2f0', pupil: BLACK, nose: '#f4c81c', tooth: '#f4f0ec', tongue: BLACK, mouth: BLACK, lip: '#e42c28' } },
    { name: 'B Beige', art: 'voodoobeige', finish: { body: '#d4c8b4', hair: '#aca094', eye: '#d8d0c0', nose: '#2c2a2e', tooth: '#f0ece4', tongue: '#94182c', mouth: '#5c1420' } },
  ],
  // --- Azi Keycaps: Lumber Blank
  k17810358: [
    { name: 'Tree Bark singleshot (T)', finish: { body: '#5c4e58' } },
    { name: 'Candy Corn (T)', art: 'lumbercorn', finish: { body: '#f2eef2' } },
    { name: 'Spooky Trio (T)', finish: { body: '#ccc420' } },
    { name: 'Abyssal Sire (T)', art: 'lumbersire', finish: { body: '#b8202c' } },
    { name: 'Pink Menace (T)', art: 'lumbermenace', finish: { body: '#c0bcc4', top: '#a09ca8' } },
  ],
  // --- Blanksy: Proto
  kb352df30: [
    { name: 'Proto II', art: 'protogreen', finish: { body: clear('#bce094', 0.4), top: '#3c9c20' } },
    { name: 'Proto IV', art: 'protoink', finish: { body: clear('#d8dadc', 0.4), top: '#19181c' } },
    { name: 'Proto VI', art: 'protosky', finish: { body: clear('#98c8f0', 0.4), top: '#2474d4' } },
    { name: 'Proto IX', art: 'protorose', finish: { body: clear('#f0b0bc', 0.4), top: '#d0183c' } },
    { name: 'Proto X', art: 'protodusk', finish: { body: clear('#c4a8d0', 0.4), top: '#2c84cc' } },
  ],
  // --- Coconut Keycaps: Nugget
  kbea3e0a1: [
    { name: 'Good', finish: { body: '#54d458', spike: '#2c8c54', spot: '#2c9048', belly: '#f4f4f2' } },
    { name: 'Bad', finish: { body: '#cc4850', spike: '#4c4c54', spot: '#54343c', belly: '#f4f0ee' } },
    { name: 'Suitchi', finish: { body: '#84868e', spike: '#30c8e0', spot: '#f0486c', belly: '#e8e8ea' } },
    { name: 'Nekoccino', art: 'nuggetstripes', finish: { body: '#dc8420', spike: '#5c3828', spot: '#643c24', belly: '#f0d4ac', sole: '#f0d4ac', eye: '#4c2c1c' } },
    { name: 'Dango', finish: { body: '#f6f2f0', spike: '#64b888', spot: '#f8b0c4', belly: '#84d0a0', foot: '#f8b0c4', arm: '#f8a8c0' } },
  ],
  // --- Zero Keycaps: Juggy
  k314032c3: [
    { name: 'OG', finish: { body: '#ece4c8', line: '#d02440', eye: '#f8f0cc' } },
    { name: 'ShanShui', art: 'juggyshanshui', finish: { body: '#2c2b2e', line: '#e4e2de', eye: '#f0e4d0' } },
    { name: 'PinkBean', finish: { body: '#e4bcc4', line: '#7c44b0', ring: '#28262c', eye: '#f4e8ec' } },
    { name: 'Beluga', finish: { body: '#a8a29c', line: '#e8641c', eye: '#f8ecb0' } },
    { name: 'OliviaLight', finish: { body: '#ec9c84', line: '#54505a', eye: '#e4f0f0' } },
  ],
  // --- Anomaly Caps: Arlo
  kd01b10cc: [
    { name: 'OG', finish: { body: '#4c5c60', ear: '#26282c', rim: '#a42c30', face: '#f4a488', hair: '#2c3034', eye: '#f4f2ee', mouth: '#c02c20' } },
    { name: 'Black infected', art: 'arlocracks', finish: { body: '#ececea', ear: '#28272a', face: '#f4f4f2', hair: '#28272a', brow: '#f0f0ee', eye: '#28272a' } },
    { name: 'Lovely', art: 'arloheart', finish: { body: '#f08cbc', ear: '#8c1c34', rim: '#f8ecf0', face: '#f490bc', hair: '#8c1c34', pupil: '#7c1428', mouth: '#a02040' } },
    { name: 'No Face', art: 'arlonoface', finish: { body: '#2e2c30', face: '#ecf0f0', hair: '#ecf0f0', eye: '#232226', mouth: '#1c1a1c' } },
    { name: 'Witch', art: 'arlowitch', finish: { body: '#643cb0', ear: '#d0a040', face: '#f6f4f8', hair: '#f6f4f8', brow: '#643cb0', eye: '#5c34a8', mouth: '#c8bcd4' } },
  ],
  // --- Death Dealer: Godric
  k89bbb22a: [
    { name: 'Element 115', art: 'godricspots', finish: { body: '#e2ec1c', socket: '#a8ac18', eye: '#2c3014', tooth: '#2a282a', gum: '#242226' } },
    { name: 'Zeta Reticuli', art: 'godriczeta', finish: { body: '#34343c', socket: '#28262c', eye: '#c02030', tooth: '#f4f4f4', gum: '#d42028' } },
    { name: 'Sure, Burt.', finish: { body: '#f87484', socket: '#7c2c38', eye: '#1c1a1c', tooth: '#84d42c', gum: '#f86824' } },
    { name: 'Hecktoplasm', finish: { body: clear('#a0e4a0', 0.35), socket: '#4c7c4c', eye: '#1c241c', tooth: '#f4f4ee', gum: '#e01c20' } },
    { name: 'Ryuk', art: 'godricryuk', finish: { body: '#dce4ea', lip: '#5c3c90', socket: '#1c1b20', eye: '#e8701c', tooth: '#f0e4c0', gum: '#d82430' } },
  ],

  // --- Level caps: Jolly Drake
  kebbf1da9: [
    { name: 'Old Ass Computer Screen', finish: { body: '#2a2a2e', ear: '#6cd438', horn: '#6cd438', eye: '#5cb834', nose: '#7c7c84', fang: '#8cd46c', belly: '#6cd438', spike: '#6c6c76', mouth: '#1a1a1d' } },
    { name: 'Taro', finish: { body: '#a48cdc', horn: '#30c4cc', ear: { c: ['#30b8b4', '#e8d43c'], mix: 'split' }, eye: '#ecc83c', nose: '#3cc0cc', fang: '#f0d040', tooth: '#a48cdc', belly: '#3c2c9c', mouth: '#6c54a8' } },
    { name: 'Punkple', finish: { body: '#4c50c0', horn: '#f04c98', ear: '#f04c98', eye: '#c4dc2c', nose: '#f04c98', fang: '#c4dc2c', tooth: '#f04c98', belly: '#f04c98', spike: '#c4dc2c', mouth: '#2c2c7c' } },
    { name: 'Ringed Rapture', finish: { body: metal('#8c7850'), horn: '#26262a', ear: '#3488dc', eye: '#3488dc', nose: '#26262a', fang: '#26262a', tooth: '#3488dc', spike: '#3488dc', mouth: '#3c3224' } },
    { name: 'Death before dishonor', seed: 3, finish: { body: { c: ['#8c2430', '#2c4c94'], mix: 'split', clear: 0.3 }, brow: '#efece8', nose: '#efece8', snout: '#efece8', fang: '#efece8', eye: '#1d1c20', mouth: { c: ['#5c1824', '#1c3468'], mix: 'split' } } },
  ],
  // --- Level caps: BaBaC (Rubrehose x Level Collab)
  k5a04e77: [
    { name: 'Neapolitan', finish: { body: { c: ['#6c3028', '#f07cc0'], mix: 'split' }, chin: '#efe8dc', mask: '#a4a4ac', eye: '#34a424', cross: '#f0ec34', ear: '#2a262a', frill: '#d47cb0', drip: '#26242a', fang: '#26242a', fangr: '#f08cc4', mouth: '#a89c8c' } },
    { name: 'Blue Alert', finish: { body: '#e8ece4', chin: '#2c50c0', mask: '#d8dccc', eye: '#3468cc', cross: '#d8dccc', ear: '#2c4c9c', frill: '#2c50c0', drip: '#2c4c74', fang: '#e8e8e4', mouth: '#1c307c' } },
    { name: 'Necropolish', finish: { body: '#3c3040', chin: '#4c3850', mask: '#ece8dc', eye: '#1f1d20', cross: '#8cdc34', nose: '#2a2422', ear: '#3c3040', frill: '#6c5070', drip: '#232126', fang: '#e8e0d4', mouth: '#6cb82c' } },
    { name: 'Cotton Candied', finish: { body: '#dcc0e4', chin: '#c49c2c', mask: '#f4eef0', eye: '#f0c89c', cross: '#ec4c94', nose: '#ec64c0', ear: '#9c8c7c', frill: '#a88c5c', drip: '#342c74', fang: '#2c2430', mouth: '#7c5c18' } },
    { name: 'Matcha Addict', finish: { body: '#5c9c70', chin: '#4c4c28', mask: { c: ['#e8e8cc', '#a4b494'], mix: 'fade', axis: 'z' }, eye: '#34323a', cross: '#6c6470', nose: '#dcdc74', ear: '#3c3a24', drip: '#d0cc58', fang: '#4c4858', mouth: '#28280f' } },
  ],
  // --- Lo-Ki Caps: TeleBlank
  k64104746: [
    { name: 'Low-Key West', finish: { body: '#ecccdc', screen: { c: '#e8e4ec', flake: '#1c98a4', density: 0.3 }, dial: '#3cccd8', frame: '#8c64c4', drawer: '#2c64d0' } },
    { name: 'Blind Melon', seed: 5, finish: { body: '#3ca0a4', screen: { c: ['#4cb0c4', '#7c94e4', '#b8dcf0'], mix: 'marble', flake: '#f4c4b0', density: 0.12 }, dial: '#d02c54', frame: '#b42c34', drawer: '#f0ece8' } },
    { name: 'Color TV', seed: 2, finish: { body: '#485c66', screen: { c: ['#6c54a4', '#9c8ccc', '#7c64b8'], mix: 'marble', flake: '#4cc4cc', density: 0.06 }, dial: metal('#8c7860'), frame: metal('#7c6c5c'), drawer: { c: ['#5c94dc', '#8c84dc'], mix: 'fade', axis: 'z' } } },
    { name: 'Skelly Telly', art: 'teleblankbone', finish: { body: '#2b2b2f', screen: '#1c1c20', dial: '#54545a', frame: '#34343a', drawer: '#ecebe6' } },
    { name: 'Tele4th', art: 'teleblankconfetti', finish: { body: '#29282b', screen: '#1e1d22', dial: '#2c50c4', frame: '#f0ede8', drawer: '#ec3a2c' } },
  ],
  // --- Lo-Ki Caps: Telepunk
  kcaa2b6c1: [
    { name: 'OG Proto', art: 'telepunksmile', finish: { body: '#7c6c70', screen: { c: '#b8ac24', flake: '#ecdc5c', density: 0.2 }, knob: '#4c4448', blob: '#4c74a8', badge: { c: ['#34507c', '#ccc83c'], mix: 'split' }, hand: '#ecb498' } },
    { name: 'Deal With The Devil (Black)', art: 'telepunkdevil', finish: { body: '#34384c', screen: '#c4202c', knob: '#d42c30', hand: '#e4302c' } },
    { name: 'Punk o Lantern', art: 'telepunklantern', finish: { body: '#2a2a30', screen: '#f07c1c', knob: '#b8c0d4', hand: '#b8c4dc' } },
    { name: 'Polterpunk', art: 'telepunkghost', finish: { body: metal('#6c4c34', '#d8a450', 0.1), screen: { c: '#3c2a28', flake: '#c89444', density: 0.2 }, knob: '#6c94dc', hand: '#b8d0e0' } },
    { name: 'Channel 420', art: 'telepunkstoner', finish: { body: '#34a83c', screen: { c: '#7cc8a0', flake: '#f0dc9c', density: 0.35 }, knob: '#242c28', hand: '#9c3c2c' } },
  ],
  // --- Lo-Ki Caps: Telegaze
  kd5552819: [
    { name: '(Proto)', art: 'telegazeproto', finish: { body: { c: '#34343a', flake: '#a82424', density: 0.05 }, screen: '#b8b8b4', orb: '#e42c28', hand: { c: ['#e4302c', '#e4302c', '#26262a'], mix: 'marble', scale: 1.6 }, iris: '#8c8c90', pupil: '#e42c28' } },
    { name: 'Curse of Hatred', art: 'telegazecurse', finish: { body: '#2c4c80', screen: '#dcbca0', orb: '#2c3038', spot: '#d42434', hand: '#5c5c64', iris: '#c42434', pupil: '#1c1a1e' } },
    { name: 'Uzumakey', art: 'telegazeuzumakey', finish: { body: '#28262c', screen: '#e8dce8', orb: '#e42c20', spot: '#f0e8f0', hand: '#f0e4f0', pupil: '#1c1a1e' } },
    { name: 'Third Eye', seed: 2, art: 'telegazethird', finish: { body: { c: ['#d08c24', '#c8b42c', '#4c8c5c'], mix: 'marble' }, screen: '#f0b434', orb: '#7c3c84', spot: '#c83c2c', hand: '#dc3434', iris: '#c0bc30', pupil: '#90a83c', lid: '#2c64c0' } },
    { name: 'You’ll Float Too', art: 'telegazefloat', finish: { body: '#ecebea', screen: '#e4e2ea', orb: '#ecc020', iris: '#ecc428', pupil: '#28242c' } },
  ],
  // --- Level caps: Crème
  k3dca6f23: [
    { name: 'Vibe Rant', finish: { body: '#4c3490', skull: '#e4187c', eye: '#8cc434', teeth: '#5c9c84', nose: '#7c1048', stem: '#f4d020' } },
    { name: 'Calico', art: 'cremecalico', finish: { body: '#54403a', skull: '#ece4d4', eye: '#ecd42c', teeth: '#d8ccb8', nose: '#9c8c78', stem: '#7c4028' } },
    { name: 'Shadow Heart', art: 'cremeshadow', finish: { body: '#2c287c', skull: '#8c80c0', eye: '#e8e8ec', teeth: '#b4b0dc', nose: '#4c3c7c', stem: '#2a2830' } },
    { name: 'Brat', seed: 3, finish: { body: { c: ['#f0ccd0', '#f0ccd0', '#dc2494', '#2a2028'], mix: 'marble' }, skull: { c: ['#dcdce0', '#ece4dc', '#d0dce4'], mix: 'marble', clear: 0.4 }, eye: '#349c94', teeth: '#2c9c84', nose: '#b0a8a4', stem: metal('#94802c') } },
    { name: 'Audacity', finish: { body: '#26262a', skull: '#ececf0', eye: '#2a2428', pupil: '#a81c28', teeth: '#e4e4ea', nose: '#26242a', stem: '#28282c' } },
  ],
  // --- Rath: Rathboy
  k456826e1: [
    { name: 'OG', finish: { body: '#8c7058', eye: '#34444c', mouth: '#1e1c20', tongue: '#dc2830' } },
    { name: 'GMK Pharaoh', finish: { body: '#2a292c', eye: metal('#c89428'), mouth: metal('#d8bc5c'), tongue: metal('#c08c24') } },
    { name: 'Watchman Giveaway V2', art: 'rathboywatchman', finish: { body: '#f4cc14', eye: '#242226', mouth: '#dcac10', tongue: '#dc2440' } },
    { name: 'Sam V2', art: 'rathboysam', finish: { body: '#ecb868', eye: '#1c1a1c', mouth: '#dca858', tongue: '#b81820' } },
    { name: 'Grayscale Infill', finish: { body: '#7c8088', eye: '#1a1a1e', mouth: '#1c1c20', tongue: '#e4e4e4' } },
  ],
  // --- Rath: SnoWok
  kebf06861: [
    { name: 'OG', finish: { body: '#f49c1c', fur: '#a0685c', goggle: { c: '#2a2020', flake: '#f0a04c', density: 0.26 }, inner: '#b07868', nose: '#1a181c', tongue: '#ec3424', mouth: '#5c3430' } },
    { name: 'Matte Taro', finish: { body: '#a4acec', fur: '#84503c', goggle: '#f4f01c', strap: '#2ca49c', inner: '#6c3c30', nose: '#1a181c', tongue: '#28303c', mouth: '#4c2c24' } },
    { name: 'Purple Power', finish: { body: '#f0ece4', fur: '#94583c', goggle: { c: '#3c1c6c', flake: '#d474e4', density: 0.26 }, strap: '#2c6ce0', inner: '#d89c7c', nose: '#1a181c', tongue: '#e83424', mouth: '#54301f' } },
    { name: 'Grayscale', finish: { body: '#8c9098', fur: '#c0c0c4', goggle: { c: '#48585c', flake: '#8cb0ac', density: 0.3 }, inner: '#1c1c20', nose: '#1a1a1e', mouth: '#54545a' } },
    { name: 'GMK Copper', art: 'snowokpatina', finish: { body: '#7c4c40', fur: '#7c483c', goggle: metal('#8c5444'), strap: '#2c6c74', inner: '#4c2c28', nose: '#8c5040', tongue: metal('#7cacb4'), mouth: '#3c2420' } },
  ],
  // --- Ritual Master: Watcher v1.5
  kf6a189e9: [
    { name: 'Proto', finish: { body: '#5cacf0' } },
    { name: 'The Iron Price', finish: { body: metal('#54544f'), bowl: '#38343e', eye: metal('#74747a'), rim: metal('#c8c4d0') } },
    { name: 'October Rust', finish: { body: metal('#5c443a'), bowl: '#a84c24', eye: metal('#6c4c3c'), rim: metal('#e0b49c') } },
    { name: 'Butcher’s Brass', finish: { body: metal('#a49858'), bowl: '#2c3040', eye: metal('#b0a068'), rim: metal('#e4dca8') } },
    { name: 'Crypt Copper', finish: { body: metal('#94604c'), bowl: '#6c9c8c', eye: metal('#8c6450'), rim: metal('#e0c4b0') } },
  ],
  // --- Ritual Master: Geo Watcher
  k50b621fe: [
    { name: 'B&W', art: 'geowatcherink', finish: { body: '#ecebe8', bowl: '#ecebe8', eye: '#f4f2ee', line: '#1e1c20' } },
    { name: 'Goldtwist', seed: 4, finish: { body: { c: ['#242226', '#242226', '#c09434', '#242226'], mix: 'marble' }, bowl: '#2c2a2e', eye: { c: '#8c8c94', flake: '#d8d8e4', density: 0.3 }, line: '#b48c30' } },
    { name: 'Emeraldtwist', seed: 7, finish: { body: { c: ['#1c1e20', '#1c1e20', '#2c9c74', '#1c1e20'], mix: 'marble' }, eye: { c: '#8c8480', flake: '#e0ccc4', density: 0.35 }, line: '#2c8c6c' } },
    { name: 'Royaltwist', seed: 2, finish: { body: { c: ['#58686c', '#748464', '#58647c'], mix: 'marble', metal: true }, bowl: metal('#54448c'), eye: { c: '#a4ac7c', flake: '#ecf0c4', density: 0.3 }, line: '#44348c' } },
    { name: 'Spooky Season', seed: 5, finish: { body: { c: ['#201d20', '#ec6c14'], mix: 'marble' }, eye: '#f48c18', line: '#201d20' } },
  ],
  // --- Ritual Master: Skele-Watcher
  k860a0f2b: [
    { name: 'Pumpkin King', finish: { body: { c: ['#7c8c24', '#b49c1c'], mix: 'fade', axis: 'z', flake: '#e89c2c', density: 0.05, clear: 0.2 }, face: { c: '#dca01c', flake: '#a45c14', density: 0.06 }, eye: '#f49c18', gap: '#4c4c18' } },
    { name: 'Blood Bone', finish: { body: { c: '#a4483c', clear: 0.3 }, face: { c: '#c4705c', flake: '#e09484', density: 0.1 }, eye: '#b85048', gap: '#7c1c40' } },
    { name: 'Glow Worm (GID)', finish: { body: { c: '#5cd834', glow: '#7cff4c' }, face: { c: '#74ec4c', glow: '#8cff5c' }, eye: { c: '#6cf044', glow: '#9cff6c' }, gap: '#34a020' } },
    { name: 'Neon Demon', finish: { body: { c: '#ec4470', clear: 0.2 }, face: '#f4909c', eye: '#f4405c', gap: '#d43c5c' } },
    { name: 'Ghast', finish: { body: { c: '#9c1cd4', clear: 0.2 }, face: '#b440e0', eye: '#f0ecf4', gap: '#5c0c94' } },
  ],
};
