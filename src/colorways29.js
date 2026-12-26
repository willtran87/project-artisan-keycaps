// Colorways matched by eye to archive photos, for the sculpts in models56.js and
// models57.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED29 = {
  // --- Slime Scholar: GARGLE v2.0
  kb45c78f7: [
    { name: 'YOU S.O.B. I’M IN (5/5)', finish: { body: marble('#442888', '#3a2074', '#50309a'), eye: '#2fa042', mouth: { ...marble('#2f7a58', '#64c04c', '#3c9460'), scale: 0.8, clear: 0.2 } } },
    { name: 'Slurbies (4/4)', art: 'gargleglow', finish: { body: { c: '#c2cc1c', clear: 0.4 }, eye: '#e8281c', mouth: flaked('#20242c', '#4ca0d8', 0.2) } },
    { name: 'Eternal NytLyt (1/1)', finish: { body: { ...marble('#222026', '#222026', '#222026', '#241e58'), matte: true }, eye: { c: '#58f050', glow: '#6cff60' }, lip: { c: '#58f050', glow: '#6cff60' }, mouth: { ...marble('#6cc848', '#4a9c3c', '#78d850'), glow: '#58d048' } } },
    { name: 'Eternal NytFright (1/1)', finish: { body: { ...marble('#241f60', '#222026', '#2a2478'), matte: true }, eye: { c: '#5cf458', glow: '#6cff60' }, lip: { c: '#5cf458', glow: '#6cff60' }, mouth: { ...marble('#58a83c', '#3f8434', '#68bc48'), scale: 1.4, glow: '#58d048' } } },
  ],
  // --- alheckz: Bongoji
  kcbc2a934: [
    { name: 'OG Bongoji', finish: { body: '#f0eee6', inner: '#f0a4b4', belly: '#c48494', eye: '#1c1a1e', mouth: '#8c7c74' } },
    { name: 'OG Goji Bongoji', finish: { body: flaked('#3c4049', '#b0a070', 0.06), inner: '#847c70', eye: '#ecd81c', pupil: '#17151a', claw: '#f0eee8', mouth: '#1a191d' } },
    { name: 'Goofin’', finish: { body: fade('z', '#3c9c50', '#8cdc2c', '#9ce43c'), inner: '#dc8c2c', eye: '#f4f4ee', pupil: '#17151a', claw: '#dcdcd4', pad: '#98dc38', belly: '#1c7844', tail: '#d8242c', mouth: '#145c3c' } },
    { name: 'Simple Machine (Keycon 2026 Exclusive)', finish: { body: '#34323a', inner: '#f49414', eye: '#f6f4ee', claw: '#aca4a0', belly: flaked('#9c4410', '#f0b030', 0.24), tail: '#a89c4c', mouth: '#17151a' } },
  ],
  // --- alheckz: Goji: Howler
  k7ac43b8e: [
    { name: 'Atomic', finish: { body: '#4c342c', white: '#f0ccb0', iris: '#d49c24', tooth: '#f4d4bc', mouth: marble('#2c7c94', '#4ca4b4', '#1f647c') } },
    { name: 'Sukia', finish: { body: marble('#38a85c', '#6cc874', '#289850'), lip: '#a4e070', skirt: '#1c7c44', nose: '#1f8848', white: '#f4e8e4', iris: '#ec4c44', tooth: '#f2f2ec', mouth: '#c43048' } },
    { name: 'Biohazard', finish: { body: fade('y', '#2c4c4c', '#2c5a54', '#28845c', '#3ca468', '#64cc80'), lip: '#8cc898', skirt: marble('#3c9464', '#2c7050', '#2c7050', '#6c4c44'), nose: '#3c9c68', white: '#f0eee6', iris: '#b4d024', tooth: '#f4f2ea', mouth: '#1a171c' } },
  ],
  // --- Ato Works: Samurai
  k3a8af3e3: [
    { name: '2- Imagawa', finish: { body: { c: '#38373d', matte: true }, helm: { c: '#54525a', matte: true }, face: '#48464e', silver: '#dcdcda' } },
    { name: '2.5- Copper Imagawa', finish: { body: metal('#745a52'), silver: '#48a898', brush: metal('#80645a'), cord: metal('#6c524a'), fang: '#b09488', face: metal('#80645a') } },
  ],
  // --- Ato Works: Tanuki
  kaaa3e352: [
    { name: 'Magenta Steel', finish: { body: { ...marble('#b4b4b8', '#e8688a', '#f48ca4', '#a4a6ac'), matte: true }, face: flaked('#b0b0b4', '#d0d0d6', 0.1), hat: flaked('#a4a4a8', '#cccccf', 0.1), leaf: { ...marble('#e05074', '#9c9ea4', '#e87890', '#a8aab0'), scale: 2 }, eye: '#e84c74', nose: '#e84c74' } },
    { name: '23k', finish: { body: { ...flaked('#4c5468', '#dcb060', 0.16) }, face: flaked('#5c6680', '#dcb060', 0.08), hat: flaked('#c49c6c', '#e8cc9c', 0.2), leaf: flaked('#465064', '#e4b45c', 0.2), eye: '#ccd4e4', nose: '#6c7690' } },
    { name: 'Twinkle Pt.1', art: 'tanukilights', finish: { body: '#3c5c4c', leaf: { ...marble('#2c4c3c', '#3c6450', '#8ca498'), scale: 3 }, face: '#7c5850', hat: '#c8242c', brim: '#e8e6e4', eye: '#e4e2e0', nose: '#e02c34' } },
    { name: 'Mountain Peak', finish: { body: { ...marble('#58bcac', '#94d8cc', '#48ac9c'), clear: 0.35 }, leaf: { ...marble('#48b0a0', '#80d0c0'), clear: 0.35, scale: 2 }, face: { c: '#28a898', clear: 0.35 }, hat: { c: '#229c90', clear: 0.35 }, eye: '#a8dcd0', nose: { c: '#28a898', clear: 0.35 } } },
  ],
  // --- BrewCaps: Lonely Deep
  k6f39099a: [
    { name: 'Lost in The Abyss ~30/30', art: 'lonelybone', finish: { body: { c: '#26222c', clear: 0.15, flake: '#c89cc4', density: 0.22 } } },
    { name: 'Lost at Sea', art: 'lonelyivory', finish: { body: { c: '#2c50a8', clear: 0.4, flake: '#6cb0e4', density: 0.1 } } },
    { name: 'Lost in The Woods', art: 'lonelymoss', finish: { body: { ...fade('z', '#28644c', '#4c7c3c', '#1f5c44', '#1a4c3c', '#18443a'), clear: 0.35 } } },
    { name: 'Lost to War', art: 'lonelygold', finish: { body: { ...fade('z', '#ec2c4c', '#ec3c34', '#ec5c24', '#ec6c1c'), clear: 0.45 } } },
  ],
  // --- BrewCaps: Cozy Camp
  kaad9a005: [
    { name: 'Red tent cozy camp', art: 'cozyred', finish: { body: { ...fade('z', '#1c4c70', '#1c3c78', '#1c3070'), clear: 0.35 } } },
    { name: 'Blue tent cozy camp', art: 'cozyblue', finish: { body: { ...fade('z', '#18947c', '#1c6480', '#1c3c78', '#1c3474'), clear: 0.4 } } },
    { name: 'Golden Campy Award 1/1', art: 'cozygold', finish: { body: { c: '#2a272b', clear: 0.1 } } },
  ],
  // --- Clackeys: Flux Keypacitor
  kf134a7c9: [
    { name: 'Classic Keypacitor', finish: { body: '#ddd0c0', frame: '#26242a', rim: '#b8a8a8', floor: '#222026', plate: '#c4c0be', tube: { c: '#c0e4fc', glow: '#d0f0ff' }, plug: '#d82424', hose: { c: '#c8b41c', clear: 0.3 }, tip: { c: '#58f060', glow: '#58f060' }, clamp: '#34323a', label: '#d82c30' } },
    { name: 'Hyperfuse Keypacitor', finish: { body: '#4c4850', frame: '#36343c', rim: '#a8a6ac', floor: '#1e1d22', plate: '#bcb8bc', tube: { c: '#48f060', glow: '#60ff70' }, plug: '#7c4cb4', hose: { c: '#1c5c74', clear: 0.3 }, tip: { c: '#40e870', glow: '#58ff80' }, clamp: '#a4a2a6', label: '#7c4cb4' } },
    { name: 'Electric Keypacitor', finish: { body: '#404247', frame: '#4cb8b0', rim: '#a8b4b4', floor: '#2c2e32', plate: '#54585e', tube: { c: '#5cc48c', clear: 0.3 }, plug: '#94969a', hose: '#3cb4ac', tip: '#c4d42c', clamp: '#4cb8b0', label: '#4cb8b0' } },
    { name: 'Arch Keypacitor', finish: { body: '#232c2e', frame: '#2a3436', rim: { c: '#44dce4', glow: '#40f0f4' }, floor: { c: '#0f6c7c', glow: '#0c6474' }, plate: { c: '#2494a4', glow: '#2090a0' }, tube: { c: '#5cf4f8', glow: '#70ffff' }, plug: { c: '#40ccd8', glow: '#40dce4' }, hose: { c: '#30bcc8', glow: '#30ccd8' }, clamp: '#1c2426', label: '#1c6c60' } },
  ],
  // --- Clackeys: One Eyed Willie
  k94787bb: [
    { name: 'Purple', finish: { body: '#d6c4a0', cloth: { c: '#5a3488', matte: true }, patch: '#94643c', stud: metal('#c0bcb8'), rock: '#26303c', socket: { c: '#3a3634', matte: true } } },
    { name: 'Red', finish: { body: '#e0d2b0', cloth: { c: '#b02830', matte: true }, patch: '#a87c50', stud: metal('#ccc8c4'), rock: '#2a282c', socket: { c: '#38322e', matte: true } } },
    { name: 'Unpainted', finish: { body: { c: '#a8a6a8', matte: true }, stud: { c: '#a8a6a8', matte: true }, rock: '#2c2a2e', socket: { c: '#38363a', matte: true } } },
  ],
  // --- CozCaps: Growler v2
  k23c4a089: [
    { name: 'Tiger Eye', finish: { body: '#38486c', eye: marble('#a06428', '#6c4420', '#c08438'), patch: '#6c38b4', nose: flaked('#1c8494', '#4cc4c8', 0.2) } },
    { name: 'Techno Eye', finish: { body: '#2a282d', eye: { c: '#74e874', glow: '#80ff80' }, patch: { ...marble('#1c7c48', '#28985c', '#3c9c3c'), clear: 0.2 }, nose: '#232126' } },
    { name: 'Eye of Fire', finish: { body: { ...marble('#605c70', '#8c88a0', '#484658', '#746f88'), scale: 1.3 }, eye: marble('#c04c18', '#8c2c14', '#dc7028'), patch: '#f0f0ee', nose: '#232028' } },
    { name: 'BloodSport', art: 'growlerblood', finish: { body: '#e6e2e4', lid: '#2a282c', eye: '#8c8c90', patch: '#4c4c50', nose: '#6c1440' } },
  ],

  // --- CozCaps: Eldritch Escape
  k7bcc206: [
    { name: 'Lost Love', art: 'eldritchlove', finish: { body: '#f4eeee', lid: '#f4d8d6', pit: '#f0c8c4', arm: '#ec3c28', lock: '#ec2c98' } },
    { name: 'Twisted Depths', finish: { body: { c: ['#cfdfe6', '#b4ccd8', '#dce8ec'], mix: 'marble', clear: 0.2 }, lid: '#2ca4e4', pit: { c: ['#1c50d4', '#2468e0', '#5438c4'], mix: 'marble' }, arm: '#2c94e4', lock: metal('#a4a8ac') } },
  ],
  // --- GTB: Bassface
  k4f554715: [
    { name: 'Lights Off', finish: { body: '#28272c', ink: '#f0f0f4' } },
    { name: 'Lights On', finish: { body: '#f2f1f0', ink: '#28272b' } },
    { name: 'Blood Bath', art: 'bassfaceblood', finish: { body: '#28232a', ink: '#f0ecf2' } },
    { name: 'Jack-O-Bass', finish: { body: { c: ['#ec9a30', '#f0b45c', '#e88c1c'], mix: 'marble', flake: '#fce8b8', density: 0.18 }, ink: '#1f1a1a' } },
  ],
  // --- GTB: Crux Caps
  k737d61f3: [
    { name: 'Gym Time', art: 'cruxgym', finish: { body: '#5c5b62', top: '#48474d', hold: '#f48428' } },
    { name: 'Infection Vector', art: 'cruxvector', finish: { body: { c: ['#f0f2f4', '#8c929c', '#dcdfe4', '#a4a9b2'], mix: 'marble', scale: 0.7 }, top: '#92979f', hold: '#bc3630' } },
    { name: 'Headlamp', art: 'cruxlamp', finish: { body: '#302e2e', top: '#3a3734', hold: clear('#8434b0', 0.3) } },
    { name: 'Boulder', art: 'cruxboulder', finish: { body: '#bab8a7', top: '#a8ab9f', hold: '#f6f6f4' } },
  ],
  // --- M1K ART: Shinobu
  kff0e4699: [
    { name: 'OG', art: 'shinobuhair', finish: { body: '#2b2a48', visor: '#2b2a48', skin: '#f8c890', cup: '#2b2a48', disc: '#5c44c0', horn: '#d42c2c', hand: '#f8c890', belt: metal('#d0a850'), rope: '#c08c5c' } },
    { name: 'TicTok', art: 'shinobutictok', finish: { body: '#302c38', visor: '#4c3c40', skin: '#f4c4ac', cup: '#24222a', disc: metal('#b48448'), horn: metal('#c8a05c'), belt: '#d82c20', rope: '#6c6474' } },
    { name: 'SaoVang', art: 'shinobustar', finish: { body: '#3c7c40', visor: { c: '#dc4418', clear: 0.2 }, skin: '#f8d8c0', mask: '#f0f0f2', cup: '#28262a', disc: metal('#c0944c'), horn: metal('#d0b058'), hand: '#f0f0f0', belt: metal('#c8a040'), rope: '#a48c64' } },
    { name: 'Ferrum Vitae', art: 'shinobuferrum', finish: { body: metal('#c0bcb8'), visor: metal('#b89c60'), skin: '#f4d8b8', pupil: '#23406c', cup: metal('#c4c0bc'), disc: '#343c9c', horn: '#343c9c', hand: metal('#b8b4b0'), belt: metal('#c8c4c0'), rope: metal('#a8a4a0') } },
  ],
  // --- M1K ART: Jeri00
  ke81eb930: [
    { name: 'TicTok', art: 'jeritictok', finish: { body: '#34333b', frame: '#6c5048', visor: '#ecd4c8', skin: '#f0b89c', eye: '#7cc8bc', collar: '#54403c', trim: metal('#d8a04c'), ear: metal('#d8a04c'), disc: '#7c2c24', plate: '#7c2c24' } },
    { name: 'SaoVang', art: 'jeristar', finish: { body: '#3f7c34', frame: '#4c8c3c', visor: { c: '#dc4418', clear: 0.2 }, skin: '#ecc094', collar: '#f0f0f2', trim: metal('#c8a044'), ear: '#dc2c20', disc: metal('#d0a854'), button: metal('#c8a044'), plate: '#3f7c34' } },
    { name: 'Ferrum Vitae', art: 'jeriferrum', finish: { body: metal('#8c8c90'), frame: metal('#dcdcdc'), visor: '#2c2c34', skin: '#fce0b4', eye: '#5c7c9c', collar: metal('#c4c4c6'), trim: metal('#d4d4d4'), ear: metal('#dcdcdc'), disc: '#2c3494', button: '#2c3494', plate: '#2c3080' } },
  ],
  // --- Navacaps: Topre Blanks (Esc+Fn)
  kd03a81a2: [
    { name: 'Honeydew', art: 'toprehoneydew', finish: { body: '#3f8838' } },
    { name: 'Murasaka II', art: 'topremurasaka', finish: { body: flaked('#54248c', '#c8b0f0', 0.2) } },
    { name: 'RWB', art: 'toprerwb', finish: { body: '#f6ece2' } },
    { name: 'Horus', art: 'toprehorus', finish: { body: { c: ['#dc9c1c', '#f0b828', '#c88418'], mix: 'marble', clear: 0.35, flake: '#fce08c', density: 0.05 } } },
  ],
  // --- Navacaps: Zoomah
  k69d8d8a4: [
    { name: 'OG', finish: { body: '#f6f6f6', base: '#232226', mask: '#232226', rim: '#232226', iris: '#34343c', pupil: '#fce830', beak: '#fcc81c', crest: '#d42434', plume: '#2850b4', wing: '#d42434', tip: '#2850b4' } },
    { name: 'CorrBlood A', finish: { body: '#2c282c', base: '#5c1018', chest: '#6c121c', rim: '#d4e2ea', iris: '#34343a', pupil: '#e02c44', beak: '#f8f8f6', crest: '#f8f8f6', plume: '#f8f8f6', brow: '#f8f8f6', tuft: '#8c1424', wing: '#2c282c', tip: '#e4eaee' } },
    { name: 'CorrBlood B', finish: { body: '#2c282c', base: '#8c1420', chest: '#9c1626', rim: '#cce0ea', iris: '#3c4046', pupil: '#d4e4ec', beak: '#f8f8f6', crest: '#34302f', tuft: '#c01c34', brow: '#34302f', wing: '#2c282c', tip: '#d4dee4' } },
    { name: 'Plume', art: 'zoomahplume', finish: { body: '#eeeafa', base: '#c8c4ec', mask: '#dcd6f6', rim: metal('#d8bc9c'), iris: '#f0ecfa', pupil: '#5c34a8', beak: metal('#c49c5c'), crest: '#5a34a8', plume: '#7450bc', brow: '#8c6ccc', wing: '#d0ccf0', tip: '#a498dc' } },
  ],
  // --- NibbNubb Keycaps: Mjölner
  kd95ecf6d: [
    { name: 'Iron Age', finish: { body: { c: ['#a8b2c0', '#c0c8d2', '#8c98a8'], mix: 'marble' }, hammer: metal('#41474b'), line: metal('#646a6e'), rune: '#b8182c' } },
    { name: 'Aged Copper', finish: { body: '#4a4a4e', hammer: { c: ['#a0503a', '#8c4430'], mix: 'marble', metal: true }, line: '#1cb4bc', rune: '#24586c' } },
    { name: 'Aged Copper Carbonate', art: 'mjolnerverdigris', finish: { body: { c: '#38332e', metal: true }, hammer: metal('#38342f'), line: '#38c088', rune: '#38c088' } },
    { name: '2000 B.C', finish: { body: { c: ['#4c4444', '#5c5450', '#40383a'], mix: 'marble', metal: true }, hammer: metal('#58443a'), line: metal('#a07860'), rune: '#1e1a1a' } },
  ],
  // --- NibbNubb Keycaps: Bubba
  kacae507c: [
    { name: 'ePBT Witch', art: 'bubbawitch', finish: { body: '#8440a4', eye: '#eca444', finger: '#f6ecec', pad: '#f0dce8', mouth: '#54246c' } },
    { name: 'Yellow Poison', art: 'bubbapoison', finish: { body: '#fce814', eye: '#26242a', pupil: '#141216', finger: '#fce814', pad: '#1f1d22', mouth: '#b89c0c' } },
    { name: 'Red-Eyed Tree Frog', art: 'bubbaslit', finish: { body: '#68b854', eye: '#f82c44', finger: '#fc4424', mouth: '#3c7c34' } },
    { name: 'Candy King', art: 'bubbacandy', finish: { body: '#1ca48c', eye: '#fc6478', finger: '#fc4c7c', mouth: '#106858' } },
  ],

  // --- Bad Habit Caps: Blank
  ka25f5bf9: [
    { name: 'Antique Silver', finish: { body: { c: '#70777c', metal: true, matte: true } } },
    { name: 'Antique Copper', finish: { body: { c: '#85554b', metal: true, matte: true } } },
  ],

  // --- Catto Caps: Catto Crossing
  k1276c70f: [
    { name: 'Blue Capoid', finish: { body: '#38b8ee', cheek: '#f4c4e0', spike: '#94e0cc', second: '#b8a0dc', third: '#1e5cd0', fourth: '#94e0cc' } },
    { name: 'White Capoid', finish: { body: '#fbf8ee', cheek: '#f0b8d0', spike: '#3ea4e0', second: '#94e0c4', third: '#b8a0dc', fourth: '#f0b0cc' } },
    { name: 'Pink Capoid', finish: { body: '#fab4d8', ring: '#f4e4ec', cheek: '#ee4c58', cuff: '#f4c81c', spike: '#ec4440', second: '#f4c81c', third: '#ec4440', fourth: '#f4c81c' } },
  ],
  // --- Kapsule Lab: Tito
  k673b69ec: [
    { name: 'Ice Cube', finish: { body: { c: ['#ecc8d4', '#e8ccd4', '#e4d4da', '#ecb0c2'], mix: 'marble', clear: 0.5 }, horn: '#1b1a1e', cheek: '#e4306c', mouth: '#5c5258', hand: { c: '#d8d0d4', clear: 0.5 } } },
    { name: 'Cotton Sky', art: 'titocloud', finish: { body: { c: '#cc9cd4', clear: 0.35, flake: '#f4e0f8', density: 0.05 }, cheek: '#ec5c8c', mouth: '#4c4048' } },
    { name: '1978', art: 'titopride', finish: { body: { c: '#6cc8dc', clear: 0.2 }, horn: '#a4684c', cheek: '#ec9cc0' } },
  ],
  // --- Kapsule Lab: Blank
  k7a3100ad: [
    { name: 'Diamond Pickaxe', art: 'blankpickaxe', finish: { body: { c: '#c0c4c6', clear: 0.6 }, top: '#f2f2f2' } },
    { name: 'Diamond Sword', art: 'blanksword', finish: { body: { c: '#c0c4c6', clear: 0.6 }, top: '#f2f2f2' } },
    { name: 'Superstar Blank', art: 'blankstars', finish: { body: '#26262a', top: { c: '#202228', matte: true } } },
  ],
  // --- 404Artisans: #094 × Christmas
  kcd51abaf: [
    { name: 'OG', finish: { body: '#54289c', eye: '#8c2c1c' } },
    { name: 'The Grinch', finish: { body: '#a0c824', eye: '#f4f0e8', pupil: '#a02420', hat: '#a81c24', tongue: '#e498a8' } },
  ],
  // --- 404Artisans: EZIO
  kcc1426b2: [
    { name: 'Pharaoh', art: 'ezioankh', finish: { body: '#f0ecea', hood: '#252326', lock: '#fcb054' } },
    { name: 'Squid', art: 'eziocircle', finish: { body: '#201e22', hood: '#222024', snout: '#222024', eye: '#222024', ear: '#ec3c8c', lock: '#ec3c8c', apron: '#ec3c8c', braid: '#222024' } },
  ],
  // --- Jusherhoe: Tootsie
  kc099dd53: [
    { name: 'Sculpt', finish: { body: '#e0c8b4', lip: '#94c8d4', eye: '#94c8d4', tongue: '#8cc4cc', toe: '#dcbca8', nail: '#f0dccc', mouth: '#b48c7c', hole: '#4c7480' } },
    { name: 'Purple Perpetrator', finish: { body: { c: ['#2c1c30', '#44264e', '#5c1c38', '#34203c'], mix: 'marble', scale: 1.6 }, lip: { c: ['#f484bc', '#f0a8b4', '#3c2040', '#9450c4', '#f4c8c0', '#e4406c'], mix: 'bands', axis: 'x', scale: 2.2 }, eye: '#f0ecee', hole: '#a8a0a8', tongue: { c: ['#f4a0c0', '#6c3088', '#f0b8b4'], mix: 'bands', axis: 'y', scale: 2.6 }, toe: '#c0bcc4', nail: '#e0dce2', mouth: '#b8b4bc' } },
    { name: 'Seafood Sac', finish: { body: { c: '#8c7414', clear: 0.3 }, lip: { c: '#d0a820', clear: 0.2 }, eye: '#d8b02c', hole: '#5c4408', tongue: { c: '#ccc020', clear: 0.3 }, toe: '#5c5414', nail: '#746c20', mouth: '#4c3c0c' } },
    { name: 'Blues', finish: { body: { c: '#4058b8', clear: 0.3 }, lip: { c: '#4c68cc', clear: 0.2 }, eye: '#3c84dc', hole: '#1c3c8c', tongue: '#8c9ccc', toe: '#2c4098', nail: '#4058b0', mouth: '#22347c' } },
    { name: 'Original', finish: { body: '#948c8a', eye: '#ec4c5c', hole: '#7c1c28', tongue: '#8c8482', toe: '#6c6666', nail: '#9c9492', mouth: '#4c4848' } },
  ],
  // --- Key Capital: Blanks
  kc1ac8400: [
    { name: 'WW Crimson Web', art: 'capitalcrimson', finish: { body: '#a4a494' } },
    { name: 'WW Twilight Tangle', art: 'capitaltwilight', finish: { body: '#232226', top: '#08080a' } },
    { name: 'WW Golden Veil', art: 'capitalveil', finish: { body: { c: '#848a84', clear: 0.6 }, top: { c: '#9a9d94', clear: 0.5 } } },
    { name: 'Cosmos', art: 'capitalskull', finish: { body: flaked('#232329', '#7c94b4', 0.05), top: flaked('#3e4456', '#a4b4d0', 0.16) } },
    { name: 'Slimeberry', art: 'capitalswirl', finish: { body: { c: '#c49cb4', clear: 0.6 }, top: { c: '#ccb0bc', clear: 0.5 } } },
  ],
  // --- Keyzen: Horo
  kc7be650a: [
    { name: 'OG', finish: { body: '#f8e0b8', cup: '#f4b0b4', thorn: '#f0e8e8', eye: '#232126', glass: '#2c3448', bridge: '#f0ece8', hoodie: '#33201f', heart: '#e8a0a4', pull: '#2a3044' } },
    { name: 'Mint', finish: { body: '#f0c8b8', cup: '#f6f2ee', eye: '#26242a', glass: '#c0bcc0', hoodie: '#1ea48c', heart: '#222026', zip: '#b8b4b8', pull: '#222026' } },
    { name: 'Mono', art: 'horospots', finish: { body: '#2a2628', cup: '#f2ece2', eye: '#f2ece2', glass: '#aca4a4', hoodie: '#ece6dc', heart: '#1f1d20', zip: '#a8a2a2' } },
    { name: 'Darling', finish: { body: '#f49cb0', cup: '#cc2430', eye: '#5cc8c0', glass: '#c0202c', hoodie: '#b81c28', heart: '#f49cb0', zip: '#f4e8ea' } },
    { name: 'No Face', art: 'horomask', finish: { body: '#28262a', cup: '#1f1e22', eye: '#222024', glass: '#8c78c8', bridge: '#8c78c8', hoodie: '#242226', heart: '#1c1b1f' } },
  ],
  // --- Macher Studio: Petals
  keb486d84: [
    { name: 'Garden', finish: { body: { c: ['#fcdcd8', '#fad0c4', '#f8c0a0'], mix: 'fade', axis: 'y' }, belly: '#e8f0a4', petal: '#d4d878', cheek: '#f49ca4', horn: '#f8c4bc' } },
    { name: 'Marble', art: 'petalsmarble', finish: { body: '#f6f6f6', belly: '#201f22', petal: '#242326', cheek: '#ececee', horn: '#f2f2f2' } },
    { name: 'Fairy', finish: { body: '#dcacd8', belly: '#ccd8fc', petal: '#b0c0f0', cheek: '#c8e4ec', nose: '#8c5c94' } },
    { name: 'Vasilisa', finish: { body: '#30487c', belly: '#2a6654', petal: '#d42c3c', cheek: '#f4e44c', horn: '#4c6ca4', nose: '#c44c6c' } },
    { name: 'Natural', finish: { body: '#f4ece4', belly: '#ecd0bc', petal: '#c0bab4', cheek: '#dccfc4', horn: '#f0d8c8' } },
  ],
  // --- Mastonon.kaps: End Sim
  k6ec63692: [
    { name: 'OEM', finish: { body: '#6cacdc', half: '#c4dce0', eye: '#d0e8f0', ring: '#2c84c4', iris: '#f43c9c', bar: '#9c6cdc', plate: '#34485c', wall: '#446484', tooth: '#7cb0d0', goo: { c: '#1cb46c', clear: 0.4 }, wrap: '#88c8dc' } },
    { name: 'Gilded', art: 'endsimgilt', finish: { body: { c: '#dcd8d4', clear: 0.55 }, half: { c: ['#c08c28', '#dcb450', '#d8c8a4'], mix: 'marble', clear: 0.3, flake: '#fff0a8', density: 0.15 }, iris: '#e0dcd8', wrap: '#c4922c' } },
    { name: 'Rectal Dreams', finish: { body: '#f4f0ee', half: '#ec9cd8', eye: '#7cd4d8', ring: '#f0e88c', iris: '#c86cc8', bar: '#ec9cd8', plate: '#f4ec94', tooth: '#f4ec94', goo: '#7c30b4', wrap: '#7cd4bc' } },
    { name: 'Sea Shanty', art: 'endsimpatina', finish: { body: '#885038', eye: '#f04458', iris: '#e84460', plate: '#5c3828', tooth: '#a06444', wall: '#74462f', goo: '#5c3826', wrap: '#885038' } },
    { name: 'Mummia Ash', finish: { body: '#a4b0c4', goo: '#8490a4', iris: '#a4b0c4' } },
  ],
  // --- Miniworld: Neo-Valkyrie
  k25eaf06f: [
    { name: 'V1 Prototype', art: 'valkyrieblot', finish: { body: '#f0ac28', hair: '#4cb8e0', skin: '#fcdac8', lip: '#e8683c', visor: { c: '#f04cb0', clear: 0.5 }, tie: '#c88cdc', set: '#222834', dial: '#2c3646', clip: '#f43c84', tab: '#e4e4ec', chest: '#b8ccec' } },
    { name: 'Z', art: 'valkyriekevin', finish: { body: '#ec9420', hair: '#50bcc8', skin: '#ffd8b8', lip: '#fc8058', visor: { c: '#ff7864', clear: 0.4 }, tie: '#f4647c', dial: '#2a282c', patch: '#fc7488', tab: '#dcd4d0' } },
    { name: 'EVA-01', art: 'valkyrieone', finish: { body: '#f08c1c', hair: '#58389c', skin: '#f8e0ec', lip: '#6440b0', visor: { c: '#94ec1c', clear: 0.4 }, tie: '#4cc850', dial: '#38b048', patch: '#88dc8c', tab: '#f0ecf4' } },
    { name: 'Houhai', art: 'valkyriedrip', finish: { body: '#342c50', hair: '#84dca4', skin: '#7c7886', lip: '#543c70', visor: { c: '#fc6c54', clear: 0.3 }, tie: '#f0b428', dial: '#2878b8', clip: '#f05c44', patch: '#f4bc20', tab: '#3c3450' } },
  ],
  // --- Namong: Baekho
  k7e309ff8: [
    { name: 'Lazurite', finish: { body: '#2058bc', nose: '#e8b460', horn: '#a4d8ec', tooth: '#b8dcf0', dot: '#a4d4ec', mouth: '#142c64' } },
    { name: 'Silver', finish: { body: metal('#7e7e82'), cup: metal('#444446'), eye: metal('#dedede'), nose: metal('#b0b0b0'), tooth: metal('#d4d4d4'), dot: metal('#d0d0d0'), stripe: metal('#d0d0d0'), mouth: '#232224' } },
    { name: 'Red', finish: { body: '#d82c3c', nose: '#f0c43c', cup: '#ecac4c', horn: '#f4e8e0', tooth: '#f8f4f0', dot: '#f4e8e8', stripe: '#f4e4e0', mouth: '#5c1018' } },
    { name: 'Origami', finish: { body: '#38383c', nose: '#f0e6cc', horn: '#f2ead4', tooth: '#f4eedc', mouth: '#18171a' } },
    { name: 'Black', finish: { body: '#605c52', nose: '#605c52', mouth: '#2c2a26' } },
  ],

  // --- Ritual Master: To Be Named Watcher
  k4b12b483: [
    { name: 'Ocean Eyes', art: 'oceaneyes', finish: { body: '#6496d4', eye: '#98e8dc' } },
    { name: 'Sunny Boy', art: 'sunnyboy', finish: { body: '#f88018', eye: '#1c181a' } },
    { name: 'Starchild', art: 'starchild', finish: { body: { c: '#6c5488', flake: '#c0a0f0', density: 0.3 }, eye: { c: '#a85c1c', flake: '#fcc860', density: 0.4 } } },
    { name: 'Bloodied', art: 'watcherbloodied', finish: { body: '#ece8e8', eye: '#1c1a1e' } },
    { name: 'Teefies', art: 'teefies', finish: { body: '#26262c', eye: '#f2f4f4' } },
  ],
  // --- Sublyme Keys: Kitters
  kea5b7e40: [
    { name: 'OG', finish: { body: '#4644b8', fur: '#eceaf2', goggle: '#747c90', lens: '#f4a4bc', nose: '#f4b0b8', mouth: '#d82834', button: '#64788c', bib: '#8c9cb4', dot: '#242470' } },
    { name: 'Skitso', art: 'kittersrings', finish: { body: '#2a2a30', fur: '#f0f0ee', goggle: '#2a2a30', lens: '#f4f4f4', nose: '#26262a', button: '#e8e8ec', bib: '#f0f0f0', dot: '#0c0c0e' } },
    { name: 'Graham Cracker', art: 'kittersheart', finish: { body: '#f8d0ac', base: '#f8ccbc', fur: '#b0a854', goggle: '#ec7c70', lens: '#f4f0d0', nose: '#f0886c', mouth: '#a83c34', dot: '#c89070' } },
    { name: 'Nermal', art: 'kittersheart', finish: { body: '#f8d4b8', base: '#f6d4cc', fur: '#74887a', goggle: '#e46c64', lens: '#f2f0d0', nose: '#f09470', mouth: '#3c3c40', dot: '#cc987c' } },
    { name: 'Graham Cracker Stars (1/1)', art: 'kittersstar', finish: { body: '#eca484', fur: '#94743c', goggle: '#d84c58', lens: '#fcecd4', nose: '#e0504c', bib: '#d42424', button: '#f0dcc4', dot: '#b05c44' } },
  ],
  // --- TinyMakesThings: Retrochick x tinymakesthings: Keymo
  k66f8bead: [
    { name: 'Original', art: 'keymo', finish: { body: '#d0ccda', screen: '#a09c30', pad: '#44444c', bar: '#e2e0ea', rose: '#f8a4a4' } },
    { name: 'Adventure', art: 'keymo', finish: { body: '#28b0cc', screen: '#5c9cac', pad: '#b4dca0', bar: '#1c2028', tri: '#50a4dc', dot: '#1c2028', lime: '#a4d880', rose: '#a86c64' } },
    { name: 'Biverted Green', art: 'keymo', finish: { body: '#fbf8ec', screen: '#349428', pad: '#48484c', rose: '#fcac98' } },
    { name: 'Downside Up', art: 'keymoflip', finish: { body: '#34c0d8', screen: { c: '#a4b8bc', flake: '#f0fcfc', density: 0.35 }, pad: '#b8e0a4', bar: '#20262e', tri: '#64b4e4', dot: '#20262e', lime: '#b0dc88', rose: '#b88074' } },
    { name: 'Biverted Blue', art: 'keymo', finish: { body: '#ece8ec', screen: '#0c84a0', pad: '#8c8890', rose: '#f4a898' } },
  ],
  // --- KBK-KWK: Death Lives II
  kbc20c0be: [
    { name: 'Snozzberry', finish: { body: '#8c4a70', socket: '#40203a' } },
    { name: 'Tang! (1/1)', finish: { body: '#ff986c', socket: '#cc5834' } },
    { name: 'Bougie Blue', finish: { body: '#54809c', socket: '#28404c', eye: '#786c5c' } },
    { name: 'LA (1/1)', finish: { body: '#66567c', socket: '#30283c', eye: '#d0e068' } },
  ],
  // --- Lividity: Blanks
  k38fd0b64: [
    { name: 'LEAN Machine', art: 'livlean', finish: { body: '#fcfafc' } },
    { name: 'Cyan', art: 'livcyan', finish: { body: '#1c94b4' } },
    { name: 'Green Machine', art: 'livgreen', finish: { body: '#50a858' } },
  ],
  // --- 2MCaps: Osedax
  kea665021: [
    { name: 'DarkBlue & White', art: 'osedaxspots', finish: { body: marble('#b8b8e4', '#6c74c4', '#dcd8f0'), crown: '#dcb8d4', hollow: '#3c3484', eye: '#f8d8dc', iris: '#c81c2c', pupil: '#1a141e', tooth: '#f4dcf0' } },
    { name: 'Black & White', art: 'osedaxcross', finish: { body: marble('#dcdad8', '#9c9a9c', '#efedea'), hollow: '#4c4a4c', eye: '#f2f0ee', iris: '#1c1b1f' } },
    { name: 'Carbon', art: 'osedaxcarbon', finish: { body: marble('#38363a', '#54504e', '#2c2a2e'), crown: { c: '#c07420', flake: '#ffc868', density: 0.5 }, hollow: '#1c1a1c', eye: { c: '#d08828', flake: '#ffd880', density: 0.5 }, iris: { c: '#c87c20', flake: '#ffd880', density: 0.5 }, mouth: '#5c4c44', tooth: '#ece4d8' } },
    { name: 'Oblivion', art: 'osedaxcandy', finish: { body: marble('#ece6dc', '#d8b8a8', '#f4f0ea'), hollow: '#7c5c54', eye: '#f4ece4', iris: '#1c1b1f' } },
  ],
  // --- 2Tcraft: Tobor (v1)
  ka9cda6c1: [
    { name: 'Noface', art: 'tobornoface', finish: { body: { c: '#24243c', flake: '#7c7cd8', density: 0.2 }, dome: '#1c1a22', limb: '#ece8e4', badge: '#a82434' } },
    { name: 'Square Pink Guard', art: 'toborsquare', finish: { body: '#f8687e', dome: '#3c4450', limb: '#2a2a2e', badge: '#f2f0f2' } },
    { name: 'Triangle Pink Guard', art: 'tobortri', finish: { body: '#f8687e', dome: '#3c4450', limb: '#2a2a2e', badge: '#f2f0f2' } },
    { name: 'Circle Pink Guard', art: 'toborcircle', finish: { body: '#f8687e', dome: '#3c4450', limb: '#2a2a2e', badge: '#f2f0f2' } },
  ],
  // --- Amidst The Clouds: Squiddy
  k6fb485f8: [
    { name: 'OG Squiddy', art: 'squiddywhite', finish: { body: '#f03c2c', fin: '#58348c', arm: '#f04434' } },
    { name: 'Earth 2023 - Soft Gardens', art: 'squiddygarden', finish: { body: '#a8d0b8', eye: '#24262a' } },
    { name: 'Earth 2023 - Birthday Gorl', art: 'squiddyteal', finish: { body: marble('#e0a8c0', '#a4bcb4', '#dcb0c4'), fin: marble('#7cb8a4', '#8cc4b0', '#c8a4b8') } },
    { name: '☆ May Day, Lei Day ☆', art: 'squiddylei', finish: { body: '#bc8858', eye: '#5c3c24' } },
  ],
  // --- Avocaps: Love letter
  ka563810e: [
    { name: 'Devotion', art: 'letterhearts', finish: { body: '#f4f0ee', top: '#e8dcec', heart: { c: '#7c2cc0', flake: '#d8a0fc', density: 0.25 } } },
    { name: 'Cherry pudding (L) & Cream pudding (R)', finish: { body: '#f8e09c', top: '#40201a', heart: '#b42028' } },
    { name: '002', art: 'letterhorns', finish: { body: clear('#f0a0a8', 0.25), heart: '#e42c30' } },
    { name: '015', art: 'letterfin', finish: { body: clear('#4c9cec', 0.25), heart: '#2c34d0' } },
  ],
  // --- AX Studio: Madam Medusa
  kbfb95103: [
    { name: 'OG', finish: { body: '#1f5c4c', face: '#dcd0e4', eye: '#e42c38', lip: '#d4bcd4' } },
    { name: 'Marbled', finish: { body: marble('#fbeedd', '#f4bc94', '#fcf6ec', '#f8e4d0') } },
    { name: 'Raven Light & Dark', art: 'medusadiamond', finish: { body: '#6438b0', face: '#e4dccc', eye: '#5c5860', lip: '#d8ccbc' } },
    { name: 'Geiko (testing)', art: 'medusageiko', finish: { body: '#ccd0e0', face: '#b0b8cc', eye: '#d42430', lip: '#c81824' } },
  ],
  // --- CLOVER: Crush
  k2ba24d03: [
    { name: 'DIY Girls', finish: { body: clear('#eeecf4', 0.2), heart: '#a450b8' } },
    { name: 'First Crush', finish: { body: flaked('#ffb8cc', '#fff0f4', 0.06), heart: '#c81c28' } },
    { name: 'Emo Flamingo', finish: { body: flaked('#ff66b4', '#ffc8e4', 0.07), heart: '#232327' } },
    { name: 'Clean Cut', art: 'crushcut', finish: { body: clear('#dcdce4', 0.3), heart: '#f0f4f4' } },
  ],

  // --- Coconut Keycaps: Max
  k41bbfdeb: [
    { name: 'OG', finish: { body: '#f4f2ee', mask: '#e8861f', ear: '#e07c1a' } },
    { name: 'Snowy', finish: { body: '#c8e6ee', ear: '#74c8dc', paw: '#74c8dc' } },
    { name: 'Moon', art: 'maxmoon', finish: { body: '#f3f1ee', mask: '#6a6a72', blaze: '#f3f1ee', ear: '#62626a' } },
    { name: 'Dango', art: 'maxdango', finish: { body: '#f6f3f0', ear: '#f6bccb', inner: '#9adcb0', nose: '#96e0b0', tongue: '#d86a68', claw: '#a8e0b8' } },
  ],
  // --- CYSM: Yule Blank
  k3c512b4d: [
    { name: 'Christmas', finish: { body: '#1f7a44', star: flaked('#c8a65c', '#f0dc9a', 0.4), rope: '#d8352c', bauble: WHITE, light: '#f2b41e' } },
    { name: 'Merry', finish: { body: '#cc2a1e', star: flaked('#c8a65c', '#f0dc9a', 0.4), rope: '#57b27c', bauble: WHITE, light: '#f2b41e' } },
    { name: 'Jolly Spirit', finish: { body: '#ece9ee', star: flaked('#8d7050', '#c8a878', 0.4), rope: '#d02a38', bauble: '#3f8f62', light: '#f0a838' } },
    { name: 'Kit Katz', finish: { body: '#a81f30', star: flaked('#b09040', '#e8cc7a', 0.4), rope: '#2a2024', bauble: '#f0ecec', light: '#33262c' } },
  ],
  // --- DeagCaps: Biine
  k41a03fc7: [
    { name: 'OG', finish: { body: '#f0b4b8', inner: '#a888d8', bib: '#f4f0f2', horn: '#9478cc', ring: '#f6f2f2', cheek: '#f08a98' } },
    { name: 'Black', finish: { body: '#3a3a40', inner: '#7a55cc', bib: '#f2f0f2', horn: '#7b54cc', ring: '#f4f2f2', cheek: '#f0c4bc' } },
    { name: 'Chu(nk)-Totoro', art: 'biinetotoro', finish: { body: '#62b4e2', inner: '#3f8cc0' } },
  ],
  // --- Doohickeys: Baby Ghost
  ka0a854de: [
    { name: 'Dimple', art: 'babyghostdimple', finish: { body: '#2f5a9c', ghost: '#8fdc3a' } },
    { name: 'Serenity Now', art: 'babyghoststripes', finish: { body: '#f2b0a4' } },
    { name: 'Purple People Eater', art: 'babyghostspecks', finish: { body: '#7458c4', ghost: '#3a2a70', eye: '#f4f2f4', pupil: '#2c2452', mouth: '#c8283a', tooth: '#f0eef0' } },
    { name: 'Purple People Eater Variant', art: 'babyghostdrips', finish: { body: '#cbaade', ghost: '#3a2a70', eye: '#f4f2f4', pupil: '#2c2452', mouth: '#d02c34', tooth: '#f0eef0' } },
  ],
  // --- FromScratch Caps: Geoblank
  k5bcb8a3c: [
    { name: 'Northern Lights', finish: { body: clear('#1688cc', 0.45), top: { c: ['#1277b4', '#1aa4bc'], mix: 'marble', clear: 0.3, flake: '#e8f0f0', density: 0.3 } } },
    { name: 'Green Magic', art: 'geoblankhex', finish: { body: clear('#1c9a68', 0.45), top: { c: ['#149070', '#26b48c'], mix: 'marble', clear: 0.3 } } },
    { name: 'Wildflower', art: 'geoblankwild', finish: { body: clear('#eeeaf0', 0.3), top: clear('#d6cce8', 0.25) } },
    { name: 'Purple Forest', finish: { body: fade('z', '#eeeef2', '#eeeef2', '#6c50b8'), top: '#8e76cc' } },
  ],
  // --- Gooey Keys: NFT
  k37a6e21e: [
    { name: 'Goldrush', art: 'nftgold', finish: { body: '#403c3e', letter: marble('#e2a030', '#f0c060') } },
    { name: 'Proto', art: 'nftproto', finish: { body: '#33343a', letter: '#eef0f0', trench: '#46c8cc' } },
    { name: 'Bones', finish: { body: { c: ['#ece6cc', '#e2d4b4', '#d0b890'], mix: 'marble', scale: 0.6 }, letter: '#f0ecd0' } },
    { name: 'Fleet', finish: { body: '#7c8088', letter: '#dadcd8' } },
  ],
  // --- KeyCapCustoms: The Bears
  k3989cb60: [
    { name: 'Polar bear', finish: { body: '#e8e3d6' } },
    { name: 'Black bear', finish: { body: '#3c3c40', muzzle: '#a87a3e' } },
    { name: 'Brown bear', finish: { body: '#84492c' } },
    { name: 'Panda bear', finish: { body: '#f2ead0', patch: '#26242a', ear: '#28262c', hem: '#2c2a2e' } },
  ],
  // --- Craftkey: Vorma
  k2f852c4e: [
    { name: 'Riftglow', finish: { body: '#5a3f9c', brow: '#3cb452', crest: '#f07a34', gem: '#c85a78', left: flaked('#d8288c', '#ffa0e0', 0.6), beak: '#6c50ac' } },
    { name: 'Gearflare', art: 'vormagears', finish: { body: '#2e3a72', brow: '#f4682a', crest: '#d4dc3a', gem: '#2a2c44', left: metal('#8c8e96'), trim: '#dce4f2', shell: '#f4682a', beak: '#3a4684' } },
  ],
  // --- Crystal Pieces: Meowster
  ka47e11cd: [
    { name: 'The Meowster', finish: { body: '#2f3a66', face: '#ece8d8', flame: { c: '#2fe06a', glow: '#38f070' }, eye: { c: '#30e468', glow: '#38f070' }, pupil: '#30e468', mouth: '#9c2040', tongue: '#d83a5c', inner: '#e4e2dc' } },
    { name: 'Salem', finish: { body: '#38343a', face: '#3e393e', flame: clear('#f04a64', 0.35), eye: '#d8b428', mouth: '#a83038', tongue: '#f08080', inner: '#d8b0a8' } },
    { name: 'Gingerclaw', finish: { body: '#f09a26', face: '#f8d890', flame: clear('#1a8a4a', 0.35), horn: '#f09a26', third: '#4c4c52', eye: '#c8691e', mouth: '#b04030', tongue: '#f08a70', paw: '#f4e8c4', inner: '#c06a20' } },
    { name: 'AzureMeow', finish: { body: '#c0581e', face: '#f2eeec', flame: clear('#2458c0', 0.35), horn: '#4a78cc', eye: '#ccd02a', mouth: '#a84a50', tongue: '#eeaeb4', inner: '#d89080' } },
  ],
  // --- Emotikeys: Duality
  kfed857af: [
    { name: 'Mcdon’talds', art: 'dualityfries', finish: { body: '#c0242c', picture: '#b02830', flap: '#eeae1c' } },
    { name: 'Mictlan V2', art: 'dualitymictlan', finish: { body: '#2c2a30', picture: '#26242c', flap: '#3a3440' } },
    { name: 'SIMP Byote', art: 'dualitysimp', finish: { body: '#a66ab0', picture: '#4a3444', flap: '#e8b4c8', pupil: '#f4f2ee' } },
  ],
  // --- EzKeys: Visca
  kb9345fe0: [
    { name: 'Heart', art: 'viscaheart', finish: { body: '#f0ccc0', coat: '#c42a2c', collar: '#f6ece4', hat: '#d8322e', flap: '#f4e0d6', rim: '#d03030', lens: flaked('#5a7a74', '#c8e0d0', 0.4), muzzle: '#f4dcd0', nose: '#d83a34', brow: '#f6e4da', pack: '#c8302e', strap: '#f4e0d6' } },
    { name: 'What?', art: 'viscawhat', finish: { body: '#c0ccd4', coat: '#14687a', collar: '#eef0ee', hat: '#2aa8bc', lens: flaked('#3c34a8', '#8ea0ff', 0.5), nose: '#6c6c74', brow: '#98a2aa', pack: '#1c6c80', strap: '#2aa8bc' } },
    { name: 'Latte', art: 'viscalatte', finish: { body: '#f88430', coat: '#a8743c', collar: '#f0b82a', hat: '#a47444', flap: '#c49a68', lens: flaked('#8a7030', '#e8d080', 0.5), muzzle: '#f4f0ea', brow: '#f8a060', pack: '#b07a44', strap: '#f0b82a' } },
    { name: 'Ice', art: 'viscaice', finish: { body: '#58b4e8', coat: '#1c64d0', collar: '#f0f6fa', hat: '#2458c8', rim: '#2468c8', lens: flaked('#1c2470', '#4c80f0', 0.4), muzzle: '#f2f8fc', nose: '#2c7cd8', brow: '#a8dcf6', pack: '#f0f4f8', strap: '#2a78dc' } },
  ],

  // --- KeyLabs Keycaps: Rocketeer
  k87eb5247: [
    { name: 'Liftoff (Helios)', finish: { body: '#eeebe4', dome: { c: ['#f2523a', '#f8764e', '#e23c2a'], mix: 'marble', flake: '#ffb08a', density: 0.05 }, hatch: '#d8362e', hose: metal('#6a6a70'), plate: '#d2543a' } },
    { name: 'Liftoff (Shuttle)', art: 'rocketeershuttle', finish: { body: '#eae5da', dome: { c: ['#e23a12', '#b81c0e', '#f05a1c'], mix: 'marble' }, hatch: '#d42a28', hose: metal('#5a4a48'), plate: '#b8301c' } },
    { name: 'Chillin (Interstellar Pink)', finish: { body: '#e8e9e9', dome: { c: ['#8a3aa8', '#a8327e', '#6a3a9c'], mix: 'marble', flake: '#d89cec', density: 0.14 }, hatch: '#2c2a86', hose: '#f07cae', plate: '#dcdde0' } },
    { name: 'Chillin (Interstellar Purple)', finish: { body: '#dfe0e0', dome: { c: ['#4a2ab0', '#241454', '#5c2c9c', '#1e1846'], mix: 'marble', flake: '#8a76ec', density: 0.12 }, hatch: '#2a2878', hose: '#f088be', plate: '#d2d3d6' } },
  ],
  // --- KiyoKaps: Mimi
  k9704c8cf: [
    { name: 'OG', finish: { body: '#f8b4be', skin: '#fbe4b4', lash: '#1c1a20', white: '#f6f2ee', iris: '#c43c80', blush: '#f08a94', mouth: '#d8786c', frill: '#f6f2f0', bow: '#7a66d4', gem: '#f0a81c', band: '#8a78d8' } },
    { name: 'Superstar', finish: { body: '#f0a0b4', skin: '#f6e0ba', lash: '#241c24', white: '#f0ecea', iris: '#9c8c98', blush: '#f0848c', mouth: '#e08484', ear: '#5c34a4', frill: '#eeeae8', bow: '#e84a34', gem: '#f4f0ee', band: '#d83478' } },
    { name: 'Evil Eye', finish: { body: '#1c50c0', skin: '#fad6ae', lash: '#1a3c9c', white: '#f0eeec', iris: '#4a92dc', blush: '#e8707c', mouth: '#c8484c', frill: '#eeebea', bow: '#3a9ade', gem: '#eceae8', band: '#1c1a20' } },
    { name: 'FBK', finish: { body: '#f4f3f0', skin: '#fdd2a2', lash: '#17171b', white: '#fbfaf8', iris: '#2cb0a4', blush: '#f48c84', mouth: '#dc6a60', frill: '#62cfdc', bow: '#5cc4e0', gem: '#a8c4cc', band: '#1e2024' } },
  ],
  // --- Klaykaps: Inu-nigiri
  kcb3379d6: [
    { name: 'OG', finish: { body: '#f2f2f3', nori: '#1b1b1f', nose: '#17171a' } },
    { name: 'Toasty Shiba', finish: { body: '#dba263', nori: '#1b1b1f', nose: '#17171a', muzzle: '#f6f4f2', cheek: '#f4f2ef', ear: '#b06c2c' } },
    { name: 'Very Toasty Shiba', finish: { body: '#a88468', nori: '#1b1b1f', nose: '#17171a', muzzle: '#f6f4f2', cheek: '#f4f2ef', ear: '#7a5236' } },
    { name: 'Burnt Shiba', finish: { body: '#86868a', nori: '#1b1b1f', nose: '#17171a', muzzle: '#f6f4f2', cheek: '#f4f2ef', ear: '#56565a' } },
  ],
  // --- Omega Keycaps: Slot Machine
  k8ef75c3e: [
    { name: 'Christmas', finish: { body: '#e23a40', base: '#12403a', lamp: '#e8b43c', button: '#c85a30', panel: '#e8e8da', reel: '#146450', digit: flaked('#d8a83c', '#fff0a8', 0.35), eye: '#f4f0e8', coin: flaked('#d8a83c', '#fff0a8', 0.35), lip: '#f0ecd0', nose: '#1b1a1e', tuft: '#146450' } },
    { name: 'Gulf', finish: { body: '#9adbdc', base: '#eceae2', lamp: '#e6e070', button: '#e8622a', panel: '#7ab0b8', reel: '#c4c8ca', digit: '#dcd230', eye: '#f6f4f0', coin: flaked('#e87420', '#ffc070', 0.3), lip: '#f0ece2', nose: '#e88430', tuft: '#94482c' } },
    { name: 'Panda', finish: { body: '#f4f6f6', base: '#2e8c46', lamp: '#8cd488', button: '#d8a028', panel: '#e8f0e4', reel: '#86c45c', digit: flaked('#ccb03c', '#fff0a0', 0.3), eye: '#1e2224', coin: flaked('#2c9c5c', '#a8f0c0', 0.3), lip: '#eaf0cc', nose: '#1a1c1e', tuft: '#1e2224', ear: '#1e2224' } },
    { name: 'Banana', finish: { body: '#f4d838', base: '#a09c90', lamp: '#b8c4a8', button: '#96d43a', panel: '#eceae4', reel: '#f0efea', digit: '#4cb034', eye: '#f4f3ee', coin: flaked('#9cd474', '#e0ffc0', 0.3), lip: '#b4b89c', nose: '#5cae38', tuft: '#6a4030' } },
  ],
  // --- Sonder Caps: Plague Doctor
  ke9a7853e: [
    { name: 'Bronze Age - Raw', finish: { body: metal('#b4783c'), lens: '#2c9ce4', rivet: '#5c3a20' } },
    { name: 'Bronze Age - Patina', finish: { body: { c: ['#a47c62', '#b8d2dc', '#a2c2d0', '#b4ceda', '#a2c2d0', '#bcd6e0', '#a8c8d4'], mix: 'marble', scale: 3.4 }, lens: '#2c9ce4', rivet: '#8a5c40' } },
    { name: 'UV Spectrum Creeper', finish: { body: '#7c1c94', beak: { c: ['#f88c1c', '#f8941c', '#f0c828', '#8cc834', '#2c9c50', '#1f5c88', '#2a3a90', '#2a3a90', '#2a3a90', '#2a3a90'], mix: 'fade', axis: 'y' }, lens: flaked('#8c1c24', '#f0483c', 0.35), rivet: '#4a1060' } },
  ],
  // --- Symbio Keys: Fenrir (Ascended)
  kd2e2fa77: [
    { name: 'Cosmos', finish: { body: '#2c2c38', crown: flaked('#2c3c9c', '#7a9cf0', 0.15), ear: '#262a4a', mask: '#2a2c4c', line: flaked('#4a62d8', '#c89cf4', 0.3), eye: '#f0742c', bare: '#e03a68', muzzle: '#30303c', nose: '#121216', ruff: '#34343f', hem: '#292932' } },
    { name: 'Ito', finish: { body: '#dcdad4', crown: '#28282c', ear: '#28282c', mask: '#242428', line: '#eceae6', eye: '#1c1c20', bare: '#f2f0ec', muzzle: '#eceae4', nose: '#1a1a1e', ruff: '#eae7df', hem: '#d6d3ca' } },
    { name: 'Rose Winter', finish: { body: '#e8b0a0', crown: '#eba593', ear: '#eaa08e', mask: '#e89c88', line: '#f6e6de', eye: '#d42a2c', bare: '#6a9c4c', muzzle: '#f2d2c6', nose: '#e2a496', ruff: '#f6e8e0', hem: '#7e9850' } },
    { name: 'Dualsh[ ]t', finish: { body: '#4a6a68', crown: '#567674', mask: '#2ab8d8', line: '#f4c42c', eye: '#e42c2c', bare: '#dfe8e6', muzzle: '#4e6e6c', nose: '#33494a', ruff: '#4c6e6c', hem: '#456664' } },
  ],
  // --- Varsity Keys: Deimos
  k4fbf1c9b: [
    { name: 'Zoombie', finish: { body: '#a8d45c', hood: '#8e88cc', orb: { c: ['#8c8cb4', '#b8d088', '#a4b87c', '#c4d8a0', '#7c8490'], mix: 'marble', scale: 1.7, clear: 0.3 }, skull: '#efe6c4', socket: '#a89468', snake: '#b2de62', eye: '#7c74bc' } },
    { name: 'Proxima Andromeda', finish: { body: flaked('#2e1a50', '#8a5cd8', 0.08), orb: '#121016', skull: flaked('#46297a', '#9a6ce0', 0.08), socket: '#120c1c', snake: flaked('#3e2468', '#9468dc', 0.1), eye: '#141018' } },
    { name: 'Darling', finish: { body: '#f0b0b8', hood: '#f4b6be', orb: { c: ['#d02c30', '#f8dcdc', '#f0a0a4', '#fbe8e6', '#d83c40'], mix: 'marble', scale: 1.7, clear: 0.3 }, skull: '#f4f0ee', socket: '#b8a8a6', snake: '#b42024', viper: '#f2eeec', moss: '#a81c22', eye: '#f6f2f0' } },
    { name: 'Eva 01', art: 'deimoseva', finish: { body: '#5c38b4', hood: '#6430b8', orb: { c: ['#6c3cc0', '#4cd070', '#58dc80', '#7a48cc', '#f0a828'], mix: 'marble', scale: 1.7, clear: 0.3 }, skull: '#f2eee8', socket: '#a89c98', snake: '#7c5cd4', viper: '#26242c', moss: '#3cd866', eye: '#f09430' } },
  ],
  // --- Alee Keycaps: Skulee
  k847b19ab: [
    { name: 'Black Skulee', finish: { body: '#dcdcdd', inlay: '#2c2b38' } },
    { name: 'Frost Witch Skulee', finish: { body: '#8a5ca4', inlay: '#f0e8ec' } },
    { name: 'Oblivion Skulee', finish: { body: '#6c7174', inlay: '#45484c', eye: '#e0b040', nose: '#a8444a' } },
  ],
  // --- Animech: Wolfy
  k58b2226d: [
    { name: 'Bushido', art: 'wolfybushido', finish: { body: '#dc2624', skin: '#fccb96', hair: '#2468b4', streak: '#f2efec', eye: '#1b1a20', crest: '#2a70b8', ring: '#26262e', wheel: '#2a78c4', petal: '#eef2f4', collar: '#2c6cb0', trim: '#2c2a30' } },
    { name: 'Bloody Valentine', finish: { body: '#e0283a', skin: '#f8c4b8', hair: '#b43090', streak: '#f6f0ee', eye: '#6a2030', ear: '#f8c42c', crest: '#dc4450', ring: '#c03a9c', wheel: '#dc3040', petal: '#f8c838', collar: '#f0a828', trim: '#a83090' } },
    { name: 'Xmas', art: 'wolfyxmas', finish: { body: '#1f9048', skin: '#fccc9c', hair: '#d42c2e', streak: '#f4f2ee', eye: '#16302c', ear: '#1c5a48', crest: '#2a9c4e', ring: '#d8342e', wheel: '#1c5a40', petal: '#f0dc50', collar: '#eceae6', trim: '#dc2c30' } },
  ],
  // --- Artzeikaps: Lil’Huey
  kb76b8c3b: [
    { name: 'OG', finish: { body: '#f28022', eye: '#e8741c', pupil: '#1c1a1e', mouth: '#2a1a18', stem: '#5a3a34', leaf: '#23614e', vine: '#5c3630' } },
    { name: 'Christmas', art: 'lilhueynose', finish: { body: '#bc6a48', eye: '#f2eeea', pupil: '#1c1a1e', mouth: '#221618', stem: '#ea3820', brim: '#f6f2ee', leaf: '#f2efec', curl: '#1f6450', vine: '#245040' } },
    { name: 'FrankenZ', art: 'lilhueystitch', finish: { body: '#a6ac90', eye: '#efe6e0', pupil: '#e23a50', mouth: '#c42c3c', stem: '#4a322e', leaf: '#eceae4', vine: '#46302c' } },
  ],

  // --- Azi Keycaps: BAG
  k7512161e: [
    { name: 'Explorer (MX/T)', finish: { body: '#587030', letter: '#e6ddb8', strap: '#7a3c26' } },
    { name: 'Lost City (MX/T)', finish: { body: { c: '#8ccab0', clear: 0.12 }, letter: '#e4d9b4', strap: '#7a3a24' } },
    { name: 'Oathbreaker (MX/T)', finish: { body: { c: '#7a6e6c', clear: 0.15 }, letter: '#34343a', strap: '#2e2e34' } },
  ],
  // --- Bailong: Technology Man
  kbe7ed02a: [
    { name: 'Batman', art: 'techbat', finish: { body: '#34363c', shield: '#f4a824', brow: '#34363c', mask: '#ecc08c', eye: '#f2f2f0', pupil: '#17181c', muzzle: '#2c2e34' } },
    { name: 'Dark', art: 'techskull', finish: { body: '#30343e', mask: '#eceef2', eye: '#14171c', hose: '#e2e4e8', snout: '#eceef2', horn: '#eceef2', side: '#e4e6ea', disc: '#2c3038' } },
    { name: 'Transformers', art: 'techstripes', finish: { body: '#2450c4', brow: metal('#a8acb4'), mask: metal('#a8acb4'), eye: '#eef4f8', hose: metal('#b0b4bc'), muzzle: '#e42c34', disc: '#e42c34' } },
  ],
  // --- BKM Caps: Doyle
  k9689c2af: [
    { name: 'Robots Don’t Barf', art: 'doylebarf', finish: { body: metal('#8e9288'), eye: '#f4efe6', iris: '#f08c38', pupil: '#2a1c18', mouth: '#5c6428' } },
    { name: 'Ectoplasm', finish: { body: clear('#c8e85c', 0.35), eye: '#e4f4c8', iris: '#d4ecc0', mouth: { c: '#1c5c44', flake: '#6cd8a8', density: 0.3 } } },
    { name: 'Desert Gold', art: 'doylegold', finish: { body: { c: ['#a8441c', '#6c3c24'], mix: 'fade', axis: 'z', clear: 0.3 } } },
  ],
  // --- Cantoclicks: Siumai
  k1b0cb41d: [
    { name: 'OG', finish: { body: { c: '#e4ae48', clear: 0.12 }, wrap: '#f0d41c', filling: '#f6b0a4', roe: '#f4622c' } },
    { name: 'Siumaki Roe', finish: { body: '#5a606c', rim: '#a82c24', floor: '#a02a22', wrap: '#24363a', filling: '#f0eff0', roe: '#f47a24' } },
    { name: 'Siumaki Wasabi', finish: { body: '#60646c', rim: '#b03024', floor: '#a02a22', wrap: '#26383a', filling: '#f0eff0', roe: '#8cd484' } },
  ],
  // --- Death Dealer: Slumber V2
  kb5c1b6cc: [
    { name: 'Jawbreaker', art: 'slumbermarblepink', finish: { body: '#f082bc', coffin: { c: '#e8649c', flake: '#f8dca4', density: 0.4, clear: 0.3 } } },
    { name: 'Black Rose', art: 'slumbermarbleblack', finish: { body: '#2c2630', coffin: { c: '#8c4c34', flake: '#f8c0a0', density: 0.45 } } },
    { name: 'Humma Kavula', art: 'slumberspeckle', finish: { body: '#a0a6ac', top: '#2e2e38', coffin: '#26262c' } },
  ],
  // --- Kook: Croaks
  k71b8c5bb: [
    { name: 'Cucumber Mint', finish: { body: '#7cc0a2', ring: '#8ccab0', belly: '#d4ece4' } },
    { name: 'Blackcurrant', finish: { body: '#6c4488', ring: '#9470b0', foot: '#a484c0', belly: '#a484c0' } },
    { name: 'Shovacado', finish: { body: '#ead088', ring: '#58cc5c', foot: '#5ccc58', belly: '#7c2c20' } },
  ],
  // --- KUG: The Decapitant
  k9d0b934: [
    { name: 'Starshaping', art: 'decapstars', finish: { body: { c: ['#2c2e5c', '#3c4678', '#242448'], mix: 'marble' }, face: { c: '#dce4ec', clear: 0.35, flake: '#7cd4f0', density: 0.2 }, hair: metal('#7c3448'), band: { c: '#8cb8d4', flake: '#c8f0fc', density: 0.4, clear: 0.2 }, nostril: '#8c9cb0', neck: '#d8dce4', bone: '#7c3448' } },
    { name: 'Grim Grey', finish: { body: '#8c8880' } },
    { name: 'Steel Joker', art: 'decapjoker', finish: { body: '#787c84', hair: '#60646c', band: { c: ['#e8eaee', '#686c74', '#d4d8dc'], mix: 'marble' }, lip: '#222428', nostril: '#4c5058', ear: '#eceef0', bun: '#34363c' } },
  ],
  // --- Lazy Factory: MeowHe
  kee62b76b: [
    { name: 'Lolipop', finish: { body: '#24508c', face: '#fce0c0', rim: '#f4929c', swirl: '#f8cc24', candy: '#e4242c', stripe: '#fbeef0', nose: '#d8282c', sleeve: '#a874c4', paw: '#e0282c', bib: '#f8c01c', rope: '#e8442c', flower: '#fcca24', ear: '#f490b0' } },
    { name: 'Mono', art: 'meowmono', finish: { body: '#2c2c30', face: '#f0f0f0', rim: '#26262a', swirl: '#ececec', candy: '#303034', stripe: '#c8c8cc', paw: '#ececee', sleeve: '#303034', bib: '#ececee', rope: '#e8e8ea', ear: '#3a3a3e' } },
    { name: 'Mictlán', art: 'meowcalaca', finish: { body: '#28262c', face: '#f4f2f0', rim: '#28262c', swirl: '#4cacdc', candy: '#30242a', stripe: '#d8506c', paw: '#e05068', sleeve: '#2c2a32', bib: '#e4a820', rope: '#e8602c', flower: '#f0bc2c', ear: '#58a8dc' } },
  ],
  // --- Lilith Project: Broken MECHA
  kc6f244ec: [
    { name: 'BROKEN 01', finish: { body: '#8878c4', mask: '#54f850', eye: '#f0f6f0', under: '#54567c', skull: { c: '#e4702c', clear: 0.35 }, iris: '#c8d0c4', tooth: '#d49c24' } },
    { name: 'BRONZE', finish: { body: metal('#bc8a70') } },
    { name: 'Evergreen', finish: { body: '#2c646a', iris: '#e4283c', eye: '#1c444a' } },
  ],
  // --- Mariotheguy: Mury
  kc428de1: [
    { name: 'OGrey', finish: { body: '#9ca0b4', brow: '#6c7088', eye: '#c8ccd4' } },
    { name: 'Featherweight', finish: { body: '#6cb0cc', brow: '#1c5ca0', eye: '#b4ccd8' } },
    { name: 'Classic', finish: { body: '#e2e4b4', brow: '#6c3a40', eye: '#24a8cc' } },
  ],

  // --- Ochre + Moss: DSA
  k304560ba: [
    { name: 'Mint Cleric Set (DSA Magic Girl)', finish: { body: { c: ['#7cbca2', '#9ed0bb', '#cfdfd8'], mix: 'marble', clear: 0.25, flake: '#f4fbf6', density: 0.07 } } },
    { name: 'Pink Cleric Set (DSA Magic Girl)', finish: { body: { c: ['#e88ca4', '#f2aabb', '#fae0e6'], mix: 'marble', clear: 0.2, flake: '#fff4f8', density: 0.05 } } },
    { name: 'Dark Summoner Set (DSA Magic Girl)', finish: { body: { c: ['#2e2064', '#4a3290', '#7a60b8'], mix: 'marble', clear: 0.25, flake: '#d4b0ec', density: 0.08 } } },
  ],
  // --- Psycho Keycaps: Caspin
  kae5a381b: [
    { name: 'Jason V. Caspin', art: 'caspinjason', finish: { body: '#a8823c', face: '#f0eeea', ear: '#d0201c', wing: '#8a5c34', eye: '#17151a' } },
    { name: 'Red Samurai Caspin', art: 'caspinsamurai', finish: { body: '#6c241c', face: '#5c1c16', ear: '#ccb42c', wing: '#4c4c54', rim: '#f2f0ec', eye: '#17151a', stud: '#f2f0ec' } },
    { name: 'Old But Gold Caspin', art: 'caspingold', finish: { body: '#8c4830', face: '#1c7478', ear: '#2a8484', wing: flaked(['#5c4038', '#7c5a4c'], '#e88c50', 0.3), rim: '#f2f0ec', eye: '#17151a', stud: '#1c7478' } },
  ],
  // --- Sludgekidd: Oooze It
  ke296dfc8: [
    { name: 'Proto', finish: { body: '#5cc848', ring: { c: '#9cdc70', flake: '#e8ec9c', density: 0.15 }, hole: '#3ca838', goo: clear('#7ce070', 0.3) } },
    { name: 'OG', finish: { body: '#78cc24', ring: { c: '#a4e03c', flake: '#eef48c', density: 0.15 }, hole: '#4c9c1c', goo: '#7c1420' } },
    { name: 'Mellowed', finish: { body: '#b48cc8', ring: '#ccb0dc', hole: '#8c64a8', goo: '#78dcd4' } },
  ],
  // --- trmk: PinBot (BROCAPS X TRMKCAPS)
  k803c89c5: [
    { name: 'A.I Skeletor', art: 'pinbotfangs50', finish: { body: '#50506c', mask: '#f0ead8', jaw: '#383858', eye: '#7c1c24', pin: '#eca850', chin: '#40405c', ear: '#44445e' } },
    { name: 'Weathered Retro', finish: { body: '#843038', mask: '#80343a', jaw: '#80343a', eye: '#24cc84', pin: '#3c3438', chin: '#484c50', ear: metal('#5c646c', '#a8b0b8', 0.2) } },
    { name: 'Super-Earth', finish: { body: clear('#2438a0', 0.35), mask: { c: ['#2c9c5c', '#3c9cd0', '#b4dce4'], mix: 'marble', scale: 1.7 }, jaw: { c: ['#2c9c5c', '#3c9cd0', '#9cd4e4'], mix: 'marble', scale: 1.7 }, eye: '#8478d8', pin: '#eceaea', chin: '#d0d2d4', ear: '#2c4c98', block: '#2c8cd0' } },
  ],
  // --- Vice Caps: Stiletto
  k19f5217d: [
    { name: 'Rasta', art: 'stilettorasta', finish: { body: '#2a2422', top: '#d41c1c', shoe: '#201e22' } },
    { name: 'Tiffany (Variant 1)', finish: { body: '#74dcc4', shoe: '#eeeeec' } },
    { name: 'Tiffany (Variant 2)', finish: { body: '#eeecea', shoe: '#78dcc0' } },
  ],
  // --- Deathcaps: Clarence
  kf3d3be63: [
    { name: 'Master', finish: { body: '#b8c2bc', socket: { c: '#76827c', matte: true }, nose: { c: '#66726c', matte: true } } },
    { name: 'Smash Berry', art: 'clarenceberry', finish: { body: '#6c3078', socket: { c: '#541c40', matte: true }, nose: { c: '#4c1838', matte: true }, cheek: '#74407c', tooth: '#6c4c9c', chin: '#4c1434' } },
  ],
  // --- Stupid Fruit: Nose Knows
  k8170ec42: [
    { name: 'Test 01', finish: { body: marble('#1a8a5c', '#24a06c', '#48c08c'), nose: '#26a872', eye: '#2a2422', mouth: '#0f5c40' } },
    { name: 'Test 02', art: 'noseknowsrust', finish: { body: marble('#1c78c8', '#2c90dc', '#68b8ec'), nose: '#3498e4', eye: '#4c4430', mouth: '#1c64ac' } },
  ],
  // --- Aero Keys: MechaShark
  k52e1b4d1: [
    { name: 'First Cast', finish: { body: { c: ['#84cce4', '#a4c8e8', '#c4bce0'], mix: 'marble' }, tooth: '#a4d0e4', mouth: '#4c9cc0', eye: '#5c9cc4', pupil: '#9ccce4' } },
    { name: 'Ghoul', art: 'mechasharkghoul', finish: { body: '#a4c0f6', tooth: '#2c1c4c', mouth: '#78b4f4', eye: '#f0f8b4', pupil: '#2c1c4c' } },
  ],
  // --- Atelier Axiom: RK-01
  k8f6abfe8: [
    { name: 'Noir', art: 'rk01noir', finish: { body: clear('#3c2a68', 0.3), top: { c: ['#8c84a4', '#5c5080'], mix: 'marble', metal: true, flake: '#e8e4f0', density: 0.35 } } },
    { name: 'Blanc', art: 'rk01blanc', finish: { body: { c: '#eae6dc', clear: 0.12 } } },
  ],
  // --- B.o.B Handcraft: Rudolph
  kb34e4402: [
    { name: 'OG', finish: { body: '#b46c36', base: '#b87c4c', scarf: '#1c8c40', nose: '#e01c20', hat: '#c8181c', trim: '#f4f2f0' } },
    { name: '(Unknown)', art: 'rudolphsnow', finish: { body: clear('#d83c90', 0.35), base: clear('#f030a0', 0.35), scarf: clear('#e42c78', 0.3), nose: clear('#c85c74', 0.35), eye: '#c83c80', hat: clear('#dc6c8c', 0.3), trim: clear('#e08ca4', 0.3), pom: clear('#b8d0c0', 0.4), antler: clear('#c8b8b0', 0.4) } },
  ],
  // --- Black Mage Caps: Merlin the Menace, The Awful Apprentice
  kc7a15793: [
    { name: 'Merlin - OG', finish: { body: '#2a1c1e', muzzle: '#f8f6fa', eye: { c: ['#c89430', '#e0b850'], mix: 'marble', flake: '#fbe8a0', density: 0.35 }, nose: '#eeb4b8', inner: '#f0c0c8', hood: '#805838', cloak: '#1c3ca4', trim: metal('#c89c4c', '#f4dc98', 0.3) } },
    { name: 'MM 17 - Garden Grove', finish: { body: '#201e24', eye: { c: ['#128c5c', '#24b47c'], mix: 'marble', flake: '#a0f0cc', density: 0.35 }, nose: '#ecacb0', inner: '#ecb4b0', hood: '#90868a', cloak: '#147058', trim: metal('#d8744c', '#f8b088', 0.3), clasp: '#a89ca0' } },
  ],

  // --- Jelly Key: Tiny Little Monster
  k19dac11: [
    { name: 'Tiny Little Monster - 1', art: 'tinymonsterlens', finish: { body: '#7c7c80', eye: '#1c98dc', horn: '#f07c8c', tooth: '#f0dfc0', mouth: '#4c4648' } },
    { name: 'Tiny Little Monster - 2', finish: { body: flaked('#50342c', '#d07040', 0.18), face: '#f4f0ee', eye: '#1e1418', horn: { c: '#a01c34', clear: 0.3 }, tooth: '#ecdcb0', mouth: '#c4b0a4' } },
  ],
  // --- Jelly Key: Guardian of the East
  k4cc7f958: [
    { name: 'Fury', art: 'guardianfury', finish: { body: '#3c3a3e', mane: '#f2f1f0', groove: '#2c2a2e', eye: '#e8c440', mark: '#d83038', lip: '#e0304c', mouth: '#2e2c30' } },
    { name: 'Overseer', finish: { body: '#8c1c30', mane: metal('#cc8428', '#f4c060', 0.2), groove: '#6c3814', eye: '#c4c4c8', lip: '#6c1426', mouth: '#701426' } },
  ],
  // --- Keycat: Beee
  k753442de: [
    { name: 'Eva-01', art: 'beeeeva', finish: { body: '#8464d0', cord: '#2cd85c', wing: '#fc7c34' } },
    { name: 'Angry', art: 'beeeangry', finish: { body: '#d42c40', cord: '#74605a', wing: '#f4b424', eye: '#eeeef2' } },
  ],
  // --- Kit Ann Caps: Intergalactic Interloper
  k8cadec94: [
    { name: 'Messier 81', finish: { body: '#f4a8c0', dome: { c: ['#eca8bc', '#f2c4d2', '#e0a4c4', '#b088c8', '#eab0c4'], mix: 'marble', scale: 1, flake: '#fbe8ee', density: 0.14 }, base: { c: '#a89cac', clear: 0.55 } } },
    { name: 'Halloween', finish: { body: flaked('#3a2c4c', '#b088c0', 0.2), dome: { c: ['#2c2c78', '#24205c', '#4848a8', '#2a2468'], mix: 'marble', scale: 1.2, flake: '#a8b0ec', density: 0.16 }, rivet: '#44345c', base: { c: '#64e4c8', clear: 0.4, glow: '#40f0c0' } } },
  ],
  // --- Kit Ann Caps: Witches Brew
  k937f154f: [
    { name: 'Siren', finish: { body: '#3a383c', pot: '#403e42', hat: flaked('#2c2c30', '#38b49c', 0.1), robe: '#48948c', collar: flaked('#1c9488', '#70ecd0', 0.3), brew: marble('#74a8d4', '#9cc4e4', '#5c90c0') } },
    { name: 'Halloween', finish: { body: flaked('#3a2e58', '#9c7ccc', 0.08), pot: flaked('#44386c', '#a88cd8', 0.08), hat: flaked('#4a3a70', '#b498e0', 0.1), collar: flaked('#4c3c74', '#c8b0f0', 0.2), brew: { c: ['#34d088', '#30c4dc', '#2cb8a0'], mix: 'marble', glow: '#40f0a8' } } },
  ],
  // --- Klaykaps: S’morie
  k2c32f7c8: [
    { name: 'Male', art: 'smorietoast', finish: { body: '#fcf7ee', biscuit: '#c47c44', chocolate: '#4c2c26', hole: '#6c3c24' } },
    { name: 'Female', art: 'smorieblush', finish: { body: '#fafbf8', biscuit: '#aa7848', chocolate: '#6c3230', hole: '#583420' } },
  ],
  // --- KiyoKaps: Ojou
  k197c80d0: [
    { name: 'Red on White', finish: { body: { c: '#e8e8f0', clear: 0.25 }, flame: { c: '#ec3c1c', matte: true, flake: '#fcc850', density: 0.05 } } },
    { name: 'Red on Black', finish: { body: flaked('#2a2a38', '#b8a8e0', 0.14), flame: { c: '#e83c24', matte: true, flake: '#e080c0', density: 0.05 } } },
  ],
  // --- Kuco: Jack
  kddf8f38: [
    { name: 'Mono (29 Nov 2022)', art: 'jackmono', finish: { body: '#eef0ec', hole: '#6c6e74', bolt: '#3c3c42', hair: '#46464c', skin: '#f2f7f2', strap: '#3a3a40', buckle: '#e4ece4', shirt: '#eaf0ea', pants: '#3c3c42', shoe: '#3c3c42' } },
    { name: 'Xma (16 Dec 2022)', art: 'jackxma', finish: { body: '#e42c34', hole: '#f8e424', hair: '#f8e02c', skin: '#f6cc90', strap: '#f2f1f2', buckle: '#2c3048', shirt: '#dc2c38', pants: '#cc2838', shoe: '#2c3048', toe: '#24a04c', sole: '#2c3048', lace: '#f2f1f2' } },
  ],
  // --- meof: Dino
  k3c2fe259: [
    { name: 'Pinky', finish: { body: '#3c4c5e', mouth: '#2a3644', spike: '#f0c0c0' } },
    { name: 'Orange Jam', finish: { body: { c: '#fc7c2c', clear: 0.45 }, mouth: '#d8541c', spike: '#84c4a8', tooth: '#f8c8b4' } },
  ],
  // --- okeydokey studio: Panda
  kd288fd41: [
    { name: 'Red Panda', art: 'pandared', finish: { body: '#f07838', tip: '#f0e8e4' } },
    { name: 'Trash Panda', art: 'pandatrash', finish: { body: '#bcc0c8', tip: '#3c3c44' } },
  ],
};
