// Colorways matched by eye to archive photos, for the sculpts in models62.js and
// models63.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const bunBamboo = (body, slat, ring, gap = '#3a2618') => ({ body, slat: { c: slat, matte: true }, ring, gap });

export const MATCHED32 = {
  // --- Hello Caps: Fugkotsu
  k1be49f5f: [
    { name: 'Sculpt', finish: { body: { c: ['#c08c72', '#c89880'], mix: 'spots', scale: 3 }, yolk: '#fae46c', hole: '#5a3628' } },
  ],
  // --- Hello Caps: Furballs
  k79a27cac: [
    { name: 'OG', finish: { body: '#ffffff', ear: '#f8b4c0', eye: { c: '#1a191c', matte: true } } },
  ],
  // --- Hello Caps: Schrodogger
  k84b6f5d0: [
    { name: 'OG', finish: { body: { c: '#eeebe0', matte: true }, ear: '#e8a4a8', eye: '#1b1a1d', skull: { c: '#c4c3c8', matte: true }, hole: '#9d9ca4', toe: '#e6959e', pad: '#e6959e' } },
  ],
  // --- Hello Caps: Casted by Hello & Friends
  k89b671a9: [
    { name: 'kirby', art: 'hellokirby', finish: { body: '#f090a4', eye: '#22304e' } },
    { name: 'Hello skynet', art: 'helloskynet', finish: { body: '#ece2c6', eye: '#1c1a1c', toe: '#d8403c', pad: '#d8403c', skull: { c: '#9a9da2', metal: true }, hole: '#5c5e64', eyeR: '#d41c44', earR: { c: '#9a9da2', metal: true }, bone: { c: '#a2a5aa', metal: true } } },
    { name: 'unnamed', art: 'hellounnamed', finish: { body: '#e9dfc8', hole: '#b4a894', eye: '#cfc6b8', bone: '#f1e6cc' } },
    { name: 'Meow-rio', art: 'hellomeowrio', finish: { body: '#efc49c', eye: '#1d1b1f', paw: '#f0f1f3', chest: '#22356c' } },
    { name: 'Unnamed 2', art: 'hellostars', finish: { body: '#ece3d0', ear: '#1a6298', earR: '#bc1c38', eye: '#bc1c38', eyeR: '#1a6aa8', paw: '#ece3d0', toe: '#1a62a0', pad: '#bc1c38' } },
  ],
  // --- Noob Studio: Meow
  k7df6b184: [
    { name: 'Pika', finish: { body: { c: '#ffe02c', matte: true }, ear: '#241c18', rim: '#f0581c', eye: '#2a2523', cheek: '#e41c40', nose: '#262020', mouth: '#c48c10' } },
    { name: 'unknown', finish: { body: { c: '#868b94', matte: true }, ear: '#6c7078', rim: '#7e838b', eye: '#f43c70', eyeR: '#3ccc64', nose: '#5a545e', mouth: '#33343c' } },
  ],
  // --- Noob Studio: ClownJ
  kf83d5cfa: [
    { name: 'Joker', finish: { body: '#f6f6f8', hair: '#3f9c24', hat: '#40302a', lip: '#e01c26', tooth: '#e6eae6', socket: '#17161a', iris: '#f6c41c', mark: '#1f60dc' } },
  ],
  // --- Noob Studio: Dead Bear
  k9a181d5: [
    { name: 'Cinnamon', finish: { body: { c: '#a39086', matte: true }, ear: '#ff9cb4', brow: { c: '#1f1d20', matte: true }, cross: '#e2241f', muzzle: '#e4c890', tongue: '#f2708e', pad: '#f4f3f1', plaster: '#dea888' } },
  ],
  // --- Noob Studio: Deadruma
  k905e306c: [
    { name: 'OG Red', finish: { body: '#cc182a', brain: '#ea7890', face: '#fff6e2', eye: '#ffffff', crease: '#b09a7c', ink: '#1f1d1e', gold: '#ffd838', bone: '#ffffff' } },
  ],
  // --- Noob Studio: Ggiz
  k39245eb5: [
    { name: 'OG', finish: { body: { c: '#94806e', matte: true }, goggle: '#e0201e', lens: '#34b45c', stripe: '#2348c0', helmet: '#f08c18', gum: '#ea7c92', tooth: '#f4f3f0', nose: '#e84450', ear: '#dc90c4', ring: '#ecc81c', knob: '#222024' } },
  ],
  // --- Noob Studio: Pumpkinween
  k8241e8ba: [
    { name: 'OG', finish: { body: fade('y', '#ff8410', '#ffa414'), rim: '#e83a10', hollow: '#201e20', eye: '#f4f1e6', pupil: '#d8c69c', tooth: '#e8dfc2', stem: '#38b428' } },
  ],

  // --- Noob Studio: Wukong
  kd502d06e: [
    { name: 'Gray', finish: { body: '#efeeec', face: '#d3d2d5', band: '#f8ee1e', brow: '#ff8a26', gem: '#e0201c', flower: '#ff3aa4', eye: '#58f23c', scar: '#4b494d' } },
  ],
  // --- B.o.B Handcraft: Ghost
  kaa4ad17d: [
    { name: 'OG', finish: { body: '#f0ece2', hollow: { c: '#0b090b', matte: true }, fold: '#b0a696' } },
  ],
  // --- B.o.B Handcraft: Hellboy
  kfc876250: [
    { name: '(Unknown)', finish: { body: { c: ['#d81a5c', '#4a7a3a', '#1f8a44'], mix: 'fade', axis: 'z', clear: 0.3 }, horn: clear('#2c8a48', 0.3), jaw: { c: ['#f0128a', '#e02a50'], mix: 'fade', axis: 'z', clear: 0.35 }, cigar: clear('#f02a62', 0.2), shade: { c: '#0f3a20', matte: true } } },
    { name: 'OG', finish: { body: '#cc1428', cigar: '#e04a62', shade: { c: '#30080f', matte: true } } },
  ],
  // --- B.o.B Handcraft: Saw
  kfe4b3645: [
    { name: 'OG', finish: { body: '#26272d', face: '#dbe3d2', cheek: '#d5504c', socket: '#241416', eye: '#8a3438', mouth: '#3a1a1c', bow: '#a81c2a' } },
  ],
  // --- B.o.B Handcraft: Stone-Carved Lotus
  kdeefa6d1: [
    { name: 'OG', finish: { body: clear('#eeeee4', 0.3), groove: clear('#dfdfd0', 0.3) } },
  ],
  // --- B.o.B Handcraft: Tobi
  k40d83bff: [
    { name: 'OG', finish: { body: '#f0a010', groove: '#24140f', eye: clear('#d8301a', 0.3), mark: '#1a0e0c' } },
  ],
  // --- B.o.B Handcraft: Elom
  k18f80f08: [
    { name: '(Unknown)', finish: { body: { c: '#cc4ed8', matte: true }, mouth: '#a834b6', nose: '#34217a', tongue: '#fbf4fb', eye: '#f4f3f5', pupil: '#25252a' } },
  ],
  // --- B.o.B Handcraft: Year of Dog
  k41e3cdbc: [
    { name: '(Unknown)', finish: { body: '#40414a', ear: '#d8262c', eye: metal('#d8a838'), nose: metal('#d2a03a'), tongue: metal('#d4d6da'), mouth: '#141417' } },
  ],
  // --- Nubbinator: Derp C
  k380cbad0: [
    { name: 'Master', finish: { body: '#82919a', eye: '#94a2a8', hollow: '#6d7c84' } },
    { name: 'Unnamed 1', finish: { body: { c: ['#7a3410', '#4c3820', '#4e4028'], mix: 'fade', axis: 'z', clear: 0.15 }, hollow: '#30261a', eye: '#5a4a30' } },
    { name: 'Unnamed 2', finish: { body: clear('#f2d64a', 0.55), eye: clear('#f8e88a', 0.3), hollow: clear('#d8b436', 0.4) } },
  ],
  // --- Nubbinator: Skeletor Skull 1
  k6d9871b9: [
    { name: 'Unnamed 1', finish: { body: '#6fae90', skull: '#dc58bc', hollow: '#3f8868' } },
    { name: 'Unnamed 5', finish: { body: { c: ['#3f9c2c', '#5cc23c'], mix: 'marble', flake: '#c8f0a0', density: 0.03 }, skull: '#6a3ad0', hollow: '#1f6a1c' } },
    { name: 'Unnamed 6', finish: { body: '#d6b41c', skull: '#74cbd8', hollow: '#9c7a10' } },
    { name: 'Unnamed 7', finish: { body: '#3a2470', skull: '#2a92a4', hollow: '#1a1038' } },
    { name: 'Unnamed 8', finish: { body: '#2a8f9c', skull: '#ff6cae', hollow: '#145862' } },
  ],

  // --- Nubbinator: Skeletor Skull 2
  kf4912003: [
    { name: 'Unnamed 1', finish: { body: '#6cbc98', skull: '#e050bc' } },
    { name: 'Unnamed 5', finish: { body: flaked('#3ca024', '#b4d050', 0.1), skull: '#5c34ac' } },
    { name: 'Unnamed 7', finish: { body: '#30186c', skull: '#1c98ac' } },
    { name: 'Unnamed 8', finish: { body: '#1c8890', skull: '#f874b4' } },
    { name: 'Unnamed 9', finish: { body: flaked('#eca824', '#fcdc80', 0.15), skull: '#6438a4' } },
  ],
  // --- Nubbinator: Thu
  k43b0736d: [
    { name: 'Unnamed 2', finish: { body: '#ecc8a4', mask: '#e4202c', eye: '#f0f1ee', iris: '#6cb4c8', tongue: '#e47cd4' } },
    { name: '`', finish: { body: '#f0d4b4', mask: { c: ['#26243a', '#262438', '#28263c', '#1c6860'], mix: 'fade', axis: 'x', flake: '#b87850', density: 0.16 }, eye: '#f0f1ee', iris: '#58ccbe', tongue: '#f474c4' } },
    { name: 'Unnamed 1', finish: { body: '#94583f', mask: '#f4a484', eye: '#f2f0de', iris: '#a4d46c', tongue: '#f4a0c4', mouth: '#2c1814' } },
    { name: 'Unnamed 6', finish: { body: '#d8eec4', mask: '#1c7038', eye: '#f2f6ec', iris: '#98d45c', tongue: '#3494b8', mouth: '#2c7848' } },
    { name: 'Unnamed 8', finish: { body: '#f8a8bc', mask: '#6048b0', eye: '#f6eeee', iris: '#f480c4', tongue: '#3c3c9c' } },
  ],
  // --- Nubbinator: DucKey
  kd375752b: [
    { name: 'Unnamed 2', finish: { body: '#2f4a80', duck: '#fce03c' } },
    { name: 'Unnamed 3', finish: { body: '#dc181e', duck: '#f8de44' } },
    { name: 'Unnamed 1', finish: { body: '#36ac9c' } },
    { name: 'Unnamed 4', finish: { body: { c: '#1c6474', clear: 0.15 }, duck: '#f8e04c' } },
  ],
  // --- Nubbinator: Dolly v2
  k9ecf49f9: [
    { name: 'BS', finish: { body: '#8a8a98', face: { c: '#2090c4', clear: 0.15 }, hollow: '#17608c', horn: '#3a3844', eye: '#6428bc' } },
    { name: 'Unnamed 1', finish: { body: '#1cd0c0', hollow: '#12a298' } },
    { name: 'Unnamed 2', art: 'dollydusk', finish: { body: '#2a2830', face: '#5cc4b2', hollow: '#30787a', horn: '#b84ca4', eye: '#e4d6bc' } },
  ],
  // --- Nubbinator: FN Blanks
  k88324880: [
    { name: 'Unnamed 1', art: 'fndipgrey', finish: { body: fade('z', '#ff9070', '#ff8c6c', '#f07454') } },
    { name: 'Unnamed 2', art: 'fndipstripe', finish: { body: fade('z', '#b45cd8', '#a850cc', '#9440b4') } },
    { name: 'Unnamed 5', art: 'fndiptide', finish: { body: fade('z', '#58ccdc', '#54c4d4', '#44aab4') } },
    { name: 'Unnamed 9', art: 'fndiplash', finish: { body: '#fdf03a' } },
    { name: 'Unnamed 10', art: 'fndipbead', finish: { body: fade('z', '#e080e0', '#d878d8', '#c464c4') } },
  ],
  // --- Frumpzkeys: “Brand of Sacrifice” v1
  k7d002a05: [
    { name: 'Prototype “Brand of Sacrifice”', finish: { body: '#1c1b1f', shell: clear('#b8b6b8', 0.45), foot: '#8a888c', mark: '#e42840' } },
    { name: '“Brand of Sacrifice” Raffle', finish: { body: '#242326', shell: clear('#4c4c50', 0.3), foot: '#252528', mark: '#f03048' } },
  ],
  // --- Frumpzkeys: Enso Blank v1
  k17994618: [
    { name: 'Zen Pond', finish: { body: clear('#1a3e88', 0.15), shell: clear('#4c70b4', 0.35), ring: '#eaeef6' } },
    { name: 'Honor In Sacrifice', art: 'ensohonor', finish: { body: '#f2eae6', shell: clear('#f2dedc', 0.45), ring: '#201d21' } },
  ],
  // --- Frumpzkeys: Pumpo v1
  k3f6c49ce: [
    { name: 'Jack O’ Lantern', finish: { body: '#1d1c21', shell: clear('#565864', 0.3), pumpkin: '#f08c24' } },
    { name: 'Candy Corn', finish: { body: '#f88a28', foot: '#ffe468', shell: { c: ['#ecc83c', '#f0a034', '#f0cc54'], mix: 'fade', axis: 'z', clear: 0.35 }, pumpkin: '#f4dccc', cut: '#f4862c' } },
  ],
  // --- Frumpzkeys: Kakashi
  keccabcbe: [
    { name: 'OG Kakashi', art: 'kakashicell', finish: { body: '#a8d0a0', shell: clear('#a4bcc4', 0.4), iris: '#dc2c4c' } },
  ],
  // --- Frumpzkeys: Snowflake v1
  kc1f4ab8f: [
    { name: 'OG Snowflake', finish: { body: clear('#1c58e0', 0.15), shell: clear('#90a4e8', 0.4), flake: '#dce2ec' } },
  ],
  // --- Frumpzkeys: Commission Casts/ Sculpts
  k71ca443b: [
    { name: 'Sharingan', art: 'commissionsplash', finish: { body: '#201d23', shell: clear('#747079', 0.35), foot: '#56525c', field: '#f4861e' } },
    { name: 'Rinnegan', art: 'commissionstars', finish: { body: flaked('#302a5c', '#8c7cd8', 0.2), shell: { c: '#7472a4', clear: 0.4, flake: '#a89cdc', density: 0.08 }, foot: flaked('#504a88', '#a898e8', 0.16), field: '#e2e0e8' } },
    { name: 'Naruto Uzumaki', art: 'commissionsky', finish: { body: '#f28e2c', shell: clear('#f4a654', 0.4), foot: '#ffb060', field: { c: ['#f4781e', '#f0601c', '#e83c1c'], mix: 'fade', axis: 'x' } } },
  ],
  // --- Maison of the West: La Mano
  k7ccad8dd: [
    { name: 'Spidey', art: 'manospidey', finish: { body: clear('#5420ac', 0.3), top: { c: ['#5c5a64', '#54466c', '#4c308c'], mix: 'fade', axis: 'x', flake: '#8c84a4', density: 0.2 } } },
    { name: 'I Am Your Father', art: 'manofather', finish: { body: { c: '#182436', clear: 0.15 }, top: { c: '#6c7076', flake: '#989ca2', density: 0.25 } } },
  ],
  // --- Maison of the West: El Corazon
  k7be91605: [
    { name: 'Frio', finish: { body: { c: ['#eef2f8', '#eef2f8', '#f0f3f8', '#d8e6f4'], mix: 'marble', clear: 0.35 }, heart: '#a8d4f2', vein: '#3c8ed8' } },
  ],
  // --- Maison of the West: Encapped Blank
  k173780c3: [
    { name: '‘23 LA Meetup / Hollywood', art: 'encappedhollywood', finish: { body: clear('#bcb6ba', 0.5), scene: '#541028' } },
  ],

  // --- Maison of the West: Resin Drawn Blanks
  k7c9fba32: [
    { name: 'Garnet', finish: { body: { c: '#d3d5d1', matte: true }, rim: '#dc2f38' } },
    { name: 'Arctic Tundra', art: 'drawntundra', finish: { body: { c: '#d3dcd2', clear: 0.55 } } },
    { name: 'Vidrio (variant)', art: 'drawnvidrio', finish: { body: { c: '#c9d3d0', clear: 0.7 } } },
  ],

  // --- AsianJoyCo: BoloBao
  k603ad8b7: [
    { name: 'OG Bolobao', finish: { ...bunBamboo('#dcb88a', '#c09a6c', '#c0c4cc'), bun: '#ecc08c', crust: { c: ['#fcc414', '#fcd420', '#fcdc30', '#f8ac10'], mix: 'spots', scale: 1.6 } } },
  ],
  // --- AsianJoyCo: Char Siu Bao
  k57a4dc80: [
    { name: 'OG Char Siu Bao', finish: { ...bunBamboo('#d8b08c', '#b48a68', '#ccd2e4'), dough: '#f8f5f0', pork: '#fc6450' } },
  ],
  // --- AsianJoyCo: Shumai
  k4c4259c1: [
    { name: 'OG Shumai', finish: { ...bunBamboo('#dcb89c', '#bc9474', '#c8ccd8'), wrap: '#ffd880', meat: { c: '#dcbcb8', matte: true }, roe: '#fc6c44' } },
  ],
  // --- AsianJoyCo: Zongzi
  k796a1d72: [
    { name: 'OG Zongi', finish: { ...bunBamboo('#d8b080', '#ac885c', '#b4bac4'), leaf: { c: ['#625a1c', '#706a28', '#585018'], mix: 'marble' }, rope: { c: '#d0c4ac', matte: true } } },
  ],
  // --- Gaia’s Creature: Uriel
  k7bc3770d: [
    { name: 'Little Mermaid', finish: { body: '#ffe0bc', hair: '#f03420', pearl: { c: '#f6e2ea', flake: '#ffffff', density: 0.15 }, gem: { c: '#2c9c1c', clear: 0.2 }, tail: '#14c0a0', fin: '#7cdcb4', fish: '#ffd42c', ruff: '#4cb0f0', bow: '#0c8c7c', weed: '#a0b81c', base: '#f2f0f2', shell: '#8c64c4' } },
    { name: 'Ceramic', finish: { body: '#fffaf2', hair: { c: ['#f4b080', '#e4dc90', '#d8dc88', '#d4d880'], mix: 'fade', axis: 'y' }, pearl: '#f6f6ee', gem: '#ccd4a8', tail: '#b8c8dc', fin: '#dce8ec', fish: '#f0b094', ruff: '#c4ccd0', bow: '#a4b0c4', weed: '#ccd49c', base: '#f4f2ec', shell: '#c4cc98' } },
  ],
  // --- Gaia’s Creature: Arsula
  k2db8558f: [
    { name: 'Little Mermaid', finish: { body: '#c4bce4', hair: '#f4f2f0', gold: { c: '#dc9c14', metal: true, flake: '#fcdc70', density: 0.25 }, jewel: '#7c50c0', eel: '#a8bc10', fish: '#4c8c90', fin: '#24588c', dress: '#2c2a30', leg: '#b08cec', cup: '#f0eee8' } },
    { name: 'Ceramic', finish: { body: '#fff6ea', hair: { c: ['#ccd8dc', '#dce4d8', '#e2e8da', '#e2e8da'], mix: 'fade', axis: 'y' }, gold: '#ccdcd8', jewel: '#ccb8dc', eel: '#c4d090', fish: '#a4bcc0', fin: '#c0ccd0', dress: '#bcacd0', leg: '#f0d4b0', cup: '#f2efe6' } },
  ],
  // --- Gaia’s Creature: Persephone
  k394d72d0: [
    { name: 'Four seasons', finish: { body: '#6c6c50', root: '#a07c4c', leaf: '#bccc6c', shade: '#3c7044', bract: '#98903c', bloom: '#fae698', skin: '#fbf4cc', lip: '#e8dca4', hole: '#2c2014' } },
    { name: 'Laser', finish: { body: '#101c5c', root: '#2c48dc', leaf: '#5cccfc', shade: '#1428a4', bract: '#1830b8', bloom: '#ff4078', skin: '#a4e2ff', lip: '#dc3ca4', hole: '#060a28' } },
  ],
  // --- Gaia’s Creature: Demi
  ke120dfa0: [
    { name: 'Winter', art: 'demigems', finish: { body: { c: '#e2eaf8', matte: true }, stripe: { c: '#a8d0ea', matte: true }, face: '#faf6f6', rim: { c: '#7cacf0', flake: '#e0f4ff', density: 0.15 }, jewel: '#f4f6ff', pad: '#f4845c', brow: '#a4d4e4', ear: { c: '#d0c8ec', clear: 0.35, flake: '#a8d0ff', density: 0.15 }, button: '#c4f0ff', sleeve: '#98b8e4', coat: '#88a8ea' } },
  ],
  // --- Gaia’s Creature: Gypsy
  kd450fd2d: [
    { name: 'Halloween', finish: { body: '#ff8230', glow: '#ffd050', cat: '#323036', green: '#b4e420', hat: '#9c5cc8', red: '#dc2c24', bone: '#f8f4f4', cord: '#f0e410', leaf: '#7c9c14', patch: '#f07018' } },
  ],
  // --- Obscura: Trifurb v2
  kea03d4c6: [
    { name: 'PROJECTEVA', finish: { body: metal('#4c2c9c', '#8c74dc', 0.2), bead: '#34b42c', slit: '#1c5c1c' } },
    { name: 'SLURBY', finish: { body: '#10d034', bead: '#d41014', slit: '#7c0a0c' } },
  ],

  // --- Obscura: DALE OF THE DEAD
  k56331607: [
    { name: 'Golden Ticket', finish: { body: metal('#c88c28', '#fce08c', 0.3), eye: '#f0e8dc', cross: '#a89c8c', cut: '#7c3c10' } },
    { name: 'SLURP', finish: { body: { c: '#b0b81c', clear: 0.2 }, eye: '#ec2438', cross: '#c41c34', cut: '#b4bc24' } },
  ],
  // --- Obscura: CyFurb v1
  k65fb79fe: [
    { name: 'Deep Blue Sea', finish: { body: '#28407c', visor: '#58c8a4', ear: '#4c80a4', beak: '#3c6080', slit: '#1a2840' } },
  ],
  // --- Obscura: Oddbody
  k9f3b5aba: [
    { name: 'Deep Blue Sea', finish: { body: '#28407c', eye: { c: '#4cac94', clear: 0.2 }, lid: { c: '#1f3060', matte: true }, beak: '#5cd4b0', slit: '#227c68' } },
  ],
  // --- Obscura: TriFurb v1
  kbcb7bce0: [
    { name: 'Vice', finish: { body: { c: '#f070b4', clear: 0.25 }, bead: '#14a4cc', lip: '#10a0c4', gap: '#8c2058' } },
  ],
  // --- Nightcaps: Wormface
  kdd0d5c4a: [
    { name: 'Inner Spirit', art: 'wormfaceink', finish: { body: { c: '#cdd6da', clear: 0.6 }, ring: { c: '#bcd4e2', clear: 0.55 } } },
  ],
  // --- Nightcaps: Collaboration Casts
  k948560fe: [
    { name: 'Kobayashi Maru Schrodinger (ft. Hello Caps)', finish: { body: '#44302a', fur: '#744836', ear: '#4c2a20', eye: '#1cd0a8', paw: '#744430', bone: { c: ['#a0603e', '#98583a', '#2c8c80'], mix: 'marble' }, tooth: '#30a090', hole: '#206460', mouth: '#1c2826', ridge: metal('#cc8860') } },
    { name: 'Zombone Schrodinger (ft. Hello Caps, PrimeCaps)', art: 'castsblood', finish: { body: '#54c4ac', ear: '#4cb8a2', eye: '#f4f2ee', bone: '#f0dca4', hole: '#c8ac74', mouth: '#2c8c7a', tooth: '#f0dca4' } },
    { name: 'Kobayashi Oxide Nutherskull (ft. PrimeCaps)', art: 'castsrub', finish: { body: '#3454a4', bone: '#3454a4', tooth: '#c0704a', hole: '#16225a', ridge: metal('#c8703c') } },
    { name: 'Kobayashi Oxide Lettuce Rancher (ft. PrimeCaps)', art: 'castsrub', finish: { body: '#2c4488', fur: '#3458a8', bone: '#7c4838', mouth: '#182860', horn: { c: ['#3454a0', '#b86c44'], mix: 'bands', axis: 'z', scale: 5 }, smoke: metal('#c06c40'), tooth: '#3454a0', frame: metal('#c8703c'), ridge: metal('#c06c40'), hand: metal('#b46440'), paw: '#a05c48' } },
    { name: 'Lil Devil Lettuce Rancher (ft. Hello Caps, PrimeCaps)', finish: { body: '#941c24', fur: '#c42830', mouth: '#5c0c16', bone: '#f1efec', frame: '#54141c', ridge: '#b0242c', paw: '#b0202a', hand: '#f0ece4' } },
  ],
  // --- Nightcaps: Rangoon
  k42364da0: [
    { name: 'Legendary Brass （count 1)', finish: { body: metal('#94804a'), seam: '#40341c' } },
    { name: 'HypnoGoon One', art: 'rangoonstripes', finish: { body: '#24b0dc' } },
    { name: 'HypnoGoon Two', art: 'rangoonstripes', finish: { body: '#ac9ce0' } },
    { name: 'HypnoGoon Three', art: 'rangoonstripes', finish: { body: '#fc7c34' } },
    { name: 'HypnoGoon Four', art: 'rangoonstripes', finish: { body: '#f43c58' } },
  ],
  // --- Nightcaps: Miscellaneous Sculpts
  kaaa78ea8: [
    { name: 'Unnamed 1', finish: { body: '#b07e5c', skin: '#ccaa80', eye: '#e02c20', hood: '#b0704a', gill: '#4c3428', tusk: '#4c4644', hollow: '#54382c' } },
    { name: 'Puppet Master Prototype', finish: { body: '#a0948e', skin: '#aca09a', eye: '#c4bab4', hollow: '#4c443e' } },
    { name: 'Unnamed 2', finish: { body: '#a4aaa8', skin: '#b0b6b4', eye: '#b0603c', hollow: '#3c4040' } },
  ],
  // --- KeyForge: Miscellaneous
  k7b2e5b80: [
    { name: 'Mulder', art: 'forgemulder', finish: { body: '#f6f0dc', face: '#6c7c9c', hollow: '#2c3440' } },
    { name: 'Unnamed 1', finish: { body: '#7c6a66', face: '#8c7874', eye: '#ac968f', horn: '#c0aca4', hollow: '#2c2220' } },
    { name: 'Unnamed 2', finish: { body: '#777a70', face: '#8c9084', hollow: '#1a1c19' } },
    { name: 'Unnamed 3', finish: { body: '#8a8c82', face: '#a2a499', hollow: '#262825', eye: '#c0c2b6', horn: '#b4b6a8', tooth: '#c6c8bc', hair: '#8e9085' } },
    { name: 'Pale Ale', finish: { body: { c: '#dcd42c', clear: 0.5 }, face: '#e4deec', hollow: '#a89c50' } },
  ],

  // --- Lazy Factory: Vaguego: Fauvism
  k3d487fcf: [
    { name: 'Original', art: 'fauvpaint', finish: { body: '#f2e6bc', fur: '#e8481c', beard: '#a87ca0', nose: '#d8c898', eye: '#f4ecc8', pupil: '#1c1a20', lid: '#1c1a20', hood: '#2c4aa4', arm: '#e8481c', log: '#7c4a30', claw: '#1d1c20', heart: '#94182c' } },
    { name: 'Carbon', finish: { body: '#f0e6be', fur: '#f04020', beard: '#28262a', nose: '#ece0b0', eye: '#f2eac8', pupil: '#e03018', hood: '#28262a', arm: '#ece2ba', spot: '#e83c20', log: '#f04824', claw: '#1d1c20', heart: '#e83420' } },
    { name: 'Hyperfuse', finish: { body: '#74c8a8', fur: '#b8aca4', beard: '#6c2844', nose: '#4c4854', eye: '#6c2844', pupil: '#c8bcb4', hood: '#6c2844', arm: '#70c4a4', spot: '#c4b8ac', log: '#c0b0a4', claw: '#3c3a44', heart: '#5c3040' } },
    { name: 'Ice Cream', finish: { body: '#c8789c', fur: '#fcc81c', beard: '#8c5cb0', nose: '#ccc4b8', eye: '#dccfb8', pupil: '#8c5cb0', hood: '#8c64b4', arm: '#c47898', spot: '#d8ccc0', log: '#fccc20', claw: '#dcd4c4', heart: '#b8a8b4' } },
    { name: 'Laser', art: 'fauvlaser', finish: { body: '#26203c', fur: '#e82830', beard: '#58b4d4', nose: '#5cb4d4', eye: '#64bcdc', pupil: '#26203c', hood: '#e83428', arm: '#262850', spot: '#4ca8cc', log: '#58b4d4', claw: '#e02c34', heart: '#e82c30' } },
  ],
  // --- Lazy Factory: Vaguego: Cubism
  kcabb840c: [
    { name: 'Original', finish: { body: '#443448', line: '#f49c14', left: '#f8a820', right: '#80181c', patch: '#3084d8', socket: '#a8d8e8', muzzle: '#80bce0', knob: '#707a24', eye: '#f0d4b4', pupil: '#3c2034', nose: '#2c80d4', mouth: '#5490bc', tooth: '#647420' } },
    { name: 'Carbon', finish: { body: '#38322e', line: '#ece0b0', right: '#e83018', nose: '#e8301c', eye: '#ecdcb0', pupil: '#24201e', mouth: '#ece094', tooth: '#f0e8c0' } },
    { name: 'Hyperfuse', finish: { body: '#5c2c4a', line: '#4cb494', right: '#9890a0', nose: '#a8a0ac', eye: '#48b090', pupil: '#4c2038', mouth: '#3c1c34', tooth: '#8cd4b8' } },
    { name: 'Ice Cream', finish: { body: '#a87898', line: '#f4c820', right: '#c4b8b8', muzzle: '#b46c90', nose: '#bcb0b4', knob: '#dcd4cc', eye: '#f8c81c', pupil: '#a85c84', mouth: '#b8a88c', tooth: '#fcd43c' } },
    { name: 'Laser', finish: { body: '#282444', line: '#68bcd8', right: '#e42428', nose: '#e82c34', eye: '#6cc0dc', mouth: '#b02434', tooth: '#74c8e0' } },
  ],
  // --- Lazy Factory: Vaguego: Impressionism
  k4c890587: [
    { name: 'Original', art: 'impnight', finish: { body: '#1c4c94', petal: '#f0ecd4', core: '#fcc41c', ring: '#7cc4ec', coil: '#f0ecd4', claw: '#f4f0dc', mouth: '#10284c', tooth: '#e8e4d8', tongue: '#fcc010' } },
    { name: 'Carbon', finish: { body: '#e43420', petal: '#2c2a2c', core: '#ece4c0', mouth: '#701410', tooth: '#f0e8c8' } },
    { name: 'Hyperfuse', finish: { body: '#5cbc98', petal: '#4c3050', core: '#d4c4d0', mouth: '#1c4840', tooth: '#e8e4e4' } },
    { name: 'Ice Cream', finish: { body: '#5c3870', petal: '#b0648c', core: '#fcc820', claw: '#f0e8e8', mouth: '#2c1a34' } },
    { name: 'Laser', finish: { body: '#ec2c40', petal: '#2a2c50', core: '#60bcd4', mouth: '#7c1428' } },
  ],
  // --- Lazy Factory: Vaguego: Surrealism
  kde7a7491: [
    { name: 'Original', finish: { body: '#4068b8', wall: '#90d4f0', eye: '#ece4c4', pupil: '#8c2c3c', lock: '#f8c020', nose: '#b83430', sofa: '#6c9424', pillow: '#e84028', cat: '#f8bc1c', roll: '#f44424', claw: '#74982c', plank: '#fcc420', knob: '#a83440' } },
    { name: 'Carbon', finish: { body: '#403a38', wall: '#dc5438', eye: '#f0e8d4', pupil: '#d83828', roll: '#dc4428', plank: '#d4402c', lock: '#dc3c28' } },
    { name: 'Hyperfuse', finish: { body: '#64304c', wall: '#70ccb0', eye: '#bcb4ac', pupil: '#4c4458', pillow: '#544c60', cat: '#bcb0a4' } },
    { name: 'Ice Cream', finish: { body: '#ac94ac', wall: '#fce040', eye: '#d4d0c0', pupil: '#cc8c98', sofa: '#9c7c9c', nose: '#8c7094', pillow: '#d4a4ac', cat: '#d0ccbc', knob: '#c48494' } },
    { name: 'Laser', finish: { body: '#30385c', wall: '#ec3c48', eye: '#58bcd8', pupil: '#e03438' } },
  ],
  // --- Lazy Factory: Vaguego: Minimalism
  kf771a92: [
    { name: 'Original', finish: { body: '#2c2528', mask: '#f4f2f0', line: '#a8a2a4' } },
    { name: 'Carbon', finish: { body: '#34302f', mask: '#e4d8ac', line: '#9c8c5c', heart: '#e03c24' } },
    { name: 'Hyperfuse', finish: { body: '#642c50', mask: '#60c0ac', line: '#2c7c70', heart: '#d0b0a8' } },
    { name: 'Ice Cream', finish: { body: '#9c6080', mask: '#f8d030', line: '#b08410', heart: '#705070' } },
    { name: 'Laser', finish: { body: '#30244c', mask: '#429cd0', line: '#1c5c8c', heart: '#e02430' } },
  ],
  // --- Bro Caps: Slimebro
  kbe9af8d4: [
    { name: 'Stink Spirit', finish: { body: '#bc9c60', mouth: '#4c4a34', tooth: '#7c7c54' } },
    { name: 'Cleansed stink spirit', finish: { body: { c: ['#1c3498', '#2058b0'], mix: 'fade', axis: 'z', clear: 0.35, flake: '#6cf0e0', density: 0.14 }, mouth: '#142468' } },
  ],
  // --- Bro Caps: HAWG
  k7ce4fb4: [
    { name: 'Akio ogino', art: 'hawgslobber', finish: { body: '#e8bca4', snout: '#e8a49c', ear: '#e49c94', eye: '#f0f0ee', iris: '#3c80b4', tusk: '#e8e6dc', tongue: '#dc3850', mouth: '#8c4c44' } },
    { name: 'Evil Dead Swine', finish: { body: '#34343a', eye: '#f0202c', tusk: '#f0ece4' } },
  ],
  // --- Bro Caps: Bushi
  k32c62ead: [
    { name: 'OG Sculpt', finish: { body: '#8c8a86', shade: '#4c4a48' } },
    { name: 'Unnamed 1', finish: { body: '#c81c34', shade: '#7c1020' } },
    { name: 'Unnamed 3', finish: { body: '#f4d414', shade: '#b08808' } },
    { name: 'Unnamed 4', finish: { body: '#2444bc', shade: '#14246c' } },
    { name: 'Unnamed 7', finish: { body: '#10d860', shade: '#088038' } },
  ],
  // --- EzKeys: Yanz
  k90961c03: [
    { name: 'OG', art: 'yanzscroll', finish: { body: '#1c88e8', strap: '#ecd428', frame: '#dc2c34', hair: '#808894', face: '#f0eeec', mitt: '#e4303c' } },
    { name: 'Fiber', art: 'yanzember', finish: { body: '#f87418', strap: '#f0e4c8', frame: '#30303e', lens: '#f87820', hair: '#34343e', face: '#f4ecd8', mitt: '#fc7c1c' } },
  ],
  // --- Kapsule Lab: Blank Commissions
  kf4b845db: [
    { name: 'WASD - Green Set', art: 'commissiongreen', finish: { body: { c: '#a4b8b0', clear: 0.7 }, core: { c: ['#4c9470', '#64a884'], mix: 'marble' } } },
    { name: 'Jett Knife', art: 'commissionknife', finish: { body: { c: '#bcc0c6', clear: 0.75 }, core: { c: '#d0ccc8', clear: 0.5 } } },
    { name: 'Asher', art: 'commissiondog', finish: { body: { c: '#c6c6c4', clear: 0.75 }, core: { c: '#d2cec8', clear: 0.5 } } },
  ],

  // --- EzKeys: Yinz
  k9e854dbb: [
    { name: 'OG', finish: { body: '#2a86e4', face: '#eef0f6', band: '#e6d42a', loop: '#cc2434', nub: '#ecd838', heart: '#d42c40', dot: '#ecd838', foot: '#d42c40', swirl: '#581c30' } },
    { name: 'Fiber', finish: { body: '#fc7c1c', face: '#f6ead4', band: '#343c4c', loop: '#2c3444', nub: '#343c4c', heart: '#2c3444', dot: '#fc7c1c', foot: '#fc7c1c', swirl: '#d85c0c' } },
  ],
  // --- EzKeys: Yonz
  k9a083109: [
    { name: 'OG', finish: { body: '#2a8cec', face: '#eef0f6', fur: '#96a2b2', horn: '#b81c2c', spot: '#a01c34', nose: '#ecd444', foot: '#d02c3c' } },
    { name: 'Fiber', finish: { body: '#343c4c', rim: '#fc7c1c', face: '#f6ead4', fur: '#3a4252', horn: '#fc7c1c', spot: '#dc600c', nose: '#fc7c1c', foot: '#fc7c1c' } },
  ],
  // --- EzKeys: Yunz
  k8bb917af: [
    { name: 'OG', finish: { body: '#2a8cec', trim: '#e8d840', hair: '#7c8694', bead: '#d42434', pearl: '#ecd838', skull: '#ecd838', socket: '#d02430', face: '#eef0f6', petal: '#2a8cec', leaf: '#d42434', pip: '#ecd838', foot: '#d42c3c', sole: '#ecd050' } },
    { name: 'Fiber', finish: { body: '#fc6c1c', trim: '#f6ead4', hair: '#343c4c', bead: '#fc7c1c', pearl: '#343c4c', skull: '#f6ead4', socket: '#fc8c2c', face: '#f6ead4', petal: '#2c3444', pip: '#fc7c1c', foot: '#fc7c1c', sole: '#f49044' } },
  ],
  // --- Hunger Work Studio: Hidden HungEarl
  k42b27b8: [
    { name: 'Poor Taste, Picky Eater (1/1)', art: 'hungearlspots', finish: { body: '#aad41c', head: clear('#d8f01c', 0.35), ring: '#5cacc8', eye: '#f6f4ee', pupil: '#f0501c', lid: '#f04c1c', stache: '#f4a814', tooth: '#fbf8f0', bow: '#d83018', button: '#e88c1c', hand: '#c49cdc', stud: '#5cacc4' } },
    { name: 'Poor Taste, Picky Eater (Inner view, 1/1)', art: 'hungearlspots', finish: { body: '#aad41c', head: clear('#d8f01c', 0.35), ring: '#5cacc8', eye: '#f6f4ee', pupil: '#f0501c', lid: '#f04c1c', stache: '#f4a814', tooth: '#fbf8f0', bow: '#d83018', button: '#e88c1c', hand: '#c49cdc', stud: '#5cacc4' } },
    { name: 'Poor Taste, Picky Eater (Outer view, 1/1)', art: 'hungearlspots', finish: { body: '#aad41c', head: clear('#d8f01c', 0.35), ring: '#5cacc8', eye: '#f6f4ee', pupil: '#f0501c', lid: '#f04c1c', stache: '#f4a814', tooth: '#fbf8f0', bow: '#d83018', button: '#e88c1c', hand: '#c49cdc', stud: '#5cacc4' } },
  ],
  // --- Hunger Work Studio: Earl Esc: Through The Looking Glass
  k909c9934: [
    { name: 'Hoppy New Yearl', finish: { body: { c: '#1c3c94', flake: '#4c9cf0', density: 0.12 }, face: '#ecdcd4', ear: '#f0e4dc', brow: '#f0b8bc', glass: '#c8a890', ring: flaked('#b46414', '#f0b43c'), nose: '#f48ca4', tooth: '#dcdce4', shirt: flaked('#b8bcc8', '#f0f0f8', 0.07), bow: flaked('#c08c1c', '#f4d048'), button: '#d07424', hand: '#ffffff' } },
  ],
  // --- Hunger Work Studio: Otter-Sans
  k3ca88762: [
    { name: 'WIP', finish: { body: '#b4bcb8', nose: '#bcc4c4', eye: '#bcc4c0', hole: '#6c7472', pad: '#c0c8c4' } },
  ],
  // --- Hunger Work Studio: Blank Faced Gang
  ke49ccfb7: [
    { name: 'Poor Taste, Picky Eater', art: 'blankgang', finish: { body: clear('#b8e81c', 0.4) } },
  ],
  // --- KB Keycraft: Dude
  k9b980a5d: [
    { name: 'Not Santa', art: 'dudestripes', finish: { body: '#eef2f4', nose: '#e8cc94', hat: '#c42c1c' } },
    { name: 'Blue Void', finish: { body: { c: ['#34589c', '#34589c', '#1f2838'], mix: 'marble', scale: 1.6 }, nose: '#8cc0f0', hat: { c: ['#2c4c80', '#1c222e'], mix: 'marble', scale: 0.6 }, brim: { c: ['#222a3a', '#38609c'], mix: 'marble', scale: 1.4 }, fringe: '#30548c' } },
  ],
  // --- KB Keycraft: Singleshots (SS)
  k7aeddf34: [
    { name: 'Light Pink/Hot Pink Hootie/Xelena', finish: { body: '#f49cb4', line: '#d86c8c' } },
    { name: 'Be You Hootie', finish: { body: '#c42c24', line: '#8c1c18' } },
  ],
  // --- KB Keycraft: The Struggle
  ke180cd52: [
    { name: 'Worst Friend', finish: { body: '#84c41c', skin: '#5cbccc', tuft: '#a854a8', eye: '#f6f8fc', iris: '#2464e4', pupil: '#1a1a24' } },
  ],

  // --- KB Keycraft: Hootie BDay One-Offs
  k2fa43d19: [
    { name: 'BDay One-Offs', art: 'hootiebday', finish: { body: '#c83c6c', eye: '#fcfbf4', pupil: { c: '#262a34', matte: true } } },
  ],
  // --- KiyoKaps: Kiyo
  k75a2e573: [
    { name: 'Cake (anniversary)', art: 'kiyocake', finish: { body: { c: '#ecebf0', clear: 0.25, flake: '#b8c8dc', density: 0.05 }, ink: { c: '#b8944c', matte: true, flake: '#f0dc98', density: 0.2 } } },
    { name: 'Bundle (delibird)', art: 'kiyobundle', finish: { body: { c: '#c42430', clear: 0.2, flake: '#f4b860', density: 0.14 }, ink: { c: '#d8dcdc', matte: true, flake: '#f4f8f4', density: 0.15 } } },
  ],
  // --- KiyoKaps: Oni
  k92d3b1f4: [
    { name: 'OG', finish: { body: '#fcfaf4', eye: { c: '#232227', matte: true }, mouth: '#f2a8a4', cheek: '#f6d4cc', band: '#e83424', cuff: '#26252a', bell: metal('#d8a83c'), tassel: '#e8301c', flower: '#e42c20', heart: '#f6f4f0' } },
    { name: 'Oni', finish: { body: '#a8ccec', eye: '#2c2a74', mouth: '#ec5c84', cheek: '#f0648c', horn: '#f2e8e2', band: '#ec5478', other: '#e8406c', cuff: '#24222c', bell: '#ec5c74', tassel: '#f0e8e2', flower: '#26262c', heart: '#b8d4ec' } },
  ],
  // --- KiyoKaps: Dodo
  kd620e58b: [
    { name: 'OG', finish: { body: '#aae4da', hood: '#26242a', trim: '#e8901c', horn: '#c8bcb4', lip: '#f08a1c', tooth: '#f0e6e0', ring: '#1e1c20', eye: '#f4ece6', gem: '#2c9c8c' } },
  ],
  // --- KiyoKaps: Zak
  ke1a8ad8c: [
    { name: 'OG', finish: { body: { c: '#b08c78', matte: true }, rock: { c: '#8e806a', matte: true }, rune: '#e0b01c', crack: { c: '#5c443a', matte: true } } },
  ],
  // --- Unbranded.caps: Vector
  ka2a92507: [
    { name: 'Prism', finish: { body: '#bc4c34', cheek: '#94849a', left: '#d0608c', slab: '#a8c2c2', nose: '#6c3cac', mouth: '#a4ac5c', lip: '#c8cc80' } },
    { name: 'Abstract', art: 'vectorsplash', finish: { body: { c: '#38383c', matte: true }, slab: '#dc6c40', mouth: '#dc6438', lip: '#f08c5c' } },
  ],
  // --- Unbranded.caps: Cutie
  k3ff77aed: [
    { name: 'Au', finish: { body: { c: '#a4904c', flake: '#dcc070', density: 0.2, matte: true }, hole: '#2a2726' } },
  ],
  // --- Unbranded.caps: Nezukey
  ke6ea76e6: [
    { name: 'Encore', finish: { body: '#8474d4', hair: fade('y', '#5c8cdc', '#48a4dc', '#3cb8d8'), eye: '#38a4dc', pupil: { c: '#17161c', matte: true }, gag: { c: '#26252c', matte: true }, bow: '#6c84d8' } },
  ],
  // --- Unbranded.caps: Patches
  k624b3206: [
    { name: 'Mono', finish: { body: '#e4e6e2', ground: '#2c2d30', pore: '#c8cac6', comb: '#8e908e', scrap: '#94979a', skin: '#ecede9' } },
  ],

  // --- alheckz: ASS v2
  kc7112431: [
    { name: 'Beige Emergence', finish: { body: '#b0a58e', eye: '#1f1b19', mouth: '#24201c', tooth: '#d2c6b2', fang: '#e4dcd2' } },
  ],
  // --- alheckz: Chubb
  k70591a07: [
    { name: 'Beige Emergence', finish: { body: '#b3a490', crease: '#4e423a' } },
  ],
  // --- alheckz: Hyottokey
  k4b0f2c80: [
    { name: 'Breakin’ Wind', finish: { body: '#4ccfc9', band: flaked('#4a1f72', '#f0dcff', 0.12), base: '#f45cb0', eye: flaked('#2440a8', '#9cc4ff', 0.2), pupil: '#f6fbff', brow: '#dd9540', hole: '#2f7fc8' } },
  ],
  // --- alheckz: ASS
  k654d5ecb: [
    { name: 'Breakin’ Wind', art: 'assdrips', finish: { body: flaked('#33268a', '#d8ccff', 0.08), face: '#fb5cb4', jaw: '#48c8c0', eye: flaked('#dc8a20', '#ffd870', 0.3), mouth: flaked('#1f34a0', '#a8c8ff', 0.15), tooth: '#f6f6f8' } },
    { name: 'Beach Bum', finish: { body: fade('z', '#e8306e', '#f4dcd8', '#f2d2d0', '#f48eae'), face: '#f0b4b8', jaw: '#ecc4c4', eye: flaked('#e4f0c4', '#a8f0f0', 0.25), mouth: '#4cbca8', tooth: '#dcecd4' } },
  ],
  // --- BasilKeys: Beartie
  k83fafd26: [
    { name: 'Beartie', finish: { body: '#a86038', inner: '#ecb8d4', cord: '#ecc490', face: '#bc7c4c', eye: '#17151a', beak: '#f49c14', cheek: '#e6b0d8', wing: '#824a34' } },
  ],
  // --- BasilKeys: Boar Steed
  k22b704fb: [
    { name: 'OG', finish: { body: '#ea9898', inner: '#a8606a', snout: '#f4b0ac', nostril: '#9c5860', eye: '#17151a', shade: '#a86a72', tusk: '#f6f3f4', hen: '#84401f', comb: '#e0282c', beak: '#f0b41c' } },
  ],
  // --- BasilKeys: Pumpkin
  k9f3c6a15: [
    { name: 'Pumpkagert', finish: { body: '#ff8a24', vine: '#66c236', face: '#a85428', eye: '#17151a', beak: '#f8c418', comb: '#e4282a', leaf: '#62bc38', wing: '#a04c28' } },
  ],
  // --- BasilKeys: Whale Gertie
  ke6220f8: [
    { name: 'Whale', finish: { body: '#1f78d4', belly: '#f4f2f8', comb: '#1c4494', beak: '#7cc8f0', eye: '#17151a', wing: '#1b56a8' } },
  ],
  // --- Kit Ann Caps: Appa
  ka9d829ed: [
    { name: 'V1', finish: { body: '#f6f0ea', hair: '#fffaf4', arrow: '#b8a094', horn: '#3a3c44', muzzle: '#c0a698', nose: '#33353a', eye: '#5c4e48' } },
  ],
  // --- Kit Ann Caps: Fluffington
  k5e5ccc93: [
    { name: 'instaComfy', finish: { body: '#f0eef0', bear: '#f8ea84', inner: '#f8a894', blanket: '#86b0ea', ink: '#26241f', blush: '#5c5a44' } },
  ],
  // --- Kit Ann Caps: Kyos
  kf7578dd0: [
    { name: 'Space Prince', finish: { body: '#b49cec', tip: '#8ce4d8', inner: '#e08cae', skin: '#fbe6d4', white: '#fbf8f6', iris: '#2c3ca4', right: '#a0207c', lash: '#33262a', mouth: '#e07c94', collar: '#3a2c2c', ruff: '#f0ece8' } },
  ],
  // --- Jelly Key: Chess series: Crusader's Gambit
  ke4875840: [
    { name: 'Good Pawn', finish: { body: metal('#a8a6a6'), visor: metal('#b8b6b4'), glow: '#e02020', cloth: '#1c9cc4', scarf: '#f03028', glove: '#b85c30', gem: '#2458c8', hair: '#5c5a62' } },
    { name: 'Good Rook', finish: { body: '#84868e', visor: metal('#d08048'), glow: '#dc1c20', cloth: '#1c6cb0', scarf: '#e42420', glove: metal('#c07440'), gem: '#2450d0', hair: '#84868e' } },
    { name: 'Good King', finish: { body: '#24545c', visor: metal('#cc8840'), glow: '#e42028', cloth: '#1fa89c', scarf: '#dc2822', glove: metal('#b4b2b4'), gem: '#2470d8', hair: '#a6b4be' } },
  ],
  // --- Jelly Key: The Patisserie Tales
  kc866d631: [
    { name: 'Golden Custard', finish: { body: fade('z', '#fff6cc', '#ffeeb4', '#ffd888'), glaze: '#e04c14', case: metal('#c8c8cc'), dark: '#6a2810' } },
    { name: 'Strawberry Cream', finish: { body: '#fbf8f6', glaze: '#fa2420', case: '#fadca4', fruit: '#f03028', leaf: '#1c7038', seed: '#f8b450', puff: '#f07c3c', custard: '#f8ecb4', dark: '#6c2018' } },
    { name: 'Sunnyside-up', finish: { body: { c: ['#a84c1c', '#d88838', '#c0662a'], mix: 'marble' }, glaze: '#fbb41c', cream: '#fcfaf6', case: '#f8dfae', yolk: '#fca41c', custard: '#f4c890' } },
  ],

  // --- Kit Ann Caps: Monster Manual
  kcc15d458: [
    { name: 'Halloween', finish: { body: { c: '#8f8d9e', matte: true }, cover: marble('#b84a86', '#a03c74', '#c4629a'), pit: '#86163a', eye: flaked('#2b2734', '#8a90b0', 0.12), page: { c: '#75687a', matte: true }, clasp: '#5e5b6a', gap: '#1c1a20' } },
  ],
  // --- Level caps: Good Boy
  k7dc56d53: [
    { name: 'Bluey', finish: { body: '#52c0e8', eye: '#1b1b20', shine: '#eceff0', ear: '#1b1b20', nose: '#3c5a68' } },
  ],
  // --- Level caps: Keymon
  k4316e783: [
    { name: 'Unnamed 1', finish: { body: marble('#4a4258', '#3c3648', '#55606a'), brow: '#7cc878', eye: '#78c47c', pupil: '#63ac6c', nose: fade('z', '#4a4258', '#a898ae', '#b4a6b8'), ear: '#86cc80', cheek: marble('#4a5c5a', '#40405a'), tear: '#a8a890', low: marble('#46564e', '#38403f', '#5a7460'), lump: marble('#3e384c', '#6a6274'), spot: '#62ae72', lip: '#d6cfb4' } },
    { name: 'Unnamed 2', art: 'keymontip', finish: { body: flaked('#a9acac', '#e4e8e6', 0.16), brow: flaked('#a9acac', '#e4e8e6', 0.16), eye: flaked('#a9acac', '#e4e8e6', 0.16), pupil: '#e0648e', ear: '#e0688f', tear: '#e27c9c', spot: '#e0648e', lip: '#a6d4bc' } },
    { name: 'Unnamed 4', finish: { body: '#dccfa0', eye: '#dccfa0', pupil: '#2a3870', nose: '#e0cb8c', ear: '#2c3a7c', brow: '#dccfa0', tear: '#dccfa0', low: '#e8b41c', lump: '#2a2826', spot: '#2c448c', lip: '#26242a' } },
    { name: 'Purple Dank', finish: { body: clear(['#9a72d4', '#8860c8', '#a884dc'], 0.45), pupil: '#3c1240', spot: '#3c1240', nose: clear('#b478e4', 0.5) } },
    { name: 'Unnamed 5', art: 'keymonteal', finish: { body: '#ece8dc' } },
  ],
  // --- Level caps: Sadge
  ka152e383: [
    { name: 'Unnamed 1', finish: { body: '#26262a', face: '#dfe2e2', eye: '#a01428', mouth: '#8f9196', chest: { c: '#1f1f23', matte: true }, side: '#303034' } },
    { name: 'Unnamed 2', finish: { body: '#8fa6cc', face: '#2a3654', eye: '#e6e430', mouth: '#10141f', chest: '#8aa0c6', side: '#7f97c0' } },
    { name: 'Checkmate', art: 'sadgecheck', finish: { body: '#c4b6a2', face: '#c4b6a2' } },
    { name: 'Eden', art: 'sadgestar', finish: { body: '#1f9440', face: '#2c9a44', eye: '#b81c30', mouth: '#12462a', chest: '#6a7a58', side: '#44683e' } },
  ],
  // --- Level caps: Victory
  k1fd41576: [
    { name: 'Chronological', finish: { body: { c: ['#dcd8dc', '#d9bcd6', '#cf7cc6'], mix: 'fade', axis: 'x', clear: 0.5 }, edge: clear('#e6dcea', 0.6), halo: clear('#ccd67c', 0.5), wheel: '#6c6236', long: '#1e1d1c', short: '#b02a26' } },
    { name: 'Unnamed 1', finish: { body: clear('#d8d6d0', 0.5), edge: clear('#ecebea', 0.6), hand: flaked('#4f9464', '#d8ecc0', 0.45), light: flaked('#64a878', '#e8f2d0', 0.5), shade: flaked('#386e4a', '#d08050', 0.3) } },
    { name: 'Unnamed 2', finish: { body: clear('#d6d4de', 0.5), edge: clear('#ecebf4', 0.6), hand: clear('#c0aede', 0.4), light: clear('#d8ccee', 0.4), shade: clear('#a08cc8', 0.4) } },
    { name: 'Unnamed 3', finish: { body: clear('#d8d8e0', 0.5), edge: clear('#ecebf4', 0.6), halo: clear('#c8d858', 0.5), hand: '#a01cd0', light: '#b838e4', shade: '#74109c' } },
  ],
  // --- Zorbcaps: Mr. Frost
  k63ab579f: [
    { name: 'Unnamed 1', finish: { body: '#f5edcf', hat: { c: '#54535a', matte: true }, eye: '#1a191c', nose: '#f6a66c', mouth: '#c4b68c', tooth: '#eae4cc' } },
  ],
  // --- Zorbcaps: SantaSkull
  k4b04675c: [
    { name: 'Unnamed 1', finish: { body: '#e0a088', hat: '#eda27c', band: { c: '#efece6', matte: true }, skull: { c: ['#a8915c', '#947c4a'], mix: 'marble', matte: true }, hole: '#38280f', tooth: { c: '#a08a5c', matte: true } } },
  ],
  // --- Zorbcaps: Gart
  k31aceda4: [
    { name: 'Unnamed 1', finish: { body: { c: '#6c6b64', matte: true }, eye: '#bfe07c', fang: '#d2e4a4', crease: '#3a3930' } },
  ],
  // --- Zorbcaps: Toaster
  k3652334b: [
    { name: 'Unnamed 1', art: 'toasterwords', finish: { body: { c: '#7893ae', matte: true }, wood: { c: ['#d2ac8c', '#bc9676'], mix: 'marble', scale: 3, matte: true }, sign: { c: '#90aeca', matte: true }, tape: { c: '#86a6c2', matte: true }, eye: '#c08458', dark: '#2c3a4a', toast: { c: '#84a4c4', matte: true } } },
  ],
  // --- ARKEYS: 00.Signature Series
  k61b45023: [
    { name: 'ST-02 Metal Iron Cold Cast', finish: { body: '#66656c', base: '#505056', eye: '#403f45', mouth: '#36353a', filter: '#36353a' } },
    { name: 'ST-04 Pioneer', finish: { body: marble('#d4bd9c', '#bfa582', '#a58a68'), base: clear('#3a3c42', 0.2), eye: '#17151a', band: '#86694c', tube: clear('#44464c', 0.25), mouth: '#17151a', scroll: '#43260f' } },
    { name: 'R4-GAL Metal Cast', finish: { body: '#70686c' } },
    { name: 'R1-GAL Metal Cast', finish: { body: '#5e5d66' } },
  ],
};
