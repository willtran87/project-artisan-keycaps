// Colorways matched by eye to archive photos, for the sculpts in models66.js and
// models67.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED34 = {
  // --- Clackeys: Igloo
  k6502b9f8: [
    { name: 'Iceberg', finish: { body: clear('#4cb4c4', 0.35), seam: clear('#1f7c90', 0.3), arch: clear('#5cc0ce', 0.35) } },
  ],
  // --- DustyCaps: Kleen
  kabd9979: [
    { name: 'OG', finish: { body: { c: ['#d8ccc4', '#bca89c', '#e0d8d0'], mix: 'marble', clear: 0.6 }, lattice: clear('#f0eae4', 0.5), pump: '#4cc890', slot: '#2c9c68' } },
  ],
  // --- DustyCaps: Vidzu
  ke3ee973d: [
    { name: 'OG', finish: { body: '#d4941a', skull: '#e0a226', hollow: '#5c3408', tooth: '#ecb644', eye: '#8c5c12' } },
  ],
  // --- Inkblot Caps: Hat Jack
  k86d2ba60: [
    { name: 'OG', finish: { body: '#8a898c', brow: '#1b1a1e' } },
  ],
  // --- Inkblot Caps: Piñata
  kfcd8e8a5: [
    { name: 'OG', finish: { body: { c: '#f4b02c', matte: true }, pink: { c: '#f45cb0', matte: true }, teal: { c: '#3e9cb0', matte: true }, purple: { c: '#4c2a7c', matte: true } } },
  ],
  // --- jankycaps: Terrazzo
  k283104ce: [
    { name: 'Copper', finish: { body: { c: '#5c5050', matte: true }, chip: { c: '#e4e6e2', matte: true } } },
  ],
  // --- jankycaps: Wisdom
  k248d5f39: [
    { name: 'Wisdom', finish: { body: '#e09c8a', tooth: '#f2f1ee' } },
  ],
  // --- Just Another Keymaker: Gramps
  k5b9dc2fa: [
    { name: 'Unnamed 8', finish: { body: { c: '#f4d83c', matte: true } } },
    { name: 'Unnamed 3', finish: { body: { c: '#1c5a62', matte: true } } },
    { name: 'Unnamed 2', finish: { body: { c: '#4c2470', matte: true } } },
    { name: 'Unnamed 5', finish: { body: { c: '#d81c34', matte: true } } },
    { name: 'Unnamed 1', finish: { body: { c: '#f0ece4', matte: true } } },
  ],
  // --- Just Another Keymaker: Oddities
  ke713686e: [
    { name: 'Unnamed 2', finish: { body: '#ece6da', upper: '#ec1c34', button: '#1a181c' } },
    { name: 'Unnamed 3', finish: { body: { c: '#b89c98', matte: true }, crease: '#7c6260' } },
    { name: 'Derpy', finish: { body: { c: '#f0b890', matte: true }, crease: '#b87458' } },
    { name: 'Unnamed 4', finish: { body: '#348890', crease: '#144850' } },
    { name: 'Pokeball', finish: { body: '#eeead8' } },
  ],
  // --- Key Capital: Jester/Salem v1
  kd9a6f018: [
    { name: 'Jester', art: 'jesterblood', finish: { body: { c: ['#a4181c', '#22100f', '#b82022', '#841416'], mix: 'marble', scale: 1.5 }, skull: '#eed8d0', hood: '#d81c1c', bell: { c: '#5c3620', flake: '#b07840', density: 0.2 }, iris: '#8478c0', glass: '#dccac4' } },
  ],
  // --- D.Slime: Tailed Beasts’re serials
  kc681af5e: [
    { name: 'Yonbi Son Gokū', finish: { body: { c: '#ff6844', matte: true }, mark: '#1c2436', face: '#f8e6d0', horn: '#fcf2a0', eye: { c: '#b0124c', flake: '#e8508c', density: 0.2 }, claw: '#d8e078' } },
    { name: 'Nanabi no Chomei', finish: { body: { c: '#1c6488', matte: true }, horn: '#f8902c', claw: '#fcdc78', eye: { c: '#fff8e4', glow: '#ffd9a0' } } },
    { name: 'Ichibi Shukaku', finish: { body: clear('#d8ac3c', 0.4), mark: '#33200f', face: clear('#e4c878', 0.4), eye: '#e8c428' } },
    { name: 'Rokubi no Saiken', finish: { body: { c: ['#8cd8c4', '#c4ece4', '#f2f6fa', '#f6f8fc'], mix: 'fade', axis: 'z', clear: 0.25 }, eye: '#2c8c54' } },
    { name: 'Nibi Matatabi', finish: { body: { c: ['#3c94e4', '#78c8f0', '#2f78dc'], mix: 'marble', scale: 1.4 }, face: '#2c84dc', horn: '#5478ec', eye: { c: '#9cf03c', glow: '#a4ff4c' }, nose: '#f0a4a4' } },
  ],
  // --- Jelly Key: The year of snake
  k71fd6754: [
    { name: 'Jade - Fortune Snake', finish: { body: '#e0343c', belly: '#fbeae0', eye: '#70787a', cloth: '#1cb07c', cord: '#f0a838', page: '#f6f0d8', flower: '#f0a838', bud: '#c4ccc8', leaf: '#149464' } },
    { name: 'Ruby - Blossom Snake', finish: { body: '#ece4e2', belly: '#f8dcd4', tongue: '#e8606c', cloth: '#d4141f', cord: '#d0903c', flower: '#7464d0', bud: '#ec88cc', leaf: '#169088' } },
    { name: 'Azure - Wise Snake', finish: { body: '#4ccaba', belly: '#7cdccc', cloth: '#28acd0', cord: '#c4c8cc', page: '#f0ece4', book: '#f07420', tome: '#5444a4', leaf: '#1c6cc0' } },
    { name: 'Amethyst - Blossom Snake', art: 'yearsnakepetals', finish: { body: '#ec6c20', belly: '#f49a4c', tongue: '#d83828', cloth: '#8a2ca4', cord: '#d8782c', flower: '#b4182c', bud: '#7c3cb0', leaf: '#1c9c6c' } },
    { name: 'Ruby - Wise Snake', finish: { body: '#ece2e0', belly: '#f6e2da', cloth: '#dc222c', cord: '#f08024', page: '#f4ecd4', book: '#148068', tome: '#5c44b0', leaf: '#f0a424' } },
  ],

  // --- Key Capital: Warden
  kd899ef69: [
    { name: 'Copper', finish: { body: metal('#4a3b32'), hat: metal('#524238'), face: metal('#8a6f5c'), beard: metal('#5c4a3f'), patina: '#66a5a6' } },
  ],
  // --- Keyzen: Kain
  k1a41ce2: [
    { name: 'OG', finish: { body: '#ececee', shirt: '#26262a', skin: '#fbece2', hair: '#3cb0c4', iris: '#128f96', mouth: '#c98f84', cuff: metal('#868d9c') } },
  ],
  // --- Keyzen: Mushy
  ka20eb515: [
    { name: 'OG', finish: { body: '#4a4f5c', hat: '#ef8f24', spot: '#e6ee8e', skin: '#ffe4cc', cheek: '#f3a6c6', mouth: '#e2a07e' } },
  ],
  // --- meof: Bun Manchi
  kf7688158: [
    { name: 'Nervous Snowbeast', finish: { body: { c: ['#e2f4f8', '#c4ecf4'], mix: 'fade', axis: 'z', clear: 0.25 }, pane: { c: ['#1fa9c2', '#4fcbdc'], mix: 'marble', clear: 0.35, flake: '#d8fbff', density: 0.1 }, mask: '#f4f5f8', ink: { c: '#17181c', matte: true }, horn: clear('#e8f6fa', 0.4), limb: '#8fdcf0' } },
  ],
  // --- meof: Miss Pepper
  k8fb907f0: [
    { name: 'Encore', art: 'pepperspots', finish: { body: '#3b3e4a', rim: '#f6f4f6', face: '#fbb0b4', pupil: '#17171c', hair: '#76cbe6', lip: '#ee3a2c', paw: '#c3aeea' } },
  ],
  // --- Navacaps: Blanks
  k53eeca8e: [
    { name: 'Slimer', art: 'slimersplit', finish: { body: { c: ['#d2eeea', '#b4dfe0'], mix: 'marble', clear: 0.25 }, base: '#22262e' } },
  ],
  // --- Navacaps: Da Mr. Seal
  k6c640491: [
    { name: 'Unnamed 1', finish: { body: clear('#8fae9c', 0.4), frame: '#f7dfcf', lens: '#f3d6c5' } },
    { name: 'Unnamed 2', finish: { body: clear('#b9b3ba', 0.45), frame: '#f3f1f8', lens: clear('#a9a3ac', 0.5) } },
    { name: 'Unnamed 3', finish: { body: clear('#93b2d2', 0.4), frame: '#f4f3f6', lens: '#1d222c', nose: '#1a1c22' } },
    { name: 'Unnamed 4', finish: { body: { c: ['#585c78', '#5a4a6c'], mix: 'marble' }, frame: '#1f1d26', lens: '#2c2236', nose: '#201e28' } },
    { name: 'Unnamed 5', finish: { body: '#272931', frame: '#141418', lens: '#d8161c', nose: '#17171b' } },
  ],
  // --- Ritual Master: Protoplasmoid v2
  k3c737999: [
    { name: 'Prototype', finish: { body: clear('#cfc27a', 0.5), goo: clear('#6e2a78', 0.3), skull: '#8fdcb2', eye: '#ece6d6', nose: '#3f9a72', socket: '#5fae88', tooth: '#efe6cc' } },
    { name: 'Laser', finish: { body: { c: ['#d8b944', '#c86a2a', '#b03a24'], mix: 'marble', clear: 0.45, flake: '#7df0a0', density: 0.12 }, goo: { c: ['#c04a26', '#a8322a'], mix: 'marble', clear: 0.4, flake: '#7df0a0', density: 0.1 }, tongue: clear('#d8203c', 0.3), skull: '#30285e', eye: '#e0203c', nose: '#17122e', socket: '#1c1638' } },
  ],
  // --- Ritual Master: Blob Protoplasmoid
  kc97ed539: [
    { name: 'Prototype', finish: { body: clear('#a07ab0', 0.5), dome: { c: ['#195c53', '#226a5e', '#174e52'], mix: 'marble', clear: 0.35 }, eye: clear('#56203a', 0.3) } },
  ],
  // --- Rubrehose: BBC
  k98f39f5b: [
    { name: 'Deadbeats (MX, Topre, Alps)', finish: { body: '#a9a6a4', ear: '#bdbab8', mask: '#a8aaae', pupil: '#17181d', muzzle: '#eef2f5', nose: '#26232b', fang: '#f7f5ec', jaw: '#aba6a2' } },
  ],
  // --- Rubrehose: Squirt Squad
  kced8d021: [
    { name: 'Unnamed 1', finish: { body: '#84ead8', bow: { c: ['#2c2858', '#3c3478'], mix: 'marble', flake: '#cfc8ff', density: 0.18 }, knot: metal('#a08478'), string: '#a89a7c', snout: '#c4fbf0', lash: '#1f3436', tusk: '#f6f8f4', inner: '#3fae9e' } },
  ],

  // --- Suited Up Keycaps: Blanks
  k649d78c3: [
    { name: 'AWOL', art: 'awolcamo', finish: { body: '#a3ad35' } },
  ],
  // --- Suited Up Keycaps: Feelsbadkey
  k983f29d9: [
    { name: 'Morose', finish: { body: '#43a35c', lip: '#d8203e', eye: '#f1f3ee', pupil: '#17161a' } },
    { name: 'Unnamed 1', finish: { body: metal('#e0901c', '#f0b040', 0.08) } },
  ],
  // --- Unknown Keycaps: ded.Agent
  k4e5dc07d: [
    { name: 'Begie2', finish: { body: '#b9b6a2', hat: '#bebaa6', glass: '#cdc9b6', eye: '#e6e5ee', brain: '#ff5fb2', bone: '#f4f3f5', gum: '#ff4fa6', chin: '#eadcc0' } },
  ],
  // --- Unknown Keycaps: ded.Poser
  kc455f59c: [
    { name: 'Begie2', finish: { body: '#b9b6a2', brim: '#bebaa6', glass: '#cdc9b6', eye: '#e6e5ee', brain: '#ff5fb2', bone: '#f4f3f5', gum: '#ff4fa6', chin: '#eadcc0' } },
  ],
  // --- Booper-Omniclectic: Jeans
  k98f65e8d: [
    { name: 'Jeans', art: 'jeanssplash', finish: { body: '#3c5066', band: '#4c647a', loop: '#566e84', button: metal('#b8704c'), stitch: '#141e2c' } },
  ],
  // --- Booper-Omniclectic: CAPZ / Lil Bandit
  k5380ffcf: [
    { name: 'NYC 2023', art: 'banditnyc', finish: { body: '#2a282d', hat: '#26242a', mask: '#23408f', eye: flaked('#7a6e72', '#e8d8c8', 0.4), brow: '#2a282d' } },
    { name: 'Unnamed 13', finish: { body: '#302f33', hat: '#38352f', brim: '#2c2d31', mask: '#1f55c4', eye: '#e4eaf4', brow: '#302f33' } },
    { name: 'Unnamed 12', art: 'banditsplat', finish: { body: '#dca888', hat: '#c09880', brim: '#ec2a2c', eye: '#f0d4c2' } },
    { name: 'Unnamed 2', art: 'banditone', finish: { body: '#8c3682', hat: '#5a3468', brim: '#923e84', eye: flaked('#1f9aa4', '#c8e08c', 0.2) } },
    { name: 'Unnamed 3', art: 'banditone', finish: { body: '#54d650', hat: '#30cc6c', brim: '#94e83c', button: '#48dc74', eye: '#2c9a54' } },
  ],
  // --- Craftkey: Weather Symphony
  k1a529a98: [
    { name: 'Sunny Bliss', finish: { body: '#3c8fd8', swirl: '#8cc8ec', pale: '#d6ebf4', gold: '#fcc02c', cloud: '#f6f2f4', ink: '#5a3418', cheek: '#f48cc0' } },
    { name: 'Moonlit Serenade', finish: { body: '#1e2348', swirl: '#4a9ade', pale: '#a8cce8', gold: '#f8b828', cloud: '#cfd8ec', ink: '#2c2018', cheek: '#f08cb4' } },
    { name: 'Stormy Pulse', finish: { body: '#1c1a24', swirl: '#58aee4', pale: '#3c84c8', gold: '#f4b02c', cloud: '#4a4754', ink: '#0c0b10', cheek: '#f48c9c' } },
    { name: 'Prism Iris', art: 'weatherbow', finish: { body: '#1f2844', swirl: '#4a9cdc', pale: '#a4dcf0', gold: '#f8b82c', cloud: '#f2f0f2', ink: '#1c1a20', cheek: '#f49cac' } },
  ],
  // --- Crystal Pieces: Mecha Dra
  k5f26d4a5: [
    { name: 'Frankis', art: 'mechathorns', finish: { body: '#6cb8e4', jaw: '#d8b888', visor: { c: '#1c1a30', flake: '#a078e8', density: 0.16 }, nose: metal('#a4a4ac'), stripe: '#f0f0f2', disc: '#2470cc', horn: '#4c98e0', claw: '#f4f2f2', plate: '#982428', arm: '#4ca0e0', leg: '#8c8c98', frame: '#ecc424', line: '#181820', hand: '#dc3c78' } },
    { name: 'Chemtech', finish: { body: '#b8202c', jaw: '#1f3422', visor: clear('#2cc890', 0.25), nose: metal('#6c3c98'), stripe: '#b868dc', disc: '#e0702c', horn: '#c040c4', claw: '#f2e4f2', plate: '#4cd8a8', arm: '#d8502c', leg: '#a82430', frame: '#e0882c', line: '#17151a' } },
  ],
  // --- Destroyer Caps: Gnarl
  k97a935d1: [
    { name: 'Sculpt', finish: { body: '#cf9c5a', eye: '#cd9850', tooth: '#f4eccc', maw: '#a87440' } },
    { name: 'Baugaboo Flu', art: 'gnarlflu', finish: { body: '#eadb40', eye: '#6c4666', tooth: '#6aa2b4', maw: '#54405c' } },
  ],
  // --- KrakenKap: Khan
  kd187f48e: [
    { name: 'BloodMoon', art: 'khanbars', finish: { body: '#35333a', skull: '#f4b42c', horn: '#f4503a', eye: '#f45c30', mouth: '#f4642c', rim: '#f2b030', block: '#f2b030', ring: '#f4b030', cloth: '#b8242a', tusk: '#f2b030', fringe: '#e44c30' } },
    { name: 'Camping', art: 'khandrops', finish: { body: '#84404f', skull: '#f3f2ee', horn: '#f4f2ee', eye: '#84e42c', mouth: '#d42830', rim: '#201e22', block: '#f0882c', ring: '#f0842c', cloth: '#1f5c34', tusk: '#eee6cc', fringe: { c: ['#f4a838', '#f6e0a0'], mix: 'spots' } } },
  ],

  // --- MUBAI: Fluid Terminator
  kae68874a: [
    { name: 'Red', finish: { body: '#c01c20', mask: '#e4e4e6', steel: metal('#8c8e94'), pupil: '#e82420', hollow: { c: '#141317', matte: true }, word: '#e0dede' } },
    { name: 'Blue', finish: { body: '#3a20b4', mask: '#e4e4e6', steel: metal('#8c8e94'), pupil: '#4c30e0', hollow: { c: '#141317', matte: true }, word: '#e0dede' } },
  ],
  // --- Namong: Hyeonmoo
  kd4fa611d: [
    { name: 'Origami', finish: { body: { c: '#484c55', matte: true }, horn: '#f2e8c4', nostril: '#17181b' } },
    { name: 'Silver', finish: { body: metal('#a8a294'), horn: metal('#c4bfb0'), nostril: '#3c382f' } },
  ],
  // --- Ochre + Moss: Goob (Special Colorways)
  k24396821: [
    { name: 'Baby Blues (Mints for Health Charity Auction)', art: 'goobspecspots', finish: { body: '#a4d8f4', horn: { c: '#dce4ec', clear: 0.3, flake: '#ffffff', density: 0.4 }, eye: flaked('#2450b8', '#5c8cf0', 0.15), rim: '#f0f6fa', cheek: '#f0bcd8', belly: '#eef6fa', nostril: '#4c94cc' } },
    { name: 'Julie (SA Fledgling, Blind Auction)', art: 'goobspechearts', finish: { body: '#f04c60', horn: '#e4d0c8', eye: '#2c2440', rim: '#f8c4c0', belly: '#f4c0bc', nostril: '#a4283c' } },
  ],
  // --- okeydokey studio: rekt
  ke7e0e729: [
    { name: 'Birthday Cake (OG)', finish: { body: fade('x', '#b8e6ea', '#b4e2ea', '#c4a8e8', '#bc94e4'), inner: fade('z', '#bcdcf0', '#c8d0f0', '#c4a4e8'), pane: { c: '#dcd8f4', clear: 0.2 }, petal: '#bc94e0', eye: '#26262c', beak: '#f4b890', cheek: '#f8dcd8' } },
    { name: 'Dragonfruit', art: 'rektdragonfruit', finish: { body: '#f4607c', inner: '#f8f8f6', pane: '#eceaea', face: '#fbf8f4', ear: '#d0e48c', patch: '#c4dc84', edge: '#f4d8cc', eye: '#3c3a40', beak: '#f0e898', cheek: '#f490a4' } },
  ],
  // --- RADcaps: Dangler
  kd79f7744: [
    { name: 'Lemon Berry', finish: { body: '#f8689f', pearl: { c: '#fcc81c', clear: 0.2 }, mouth: '#8c1c48', tooth: '#fbeef0', ring: '#fc94bc' } },
    { name: 'Dark Depths', finish: { body: marble('#38586c', '#4c7488', '#2c4c5c'), pearl: { c: '#e4ecc0', glow: '#d0f0a0' }, mouth: '#141c24', ring: '#6c94a8', tooth: '#d8dcd4' } },
  ],
  // --- Save Caps: Gatekeeper
  kfbb32f08: [
    { name: 'OG', finish: { body: '#26345c', panel: flaked('#24203a', '#6c6090', 0.15), helm: { c: '#d8a428', flake: '#fce480', density: 0.35 }, eye: flaked('#148c84', '#4ce0d0', 0.3), beard: metal('#64666c'), blade: '#b0b0b2' } },
    { name: 'Rocket Pop', finish: { body: '#50b0dc', panel: { c: '#ec2430', clear: 0.15 }, rim: '#f6eef0', helm: { c: '#ec2430', clear: 0.15 }, eye: '#d01824', beard: { c: '#ec2430', clear: 0.15 } } },
  ],
  // --- Sinpra Caps: Broken Nose
  k77673978: [
    { name: 'OG', finish: { body: '#b42028', brow: '#2c3038', eye: '#f0eee8', nose: '#f89c88', hole: '#c85c4c' } },
    { name: 'Higanbana', finish: { body: '#2c2d32', brow: '#cc2430', eye: metal('#e0a02c'), nose: '#f4bcc4', hole: '#c88890', mouth: metal('#dca030') } },
  ],
  // --- Slime Scholar: GARGLE 2.5
  k432d0147: [
    { name: 'Ben’s Black Hole (1/1)', finish: { body: { c: '#6cec3c', clear: 0.2, flake: '#f0e040', density: 0.05 }, eye: '#1c181c', mouth: { c: '#141216', flake: '#c0c0c8', density: 0.03, matte: true } } },
    { name: 'Butterfly Effects Effect (1/1)', finish: { body: { c: '#60e440', clear: 0.2, flake: '#a8f0a0', density: 0.08 }, eye: '#1c181c', mouth: { c: '#141216', flake: '#d0d0d8', density: 0.05, matte: true } } },
  ],
  // --- Varsity Keys: Nekros
  k5357133b: [
    { name: 'Mictlan', art: 'nekrossugar', finish: { body: '#24242a', lining: '#ff98a4', trim: '#6cc8d0', skull: '#f6eeee', socket: '#d8c8cc', flower: { c: '#149cb4', clear: 0.4 }, shell: '#8468c8' } },
    { name: 'Eva 01', art: 'nekroseva', finish: { body: '#6430a8', lining: '#26222e', trim: '#74e06c', skull: '#9078dc', socket: '#3c2c6c', flower: { c: '#f89410', clear: 0.35 }, shell: '#64e070', rib: '#26222e' } },
  ],
  // --- Wheat Keys: Prophecy
  k97fcd98f: [
    { name: 'I', finish: { body: '#3a70b4', hand: '#982430', orb: { c: ['#e8607c', '#a03c98', '#5030b0', '#4038c8'], mix: 'marble', scale: 0.7, clear: 0.4 }, cut: marble('#7450a0', '#d8d0dc', '#4c3478') } },
    { name: 'II', finish: { body: '#8c2030', hand: '#185860', orb: { c: ['#b498c8', '#a084b8', '#a8ccc8', '#b8a0cc'], mix: 'marble', scale: 0.9, clear: 0.35 }, cut: marble('#f09490', '#f8c8c0', '#e07878') } },
  ],

  // --- ZOMGKEY: Exotics
  k68ed4ee3: [
    { name: 'Rafflesia', finish: { body: clear('#8c8c88', 0.55), ground: '#54483c', leaf: '#34584a', petal: { c: '#ec4c30', matte: true }, spot: { c: '#fcd4cc', matte: true }, inner: '#f08c48', disc: '#f8d4a0', hole: '#8c3c1c', core: '#f4a850' } },
    { name: 'Durian', finish: { body: clear('#8c7c58', 0.6), ground: '#4c3420', leaf: '#2c8424', core: '#a4dc34', husk: '#f4f2e8', pod: '#f0b814', weave: '#a88454' } },
  ],
  // --- 26Studio Asterisk: Jeri
  k3a9d8880: [
    { name: 'Cupid', art: 'jericupid', finish: { body: '#fc8aa6', white: '#fffafc', ear: '#f42874', inner: '#f8e4ec', nose: '#e01c20', tongue: '#f43c90', collar: '#e8286c', bean: '#f43c84' } },
  ],
  // --- ACkeys: JawsCat
  k9cf15fa3: [
    { name: 'JawsCat', art: 'jawscatwhisker', finish: { body: '#7890a0', belly: '#fdfaf4', gum: '#a04c50', tooth: '#f8f6f4', stub: '#f0e4b8', fur: '#f4a424', ear: '#f8bc28', muzzle: '#f4e8c4', mouth: '#e8582c' } },
  ],
  // --- Aero Keys: Aero Rose
  k3281e796: [
    { name: 'First Batch', finish: { body: '#c8201c', base: { c: '#2c2826', flake: '#d8b878', density: 0.1 } } },
  ],
  // --- Amano Studio: Retro Glitch
  k2de14227: [
    { name: 'Hacked', art: 'retroglitchhacked', finish: { body: clear('#a89c8c', 0.35), rim: clear('#dcd4c8', 0.5) } },
  ],
  // --- Animech: Guma Boi
  ke8ea5fb5: [
    { name: 'NYC', art: 'gumanyc', finish: { body: '#d41c20', skin: '#fcac90', ear: '#f8a47c', pink: '#ec2c78', trim: '#f4f2f4', clasp: '#f0b42c', eye: '#2c58b8' } },
  ],
  // --- Azi Keycaps: Barkey Puto
  kea40d666: [
    { name: 'OGoWoB', finish: { body: { c: '#343234', matte: true }, clip: '#dcdce0', face: '#fcc41c', bill: '#f07434', eye: '#17151a' } },
  ],
  // --- Bad Magic Trick: Beasthood
  kcadf31a3: [
    { name: 'Amelia', art: 'beasthoodamelia', finish: { body: { c: ['#7c8084', '#b4b8ba', '#5c5f64'], mix: 'marble', scale: 2.4 }, hide: '#f0e8dc', horn: '#38363a', nose: '#5c4854', lip: '#34363c', tooth: '#ece4d0' } },
  ],
  // --- Bailong: Gula
  kf8941550: [
    { name: 'Guava', finish: { body: '#fce6c6', hair: '#d03858', hat: '#b0d038', hole: '#647c1c', jam: '#cc385c', horn: '#f06448', iris: '#cc3458', lime: '#c4d838' } },
  ],
  // --- Bowbie: Other
  k7102993e: [
    { name: 'Cappy Meal (Cluck)', finish: { body: '#ec2822', handle: '#ffd83c', eye: '#d41e1e' } },
  ],

  // --- Emotikeys: Damon
  kfc09441c: [
    { name: 'SIMP Byote', art: 'damonbyote', finish: { body: '#dcaec4', plate: '#70407c', skull: '#ecc4d8', eye: '#f6f4f0', tooth: '#f4f1ec', brain: { c: '#f488b8', clear: 0.15, flake: '#fde4ee', density: 0.12 }, band: '#ec9c90', arm: '#94689c', fur: '#f0c8d8', hand: '#f0ccda', hole: '#7c4868' } },
  ],
  // --- Grimey as Fuck: HWS x GAF: Garbage Keyng
  ka2e2a0b6: [
    { name: 'Master', finish: { body: '#8a8a8e', fur: '#9c9ca1', mask: '#a4a4a8', eye: '#b2b2b6', hole: '#36373c', patch: '#96969b', shell: '#a8a8ac', cane: '#9c9ca1' } },
  ],
  // --- Hellbent Caps: blanks
  k9fecfd84: [
    { name: 'PRIDE', art: 'blankspride', finish: { body: '#f4f2f0', top: '#34206c' } },
  ],
  // --- Jibii: Ma nia'
  ke802dffd: [
    { name: 'OG', finish: { body: '#1c2470', face: '#ecd8b0', eye: '#28282e', nose: '#8c5c4c', blush: '#f4a0a4', ear: '#94644c', trim: '#7c1c2c', bow: '#94342c', knot: '#e8a0a4' } },
  ],
  // --- Jusherhoe: Tohunga
  k4715bf92: [
    { name: 'Sculpt', finish: { body: '#ecc0aa', hole: { c: '#3a1e18', matte: true }, nail: '#ecc8b4' } },
  ],
  // --- KBK-KWK: Grease Caps
  k9b81ec6a: [
    { name: 'Unnamed 1', art: 'greasetorn', finish: { body: '#e4dc48', paper: '#f43c54' } },
    { name: 'Unnamed 2', art: 'greasepen', finish: { body: '#ffe03c', top: '#f4e01c', paper: '#f0eef4' } },
    { name: 'Unnamed 3', art: 'greasemarker', finish: { body: '#5c6044', top: '#26272a', paper: '#d8d8dc' } },
    { name: 'Unnamed 5', art: 'greasebarefive', finish: { body: '#fc2c20', top: '#f0385c' } },
    { name: 'Terminal', art: 'greasenote', finish: { body: '#f2eee6', paper: '#7cdc3c' } },
  ],
  // --- KeyForge: Shishi v2
  k37c75df5: [
    { name: 'Psychonaut', art: 'shishiglow', finish: { body: { c: '#30324f', matte: true }, brow: '#7476ac', curl: '#6668a0', eye: { c: '#2cf060', glow: '#2cf060' }, gem: { c: '#2cf060', glow: '#2cf060' }, tooth: '#64f47c', mouth: { c: '#16121c', matte: true }, goo: { c: '#2cf05c', glow: '#2cf05c' }, flower: '#f81c84', seed: '#6880ec', socket: { c: '#101018', matte: true } } },
  ],
  // --- KeyKollectiv: Meowcaps V1
  k89c59f3c: [
    { name: 'Unnamed 2', finish: { body: clear('#1cc49c', 0.35), skirt: clear('#a4dccc', 0.45) } },
    { name: 'Unnamed 3', finish: { body: fade('z', '#8894dc', '#64b0e4', '#64b4e8'), skirt: '#a01468' } },
    { name: 'Unnamed 5', finish: { body: metal('#b47454') } },
    { name: 'Unnamed 7', finish: { body: '#26272a', bean: '#e8e8ea' } },
    { name: 'Unnamed 15', finish: { body: '#48494f', bean: '#dc6c8c', skirt: '#34343a' } },
  ],
  // --- KeyLabs Keycaps: Bastet
  keb2ba0ff: [
    { name: 'Daydream', finish: { body: '#acc0cc', eye: { c: '#1c2cf0', clear: 0.2 }, rim: '#e8e6e0', nose: '#d8a09c', moon: '#d8d440', horn: '#b4a898', fang: '#c4a47c', tongue: '#d8aca4', inner: '#7c94a4', hole: '#4c5c6c' } },
  ],
  // --- KUG: Acid Witch
  kf3571069: [
    { name: 'Astral Boy “Classic”', art: 'acidwitchboy', finish: { body: { c: '#5c646e', clear: 0.2 }, hat: marble('#4a4a4e', '#58585c', '#88888c'), brim: marble('#77777b', '#a8a8ac', '#5c5c60') } },
  ],
  // --- LandCaps: Pigklet
  k59a9cf03: [
    { name: 'Sakura Blossom', finish: { body: '#f8b4d8', ear: '#f07ca4', snout: '#f07ca4', eye: '#1a1719', hole: '#d8608c' } },
  ],

  // --- Matae Keycaps: Celo
  k91a5fb6: [
    { name: 'Orchid', finish: { body: '#d6cfee', panel: { c: '#dfd6f0', clear: 0.2, flake: '#8f8aa4', density: 0.1 }, flower: { c: '#84dccf', flake: '#d8f4ec', density: 0.12 }, heart: '#c0aee8' } },
  ],
  // --- Miniworld: Octalevia
  k895e6907: [
    { name: 'Pennywise', finish: { body: '#f49a14', face: '#e9e8ea', eye: '#f6bc18', iris: '#e8281c', glint: '#ffffff', lash: '#cfd0d6', ink: '#f03622', arm: '#f4461c', skirt: '#dcdbe0', pom: '#f4b414' } },
  ],
  // --- Omega Keycaps: Gift Box
  k2714f41e: [
    { name: 'Christmas', finish: { body: '#d6291f', spot: '#ffeeea', band: '#137a55', stripe: metal('#c79a34', '#fbe79a', 0.3), bow: '#0f8452', tail: flaked('#b5862e', '#ffeaa4', 0.5) } },
  ],
  // --- Psycho Keycaps: Oinkey
  k748ebab9: [
    { name: 'Master', finish: { body: { c: '#97807f', matte: true }, eye: metal('#4a4c56') } },
  ],
  // --- Q Qaps: Smiles
  k587efd2: [
    { name: '420OG', finish: { body: '#232127', dome: flaked('#148a45', '#a8f4cc', 0.3), leaf: '#62dc3c', lip: metal('#5c5b64'), mouth: '#1c1626', tooth: '#5a5468', toe: '#eeae78' } },
  ],
  // --- rtg_caps_: Typeset
  ke152ec27: [
    { name: 'Original', finish: { body: { c: '#faf6ef', clear: 0.35, flake: '#ffffff', density: 0.15 }, ink: { c: '#b5873a', flake: '#f2d48c', density: 0.3 } } },
  ],
  // --- Sludgekidd: Bheezlebarf
  ke4e9cb6: [
    { name: 'Candied out', finish: { body: '#6b32a0', horn: '#1d1c22', eye: '#8f8b98', pupil: '#26242c', tooth: '#c6c1d0', goo: '#5cae58', tongue: '#f4702a', hole: '#2a1440' } },
    { name: 'Unnamed 1', finish: { body: '#c0242a', horn: '#1f222b', eye: '#f4f2f0', tooth: '#f2f0ee', goo: '#86d02a', tongue: '#ee93a4', hole: '#4a0c12' } },
    { name: 'Unnamed 2', finish: { body: '#a8e41e', horn: '#1f2024', eye: '#f4f2f0', tooth: '#f2f0ee', goo: '#c8202e', tongue: '#f0909a', hole: '#3f6a0c' } },
  ],
  // --- SodieCaps: Krescent
  k7c1645bf: [
    { name: 'Low Tide Rocks', finish: { body: { c: ['#a8cfec', '#90c2ea', '#bcdaee'], mix: 'marble', clear: 0.3 }, top: { c: ['#a4cdec', '#8ec0ea'], mix: 'marble', clear: 0.2 }, moon: { c: '#6aaae0', flake: '#d8ecfa', density: 0.12 } } },
  ],
  // --- theboxkeycap: Manga Character
  k3d89f85e: [
    { name: 'Arale’s cap', art: 'aralename', finish: { body: clear('#f0a81c', 0.6), crown: { c: '#f59aba', clear: 0.25 }, button: '#ee7ea4', band: '#1b181a', brim: '#ea2630', wing: { c: '#ffffff', clear: 0.5 }, trim: '#f8f6f4' } },
  ],
  // --- Tokkipee: Other
  k15f73173: [
    { name: 'Big Star (OwO)', finish: { body: clear('#d2d1c2', 0.5), top: { c: '#b4b39c', clear: 0.3, flake: '#fbfaf0', density: 0.08 }, star: { c: '#f6e63a', flake: '#fffbd0', density: 0.08 }, echo: { c: '#f0e67c', clear: 0.6 } } },
  ],
  // --- Craftkey: National Flags & Emblems
  k2ce49793: [
    { name: 'Vietnam Keycap – Red', art: 'flagscouple', finish: { body: { c: '#e2141c', clear: 0.25 }, top: '#ea1a20' } },
    { name: 'Hồn Việt', finish: { body: metal('#c8a866'), flag: '#e02a20', star: metal('#eab84a'), groove: '#8a6a34' } },
    { name: 'Lạc Hồng', finish: { body: metal('#6a5838'), rim: metal('#a48a52'), flag: { c: '#b81c18', clear: 0.3 }, star: metal('#ecd08a') } },
    { name: 'Craftkey x MKVN Meetup 2025', art: 'flagspuzzle', finish: { body: { c: '#c2dfe8', clear: 0.3 }, top: '#d6ebf2', flag: '#ee1c20', star: '#f8c62c', groove: '#7a1a22' } },
    { name: 'American Glory', finish: { body: '#2c2ca0', sea: '#2c2ca0', cloud: '#eceaf2', flag: '#e2202c', rim: metal('#e0aa4c'), groove: '#7c4c1c' } },
    { name: 'Sắc Việt', finish: { body: { c: '#705c40', flake: '#a08858', density: 0.12 }, top: '#7cc6f0', flag: '#ea1e22', star: '#f8d23c', rim: { c: '#86704a', flake: '#c8aa70', density: 0.15 }, lotus: '#f694d6', heart: '#fae060', leaf: '#1c9c6c', cloud: '#f2ecfc', sea: '#3452a4' } },
  ],
  // --- ZellKey: KINA
  k19eca88d: [
    { name: 'Rainbow', art: 'kinapatches', finish: { body: { c: ['#ec6a8a', '#c0a2dc', '#f0b4b4', '#e4607e', '#b8dcc0'], mix: 'marble' }, brow: '#ec5476', bridge: '#f58a52', nose: '#f59a66', veil: '#a3969f', lash: '#1b191c', lip: '#d23a58', mouth: '#1b1418', tooth: '#ee7a90', horn: '#b894de' } },
  ],

  // --- Zero Keycaps: Porri
  k145b9df0: [
    { name: 'OG', finish: { body: { c: '#dfe3e2', matte: true }, horn: { c: '#3a383a', matte: true }, eye: '#1a1a1c', tongue: '#e2485a' } },
  ],
  // --- 2MCaps: Lucky Toad
  k583faae4: [
    { name: 'Unnamed 1', art: 'luckytoadback', finish: { body: '#c81e20', face: '#ece2d4', eye: '#f0dc50', pupil: '#17151a', nose: '#d81c24', muzzle: '#4c2820', lip: '#f0b820', curl: '#1e94e0', rope: '#148458', back: '#1c1c20', gold: '#f0a01c', belly: '#40281c' } },
  ],
  // --- Black Mage Caps: Mage Blank: Spell Show
  ke5fb016a: [
    { name: 'Unnamed 1', art: 'spellshowfall', finish: { body: '#d81c14' } },
  ],
  // --- DELLA KEY: 8. Bone Dragon [END]
  k631396de: [
    { name: 'Unnamed 1', finish: { body: { c: ['#94482a', '#4c2014', '#201010', '#b8642c'], mix: 'marble', scale: 1.8 }, void: '#141014', bone: '#eceef0', glass: clear('#b09c98', 0.5), socket: '#17151a' } },
  ],
  // --- Glyco Caps: Drip v2
  ke9d3c886: [
    { name: 'Proto', finish: { body: '#dc1a20' } },
  ],
  // --- Hot Keys Project: Overlord
  k7215e562b: [
    { name: '?Grey?Blue Hair?', finish: { body: '#5c6c78', face: '#f2dcac', plate: metal('#c4c6ca'), lens: '#22a44c', eye: '#5ca83c', teeth: '#ffffff', hair: '#2c4494' } },
    { name: '?Green?Pink Hair?', finish: { body: '#94bc9c', face: '#a4dcc0', plate: metal('#c4c6ca'), lens: '#1ca04c', eye: '#6c3034', teeth: '#ffffff', hair: '#f878b4' } },
  ],
  // --- TinyMakesThings: Collabs
  kce432368: [
    { name: 'Unnamed 1', finish: { body: { c: '#4c5664', matte: true, flake: '#8c98a4', density: 0.03 }, heart: { c: '#a83c60', matte: true } } },
    { name: 'Unnamed 2', finish: { body: { c: ['#989ce0', '#acb8f4'], mix: 'fade', axis: 'z', matte: true }, dent: '#5c5cb0', bow: '#f0a0c4' } },
    { name: 'Unnamed 3', art: 'tinypeachblush', finish: { body: { c: '#f6b47c', matte: true }, dent: '#c8542c', stem: '#a4dc94', leaf: '#94d888' } },
    { name: 'Unnamed 4', finish: { body: { c: ['#e4c4f0', '#f4d0e4'], mix: 'fade', axis: 'z', matte: true }, dent: '#e07cac', bow: '#fcd4e0', snout: '#f068b0', lens: '#a49498', iris: '#c83c5c' } },
  ],
  // --- Zorbcaps: Misc.
  k541bf7b1: [
    { name: 'King (baby sis collab)', finish: { body: { c: '#ec6a94', matte: true }, mouth: '#a43458' } },
    { name: 'King', finish: { body: '#b8d030', mouth: '#6c8018' } },
  ],
  // --- Hot Keys Project: Overlord (the robot)
  k7215e562: [
    { name: 'Grey Green', finish: { body: '#70d0c4', face: '#94929e', eye: '#38282c', lamp: '#30343a', window: '#982428', slot: '#30343a', chin: '#dc2c20', rim: '#2a2c32' } },
    { name: 'Silver', finish: { body: metal('#c0bec0', '#e8e6e8', 0.03), face: metal('#cccace'), eye: '#ec2020', window: '#e42420', slot: '#1e1e22', chin: metal('#b0aeb2'), rim: '#40191d' } },
    { name: 'Metal Blue', finish: { body: { c: '#1f62d0', metal: true, flake: '#5c94ec', density: 0.04 }, face: metal('#bcbcc2'), eye: '#e41c34', window: '#b8203c', slot: metal('#b4b6bc'), chin: metal('#a4a6ac'), rim: '#1c2438' } },
    { name: 'Dark Purple', finish: { body: '#8c2ce0', eye: '#20c850', lamp: '#30e860', window: '#b464f8', slot: '#222026', chin: '#222026', rim: '#222026' } },
    { name: 'Viper', finish: { body: '#3c3e46', face: '#a09ea8', eye: '#30383c', lamp: '#6c68dc', window: '#a85834', slot: '#f4702c', chin: '#f4682c', rim: '#5854cc' } },
  ],

  // --- Bad and Booj Keys: Daffy v1
  kdbbdd8a1: [
    { name: 'Unnamed 4', finish: { body: '#2a282e', bill: '#fc5820', eye: '#c4b494', groove: '#766a5a' } },
    { name: 'Unnamed 1', finish: { body: flaked('#2458b4', '#6ca0f0', 0.15), bill: '#1c98a8', eye: metal('#e8b030'), groove: '#8c6414' } },
    { name: 'Unnamed 33', finish: { body: '#8adcc8', bill: '#b890cc', eye: '#a8d0f6', groove: '#6494d4' } },
    { name: 'Unnamed 7', finish: { body: '#623a2c', bill: '#4a2a22', eye: '#f2bab4', groove: '#b87470' } },
    { name: 'Unnamed 32', finish: { body: '#f0b43c', bill: '#fc5420', eye: '#f4d0c0', groove: '#d08c7c', tuft: '#26242a' } },
  ],
  // --- BKM Caps: Misc Sculpts
  k82b99160: [
    { name: 'Honey Bee', finish: { body: '#8ca6ba', gap: '#56708a', eye: metal('#2c2c34') } },
    { name: 'Mud Scale', finish: { body: '#b8805f', gap: '#8c5a42', eye: metal('#34302e') } },
    { name: 'The Book', finish: { body: { c: '#a87e6c', matte: true }, page: '#b88e7a' } },
  ],
  // --- Bogan Caps: Collabs (Cast by Arium)
  kf7383a28: [
    { name: 'Nerdvana: I Rugrats Nothing (w/Primecaps)', art: 'ariumnerdred', finish: { body: '#c45420', hood: '#dc6420', skin: '#f6ccb4', shirt: '#78b4d4', foot: '#4cac30', frame: '#5c3ca4', tape: '#a4a0b0', eye: '#f8f4ee', third: '#f8dccc', tooth: '#faf4e8', heart: '#f8d818', hand: '#f8d0bc', mouth: '#a8443c' } },
    { name: 'Alpha Caps - Geekpora: Oh Jee', finish: { body: '#b49c84', ring: '#e8e6e2', eye: '#1c1a1e', nose: '#d4a498', lip: '#d8a498', gum: '#c44450', mouth: '#5c141c', ball: '#9c2434', tooth: '#f0e4cc', glass: '#a89c8c' } },
    { name: 'Bodega - Crip Keeper: How High? - Zooted (w/Primecaps)', art: 'ariumscarf', finish: { body: '#b0ccb4', hood: '#443a5c', eye: '#f0a4d0', nose: '#5c8470', mouth: '#17161a', tooth: '#f4ead4', glass: '#c4b89c', ball: '#66566c', slime: '#50d42c' } },
    { name: 'Fat Cunt: Master (w/Primecaps)', finish: { body: '#5644e4', mouth: '#2c1c9c', eye: '#7c70f0' } },
    { name: 'Viewfinder (w/Level Caps ⅓)', art: 'ariumfinder', finish: { body: '#eceae0', frame: '#26252a', glass: { c: '#66644a', clear: 0.4 } } },
  ],
  // --- BoomSnap Caps: Misc.
  k8f61ec8: [
    { name: 'Nekkid Mole Rat', finish: { body: '#f0ba94', hollow: '#c07c5c', tooth: '#ece0b8', eye: '#201c1e' } },
    { name: 'Bowie Mole Rat', art: 'boommiscbowie', finish: { body: '#fabca0', hollow: '#c8745c', tooth: '#e4dcc4', eye: '#1c1a1e' } },
    { name: 'Jolly Roger (Komatoz Collab)', finish: { body: flaked('#26262c', '#6c6c80', 0.12), inlay: '#f0eaf0' } },
    { name: 'Tankey', finish: { body: { c: '#a8a29e', matte: true }, hollow: '#5c5855', track: { c: '#a09a96', matte: true } } },
    { name: 'Ded Birb', finish: { body: { c: '#ecead0', matte: true }, hollow: '#b8b490' } },
  ],
  // --- Coconut Keycaps: Commissions
  k50943894: [
    { name: 'BRG Melvi', art: 'melvicommgold', finish: { body: '#eef0f6', ear: { c: '#a87c3c', metal: true, flake: '#e8c478', density: 0.2 }, base: '#1c5c48' } },
    { name: 'Zero Two', art: 'melvicommhorns', finish: { body: '#f0a0a8', ear: '#e0241c', base: '#d8201c', foot: '#f0a0a8', ring: '#f6f0f0' } },
    { name: 'Pianist', art: 'melvicommkeys', finish: { body: marble('#f0f2ee', '#dce6e2'), base: '#f0f2f0' } },
  ],
  // --- CYSM: Others
  ke08d9eea: [
    { name: 'Thomas (Green Wavez)', finish: { body: '#98e424', band: '#34507c', cup: '#2c4470', eye: '#3c8410', mouth: '#3c8410', cheek: '#34609c' } },
    { name: 'Play Button (Green Wavez)', finish: { body: '#8cd82c', top: { c: '#84d824', clear: 0.45 }, mark: '#2c5070', rim: '#c0f468' } },
    { name: 'CYSM Hot Wheels Truck (1/5)', finish: { body: '#f4e8d8', eye: '#1e1c1e', mouth: '#e4cdb0' } },
    { name: 'MONOKEI x CYSM CYSM Keycap', art: 'cysmothersseal', finish: { body: '#d4d4dc' } },
    { name: 'MONOKEI x CYSM Keyby Keycap', finish: { body: '#eca8a4', top: metal('#a8746c', '#f0c8bc', 0.4), rim: '#6c4440', eye: '#241c1c', mouth: '#241c1c', cheek: '#e43c60' } },
  ],
  // --- Kapsule Lab: Kurt Commissions
  kfc1c1ed6: [
    { name: '#001', art: 'kurtcommticks', finish: { body: { c: '#fc9450', clear: 0.15 } } },
    { name: '#003', art: 'kurtcommtears', finish: { body: { c: '#84dcec', clear: 0.2 }, eye: '#203038' } },
    { name: '#005', art: 'kurtcommpink', finish: { body: { c: '#e4d4ec', clear: 0.2 }, eye: '#f05c84' } },
    { name: '#006', art: 'kurtcommnight', finish: { body: '#262c36', eye: '#f4fafc', shine: '#f4fafc' } },
    { name: '#008', art: 'kurtcommforest', finish: { body: '#78787a', eye: '#1c1b1f' } },
  ],

  // --- Save Caps: Blanks
  k72b22b59: [
    { name: 'Dark Nights', finish: { body: '#2a2536', top: { c: '#2a2638', flake: '#8f86c8', density: 0.16 } } },
    { name: 'Aster Nights', finish: { body: '#26252b', top: { c: ['#8ea6b4', '#9a93bd', '#b4b4b0'], mix: 'marble', flake: '#f6e6b8', density: 0.3 } } },
    { name: 'Mystic Blue', finish: { body: { c: '#1d1c24', flake: '#a8763c', density: 0.15 }, top: { c: '#25345a', flake: '#6f8fd8', density: 0.2 }, swirl: '#62cfd6' } },
    { name: 'Verbena', finish: { body: '#a07fb4', top: { c: '#b9a0cc', clear: 0.3, flake: '#f0d8f4', density: 0.15 }, swirl: '#c05cb4' } },
    { name: 'Tiffany', finish: { body: '#1b9c8d', top: { c: '#1f9f90', flake: '#8ff0dc', density: 0.18 }, swirl: '#dff2ec' } },
  ],
  // --- Text Styles: misc
  kcc1038c4: [
    { name: 'Commission', finish: { body: { c: '#5d6078', clear: 0.45 }, cloth: { c: '#27304c', matte: true }, stitch: { c: '#7fd0b4', matte: true } } },
  ],
};
