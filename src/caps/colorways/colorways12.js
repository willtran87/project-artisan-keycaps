// Colorways matched by eye to archive photos, for the sculpts in models22.js and
// models23.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });

export const MATCHED12 = {
  // --- Keyzen: Gaon
  k1d2804dc: [
    { name: 'Vix', finish: { body: '#14508c', jaw: '#e8e9ec', cross: '#f0a024', eye: '#34363e', shine: '#f4f4f4', tooth: '#2a2a30' } },
    { name: 'Kuro', finish: { body: '#2c2c31', cross: '#f2f2f2', eye: '#f2f2f2', shine: '#3a3a40', tooth: '#f2f2f2' } },
    { name: 'Irene', finish: { body: '#7672bc', jaw: '#a9a6e6', cross: '#4a4660', eye: '#403d56', shine: '#f2f2fa' } },
    { name: 'Christmas 2021', art: 'gaoncandy', finish: { body: '#b8202a', jaw: '#f0efec', cross: '#22a040', eye: '#f4f2f0', shine: '#d42c40', tooth: '#22a040' } },
    { name: 'Melona M', finish: { body: '#a2dcb0', cross: '#f0c8a0', eye: '#f2bfa8', shine: '#fdf8f4' } },
  ],
  // --- Bungkee: Bungkee
  k2a59fa2e: [
    { name: 'Dusty', finish: { body: '#83868f', face: '#b9c9e6', muzzle: '#d8e0f0', nose: '#8fa9dc', eye: '#1e2026', paw: '#b6cbf0', pin: '#aec6f0' } },
    { name: 'Fiora', finish: { body: '#9c2a2a', face: '#a6d4e4', muzzle: '#cfe6ee', nose: '#a4683a', eye: '#1c1a1c', paw: '#93705a', pin: '#b4e0f4' } },
    { name: 'Shiro', finish: { body: '#eaa4b0', face: '#fbf6d8', nose: '#f6d23c', eye: '#1a1a1e', pin: '#2c1a98' } },
    { name: 'Deku', finish: { body: '#2e9c9c', face: '#f6ecc4', nose: '#bc4a22', eye: '#5a3a2c', pin: '#b04c26' } },
    { name: 'Cardio', finish: { body: '#2a2b32', face: '#878c98', muzzle: '#a2a6b2', nose: '#f0b4cc', eye: '#1c1c22', pin: '#eeb2ca' } },
  ],
  // --- haoN: Apawstle V2
  k4be00033: [
    { name: 'OG', finish: { body: '#5c3a80', horn: '#efeac6', gem: '#7a5a4a', face: '#e6e4dc', eye: '#c02c34', paw: '#6a3ca0', pad: '#e8705c', robe: '#9c2c38', rib: '#e2dfd2' } },
    { name: 'The Hulk', art: 'apawstletips', finish: { body: '#2e3a48', horn: '#ece8d4', gem: '#2ce04c', stud: '#ece8cc', face: '#44b82c', eye: '#22242a', paw: '#46b830', pad: '#2c2e36', robe: '#4a2c78', rib: '#dcd8cc' } },
    { name: 'The Cute!!!', finish: { body: '#8c5cc4', horn: '#f0dc4a', gem: '#4a82b0', stud: '#6cc8a0', face: '#efe6dc', eye: '#ee8c9c', paw: '#efe6de', pad: '#f27c90', robe: '#8a5cc0', rib: '#ece2dc' } },
    { name: 'Brothers', finish: { body: metal('#4c5250'), horn: '#e028c0', gem: '#e878d0', stud: '#efecb4', face: '#e6e6aa', eye: '#7a2860', paw: '#e42cc8', pad: '#f2dcb0', robe: '#5a2a5c', rib: '#c8cabc' } },
    { name: 'Zaku Red', finish: { body: '#8c2c2e', horn: '#e0563e', gem: '#f070b4', stud: '#2e2c2e', face: '#c4483c', eye: '#ee5ab0', paw: '#ee8a66', pad: '#262426', rib: '#a43c34' } },
  ],
  // --- KeyLabs Keycaps: Ronin
  kd683d591: [
    { name: 'Samurai', finish: { body: '#e9e6e2', hat: '#84203a', knot: '#cf8a2e', eye: '#1a181a', nose: '#242024', patch: '#262426' } },
    { name: 'Heliotrope', finish: { body: '#ddd6e0', hat: '#6c34d2', knot: '#3c7ce0', eye: '#1c1a20', nose: '#2c282e' } },
    { name: 'Smokey', finish: { body: '#6c3c2c', hat: '#dccb62', knot: '#e0522c', eye: '#1c1618', nose: '#3a4254', patch: '#3c2420', muzzle: '#b98f80', jaw: '#94706a', tooth: '#eee6da' } },
    { name: 'Femme', finish: { body: marble('#f0587e', '#7a7a84', '#f0587e', '#2c2a30'), hat: '#34343a', knot: '#f26a92', eye: '#dedad4', nose: '#f0587e', muzzle: '#80808a', jaw: '#e8587c', tooth: '#e6e0da' } },
    { name: 'Cotton Candy', finish: { body: fade('z', '#4a6cb0', '#7c7cb0', '#e48c92'), hat: '#ee929a', knot: '#f2a4a8', eye: '#d84a78', nose: '#a4c8dc', muzzle: '#e09498', jaw: '#9c84a8', tooth: '#a8d0dc' } },
  ],
  // --- T-Lab: Tolaga
  k5e0b07e0: [
    { name: 'Watermelonie', art: 'tolagarind', finish: { body: '#dc3c40', face: '#2c8c4c', beak: '#58c03a', collar: '#f6c4c4', feather: '#267a48', foot: '#e04448', spot: '#f6c8c8', cheek: '#2c8c4c' } },
    { name: 'Carbonie', art: 'tolagastripe', finish: { body: '#5c5f68', face: '#f0e2c8', white: '#ee6030', beak: '#ecdcc0', ink: '#2a2a30', collar: '#f4f0ea', feather: '#ee6434', foot: '#4c4f58', spot: '#f0e6d8' } },
    { name: 'Pastelie', finish: { body: '#8cdce0', face: '#f6e2c8', beak: '#f8b020', collar: '#f6f6f4', feather: '#f0b0cc', skirt: '#dc4c74', foot: '#f8ac20', spot: '#ee5c8c', cheek: '#f04c78' } },
    { name: 'Lotusie', finish: { body: '#5ea82c', face: '#f8d6cc', beak: '#f8b424', collar: '#f6da30', feather: '#f0a4bc', skirt: '#e87898', foot: '#40963a', spot: '#f4b0c4', cheek: '#f08ca4', ink: '#7a3c30', pupil: '#7a3a30' } },
    { name: 'Caramelie', finish: { body: '#f2e4c0', face: '#f6f4f0', white: '#f4ae24', beak: '#f8b01c', collar: '#f4e6c6', feather: '#c8782c', foot: '#f09c30', spot: '#f8cc38', cheek: '#f0588c' } },
  ],
  // --- Sandun: Jammy
  kc39c092b: [
    { name: 'Modern Dolch Sky', art: 'jammywhisker', finish: { body: '#a6a8ac', ear: '#5cdcc4', inner: '#f2f4f4', muzzle: '#f0f0f0', nose: '#74dcc8', stripe: '#8ce0cc', foot: '#f4f4f4', hand: '#e4e6e8', brow: '#7cdcc8' } },
    { name: 'Maestro', art: 'jammywhisker', finish: { body: '#2c2c2e', inner: '#f4c42c', muzzle: '#f2eede', nose: '#f4b820', eye: '#f0b420', stripe: '#f4c424', foot: '#f4c42c', hand: '#f4c42c', brow: '#c8ccd2' } },
    { name: 'Serika', art: 'jammycheek', finish: { body: '#f4c42c', ear: '#48525c', inner: '#e8eaec', muzzle: '#f6d874', nose: '#34343a', belly: '#f0ece0', seed: '#a8a09c', stripe: '#484c54', foot: '#f2eee2', brow: '#f8e6b0' } },
    { name: 'Sleeves', art: 'jammywhisker', finish: { body: '#dadcdc', ear: '#c4c6c8', inner: '#ecc0ae', muzzle: '#f0f0ee', nose: '#c8bcb8', stripe: '#c2d0da', foot: '#ecc4b4', hand: '#e6e6e6', brow: '#bcc4c8' } },
    { name: 'Shoko', art: 'jammywhisker', finish: { body: '#7490c0', muzzle: '#c8d2e4', nose: '#4c6494', seed: '#dcdcdc', stripe: '#a4a8b0', foot: '#b4dcf6' } },
  ],
  // --- Kaphaus: Bocah Seal
  kce165faf: [
    { name: 'OG', art: 'sealsoot', finish: { body: '#c6d6d2', eye: '#1c2228' } },
    { name: 'Blooma', finish: { body: fade('z', '#f4cabc', '#dcecc8', '#dcecc8'), eye: '#5a30b4', nose: '#f4bcae', whisker: '#dcecc4', mouth: '#d2e6c0', lip: '#dcecc8' } },
    { name: 'Xarol', finish: { body: '#ee943c', eye: '#d4ccf0', whisker: '#d6e082', mouth: '#f08a4a' } },
    { name: 'Phossy Jaw', finish: { body: '#4c5658', eye: '#30e458' } },
    { name: 'Goldenseal', finish: { body: { c: '#b4803c', metal: true, flake: '#e8c07c', density: 0.12 }, eye: { c: '#a8763a', metal: true, flake: '#f0cc8a', density: 0.2 } } },
  ],
  // --- Lo-Ki Caps: Purrtual Reality
  ke0b322fa: [
    { name: 'Blind Melon', finish: { body: '#2ea4a4', visor: flaked('#7c9cc8', '#e8f0e8', 0.2), nose: '#3c30a4', fang: '#d8283c', paw: '#c8d4d8', dot: '#a0644c' } },
    { name: 'Glitter Goggles', finish: { body: '#ece6da', face: '#3c3a3c', visor: flaked('#5a2c94', '#b8e0c0', 0.35), nose: '#f49a70', fang: '#f0eeea', paw: '#f4a068' } },
    { name: 'Confetti Cat', finish: { body: '#ece6f0', face: '#c49cdc', visor: flaked('#2c2634', '#f050b0', 0.4), nose: '#f05a9c', fang: '#f2ecf4', paw: '#f0508c' } },
    { name: 'Static Rex', finish: { body: '#1c3ca0', visor: flaked('#3a3c44', '#d8dce4', 0.45), nose: '#9a5ce0', fang: '#dfe4f2', paw: '#7a50cc' } },
    { name: 'Ghosted Tube', art: 'catghost', finish: { body: '#8c5cd8', visor: '#1c1a20', nose: '#f49a24', fang: '#f49a24', paw: '#f4981e' } },
  ],
  // --- Omega Keycaps: Elephant King
  k98965fc7: [
    { name: 'Emerald', art: 'elephantblush', finish: { body: '#1e8c68', rim: '#36b09c', inner: '#f4b6ae', face: '#f6e4d4', lash: '#26242a', mouth: '#f0a0a4', beard: '#5c5e62', tear: '#e8e2dc', crown: flaked('#d0d8ca', '#ffffff', 0.3), stitch: '#f2f2ea' } },
    { name: 'Watermelon', art: 'elephantmelon', finish: { body: '#9cc83c', rim: '#f2f2e0', inner: '#f0505c', face: '#fbeee2', lash: '#1e6038', mouth: '#f4a0a0', beard: '#c4383c', tear: '#eee6e2', crown: metal('#d89030', '#f8d070', 0.2), stitch: '#c2ec8a' } },
    { name: 'R.Dalmatians', art: 'elephantspots', finish: { body: '#eeeeee', rim: '#cc3438', inner: '#f2b8b8', face: '#f8f2ee', lash: '#222024', mouth: '#e09cd8', beard: '#36343a', tear: '#eceaea', crown: metal('#8c8e94', '#e8ecf0', 0.3), stitch: '#90929a' } },
    { name: 'Hermes', art: 'elephantdots', finish: { body: '#f0601c', rim: '#f8ae2c', inner: '#f6f0de', face: '#fadfc0', lash: '#28282e', mouth: '#f0523c', beard: '#33343a', tear: flaked('#ecc87c', '#fff0b0', 0.2), crown: flaked('#f0a044', '#ffe080', 0.3), stitch: '#2c2c32' } },
    { name: 'Grape', finish: { body: '#46328e', rim: '#a792ea', inner: '#c6b4f2', face: '#f8dce8', lash: '#8c1c4c', mouth: '#d85cb4', beard: '#a44c9c', tear: '#80bccc', crown: metal('#6c9c30', '#b8d860', 0.2), stitch: '#c6e684' } },
  ],
  // --- T-Art Universe: Huskey
  k5cdb4178: [
    { name: 'Venom', art: 'huskeyvenom', finish: { body: marble('#3a383c', '#3a383c', '#e884c8'), shell: '#ee8cc6', frame: '#ece2da', visor: '#1c1822', nose: '#ec6cc0', tongue: '#f088cc', paw: '#444246', pod: '#ece4e0' } },
    { name: 'Taro', art: 'huskeylotus', finish: { body: '#a483e0', shell: '#f8b41c', frame: '#34c49c', inner: '#7c62b0', visor: '#6cc4a4', nose: '#f8b814', tongue: '#28b494', pod: '#34bc98' } },
    { name: 'Kami', art: 'huskeywings', finish: { body: '#34353a', shell: '#d82c24', frame: '#f4eedc', visor: '#c8261e', nose: '#f0e8d0', tongue: '#cc2424', pod: '#2e2e34' } },
    { name: 'Vanguard', art: 'huskeyhello', finish: { body: '#2a2a2f', shell: '#26262b', frame: '#f0a83c', visor: '#34343a', nose: '#e8a43c', tongue: '#f08cd4', pod: '#f0aa40' } },
    { name: 'Carbon', art: 'huskeyhex', finish: { body: '#f0581c', shell: '#4e5056', frame: '#f4601e', visor: '#6a625e', nose: '#4a4c52', tongue: '#e2d8cc', pod: '#f05c1e' } },
  ],

  // --- KBK-KWK: WARus II
  ka7b7ff28: [
    { name: 'Fused', finish: { body: '#6c6c78', eye: '#9be2f0' } },
    { name: 'Pineapple', finish: { body: '#fbd21c', eye: '#f0a812' } },
    { name: 'Nuclear', finish: { body: '#1c9484', eye: '#ff7c46' } },
    { name: 'Holy Santos', finish: { body: '#f0efe6', eye: '#ff8436' } },
    { name: 'Paranoid Purple', art: 'warusswirl', finish: { body: '#9a90e0', eye: '#e6cfe6' } },
  ],
  // --- Suited Up Keycaps: Cavalier
  ke4c95ea0: [
    { name: 'Skyscape', finish: { body: '#2a5cc6', eye: '#dc6230' } },
    { name: 'Grandmaster White', finish: { body: '#f1f0ec', base: '#2c2c32', eye: '#26241f' } },
    { name: 'Keypona', finish: { body: '#8c2c48', base: '#3f7a4c', mane: '#f1f1ee', muzzle: '#3a2028', ear: '#3a2028', eye: '#1e1518' } },
    { name: 'Carbonite', finish: { body: '#f4561c', base: '#35343a', eye: '#f1efec' } },
    { name: 'Moonlight', finish: { body: { c: '#2a3a9c', clear: 0.3, flake: '#d8e070', density: 0.08 }, eye: '#dfe4f2' } },
  ],
  // --- Suited Up Keycaps: Snapjaw
  k5bfb0959: [
    { name: 'Wild Growth', finish: { body: '#3f8a3a', shell: '#6cab4a', head: '#a2cf62', eye: '#f1efec' } },
    { name: 'Straight Street', art: 'snapjawsplash', finish: { body: '#2f9fcb', eye: '#f1efec' } },
    { name: 'Infinitum', finish: { body: '#5c5d64', eye: '#f1efec' } },
    { name: 'Replicant Hacked', finish: { body: fade('z', '#3a1a48', '#8c1838', '#e0202c', '#e8222c'), shell: '#d81c30', head: '#f4252c', foot: '#3a1a48' } },
    { name: 'Rottooth', finish: { body: fade('z', '#f0d014', '#f0d014', '#f6641c', '#f6641c'), shell: '#fa5a22', head: '#f8dbe2', spike: '#f8c4c8', eye: '#a07a34', foot: '#f0d014' } },
  ],
  // --- Suited Up Keycaps: Infernus
  kfd5b8234: [
    { name: 'Deep Sky', finish: { body: clear('#3c8a9e', 0.35), skull: '#dfe3e6', eye: '#eef0f4' } },
    { name: 'Neon Sun', finish: { body: clear('#ee2450', 0.35), skull: '#2c2358', brow: '#86d2ec', jaw: '#241b44', eye: '#f2e23a' } },
    { name: 'Faerie Fire', finish: { body: clear('#a81c1c', 0.3), skull: '#f0622e', eye: '#d6a8cc', teeth: '#c83a22' } },
    { name: 'Spectral', finish: { body: clear('#84817c', 0.35), skull: '#ddd8cd', eye: '#4a9ce6' } },
    { name: 'Wild Growth', finish: { body: fade('z', '#4a3470', '#4a3470', '#6c7a42'), skull: '#93a04e', hole: '#5a4a62', jaw: '#7d8848', teeth: '#6d6a58', eye: '#eee9d2' } },
  ],
  // --- Suited Up Keycaps: Duke v2
  kc3dcdfd2: [
    { name: 'Loyal Blue', finish: { body: '#5b9ce0', ear: '#2a2a30', eye: '#1c1c20', nose: '#26262c', muzzle: '#dde8f4', lip: '#4a86cc', blaze: '#b4d0ee' } },
    { name: 'Heckin’ Orange', finish: { body: '#f26a24', ear: '#2b2a2c', eye: '#1c1b1e', nose: '#262527', muzzle: '#f1efec', lip: '#dc6428', blaze: '#f1efec' } },
    { name: 'Pretty Puggo', finish: { body: '#e6c9a0', base: '#c49a74', ear: '#74482f', eye: '#1c1818', nose: '#2c2220', muzzle: '#8a5a40', lip: '#4c2c22' } },
    { name: 'Blackjack', finish: { body: '#3a3638', eye: { c: '#d2ee58', glow: '#d2ff50' }, nose: '#2a2729' } },
    { name: 'Juicyboye', finish: { body: '#4a3478', ear: '#a02c50', eye: '#b8284c', nose: '#a02c48', muzzle: '#f0d99a', lip: '#7a4a58', blaze: '#f0d99a' } },
  ],
  // --- Simulacra Caps: Greasy Bear
  k228de962: [
    { name: 'Mint', finish: { body: '#27a266', eye: '#f39aa6', nose: '#f6a0a8' } },
    { name: 'Dark Strawberry', art: 'greasybearbrush', finish: { body: '#2c2629', snout: '#f7719f', nose: '#f7719f', eye: '#2a1a20', fish: '#f7719f' } },
    { name: 'Carbon', finish: { body: { c: ['#e8622c', '#e8622c', '#26262c', '#9a9aa2'], mix: 'marble', scale: 1.4 }, ear: '#26262c', snout: '#2b2a30', eye: '#e8622c', fish: '#f0662a', tail: '#26262c' } },
    { name: 'Starry Night', finish: { body: { c: ['#e6c61c', '#e6c61c', '#1f5876'], mix: 'marble', scale: 1.4 }, ear: '#1f6a90', nose: '#e6c61c', eye: '#e6c61c', fish: '#26446e', tail: '#2f7ea0' } },
    { name: 'Glacier', finish: { body: { c: ['#2f8088', '#24434c', '#2f8088'], mix: 'marble', scale: 1.8 }, ear: '#3a5058', nose: '#3f98a0', eye: '#2a6a72', fish: '#45474f' } },
  ],
  // --- Hunger Work Studio: Grizzlekey Bear
  k93cbb8d5: [
    { name: 'Copper (MX)', finish: { body: '#a9694e', hollow: '#5a3226' } },
    { name: 'Cheesey (MX)', finish: { body: '#f4703a', head: '#f3d42e', hollow: '#a8701c' } },
    { name: 'Red on Black', finish: { body: '#2c2c30', head: '#d5301f', hollow: '#4e1a18' } },
    { name: 'Purple on Grey (MX)', finish: { body: '#46444c', head: '#b18ae0', hollow: '#5e3f8a' } },
    { name: 'Mint Chocolate (MX)', finish: { body: '#5c3a30', head: '#6fe07c', hollow: '#2c7a44' } },
  ],
  // --- Simulacra Caps: Geekrilla
  k30d08538: [
    { name: 'Charcoal v1', finish: { body: '#4a4b52', eye: '#7fdcf6', tongue: '#f0455a', teeth: '#7b7c84' } },
    { name: 'Wreck it Ralph', finish: { body: '#f4622a', face: '#f0b81e', eye: '#f1efe6', tongue: '#f1efe6', mouth: '#c4781c', teeth: '#fbd64a' } },
    { name: 'POP', finish: { body: fade('y', '#4aa2dc', '#4aa2dc', '#f0709c', '#f2c62c'), face: '#4aa4de', hat: '#4aa4de', tongue: '#e03c70', eye: '#8cc4ec', teeth: '#8ccaf0' } },
    { name: 'Krypton', finish: { body: { c: '#3f9a58', clear: 0.35, flake: '#c8f0d0', density: 0.1 }, face: '#45cc48', hat: '#45cc48', ear: '#45cc48', eye: '#d0342a', tongue: '#d0342a', teeth: '#86e67c' } },
    { name: 'Frieza', finish: { body: '#b9b8c2', face: '#ad3cb8', lip: '#c4c3cc', hat: '#a338b2', eye: '#48b4dc', mouth: '#747e8c', tongue: '#3a9cc0', teeth: '#dcdce2' } },
  ],
  // --- Monstera Keycaps: Masai
  k902fd7d1: [
    { name: 'Poseidon', finish: { body: '#24476a', face: '#72dcd2', eye: '#2b4a68', nose: '#2b4a68', mouth: '#2b4a68' } },
    { name: 'Itou', finish: { body: '#f4c818', rim: '#55503f', lid: '#6e6a56', eye: '#dfe6e6', nose: '#55503f', fang: '#f1ece0' } },
    { name: 'Evangelion', finish: { body: '#6656b4', lid: '#2c2844', eye: '#ddd6c0', nose: '#f47a44', mouth: '#c85a34', fang: '#f47a40', teeth: '#efe2d8', mark: '#66cc80' } },
    { name: 'Code:002', finish: { body: '#f09cb0', rim: '#f6eef0', lid: '#a8243c', eye: '#3cc88c', nose: '#c02c44', fang: '#f6eef0', mark: '#b82840' } },
    { name: 'Bones', finish: { body: '#4b4b50', lid: '#ee7a2c', eye: '#f2ece0', nose: '#f2ece2', fang: '#f2ece2', mark: '#ee7a2c' } },
  ],
  // --- Keysense: Monking
  k8ff4881: [
    { name: 'The Legendary', finish: { body: '#c0694a', face: '#d48a68', muzzle: '#efc09c', nose: '#e08a80', band: '#eeb22a', eye: '#f2eee4', bead: '#8e2420', robe: '#9c2c26' } },
    { name: 'Frost’bbon', finish: { body: '#dbe3e8', face: '#8fa6b6', muzzle: '#9db4c4', nose: '#6f6c88', band: '#8cc0e2', eye: '#5cc894', bead: '#8cc0e6', ear: '#8fa6b6' } },
    { name: 'Dreamscape', art: 'monkingbeads', finish: { body: '#eda4cc', muzzle: '#d6c8c0', face: '#d6c8c0', band: '#7cd4c2', eye: '#8a2ca8', bead: '#7cd4c2' } },
    { name: 'Monknitsu', art: 'monkingrobe', finish: { body: '#f7b71e', muzzle: '#dfae86', face: '#dfae86', nose: '#cc8a74', band: '#6cb0dc', eye: '#bfe4f4', bead: '#92cdf0', robe: '#f2762a' } },
    { name: 'The Black Monk', finish: { body: '#3a3b44', muzzle: '#e2ccb4', face: '#d2ae9a', nose: '#e09a98', band: '#2fbf62', eye: '#f0e034', bead: '#5c4590' } },
  ],

  // --- CozCaps: Big Mouth v2
  k32325572: [
    { name: 'WarBerry', art: 'bigmouthscab', finish: { body: '#9c3c98', horn: '#3c9c88', eye: '#d8a030', tongue: '#242024', maw: '#742870' } },
    { name: 'Zilla Boi', finish: { body: metal('#1f5a58'), horn: '#54483c', eye: '#a4e464', tongue: '#4cc0a4', maw: '#143c3c' } },
    { name: 'Pastel Parade', finish: { body: '#a4dcb0', horn: '#e88c98', eye: '#8cc8a0', tongue: '#ec4470', maw: '#7cbc94' } },
    { name: 'Pitch’n’Patch', finish: { body: '#2c2824', horn: '#e83c3c', eye: '#e8a420', tongue: '#f0b020' } },
    { name: 'Infected Squash', art: 'bigmouthsores', finish: { body: '#dc9428', horn: '#282428', eye: '#a8281c', tongue: '#fcd02c', maw: '#b06c1c' } },
  ],

  // --- Sludgekidd: Bub
  kdb79b608: [
    { name: 'Miami', finish: { body: '#4cc4c0', eye: '#8cdcd8', tooth: '#f4f2f0', gum: '#f0687c', wart: '#a8e0dc' } },
    { name: 'Capri Bub', finish: { body: '#3c84c0', eye: '#c0e424', tooth: '#d0d8dc', gum: '#cc5c5c', wart: '#a8c0d4', horn: '#c0e424', knob: '#c0e424' } },
    { name: 'Skelebub', finish: { body: '#50389c', face: '#b4e028', eye: '#50389c', tooth: '#b4e028', gum: '#a4d024', horn: '#9cc42c', wart: '#6c50b4', knob: '#6c50b4' } },
    { name: 'Mecha Industries', finish: { body: '#46484c', eye: '#f0342c', tooth: '#c8cccc', gum: '#34363a', wart: '#98a0a0', horn: '#e84038', knob: '#e84038' } },
    { name: 'Racing Red', finish: { body: '#ac1420', eye: '#d8ccc8', tooth: '#d4d0cc', gum: '#2c2c30', wart: '#d8ccc8', horn: '#d8ccc8', knob: '#d8ccc8' } },
  ],

  // --- Sludgekidd: Fingychomp
  kf2d6cddf: [
    { name: 'Toxkiwi', finish: { body: '#34cc2c', tooth: '#eaf4dc', eye: '#c4eca8' } },
    { name: 'Cobalt Night', finish: { body: '#2a2e32', tooth: '#7c8086', eye: '#3c98b4', gum: '#3c748c' } },
    { name: 'Hyperchomp', finish: { body: '#5a38a4', tooth: '#5c6064', eye: '#34a0b4' } },
    { name: 'Zorp!', finish: { body: '#7058a8', lip: '#2cbc50', tooth: '#d0d8d4', eye: '#e83c40' } },
    { name: 'Sunburst', finish: { body: '#fc4414', tooth: '#f8f2ea', eye: '#fcc4ac' } },
  ],

  // --- CozCaps: XP
  k37c21845: [
    { name: 'Pink Pox', finish: { body: '#f83c64', tongue: '#5a48c8', eye: '#b81c40', maw: '#a81c3c' } },
    { name: 'Midweek Metal', finish: { body: metal('#a07838'), tongue: '#3c9c88', eye: metal('#7c5a28'), cross: '#33240f', maw: '#4c3818' } },
    { name: 'Dream machine', finish: { body: marble('#8c3cb0', '#a040b4', '#5c48b8'), tongue: '#f49438', eye: '#50207c', maw: '#401864' } },
    { name: 'Paved Pink', finish: { body: metal('#74787c'), tongue: '#f43458', eye: '#4c5054', cross: '#1d1c20', maw: '#34383c' } },
    { name: 'BGW', finish: { body: '#2c2c30', tongue: '#c8d0e0', eye: '#17161a' } },
  ],

  // --- Booper-Omniclectic: Bruce
  k3f1dbada: [
    { name: 'OG', art: 'bruceveins', finish: { body: '#a8a8b0', eye: '#241e20', maw: '#48484e' } },
    { name: 'Miami', finish: { body: '#10b8bc', eye: '#f83c80', maw: '#0c6c70' } },
    { name: 'Mistletoe', finish: { body: '#b0181c', jaw: '#c8c8cc', eye: '#6c5c5c', maw: '#6c1014' } },
    { name: 'Funkadelic', finish: { body: '#5c28a4', jaw: '#7c7488', eye: '#3c94a4', maw: '#34185c' } },
    { name: 'Neon', finish: { body: '#fc3c9c', jaw: '#5c5458', eye: '#ec1c2c', maw: '#e01868' } },
  ],

  // --- Navacaps: Drooga
  ke4762330: [
    { name: 'Xmas 2018 (Opaque)', finish: { body: '#1c6450', head: '#a02830', eye: '#f4e8dc', nostril: '#6c1820', crest: '#a02830', patch: '#2c8c70' } },
    { name: 'Honeywell', finish: { body: '#747470', eye: '#e8dcc4', nostril: '#3c3c3a', fang: '#f4ece4', crest: '#dc2024', patch: '#747470' } },
    { name: 'Purple Trouble', finish: { body: '#4c2878', eye: '#30b474', nostril: '#281440', fang: '#f0b850', crest: '#38bc80', patch: '#4c2878' } },
    { name: 'Antartic', finish: { body: '#1880b8', head: '#c8dce0', eye: '#1474a8', nostril: '#88a4b0', crest: '#2494c8' } },
    { name: 'Stoned Citric', finish: { body: '#54584f', eye: '#f48420', nostril: '#2c302a' } },
  ],

  // --- Navacaps: Symbio G2
  k7262a9e7: [
    { name: 'OG', finish: { body: '#26262a', eye: '#f1efec' } },
    { name: 'Carnage', finish: { body: '#b01c20', mask: '#26201f', eye: '#f4e4d0', tooth: '#26201f' } },
    { name: 'Anti', finish: { body: '#ecdccc', mask: '#e4d2c0', eye: '#26242a', tooth: '#26242a' } },
    { name: 'Marine Depth', finish: { body: '#20284c', plate: '#f4c030', mask: '#34489c', eye: '#f8cc3c', tooth: '#34489c' } },
    { name: 'Agony', finish: { body: '#f0208c', mask: '#28242a', eye: '#f85888', tooth: '#28242a' } },
  ],

  // --- Ritual Master: Speaker
  k919bb82: [
    { name: 'Proto', finish: { body: '#a4a4bc', lip: '#e8788c', tooth: '#e8dc7c', maw: '#8c3444' } },
    { name: 'Protohomer', finish: { body: '#f6d822', lip: '#987c5c', tooth: '#f4f2f0', maw: '#1d1c20' } },
    { name: 'Feed Me!', finish: { body: fade('z', '#14685c', '#1c9450', '#9ce03c'), lip: '#e42444', tooth: '#dcc8e4', maw: '#6c1024' } },
    { name: 'Retro', finish: { body: '#38282c', lip: '#b01c34', tooth: '#c0dc94', maw: '#3c0c18' } },
    { name: 'Pousse-café', finish: { body: '#e0a090', lip: '#1c6c8c', tooth: '#ece0b4', maw: '#103c50' } },
  ],

  // --- BrewCaps: Regular Guys
  ke2f256d1: [
    { name: 'Red Rover', finish: { body: '#b42830', tooth: '#f4d0c8', gap: '#4c1014' } },
    { name: 'Radiated Randy', finish: { body: '#3cac70', gap: '#1c6440' } },
    { name: 'The Smuckler', finish: { body: '#483078', tooth: '#f0ecf0', gap: '#201438' } },
    { name: 'Rusty Midas', finish: { body: { c: ['#a43c28', '#d09c3c'], mix: 'split' }, gap: '#5c2c18' } },
    { name: 'Mrs. Nesbit 1/1', finish: { body: '#e4e0d4', tooth: '#f6f4f0', lip: '#d02c34', brow: '#5c5850', lid: '#6c6c48', gap: '#6c2024' } },
  ],

  // --- Nightcaps: ETF x HWS: Binge Idol (Idyl Smyl)
  kd39c2300: [
    { name: 'Skunk Mint', finish: { body: '#2c8c74', eye: '#3cb4d8', gum: '#e88c94', tooth: '#f0e4b4', tongue: '#7c6cc4', maw: '#1c2c2c' } },
    { name: 'Bubbleplum', finish: { body: '#28244c', eye: '#c0b42c', gum: '#e07c8c', tooth: '#28282c', tongue: '#1c8448', maw: '#141420' } },
    { name: 'Loudmouth', finish: { body: '#28262a', face: '#dcacb0', eye: '#2c2428', gum: '#cc3c4c', tooth: '#f4ece4', tongue: '#d8242c', maw: '#1d1a1c' } },
    { name: 'Citric Acid', finish: { body: '#a0e020', eye: '#f49c1c' } },
    { name: 'Carrot Currency', finish: { body: '#fc6404', eye: '#8c3cb4' } },
  ],

  // --- Nightcaps: Puppet Master
  kc3ff6a76: [
    { name: 'FireGuppy', finish: { body: '#e8641c', horn: { c: '#ffb81c', clear: 0.3 }, eye: '#2f7fd6' } },
    { name: 'Interworlds', finish: { body: { c: '#5c1a72', flake: '#4a62d8', density: 0.16 }, horn: '#d9c6e4', eye: '#b4b428' } },
    { name: 'Viridian', finish: { body: '#26272a', horn: { c: '#6cc83c', clear: 0.3 }, eye: '#22a85c' } },
    { name: 'Freshmaker', finish: { body: marble('#e6ecd2', '#dfe9dc', '#b4d2dc'), horn: metal('#c4ccd0'), eye: '#f0487c' } },
    { name: 'Copper Sulphate', finish: { body: '#1c68c8', horn: { c: '#2f84e4', clear: 0.4 }, eye: metal('#c0623c') } },
  ],
  // --- Zorbcaps: Orxplorer
  kc9d13345: [
    { name: 'Alchemist', finish: { body: '#6c50a8', strap: '#d8602c', rim: metal('#a87848'), lens: '#38c8a0', eye: '#38c8a0', tooth: WHITE } },
    { name: 'Advicer (OG)', finish: { body: '#149060', strap: '#e0622c', rim: metal('#b4bac8'), lens: '#d4dcec', eye: '#1c1a1c', tooth: WHITE } },
    { name: 'Chrysopoeia', finish: { body: metal('#c89a48'), strap: '#d8602c', rim: metal('#a08458'), lens: '#a8b098', eye: '#5c4a2c', tooth: '#f0ead8' } },
    { name: 'Gravedigger', finish: { body: marble('#a8a298', '#b8b2a8', '#8e8880'), strap: '#2a292c', rim: '#2a292c', lens: '#e84040', eye: '#e03434', tooth: '#ec5868' } },
    { name: 'Pumpkin Orange', finish: { body: '#d0701c', strap: '#242326', rim: '#2a2a30', lens: '#5c80a0', eye: '#1c1a1c', tooth: '#d4d4ec' } },
  ],
  // --- Zorbcaps: Golem v3
  k12cc91be: [
    { name: 'Musculus', finish: { body: '#eeebe6', block: '#f2efe8', teeth: '#26262a', jaw: '#46464a', eye: '#1c1a1c' } },
    { name: 'Valley', finish: { body: '#f0a0ac', block: '#ec5468', teeth: '#b4d83c', jaw: '#f2c8cc', eye: '#f08a2c' } },
    { name: 'Shaded Jasper', finish: { body: '#12a294' } },
    { name: 'INGKA', finish: { body: { ...marble('#2e6cb0', '#4a7ca0', '#8ca070', '#dcc050', '#e4c84c'), scale: 0.7 }, eye: '#8c4048' } },
    { name: 'Muddy', art: 'golemthreemuddy', finish: { body: '#a84a28', teeth: '#e6dccc', jaw: '#e6dccc', eye: '#5c2a1a' } },
  ],
  // --- Zorbcaps: Golem v2
  k65cba128: [
    { name: 'Reanimated Golem', finish: { body: '#6c4cb0', eye: '#34ccb0' } },
    { name: 'Carbon', finish: { body: '#4a4a50', eye: '#f47c1c' } },
    { name: 'Lagoon', finish: { body: marble('#e4eef6', '#a8cdea', '#5c9cd4', '#dce8f2'), eye: '#6a8ca8' } },
    { name: 'Blastzone', finish: { body: fade('z', '#2474b4', '#3c7c8c', '#5c8478', '#648474'), eye: '#f48428' } },
    { name: 'Drax', finish: { body: marble('#a83434', '#6c5a5c', '#b03a38', '#7c6464'), eye: '#4c2024' } },
  ],
  // --- Ritual Master: Xeno Watcher
  k909e035d: [
    { name: 'Skelly', finish: { body: '#bcd0d8', ring: '#7c929c', eye: '#b01c44', nose: '#26262a', jaw: '#8ca0aa', tooth: '#dce6ea', mouth: '#1e1e22', fang: '#dce6ea', seam: '#5c6c74' } },
    { name: 'Samurai', finish: { body: '#c42840', ring: '#8c2030', eye: metal('#c8a448'), nose: metal('#e0bc58'), jaw: '#b82438', tooth: metal('#cca44c'), mouth: '#7c1c2c', fang: '#cc3048', seam: metal('#cca44c') } },
    { name: 'Deep Space (Yellow Eyes)', finish: { body: '#4a2438', ring: '#2c2630', eye: '#fcc828', nose: '#34b8d8', jaw: '#3a3642', tooth: '#4c4854', mouth: '#1e1a20', seam: '#2c2630' } },
    { name: 'B&W', finish: { body: '#242326', ring: '#3a383c', eye: '#eceae6', nose: '#eceae6', jaw: '#e8e6e2', tooth: '#f2f0ec', mouth: '#dcdad6' } },
    { name: 'Silver Slime', finish: { body: '#8cbc34', ring: '#5c8428', eye: '#e6e4e8', nose: '#e0dee0', jaw: '#84b430', tooth: metal('#c4c4c0'), mouth: '#4c6824', fang: '#94c43c', seam: metal('#b4b4ac') } },
  ],
  // --- Ritual Master: Protoplasmoid v3 (Windowlicker)
  k5fecb260: [
    { name: 'Icy Veins', finish: { body: { c: '#3c94bc', clear: 0.6, flake: '#a8e8f0', density: 0.12 }, skull: '#dce8ea', socket: '#1c6c94', eye: '#a4d4bc', nose: '#3478b4', tongue: '#58c4a0' } },
    { name: 'Creeper', finish: { body: { c: '#74384c', clear: 0.5 }, skull: '#c0929a', socket: '#6c1c3c', eye: '#f6e8ec', nose: '#5c1c34', tongue: '#c42434' } },
    { name: 'Harlequin Horror', finish: { body: { c: '#7434a4', clear: 0.5 }, skull: '#f4a4c4', socket: '#b42c7c', eye: '#f27c94', nose: '#e8384c', tongue: '#34b464' } },
    { name: 'Vegetable Lasagna ( HP)', finish: { body: { c: '#74881c', clear: 0.6 }, skull: '#dca4d4', socket: '#2c1c44', eye: '#f49c1c', nose: '#4c2c84', tongue: '#a42824' } },
    { name: 'Pennywise (HP)', art: 'windowlickerpennywise', finish: { body: { c: '#d88c24', clear: 0.6 }, skull: '#e6e2da', socket: '#4c4644', eye: '#fcbc14', nose: '#b41c24', tongue: '#d4202c' } },
  ],
  // --- Kaphaus: Gatekeeper
  k2585c84e: [
    { name: 'O’ji', finish: { body: '#5838b4', mask: '#dcdce0', eye: '#17151a', hole: '#3c2488', pipe: '#b4dc3c' } },
    { name: 'Lucifer', art: 'gatekeeperlucifer', finish: { body: '#cc2430', eye: '#17151a', hole: '#1e1c20' } },
    { name: 'Anubis', finish: { body: metal('#a88c4c'), mask: '#24485c', eye: '#e02030', hole: '#3c2c1c' } },
    { name: 'Drake', finish: { body: '#2c7ce4', mask: '#90c8f0', chin: '#b4dcf4', eye: '#2c7ce0', hole: '#1c58b4' } },
    { name: 'Honeyhell', finish: { body: '#a8a8a8', mask: '#f0f0f0', eye: '#e01c30', hole: '#747474' } },
  ],
  // --- PrimeCaps: Lurv v2
  kd0c7788a: [
    { name: 'Live, lav, lurv', finish: { body: '#f0eeec', patch: '#5c585c', eye: '#9c6cac', heart: '#7c4c84' } },
    { name: 'Breaker Fun', finish: { body: '#9c6cd4', eye: '#7c6474', paw: '#7c5c74', heart: '#28a8ac' } },
    { name: 'Two Sizes too Small', finish: { body: '#d41c28', trim: '#f2f0ee', face: '#58c83c', eye: '#dc2c30', paw: '#58c83c', heart: '#26262a' } },
    { name: 'Faux Fuzz', finish: { body: '#80502c', patch: '#3c2844', eye: '#2c2c30', paw: '#f4f2f0', heart: '#302468' } },
    { name: 'Uptown Funk', finish: { body: '#10a8bc', patch: '#f03cb0', eye: '#e8d41c', heart: '#e4dc18' } },
  ],
  // --- PrimeCaps: Lurv
  kb12b6052: [
    { name: 'Sun Sprite', finish: { body: '#fcc818', patch: '#34204c', eye: '#38a4d8', paw: '#f4ecdc', heart: '#dc2c30' } },
    { name: 'Rosa Eden', finish: { body: '#f8a0bc', patch: '#34a4dc', eye: { c: '#2478b8', flake: '#a8dcf4', density: 0.3 }, paw: '#f8a8c4', heart: '#1c64a8' } },
    { name: 'Miami Fever', finish: { body: '#28262a', patch: '#f468a8', eye: '#64bccc', mouth: '#64bccc', paw: '#f468a8', heart: '#64bccc' } },
    { name: 'Sea Shocks', finish: { body: '#c4c8d0', patch: '#7ce848', eye: '#2c58b4', paw: '#2850a8', heart: '#222838' } },
    { name: 'Countdown King', finish: { body: '#cdb090', patch: '#54382c', eye: '#222024', paw: '#f0ece4', heart: '#2c78b0' } },
  ],
  // --- SodieCaps: Summoner
  k6978d686: [
    { name: 'Skeletor', finish: { body: '#78a8e0', hat: '#8c2c90', skull: '#b8dc48', socket: '#1e1c1e', tooth: '#d4e460' } },
    { name: 'Taste the Rainbow', art: 'summonerrainbow', finish: { body: '#58acdc', hat: '#8c6248', skull: '#f2f2f0', socket: '#1e1c1e' } },
    { name: 'Trinket (Cold Cast Copper)', finish: { body: metal('#b0664a'), tray: '#5c3428', hat: metal('#b87258'), skull: metal('#c07a5c'), socket: '#3c241e', tooth: metal('#d09478') } },
    { name: 'Blue Alert', finish: { body: '#a8a494', hat: '#1c54b0', skull: '#dcd8cc', socket: '#5c5c58', eye: '#54748c' } },
    { name: 'Back For Blood', art: 'summonerblood', finish: { body: '#b81c20', hat: '#eceae6', skull: '#a8a8a8', socket: '#3c3c3e', tooth: '#e8e0cc' } },
  ],

  // --- GTB: Stereo Bandit
  kb1b31c98: [
    { name: 'Original Bandit', finish: { body: '#ece6da', frame: '#f6f5f2', left: '#1c84d4', right: '#dc1c30' } },
    { name: 'Code Red', finish: { body: '#2c2b30', fold: '#d4d4d8', point: '#d8d8da', frame: '#f4f4f2', left: '#cc1c1c', hat: BLACK, brim: '#f1efec' } },
    { name: 'Papa Smurf', finish: { body: '#2c78b8', point: '#eef0f4', frame: '#2c80c4', left: '#c4d8ec', hat: '#b81c1c' } },
    { name: 'Keeper of the Flame', finish: { body: '#33302c', fold: { c: ['#7c8424', '#c8741c', '#6c7424'], mix: 'marble' }, point: '#f4a818', frame: '#2c2623', left: '#b87420', hat: '#2a2a2c', brim: '#f0b41c' } },
    { name: 'Original Outlaw', finish: { body: '#5a5864', fold: '#b4b2bc', point: '#dcdbe0', frame: '#f4f3f0', left: '#d8242c', right: '#2470d0', hat: '#9c5c24' } },
  ],

  // --- Hot Keys Project: Specter
  k6bb0a89b: [
    { name: 'Black / Gold', finish: { body: '#2a3440', mask: '#e8e6da', rim: metal('#c8a040'), lens: '#d01c2c', ring: '#25282c', plug: metal('#c8a848'), can: metal('#c0a04c') } },
    { name: 'Miami', finish: { body: '#8cd8f0', mask: '#2b2b30', rim: '#d8486c', lens: '#8cb0cc', ring: '#7ccce8', plug: '#dc5474', can: '#dc5474' } },
    { name: 'Lime', finish: { body: '#8cc03c', mask: '#97979b', rim: '#2a2a2c', lens: '#8cc850', ring: '#828288', plug: '#242426', can: '#a8a8ae' } },
    { name: 'Maritime', finish: { body: '#1c48d4', mask: '#58585e', rim: '#77777d', lens: '#1c3c94', ring: '#58585e', plug: '#f4cc1c', can: '#f8cc18' } },
    { name: 'Eva', finish: { body: '#6c74dc', stud: '#f09030', mask: '#30303c', rim: '#30303c', lens: '#b8b81c', ring: '#e88c34', plug: '#6474dc', can: '#84e03c' } },
  ],

  // --- Ritual Master: Insectoid
  ke954b588: [
    { name: 'Lilac Bug (HP)', finish: { body: '#8c60b8', eye: '#e0a81c', feeler: '#8058ac', claw: '#8c1420', mouth: '#2c2428' } },
    { name: 'Grass Green', finish: { body: '#54cc40', eye: '#34a0b4' } },
    { name: 'Fire Ant', finish: { body: '#c4142c', eye: '#1c181a' } },
    { name: 'Story Book (HP)', finish: { body: marble('#e08c1c', '#c46414', '#e8a43c'), eye: '#2484d4', feeler: '#2470b8', claw: '#a01c30', mouth: '#2ca42c' } },
    { name: 'Purple Ice', finish: { body: { c: '#a03cd8', clear: 0.35 }, eye: '#d0ec5c' } },
  ],

  // --- SodieCaps: Poser: Nubbinator Collaboration
  k8dacbeda: [
    { name: 'Unreal Relax', finish: { body: '#d08a5c', ear: '#eca838', muzzle: '#f1ece2', bear: '#4a2c20', face: '#fbe8de', eye: '#f4efe8', tooth: '#f6f2ea', tongue: '#f0a0b0', string: '#c4c4c8', mouth: '#7c3c40' } },
    { name: 'Mmm Donuts', art: 'poserdonut', finish: { body: '#f04ca0', ear: '#f0a04c', muzzle: '#f04ca0', bear: '#d88c48', face: '#e8d02c', eye: '#f6f4f0', lip: '#9c948c', tooth: '#f4f1ea', tongue: '#d42c34', string: '#f04ca0' } },
    { name: 'Community Clown', art: 'poserclown', finish: { body: '#2c2c30', ear: '#8c34c8', muzzle: '#2c2c30', bear: '#6c3cd0', face: '#ece6dc', eye: '#4a4a4e', cross: '#f0cc1c', lip: '#1c5cc8', tooth: '#f4e8c8', tongue: '#e82c1c', string: '#8434c0' } },
    { name: 'Corrosive Corpse', finish: { body: '#46465e', ear: '#77779c', muzzle: '#57576f', bear: '#c83c84', face: '#74b8b2', eye: '#eef0ec', cross: '#1f4c4c', lip: '#a4ec2c', tooth: '#3c6c68', tongue: '#a4ec2c', string: '#46465e', mouth: '#1c3030' } },
    { name: 'Yeti', finish: { body: '#eceef2', ear: '#94c4f0', muzzle: '#f2f4f8', bear: '#94c4f0', face: '#8cc0f4', eye: '#f4f5f7', tooth: '#eceef4', tongue: '#c4bcdc', string: '#94c4f0', mouth: '#3c5080' } },
  ],

  // --- Alpha Keycaps: Jedi Blinker
  kd88fe1bd: [
    { name: 'Midnight Disco', finish: { body: '#1c2c78', eye: '#f02c70' } },
    { name: 'Wookiees', art: 'blinkerwookiees', finish: { body: '#242226', fur: '#94683c', eye: '#1c1a1c', nose: '#3c3a40' } },
    { name: 'Mrs Grey', finish: { body: '#f0eff0', fur: '#ccd0d8', eye: '#8c929c', nose: '#eceef0' } },
    { name: 'Gamma Radiation', finish: { body: '#1c1c20', fur: '#1cbc4c', eye: { c: '#d0f42c', glow: '#d0f42c' }, nose: '#ecf4b0' } },
    { name: 'Miami Vice', art: 'blinkermiami', finish: { body: '#1f1f22', fur: '#2c2c30', eye: '#1c8cd8', nose: '#f0ec94' } },
  ],

  // --- Archetype: ExoKolk
  k14557300: [
    { name: 'Apex', finish: { body: metal('#4c585c'), tip: metal('#4c585c'), helmet: '#148c5c', light: '#9cdca0', neck: '#2c3438', base: '#28292c' } },
    { name: 'Buckethead', finish: { body: '#ececee', tip: '#25262a', helmet: '#f2f2f4', light: '#48484e', node: '#ececee', neck: '#2a2a2e', base: '#34353a' } },
    { name: 'Ares', finish: { body: '#c4b4ac', tip: '#a82c34', helmet: '#d0c4bc', light: '#e08838', neck: '#8c1c28', base: '#302b2c' } },
    { name: 'Liberty', finish: { body: '#5cacb4', tip: '#5cacb4', helmet: '#8c949c', light: '#cc3458', neck: '#30343a', base: '#26262a' } },
    { name: 'Ikonos', finish: { body: '#24304c', helmet: '#e0b030', light: '#e0b030', neck: '#1c2438', base: '#5c6068' } },
  ],

  // --- Nightcaps: Half-Shell v1
  kb33e4c58: [
    { name: 'Red Lacquer', finish: { body: '#e01c20' } },
    { name: 'Goldfinger', finish: { body: metal('#d08c1c') } },
    { name: 'Double Dutch Prototype', art: 'halfshelldutch', finish: { body: '#d8842c', shell: '#e4241c', rim: '#f0eee8' } },
    { name: 'Neptune', finish: { body: { ...flaked('#1484c0', '#64c4ec', 0.15), clear: 0.25 } } },
    { name: 'Pulsate', finish: { body: '#2cb4b0', shell: { c: ['#4a4c50', '#4a4c50', '#58b8b4', '#3c3e44'], mix: 'marble', metal: true }, rim: metal('#54565c') } },
  ],

  // --- Ritual Master: Helmutt
  kd41f3508: [
    { name: 'Nautilus Beta', finish: { body: '#2454c8', snout: '#2c4484', strap: '#2c60d4', rivet: '#c8d82c' } },
    { name: 'October Rust', finish: { body: metal('#904430'), snout: metal('#a0604c') } },
    { name: 'Bone', finish: { body: '#cfc7a4', slot: '#6c6450' } },
    { name: 'Pinky', finish: { body: '#f4c4cc', snout: '#a838b0', slot: '#a87480' } },
    { name: 'Silver/Nickel (Color Test)', finish: { body: metal('#a8a698'), snout: metal('#988468') } },
  ],

  // --- Navacaps: Pokcap G2
  k61bd4719: [
    { name: 'Jin', finish: { body: flaked('#8c7c40', '#d8cc88', 0.25), nostril: '#4c4220', eye: '#c42c44', tusk: '#f2f2f4' } },
    { name: 'Data Hunter', finish: { body: '#ec5414', nostril: '#8c2c0a', eye: '#1c64c0', tusk: '#f4f4f4' } },
    { name: 'Yin', finish: { body: flaked('#74808a', '#c4ccd4', 0.25), nostril: '#3a424a', eye: '#f03ca8', tusk: '#64686e' } },
    { name: 'Alpinia', finish: { body: '#dc241c', nostril: '#7c1212', eye: '#f0b01c', tusk: '#1f1d20' } },
    { name: 'Anachyst', finish: { body: { c: '#5c2c84', clear: 0.2 }, nostril: '#301648', eye: '#b8d4dc', tusk: '#f4f4f4' } },
  ],

  // --- Symbio Keys: Fenrir V2
  kb9b67d86: [
    { name: 'Lazurite Regular', finish: { body: '#2054cc', ear: '#2c60d8', mask: '#f0f0ee', patch: '#2450b8', brow: '#a8883c', nose: '#2454c8', lock: '#a89050', crown: '#f0c42c' } },
    { name: 'Faceless', finish: { body: '#232226', ear: '#7c3450', mask: '#ece2de', brow: '#8c3c58', eye: '#4a4448', beard: '#1e1d20', lock: '#9c3c64', crown: '#7c3450' } },
    { name: 'Deep Forest', finish: { body: '#16705c', ear: '#2c9c84', mask: '#38bca0', patch: '#1c3838', muzzle: '#2c9c88', brow: '#8cd4b4', eye: '#8ce4cc', beard: '#3ca880', lock: '#5cb890', crown: '#24403c' } },
    { name: 'Tumapels Fen Arok', finish: { body: '#2c2620', ear: '#c42430', mask: metal('#c08c3c'), brow: '#2a2422', eye: '#f0eee8', muzzle: '#e0a890', beard: '#1c7c40', lock: metal('#c08c3c'), crown: '#c42430' } },
    { name: 'Gateaux', finish: { body: '#ec94b0', ear: '#f0d060', mask: '#6c342c', brow: '#7cd4e0', eye: '#f0d040', muzzle: '#74ccdc', nose: '#f0a0b8', lock: '#f0dc6c', crown: '#f0d060' } },
  ],

  // --- Bad and Booj Keys: Daffy v3
  k35b3b98d: [
    { name: 'OG', finish: { body: '#34323a', bill: '#ee7c2c', white: '#ece8f6', iris: '#8a62d4', pupil: '#ece8f6' } },
    { name: 'Dogtown', finish: { body: '#4c349c', bill: '#58b89a', lip: '#e83484', white: '#f4ece6', iris: '#f43c94', pupil: '#cfd8dc' } },
    { name: 'Cowabunga Dude Leonardo', finish: { body: flaked('#5c9a4c', '#c8e08a', 0.12), mask: '#3c96dc', bill: '#8a5a3e', white: '#f4f2f0', iris: '#1c1a1e', pupil: '#f4f2f0' } },
    { name: 'Covid Giveaway', finish: { body: flaked('#7aa83c', '#e0d060', 0.25), bill: '#eeeeea', lip: '#26262a', white: '#f4707c', iris: '#f0b83c', pupil: '#1f1d20' } },
    { name: 'Angel Dust', finish: { body: '#eef0fa', bill: metal('#c08a34'), white: '#1e1c28', iris: '#b8863a', pupil: '#1e1c28' } },
  ],
  // --- Bad Habit Caps: The Graduate
  k2eef150: [
    { name: 'OG', finish: { body: '#4a3028', ear: '#a98a80', white: '#eef2f0', irisL: '#ef4fb0', irisR: '#26282c', lidL: '#c8e645', lidR: '#f0509c', pupilL: '#f6dce8', pupilR: '#a4ee50', nose: '#3a2a26', muzzle: '#c08a76', ray: '#f7b6dc' } },
    { name: 'Summer Wave', finish: { body: '#4f49a8', ear: '#a89ae0', white: '#eef2e4', irisL: '#5cc0bc', lidL: '#f1efe4', pupilL: '#f4f2ea', nose: '#433d84', muzzle: '#9a88cc', ray: '#e09aa4' } },
    { name: 'Laser', finish: { body: '#2c2b34', ear: '#f07486', white: '#a8e4ee', irisL: '#4a5ee0', lidL: '#f27284', pupilL: '#e8708c', nose: '#52ccf0', muzzle: '#3444c4', ray: '#74c0f0' } },
    { name: 'Frostbite', finish: { body: '#2a66e0', ear: '#d6e6fa', white: '#d4e6f8', irisL: '#8c8890', lidL: '#ee8a9c', pupilL: '#f2ccce', nose: '#f59aa8', muzzle: marble('#e2526c', '#f08a9a', '#e86478'), ray: '#e4dce4' } },
    { name: 'Gold Rush', finish: { body: metal('#c9a13a', '#f0d070', 0.06) } },
  ],
  // --- IISUDAS STUDIO: CYCLOPS MONSTER
  k16a03fb2: [
    { name: 'Dracula', art: 'cyclopsdracula', finish: { body: '#e6e0d2', hair: '#2a2a30', ball: '#efebe0', iris: '#c62630', gum: '#a82630', tooth: '#ece6da', gap: '#4a1218' } },
    { name: 'MC', art: 'cyclopsclown', finish: { body: '#f0c020', hair: '#e02a24', ball: '#f7f5f2', iris: '#d42a24', gum: '#cc2622', tooth: '#f4f2ee', gap: '#5a1414', ear: '#f2d24a' } },
    { name: 'HFO', art: 'cyclopscross', finish: { body: '#2a8ca4', hair: '#4a3490', ball: '#ece4d4', iris: '#46338e', gum: '#2a2a2e', tooth: '#e4d8c4', gap: '#141416' } },
    { name: 'Jason', art: 'cyclopsmask', finish: { body: '#8a5a44', hair: '#2e2e34', ball: '#efe6da', iris: '#26262a', gum: '#2c2c30', tooth: '#5a6078', gap: '#141416' } },
    { name: 'YINYANG', art: 'cyclopsyinyang', finish: { body: '#eeeef0', hair: '#2a2a30', ball: '#f2f2f4', iris: '#cc2430', gum: '#c4222c', tooth: '#f2f0ee', gap: '#4c1016' } },
  ],
  // --- B.o.B Handcraft: Skeleton Gengar
  k40b4847e: [
    { name: 'K010 OG', finish: { body: '#6a4cc0', bone: '#ece6c8', tooth: '#ece8da', eye: '#ea3a2a' } },
    { name: 'K009 Red', finish: { body: '#e02832', bone: '#3a3a46', tooth: '#eae4da', eye: '#d8dede' } },
    { name: 'K012 Toxicant', finish: { body: '#34343a', bone: { c: '#5c5e66', clear: 0.35, flake: '#8fe0d0', density: 0.1 }, horn: { c: '#d4d8dc', clear: 0.6 }, tooth: '#ecdcd0', eye: '#b4d848' } },
    { name: 'K001', finish: { body: '#3a3a40', bone: '#b878ea', tooth: '#eeeeec', eye: '#9ade5a' } },
    { name: 'K005', finish: { body: '#4e5c92', bone: '#58d4c4', tooth: '#eeeef0', eye: '#e8ecf0' } },
  ],
  // --- Gooey Keys: Hecky
  k68afe443: [
    { name: 'Ronin', finish: { body: '#34383e', face: '#c4323c', horn: '#d64650', socket: '#2c2a2c', eye: '#d8b478', tooth: '#f0e6b8', rope: '#ece0a8' } },
    { name: 'Steamboat Hecky', art: 'heckypie', finish: { body: '#2f3032', face: '#aab0ac', socket: '#26262a', eye: '#f2f2f0', nose: '#3c3e40', tooth: '#f4f2ee' } },
    { name: 'Pop', finish: { body: '#c084c8', face: '#8a68cc', eye: '#8ce4c4', tooth: '#eeecaa', mouth: '#3c2858' } },
    { name: 'Robo', finish: { body: '#b8baba', face: '#a2a4a6', eye: '#e23a34', tooth: '#b8baba', mouth: '#3a3b3e' } },
    { name: 'Panels no.2', art: 'heckydot', finish: { body: '#e4c010', face: '#1c8a86', socket: '#1a5c60', eye: '#e89a28', tooth: '#d42c34', mouth: '#4a1420' } },
  ],
  // --- Bro Caps: Bowsette
  k774b08ae: [
    { name: 'OG', finish: { body: '#ecc81e', skin: '#f2d2c0', iris: '#3a6ce0', horn: '#ece6d4', crown: metal('#b09a50'), jewel: '#dc2a2a', mouth: '#f03a40', drop: '#3a70dc', stud: '#9a9ca2' } },
    { name: 'Eva 01', finish: { body: '#5c448c', skin: '#eec2a4', iris: '#ecd22c', horn: '#38e04c', crown: '#ee7a28', jewel: '#2c2a30', mouth: '#f03a38', drop: '#f07e2c', stud: '#38dc4c' } },
    { name: 'Muted', finish: { body: '#e4dcf4', skin: '#eadcf0', iris: '#5c9ee8', pupil: '#cfe4f8', horn: '#f0eef4', crown: '#3e3e64', jewel: '#8c7cd0', mouth: '#d8608a', drop: '#3c3e60', stud: '#ece6f4' } },
    { name: 'Raven', art: 'bowsettetears', finish: { body: '#38383e', skin: '#eeeef0', white: '#26262a', iris: '#74767c', horn: '#eeeef0', crown: '#3c3c42', mouth: '#1f1f23', fang: '#c4c4c8', drop: '#34343a', stud: '#8a8a90' } },
    { name: 'Harley', art: 'bowsetteharley', finish: { body: '#f2e6b4', skin: '#f6e6e2', iris: '#3a5cb0', horn: { c: ['#8c2030', '#24346c'], mix: 'split', axis: 'x' }, crown: '#9aa0ac', jewel: '#8c2030', mouth: '#f08c98', drop: { c: ['#8c2030', '#24346c'], mix: 'split', axis: 'x' }, stud: '#e6e4e0' } },
  ],
  // --- SM caps: SM x Bro Caps- Bang Bowsette
  k4fdde307: [
    { name: 'Oblivion', art: 'bangstuds', finish: { body: '#5a5c62', skin: '#ecd4c6', skull: '#efefee', iris: '#a050d0', horn: '#4cb4f0', mouth: '#e83a28', fang: '#8cf07c', drop: '#84ec74', stud: '#f0b428', medal: '#8e9096', relic: '#f0f0ee', socket: '#3c3e44' } },
    { name: 'Lucky star', finish: { body: '#2c5ed8', skin: '#eed8d2', skull: '#eeeef4', iris: '#2ca88c', pupil: '#d8f0dc', horn: '#5a1c2c', mouth: '#ea84a0', drop: '#48e070', medal: '#4c30a8', relic: '#efeff2' } },
    { name: 'Eddies', finish: { body: '#7a4cc4', skin: '#ecdcd8', skull: '#4aa81c', iris: '#3c8cc4', horn: '#6cd820', mouth: '#e86c84', drop: '#dc2838', stud: '#ecd42c', medal: '#74767e', relic: '#6e44bc', socket: '#8a2a34' } },
    { name: 'Anya Forger', art: 'bangeye', finish: { body: '#f48ea4', skin: '#f6dfd2', skull: '#f6f0e8', iris: '#1c8c5a', horn: '#2c2a2c', mouth: '#dc6cb0', drop: '#ecd05c', medal: '#2a282a', relic: '#e8c84c', socket: '#1c7a4c' } },
    { name: '9009 Pink', finish: { body: '#cc8492', skin: '#f0dcd8', skull: '#94988c', iris: '#94b8b0', pupil: '#c87c84', horn: '#cfd4c4', mouth: '#e08490', drop: '#7cac9c', medal: '#80ac9c', relic: '#d8d8d2' } },
  ],
  // --- Animech: Mecko
  k5779c10b: [
    { name: 'Latenight', finish: { body: '#ee78b0', wheel: '#5c3094', hub: '#c056c8', shield: '#1c8c96', horn: '#3cb8bc', snout: '#f08cbc', plate: '#34aeb0', brow: '#1f8088', face: '#ffeec8', eye: '#3a205c', nose: '#d83878', bolt: '#24a09c', cuff: '#1c8f90', chest: '#a45cc4', foot: '#1f7c86', strap: '#5c3094' } },
    { name: 'Carbon', art: 'meckosoot', finish: { body: '#f08220', wheel: '#6c6462', hub: '#ee7a1e', shield: '#f2f0ec', horn: '#f09030', snout: '#bcb4ae', plate: '#6a6260', brow: '#c4bab2', face: '#fff4ea', eye: '#e8701c', nose: '#5c5452', bolt: '#a49a94', cuff: '#f0eae2', chest: '#4a4238', foot: '#f08228', strap: '#cfc4ba' } },
    { name: 'Mono', art: 'meckolines', finish: { body: '#30383a', wheel: '#2c3234', hub: '#e4eaea', shield: '#4c5c5e', horn: '#7c8686', snout: '#dfe5e5', plate: '#66757a', brow: '#dfe6e6', face: '#fff0d0', eye: '#23282a', nose: '#6e7674', bolt: '#5f6e74', cuff: '#eceeec', chest: '#566264', foot: '#4a585c', strap: '#c4d0d0' } },
    { name: 'Snowy', finish: { body: '#4ab8e4', wheel: '#2c58ac', hub: '#eaf4fa', shield: '#a47a44', horn: '#d0e6f4', snout: '#dcc23c', plate: '#eef6f6', brow: '#5cc4c8', face: '#ffe6cc', eye: '#28407c', nose: '#cf8c4c', bolt: '#3c5298', cuff: '#e4c444', chest: '#3ca0e0', foot: '#2c50a4', strap: '#a4dcf0' } },
    { name: 'Mictlan', art: 'meckopaint', finish: { body: '#3a3440', wheel: '#ea3c70', hub: '#4c9cc4', shield: '#9a50b8', horn: '#54a4cc', snout: '#6a646e', plate: '#9450b0', brow: '#ec6448', face: '#ffffff', eye: '#2c2630', nose: '#e84498', tooth: '#8c8694', lip: '#25222a', bolt: '#e4407c', cuff: '#54b4d0', chest: '#8c4cb0', foot: '#f0563c', strap: '#58b4d4' } },
  ],
  // --- Sinpra Caps: Tengu V2
  k467e8c1d: [
    { name: 'OG', finish: { body: '#d42a54', brow: '#2f2f36', mouth: '#33323a', eye: '#f0ece0' } },
    { name: 'Polybius', art: 'tengupaint', finish: { body: '#30323a', brow: '#3c3e46', mouth: '#ec4450', eye: '#f2efe8' } },
    { name: 'EVA-01', finish: { body: '#8452a4', brow: '#34e860', mouth: '#30e45c', eye: '#f88a20' } },
    { name: 'Higanbana', finish: { body: '#2e2f33', brow: '#cc2a30', mouth: metal('#e0a42c'), eye: metal('#e4aa30') } },
    { name: 'Handarbeige', art: 'tenguplay', finish: { body: '#e8e2d2', brow: '#2c62cc', tuft: '#44d23c', mouth: '#cc2234', eye: '#f6f5f2' } },
  ],
  // --- Bad and Booj Keys: CKC x BAD Tamagotchu
  k9a98b58f: [
    { name: 'Bad & Boo (/10)', art: 'tamaboo', finish: { body: '#eeeeea', lining: '#26262a', screen: '#26282c', left: '#3ca4ac' } },
    { name: 'Droolshot (/10)', art: 'tamasmile', finish: { body: '#74767e', lining: '#4a4c54', screen: '#34b4bc', left: '#e03430', middle: '#f0cc2c', right: '#3a78dc' } },
    { name: 'Stormtrooper', art: 'tamatrooper', finish: { body: '#f0d4b8', lining: '#26242a', screen: '#ead8bc', left: '#29272b' } },
    { name: 'Cursed Greg', art: 'tamagreg', finish: { body: '#e6d63c', lining: '#26262e', screen: '#4a6484', left: '#3464d4', middle: '#eceaf4', right: '#d42c30' } },
    { name: 'Pink Death', art: 'tamaskull', finish: { body: '#f47c80', lining: '#f0eee6', screen: '#34383a', left: '#f4eaec' } },
  ],

  // --- Bogan Caps: Curmudgeon
  k3c61115b: [
    { name: 'Deadtooth', finish: { body: '#908e86', eye: '#e8d83a', eye2: '#7f9aa2', tooth: '#f2efe6', gap: BLACK, stud: '#c4152f' } },
    { name: 'Conjugal Perpes', finish: { body: { c: '#5a2bc4', flake: '#e0a860', density: 0.05 }, eye: '#3a2a8c', tooth: { c: '#7a6fd0', flake: '#e8b878', density: 0.4 } } },
    { name: 'Toxic Toad Spawn', finish: { body: clear('#7fdc1c', 0.2) } },
    { name: 'Hillier Dip', finish: { body: '#d85fa8' } },
    { name: 'Mens Room (Simp Variant)', art: 'curmudgeonsimp', finish: { body: '#d9cfe2', brow: '#3a2620', nose: '#ee8fc0', eye: '#aeb4de', tooth: '#f4f6f2', stud: '#a9b4e2' } },
  ],

  // --- Anomaly Caps: Faceplant
  k8732de37: [
    { name: 'Corrected', art: 'faceplantband', finish: { body: '#eef0ea' } },
    { name: 'SpongeBob', art: 'faceplantsponge', finish: { body: '#f0e21c', lash: '#1c1a14' } },
    { name: 'Stoned', art: 'faceplantstoned', finish: { body: '#6fc498', lid: '#8a5cc0', lash: '#b8203c', lip: '#8f62c8' } },
    { name: 'Cotton candy', art: 'faceplantcandy', finish: { body: '#5cc3d6', lid: '#e2a0a4', lash: '#4cb4cc', lip: '#e2a0a4' } },
    { name: 'Chroma', finish: { body: '#4a3a5c', face: { ...fade('z', '#4c3c60', '#4c5c84', '#509cb4', '#62c4d4'), metal: true }, lash: '#2c2440' } },
  ],

  // --- Bro Caps: UMAD
  k2936ddff: [
    { name: 'Geekhack', finish: { body: '#ff5a0c', eye: '#3a3634', teeth: '#34343a' } },
    { name: 'The Engineer', finish: { body: '#e6e8ec', eye: '#4c5058', teeth: '#5c626e' } },
    { name: 'Liberal Blue', finish: { body: '#1c50b0', eye: '#e4e6ea', teeth: '#f0f0ee' } },
    { name: 'Galactus', finish: { body: '#a01c5c', eye: '#b4d818', teeth: '#c8f01c' } },
    { name: 'Gold', finish: { body: metal('#b07a34') } },
  ],

  // --- Rath: Sapling v2
  k268f7896: [
    { name: 'Krillin V2', art: 'saplingdots', finish: { body: '#cfc79c', brow: '#1b1a1c', eye: '#17161a', mouth: '#eceae0' } },
    { name: 'Sunset Lover V2', finish: { body: fade('z', '#a07cc4', '#a884c4', '#c0809c', '#e07a48', '#e07446', '#c23460'), eye: '#f2f0ee' } },
    { name: 'GMK Deku V2', art: 'saplingdeku', finish: { body: '#22b096', brow: '#1a1a1e', eye: '#f2f0ec', eye2: '#1a191c' } },
    { name: 'Onetreeplanted (Blue) V3', finish: { body: { c: '#8a6a4c', flake: '#d8b070', density: 0.05 }, crown: metal('#2f8fe0'), eye: '#5c6670' } },
    { name: 'Necro-Lite V3', art: 'saplingdrool', finish: { body: '#9270d0', crown: fade('z', '#7a5cb0', '#4a3a58'), eye: '#1a191e' } },
  ],

  // --- KBK-KWK: Conspire
  k5fa82a34: [
    { name: 'Relic', finish: { body: '#1f5c50', scarf: metal('#8a6a34'), face: metal('#a07c3c'), eye: '#3aa890' } },
    { name: 'Razzled', finish: { body: '#1f86c4', scarf: metal('#2496cc'), face: metal('#2ea6d4') } },
    { name: 'BananaRama', finish: { body: '#f0c010' } },
    { name: 'Dirty Bubblegum', finish: { body: marble('#a82c40', '#b83a4c', '#7c3834'), scarf: '#7c4440', face: '#7a6458', eye: '#f03a48' } },
    { name: 'Deep Purple', finish: { body: '#4a24d0' } },
  ],

  // --- PrimeCaps: Pandora
  k5a36249d: [
    { name: 'OG', finish: { body: '#34343a', panel: '#2c2c32', vee: '#dcdadc', strap: '#46464e', gem: '#2c9cd8', face: '#a8a4a6', mask: '#dcc0d4', eye: '#2c3c8c', white: '#1c2038', brow: '#2a2628', lip: '#cfcaca', ring: '#d0d0d4', hub: '#2a94dc', tip: '#2a94dc' } },
    { name: 'Steam Scroller', finish: { body: '#e4dccc', panel: '#f0581c', vee: '#f2f0ee', strap: '#f2ece2', gem: '#2a94d0', face: '#ecbc8c', mask: '#f4681e', eye: '#f2f2f2', white: '#3c8cd0', brow: '#2c1c18', lip: '#ec4c5c', ring: '#1f8cd0', hub: '#7c4430', braid: '#6c3c2c', tip: '#f2efea' } },
    { name: 'Lily Pond', finish: { body: '#2c9c94', panel: '#1f7c4c', vee: fade('z', '#58b8c4', '#d83434'), strap: metal('#c89a38'), gem: '#e02434', face: '#8cc8a0', mask: metal('#d8a434'), eye: '#e8683c', white: '#5c1c14', brow: '#5c4a28', lip: '#e0243c', ring: metal('#c89a38'), hub: '#1f9c8c', tip: '#2ca49c' } },
    { name: 'Aqua Seed', finish: { body: '#2c50a4', strap: '#4a74bc', gem: '#4c8cd0', vee: '#3c68b4', face: '#2cb450', mask: '#f05c9c', eye: '#5cb4ec', ring: '#4468a8', hub: '#2c5cb0' } },
    { name: 'Citronex', finish: { body: '#7c2c9c', vee: '#8c4cac', strap: '#a468bc', face: '#3c3490', mask: '#d0dc2c', eye: '#c85c9c', brow: '#2c2470', ring: '#8c4cac', lip: '#443c9c' } },
  ],

  // --- B.o.B Handcraft: Spades
  k57a8f543: [
    { name: 'White/Pink', finish: { body: '#fa58a8', face: '#f6f2f4', eye: '#f83c8c' } },
    { name: 'White/Blue', finish: { body: '#1c78c8', face: '#eceef6', eye: '#8c98b8' } },
    { name: 'Black/Red', finish: { body: '#dc2434', face: '#38363c', eye: '#7c7c80' } },
    { name: 'Gray/Beige', finish: { body: '#efe4c4', face: '#5c5c60', eye: '#e08850', ear: '#606064' } },
    { name: 'Beige/Orange', finish: { body: '#f0803a', face: '#f4ecd8', eye: '#7c7c5c', ear: '#f4ece0' } },
  ],

  // --- DELLA KEY: 6. Ephetos (Dellium)
  k1d77c57f: [
    { name: '1. O.G', finish: { body: '#34323c', face: '#f0d0bc', lip: '#d0605c', rope: '#e8b01c', bead: '#a02428', gold: '#f0c020', eye: '#d84c2c' } },
    { name: '2. Lazurite', finish: { body: '#2438a4', face: '#dfe2ea', lip: '#98a8c0', rope: '#cfa850', bead: '#ecebe6', gold: '#d8b458', eye: '#2c40a8' } },
    { name: '9. amor', finish: { body: '#f4dcd4', face: '#f6d4c4', lip: '#e0605c', rope: '#cc1c2c', bead: '#f6eee8', gold: '#cc1c2c', eye: '#f4dcd4' } },
    { name: '10. nox', finish: { body: '#e4e4e4', face: '#ecebea', lip: '#8c8a90', rope: '#2a2a30', bead: '#eeeeee', gold: '#28282e', eye: '#d0d0d4' } },
    { name: '13. x-mas', finish: { body: '#d02c24', face: '#f6dccc', lip: '#e0605c', rope: '#2f8c48', bead: '#f2ece0', gold: '#f2c830', eye: '#3c9c4c' } },
  ],

  // --- Level caps: Joyzebel
  kef2a5269: [
    { name: 'Batgrill', art: 'joyzebelcowl', finish: { body: clear('#7c9cd0', 0.3), face: '#f0c4a0', horn: '#26283c', eye: metal('#b08c54', '#e8c88c', 0.4), lip: '#f09c90' } },
    { name: 'Wifey', finish: { body: '#efeccc', plate: '#e89c1c', face: '#f2f0f4', eye: '#eca010', lip: '#e81c24' } },
    { name: 'Joaquin', art: 'joyzebelclown', finish: { body: '#5c5250', plate: '#ece4dc', horn: '#e03030', eye: '#5c5a5c', lip: '#e03430' } },
    { name: 'Saul Ptanley', art: 'joyzebelstar', finish: { body: '#3c3050', plate: '#eeeaf4', eye: '#eceaf2', lip: '#4c3090' } },
    { name: 'Ora Ora', art: 'joyzebelgem', finish: { body: '#e8402c', plate: flaked('#2c60b0', '#7cb0e8', 0.3), face: '#7c94ec', horn: flaked('#c8b048', '#f4e48c', 0.4), eye: '#b8d4e8', lip: '#7088e4' } },
  ],

  // --- LAZERCAPS: Wizard
  k3592b509: [
    { name: 'Purp', finish: { body: '#ae98dc' } },
    { name: 'Cadmium Jord (BKMCaps Cast)', finish: { body: '#c4c6c4', hat: '#a8a8a2', robe: '#8c8c88', skin: '#f0d4c0', brow: '#f07c34', eye: '#d8d4a8', beard: '#f26a24', hand: '#f0b89c', staff: '#8c7454', crystal: clear('#f87820', 0.3), belt: '#5c6c6c', boot: '#5c5854' } },
    { name: 'C64 (BKMCaps Cast)', finish: { body: '#ccd0d8', hat: '#303c8c', robe: '#e6e8ee', skin: '#e09448', brow: '#f0f0f0', eye: '#fcfcfc', beard: '#d8dae2', hand: '#d08c50', staff: '#d8e4f4', crystal: fade('z', '#4cb0c8', '#e8b04c', '#e07838'), belt: '#303c8c', boot: '#303c8c' } },
    { name: 'Rainbrew (BKMCaps Cast)', art: 'wizardrainbow', finish: { body: '#4c4a46', hat: '#46423e', robe: '#46443f', skin: '#f0b494', brow: '#cfc4cc', eye: { c: '#f8f4ff', glow: '#e8dcff' }, beard: '#b4aeaa', hand: '#f0bc94', staff: '#a08c64', crystal: { c: '#f0f4ff', glow: '#dce8ff' }, belt: '#3c3834', boot: '#3c3834' } },
    { name: 'PWR GLO V3 (BKMCaps Cast)', finish: { body: '#6c6c6c', hat: '#cc3490', robe: '#74747a', skin: '#e8ac90', brow: '#dcdce0', eye: { c: '#4ce0b4', glow: '#4ce0b4' }, beard: '#d4d4d8', hand: '#ecb8a0', staff: '#dcdcdc', crystal: { c: '#5ce8c0', glow: '#4ce0b4' }, belt: '#c42c84', boot: '#d4388c' } },
  ],

  // --- Bro Caps: Gaming Precision - Loose Keys
  kf3fb1025: [
    { name: 'Powder Puff Pink', finish: { body: '#f4a4b4' } },
    { name: 'Gumball Yellow', finish: { body: '#f2b412' } },
    { name: 'Juicy Fruit', finish: { body: clear('#d42420', 0.45) } },
    { name: 'Kushy Purp - Esc', finish: { body: { c: ['#241458', '#4030a8'], mix: 'fade', axis: 'z', clear: 0.25 } } },
    { name: 'Nuclear Kush - Esc', finish: { body: clear('#b8f41c', 0.35) } },
  ],
  // --- CozCaps: No Escape v2, 2.5
  k2c37878b: [
    { name: 'Chocolate box', finish: { body: '#8a5040', pit: '#4c2620', hand: '#8c4cd4', lock: '#f0923a', hole: '#9c4c18' } },
    { name: 'Frosted Over', finish: { body: '#80c8d8', pit: '#64acc0', hand: '#ece4d8', lock: '#8c94ac', hole: '#5c647c' } },
    { name: 'Slelepurp', finish: { body: '#74349c', pit: '#40186c', hand: '#54c4dc', lock: '#74845c', hole: '#3c4a30' } },
    { name: 'Snow Pea', finish: { body: '#eef0f0', pit: '#d4d8d8', hand: '#3ca070', lock: '#eef0f0', hole: '#c4c8c8' } },
    { name: 'Red Spectral Shadow', finish: { body: { c: ['#6c1a34', '#2c2024', '#2c2628', '#2c2628'], mix: 'fade', axis: 'z', clear: 0.15 }, lid: '#302a2c', pit: '#171416', hand: '#a8c4d0', lock: '#c08c54', hole: '#4c3018' } },
  ],
  // --- Win Keys: Clutch
  kc958dc2c: [
    { name: 'Nautical', finish: { body: '#f6cc10', muzzle: '#1f4c98', nose: '#262e3c', eye: '#e8301c' } },
    { name: 'Sumi-e', finish: { body: '#d01c24', muzzle: '#f2ecd8' } },
    { name: 'Wavey Szn', finish: { body: '#48ec3c', muzzle: '#eac6a0' } },
    { name: 'Gotham', finish: { body: '#34343c', muzzle: '#f2c80c', eye: '#f4f2ee', chin: '#f0dcc4' } },
    { name: 'Bubble Yum', finish: { body: '#f0709a', muzzle: '#a8a8b0' } },
  ],
  // --- Bro Caps: Broshido
  kd24466e7: [
    { name: 'Eva 02', finish: { body: '#dc2c1e', horn: '#f0ece0', visor: '#2c2824', mon: '#eca898', drum: '#f0801f', stud: '#f2eee4', eye: '#1e8438', nose: '#f0801f', jaw: '#f0ece2', chin: '#f08a24' } },
    { name: 'Patriot', finish: { body: metal('#2450b4'), horn: '#f2f0f0', crest: metal('#80848e'), mon: '#e42c20', skull: '#f0eeee', eye: '#e42c20', chin: '#e42c20' } },
    { name: 'Delirious', finish: { body: '#44d0b2', horn: '#8a5aae', visor: '#8a5aae', mon: '#dcd0c4', stud: '#8a5aae', skull: '#c4b4a4', eye: '#6c5060', nose: '#7a4c9a', chin: '#7a4c9a' } },
    { name: 'The New Black', finish: { body: '#f4821e', crest: '#343438', mon: '#ece8e0', stud: '#ece0d0', skull: '#e4d6b8', eye: '#2c2a2c', chin: '#3a3a40' } },
    { name: 'Neon Dreams', finish: { body: marble('#3c3498', '#7c2c80', '#4a2c94'), mon: '#34c8ee', skull: '#34c8ee', eye: '#f4504c', chin: '#f04444' } },
  ],
  // --- Dwarf Factory: MechaMarine
  k8af882cc: [
    { name: 'Crimson Octomecha Grit', finish: { body: metal('#4a4a54'), dome: { c: '#f01c24', clear: 0.3 }, visor: '#34343c', cross: '#f03028', goggle: '#a4aac0', rim: '#222228', lens: '#f43028', slot: '#ececf0', nose: '#6c6e7a', cuff: '#303038', arm: metal('#9296aa'), band: '#d42c34' } },
    { name: 'Violet Octomecha Grit', finish: { body: '#2c2c58', dome: { c: ['#ff6cc8', '#ee40cc', '#a840dc'], mix: 'fade', axis: 'y', clear: 0.3 }, visor: '#26262e', cross: '#f4582c', goggle: '#54e03c', rim: '#202026', lens: '#ff8428', slot: '#26202a', nose: '#2f54bc', cuff: '#2a2a34', arm: '#d838a8', band: '#38448c' } },
    { name: 'Opal Octomecha Grit', finish: { body: '#2f7680', dome: { c: ['#fcd4cc', '#f8a0b8', '#f0509c'], mix: 'fade', axis: 'y', clear: 0.3 }, visor: '#2a384a', cross: '#ccd2d6', goggle: '#2eb0b0', rim: '#f0dcc0', lens: '#24424e', slot: '#40c0b8', nose: '#d03c58', cuff: '#2a384a', arm: '#66bcc0', band: '#f09cba' } },
    { name: 'Amber Octomecha Grit', finish: { body: '#4a3c38', dome: { c: ['#fcd0a0', '#f8942c', '#ee4018'], mix: 'fade', axis: 'y', clear: 0.3 }, visor: '#3a3030', cross: '#f04828', goggle: '#ccbcac', rim: '#262022', lens: '#ff7424', slot: '#241c1c', nose: '#786860', cuff: '#38302e', arm: '#ccb8a8', band: '#f05c2c' } },
    { name: 'Jade Octomecha Grit', finish: { body: '#1c4034', dome: { c: ['#9cec30', '#5cd420', '#34b81c'], mix: 'fade', axis: 'y', clear: 0.3 }, visor: '#26302c', cross: '#b0b8ba', goggle: '#78cc38', rim: '#1c2420', lens: '#1f6a3c', slot: '#40dc68', nose: '#949aa2', cuff: '#26302c', arm: '#289458', band: '#185440' } },
  ],
  // --- Girlycaps Studios: StrongBrew
  k198dd675: [
    { name: 'Flamer', finish: { body: '#464e50', gem: '#f4ac20', panel: '#2c3234', cheek: '#f4ac20', jowl: '#5c4c2c', beard: '#f8a01a' } },
    { name: 'Trouble Guy', finish: { body: '#7a2c98', gem: '#90e454', panel: '#3c1050', cheek: '#90e454', jowl: '#6a4c78', beard: '#84e44c' } },
    { name: 'Blue Ice', finish: { body: '#b4e0f6' } },
    { name: 'Hyperfuse', finish: { body: '#484c4a', gem: '#38ccca', panel: '#2c302e', cheek: '#38ccca', beard: '#642a84', braid: '#38ccca' } },
    { name: 'Forge', finish: { body: '#cc5a34', gem: '#2c2424', panel: '#4c241c', cheek: '#f2eee6', beard: '#303036', braid: '#f2eee6' } },
  ],
  // --- Panduuh Caps: Merc
  kdd9478f3: [
    { name: 'Three Dee [Proto]', finish: { body: '#dcecec', eye: '#1c4cbc', right: '#e42e1c', stitch: '#dcecec' } },
    { name: 'Bruised [Proto]', finish: { body: marble('#f44c94', '#e43c8c', '#a83a90'), eye: '#f0ecec', stitch: '#d85c9c', slit: '#501838' } },
    { name: 'Echinacea', finish: { body: flaked('#6450ac', '#a494dc', 0.12), eye: '#f8b0d8', slit: '#42327c' } },
    { name: 'Happy?', art: 'mercblood', finish: { body: '#f6de20', eye: '#2a2a30' } },
    { name: 'Blued Glint [Proto]', finish: { body: { c: ['#2f529c', '#2c4a8c', '#232a38'], mix: 'marble', metal: true }, eye: '#dedee2', slit: '#1a1c26' } },
  ],
  // --- Hello Caps: Autopsy
  k19652aea: [
    { name: 'Acid rain', finish: { body: clear('#def428', 0.25), rib: '#5a5c54', arc: '#bce07c', liver: '#c83c54', gut: '#f4a0a4', colon: '#c83454', pit: '#3c2428' } },
    { name: 'The Bends', finish: { body: '#2094a0', frame: '#68707c', rib: '#ecd6e6', arc: '#d83030', liver: '#94202f', gut: '#33458a', colon: '#46407c', pit: '#1c2038' } },
    { name: 'Greed', finish: { body: '#d04048', frame: '#33506f', rib: '#f6b6dc', arc: '#d05464', liver: '#b8486c', gut: '#aa66bc', colon: '#b05cae', pit: '#54305c' } },
    { name: 'Grapes’ Wrath', finish: { body: '#783490', rib: '#b0e27e', arc: '#a02c60', liver: '#7c2050', gut: '#6c8c4c', colon: '#982c5c', pit: '#2c2c20' } },
    { name: 'The King in Yellow', finish: { body: '#dca024', rib: '#7c6440', arc: '#5868ac', liver: '#844030', gut: '#6c5238', colon: '#7c382c', pit: '#2c2018' } },
  ],
  // --- Stupid Fruit: Melvin Rodney
  k70e0053a: [
    { name: 'Fiddlesticks', finish: { body: '#989094', brow: '#c41a34', eye: '#f48c94', pupil: '#201c20', lip: '#e8241f', gum: '#d04850', tooth: '#f6f4f8', mouth: '#a03440' } },
    { name: 'Local Rice', finish: { body: '#a6a8a8', brow: '#3058e8', eye: '#eeeeee', pupil: '#28282c', lip: '#5a5e62', gum: '#f46cb0', tooth: '#eae6e6', mouth: '#a8989c' } },
    { name: 'Prototype O', finish: { body: '#f28a1c' } },
    { name: 'The Bombus Flew Overseas', finish: { body: '#bababa', brow: '#78786a', eye: '#dee8d2', lip: '#f4e01c', gum: '#e494b0', tooth: '#f2f0f2', mouth: '#a8747c' } },
    { name: 'Too Sore To Help', finish: { body: '#94c0de', brow: '#26262c', eye: '#b4d4ee', lip: '#8494b4', gum: '#8494b4', tooth: '#f4f4f6', mouth: '#5c6c8c' } },
  ],
  // --- Stupid Fruit: Stupid Tree v2
  k78995051: [
    { name: 'Proto', finish: { body: '#2a6cf0' } },
    { name: 'Dumb', art: 'stupidspirals', finish: { body: '#b4b0b4', brow: '#6a349c', eye: '#f2f0f2', mouth: '#bcb8bc', tooth: '#f6f4f6' } },
    { name: 'Ukraine Charity', art: 'stupidsky', finish: { body: '#c4d444', brow: '#2476cc', eye: '#b4c8f2', mouth: '#3c8488', tooth: '#e4e8c4' } },
    { name: 'Double Pounder', finish: { body: '#b89458', socket: '#7456c0', eye: '#f4bc30', mouth: '#a8844c' } },
    { name: '53 m/s', finish: { body: '#38383a', eye: '#b8e824', mouth: '#48524a', tooth: '#94b444' } },
  ],

  // --- Level caps: Ork Lord
  k43c4aaba: [
    { name: 'First King (Corrupted King)', finish: { body: '#dfe6e4', eye: '#8fa6a8', nostril: '#4a565c', tusk: '#f4f0e4', crown: metal('#74767c'), merlon: '#5a3fd0', hair: '#1c5a45', beard: '#c02432' } },
    { name: 'Sinbad (Corrupted King)', finish: { body: '#e6c4d2', eye: '#d8a24a', nostril: '#84505f', tusk: '#d0182f', fang: '#e0a020', crown: '#3aa898', merlon: marble('#3aa898', '#a4562c'), hair: '#22242c', beard: '#c8940f' } },
    { name: 'Night Watchman', finish: { body: '#7f86dc', eye: '#4f54a8', nostril: '#30327a', tusk: '#e8f0c8', crown: '#6d4a40', merlon: '#b4c6bc', hair: '#74d69a', beard: '#2c5a60' } },
    { name: 'Ork Von DOOM', finish: { body: { c: '#8a8486', flake: '#d8d4d4', density: 0.2 }, nostril: '#3c3638', jaw: { c: '#5a6cb4', flake: '#b4c0f0', density: 0.2 }, tusk: '#6a78b8', crown: '#2f6a4c', merlon: '#245a40', hair: '#e0ac1c', beard: '#3f8a50' } },
    { name: 'Dark Mode (Corrupted King)', finish: { body: '#3a3a48', nostril: '#14141a', tusk: '#e8a81c', fang: '#eceae6', crown: '#b4b2b0', merlon: '#d4d2ce', hair: '#26262c', beard: '#a4a09c' } },
  ],
  // --- Lo-Ki Caps: Gello
  k27389a18: [
    { name: 'N64', finish: { body: '#a9adb6', stalk: '#e02430', eye: '#b8bcc6', shard: '#c42838', tear: '#e4e05c', tooth: '#7c808c', gum: '#4c505a', drool: '#2454b8', goo: '#eeeaa0', spot: '#2f9a50' } },
    { name: 'Nick', finish: { body: flaked('#3aa038', '#9ae08c', 0.12), stalk: '#f08a14', eye: '#f2f4ec', shard: '#8ccc28', tear: '#f0a020', tooth: '#f4f2ec', gum: '#246a28', drool: '#f08a14' } },
    { name: 'Lisa Frank', finish: { body: '#f6d808', stalk: '#f0208c', eye: '#54b8a0', shard: '#a48cd0', tear: '#a050b8', tooth: '#f49a1c', gum: '#d87010', drool: '#3cc83c', goo: '#f49a3c', spot: '#e07818' } },
    { name: 'Cobalt Comet', finish: { body: '#1c5cb8', stalk: '#e8dc50', eye: '#e4e4ec', shard: '#d03440', tear: '#dcd880', tooth: '#e4e6ee', gum: '#183c78', drool: '#4a9ae8', goo: '#c83040', spot: '#4a9ae8' } },
    { name: 'Glitter Bomb', finish: { body: flaked('#2c2c30', '#d8d8dc', 0.3), stalk: '#4a30b8', eye: '#e6e4f0', shard: '#5a34d0', tear: '#d8d8e0', tooth: '#e2e4ea', gum: '#2a2a30', drool: '#4428c0' } },
  ],
  // --- Mastonon.kaps: Shitface
  ked94de2: [
    { name: 'Corrupt Child', art: 'shitfacetears', finish: { body: '#d89a5c', line: '#a86a38', eye: '#3c3230', mouth: '#4e3a34', tooth: '#f4eadc' } },
    { name: 'Battered Child', art: 'shitfaceblood', finish: { body: '#e8a468', line: '#b87840', eye: '#1c1a1c', mouth: '#1c1a1a', tooth: '#f6eee0' } },
    { name: 'Blackest Black', art: 'shitfacecorpse', finish: { body: '#1c1b1e', face: '#eeeeea', line: '#3a383c', eye: '#f4f4f0', pupil: '#18171a', mouth: '#3c383c', tooth: '#f2f0ea' } },
    { name: 'Biffany', finish: { body: '#74d8c8', line: '#4cb4a6', mouth: '#58c0b2' } },
    { name: 'Gray Skull', finish: { body: '#8c7a74', face: '#54525a', line: '#34323a' } },
  ],
  // --- Mastonon.kaps: Self Medicate
  k4c212e2: [
    { name: 'Forest Toad', finish: { body: '#2f8a48' } },
    { name: 'DIY', finish: { body: '#9aa2b4' } },
    { name: 'For Love', finish: { body: '#f09aa6' } },
    { name: '#2', finish: { body: fade('z', '#8070d8', '#b4a4ec', '#d2c4f6'), maw: '#7464cc' } },
    { name: 'Fuck Mica', finish: { body: metal('#d8b458'), base: '#5c3c34', lip: metal('#a8843c'), maw: '#4a2e2c', pipe: metal('#b89a50') } },
  ],
  // --- Bro Caps: Stump I
  kbdbeeb76: [
    { name: 'Stump Brown', finish: { body: '#6a4632' } },
    { name: 'Pept-bro Pink', finish: { body: '#ee6a92' } },
    { name: 'Ghostwood (1/1)', finish: { body: '#cbbd98', eye: { c: '#52d8f0', glow: '#5ae4ff' }, hollow: { c: '#8ed8e0', glow: '#5ae4ff' } } },
    { name: 'Grove Green', finish: { body: '#17a332' } },
    { name: 'Blood Pact', finish: { body: '#e8465a', eye: '#1c1618' } },
  ],
  // --- KUG: Greaseboy v3
  k2685f8e3: [
    { name: 'Cocogoat (Light)', finish: { body: '#8aaef0', skirt: '#dc4450', eye: '#f2f4f4' } },
    { name: 'BlastX', finish: { body: '#f6cc14', skirt: '#3a68d4', eye: '#e42c30', eyeR: '#1f9a54' } },
    { name: 'Flamin’ Hot Fusion', finish: { body: { c: ['#f0dc20', '#f0dc20', '#e8c43c', '#98283c', '#98283c'], mix: 'fade', axis: 'y' }, skirt: '#94382e', eye: '#e87850' } },
    { name: 'Julycicle Trit', finish: { body: fade('z', '#84cccc', '#b4dedc', '#e2f2ee', '#eef8f4'), skirt: '#98dcdc', eye: '#d82c40' } },
    { name: 'Northern Lights', finish: { body: { c: ['#7cc4c8', '#6a5c74', '#6a5c74', '#7c6c84'], mix: 'fade', axis: 'y' }, skirt: '#2c2634', eye: '#4a3e50', slit: { c: '#f0e8f0', glow: '#f4f0ff' }, slitR: { c: '#f0e8f0', glow: '#f4f0ff' } } },
  ],
  // --- KUG: Greaseboy v2.ii
  k1f6cae4a: [
    { name: 'Toxin', art: 'greaseboytoxin', finish: { body: '#cc1c28', skirt: '#74e0e0', eye: '#f4f6f6' } },
    { name: 'Mud Made Monster', art: 'greaseboymud', finish: { body: '#6cba38', skirt: '#749474', eye: '#e8683c', rim: '#8a7028' } },
    { name: 'Laughingstock', art: 'greaseboyclown', finish: { body: '#ecebea', eye: '#8c98a4', rim: '#2c3440' } },
    { name: 'Kugligula', art: 'greaseboyblood', finish: { body: '#6c5c40', skirt: '#2a2826', eye: '#4a4c54', rim: '#33343a', pupil: '#d4dcf0' } },
    { name: 'Lake Monster', art: 'greaseboylake', finish: { body: '#7cb09c', skirt: '#cc3430', eye: '#eea038', rim: '#a83428' } },
  ],
  // --- Lividity: Shriiek
  kbd366e29: [
    { name: 'Puck', art: 'shriiekpuck', finish: { body: '#dedcd8', base: '#4a4488', eye: '#2c9a94', mark: '#77757a' } },
    { name: 'Rorschach', art: 'shriiekblots', finish: { body: '#34343a', base: '#c08a6c', face: '#ecebea', socket: '#1c1c20', mark: '#101014' } },
    { name: 'Poison Apple', art: 'shriiekapple', finish: { body: '#d8202a', base: '#2e3034', face: '#44d450', eye: '#16241a', mark: '#a01420' } },
    { name: 'Vamp', art: 'shriiekvamp', finish: { body: '#9cccdc', base: '#2a5a78', socket: '#4a7488', eye: '#a81824', mark: '#1c2026' } },
    { name: 'Arthur', art: 'shriiekjoker', finish: { body: '#eeb08c', base: '#7a7a3c', face: '#ecebe6', socket: '#1c1c20', mark: '#1c1a1c' } },
  ],
  // --- Stupid Fruit: Yaatana
  k535d40d5: [
    { name: 'A Typical Blogger', finish: { body: { c: '#2460ec', clear: 0.4, flake: '#c8dcff', density: 0.06 }, deep: { c: ['#0e1a48', '#0e1a48', '#2460ec'], mix: 'marble', scale: 2.5, clear: 0.2 }, head: '#f8683c', tongue: '#ff3a78', strand: clear('#f0b4a0', 0.4) } },
    { name: 'A Typical Toilet', finish: { body: clear('#e8e224', 0.5), deep: { c: ['#3c3a14', '#4c4a14', '#d8d020'], mix: 'marble', scale: 2.5, clear: 0.2 }, head: '#74d828', iris: '#38b070', strand: clear('#d0ec60', 0.4) } },
    { name: 'A Typical Battery', finish: { body: clear('#a49cac', 0.5), deep: { c: ['#342e36', '#3c343c', '#94889a'], mix: 'marble', scale: 2.5, clear: 0.2 }, head: '#6a8cf4', tongue: '#f02c6c', strand: clear('#b4bee8', 0.4) } },
    { name: 'A Typical Milkshake Duck', finish: { body: clear('#ec5030', 0.5), deep: { c: ['#5c2420', '#6c2820', '#e04c30'], mix: 'marble', scale: 2.5, clear: 0.2 }, head: { c: ['#3a3a3c', '#d0ccc8', '#e4e0dc'], mix: 'marble', scale: 2 }, lip: marble('#c89088', '#e0b4a8'), maw: '#3c3c40', tongue: '#e8a090', strand: clear('#d8c8c4', 0.4) } },
    { name: 'A Typical MFC', finish: { body: clear('#a4aca0', 0.5), deep: { c: ['#343c34', '#3c443c', '#949c90'], mix: 'marble', scale: 2.5, clear: 0.2 }, head: '#1fa850', tongue: '#30a8c8', strand: clear('#a0d4b0', 0.4) } },
  ],
  // --- Sandun: Baphomet
  k3df0eb81: [
    { name: 'Sogart Pink', finish: { body: '#ea7888', star: '#f6ece0', eye: '#ecdcb0', chin: '#e8dece' } },
    { name: 'Sogart Blue', finish: { body: '#2450cc', star: '#f4f0e4', eye: '#f0e4c0', chin: '#dcd4c0' } },
    { name: 'Carbon Orange', finish: { body: '#f47c14', star: '#34322e', eye: '#4a3c30', chin: '#b8ac94' } },
    { name: 'Matcha', finish: { body: '#74a254', star: '#f0d6b4', eye: '#d8a88c', chin: '#dcccc4' } },
    { name: 'Mercury Black', finish: { body: '#4a4b50', star: '#f0f0ee', eye: '#dcdce0', chin: '#b8b6b2' } },
  ],

  // --- C.Y.O Keycaps: amBEARssador v3
  kaeec1f8a: [
    { name: '9009', finish: { body: '#ece0cc', ear: '#74c8ac', nose: '#d8788c', tuft: '#74c8ac', tag: '#d8788c' } },
    { name: 'Ursa', finish: { body: '#efe8ea', ear: '#4a2c28', eye: '#6cb884', nose: '#6cb884', tuft: '#8c5444' } },
    { name: 'QoD', finish: { body: '#a4acb4', ear: '#dc2430', eye: '#d8803c', tuft: '#dc2430', tag: '#c87838' } },
    { name: 'Taro', finish: { body: '#9474d4', ear: '#54bccc', eye: '#e4d43c', nose: '#6cc4cc', tuft: '#3a2c44' } },
    { name: 'Krash', finish: { body: '#ecece8', hollow: '#26262c', brow: '#30343c', cheek: '#30343c', eye: '#dca020', nose: '#26262c', tuft: '#e8a020' } },
  ],
  // --- Rath: Scout
  k2e897999: [
    { name: 'Goku DBZ V2', art: 'scoutgoku', finish: { body: '#e48a3c', crest: '#26242a', lens: '#2cb45c', mount: '#f1efec', nose: '#1d1c20', eye: '#1d1c20' } },
    { name: 'Vegeta DBZ V2', art: 'scoutvegeta', finish: { body: '#2848b4', crest: '#26242a', lens: '#d42c2c', mount: '#f1efec', nose: '#1d1c20', eye: '#1d1c20' } },
    { name: 'Beerus DBZ V2', art: 'scoutbeerus', finish: { body: '#8a64b4', lens: metal('#d4a03c'), mount: metal('#c08c30'), eye: '#ecc818' } },
    { name: 'GMK Deku V2', finish: { body: '#64d0b4', crest: '#f1efec', lens: '#e03434', mount: '#a82430', nose: '#f1efec', eye: '#f0c4a4' } },
    { name: 'Granolah DBZ V2', art: 'scoutgranolah', finish: { body: '#5c7c70', crest: '#78b8a4', lens: '#ecd02c', mount: '#8c6c48', clip: '#f1efec', nose: '#e8e8e4', eye: '#243468' } },
  ],
  // --- Azi Keycaps: Barkey
  k753dc6ae: [
    { name: 'Toxic', finish: { body: '#302c30', clip: '#b8e01c', skull: '#b8e01c', socket: '#1c3830', eye: '#2c6458' } },
    { name: 'Beige To The Bones', finish: { body: '#d0c0ae', skull: '#e0d4c0', socket: '#5c2424', eye: '#b42c38', rune: '#a42c34' } },
    { name: 'Cocogoat', finish: { body: '#8ca4dc', clip: '#d42c38', skull: '#f1efec', socket: '#741c28', eye: '#dc2c34', rune: '#c42838' } },
    { name: 'Icy Veins (MX)', finish: { body: '#30b4b0', clip: '#c83038', skull: '#4c505c', eye: '#c83038', rune: '#26282e' } },
    { name: 'Arcane Guardian', finish: { body: '#7c30a4', clip: '#dc3cc4', skull: '#545058', eye: '#e45ce0', rune: '#e040c0' } },
  ],
  // --- PrimeCaps: Lettuce Rancher
  k683721a5: [
    { name: 'Lilly', finish: { body: '#73916a', face: '#e0b48e', brow: '#5c3a28', frame: '#8e9cac', lens: '#323c68', tongue: '#e0406c', mouth: '#8c2034', curl: '#b4c89c', cup: '#1f55a4' } },
    { name: 'Hashira', finish: { body: '#6a9a94', face: '#cc2430', brow: '#2a262a', horn: '#c4c4cc', frame: '#d84048', lens: '#f1efec', mouth: '#5c1420', tongue: '#e85c70', curl: '#2658bc', cup: '#2658bc', hand: '#dc9870', medal: '#2a262a' } },
    { name: 'Flock of Seagulls', finish: { body: '#188c88', face: '#e02870', jaw: '#9c3c9c', brow: '#1ca098', horn: '#e4304c', frame: '#5c6470', lens: '#2cc0b4', mouth: '#4c1438', curl: '#c4e024', hand: '#1ca098', medal: '#e02870' } },
    { name: 'Stall Scroller', finish: { body: '#74786c', face: '#888c80', frame: '#2a2a30', lens: '#f4a4d0', curl: '#e8dcc0', cup: '#34343e' } },
    { name: 'Nug Lyfe', finish: { body: '#3c8454', face: '#6cb070', jaw: '#c47c34', horn: '#1f4c34', frame: '#1f4038', lens: '#c0a494', mouth: '#5c2c14', curl: '#d08848', hand: '#6cb070', medal: '#5c3420' } },
  ],
  // --- Zorbcaps: Sparkey
  k3961e72b: [
    { name: 'Fictive', finish: { body: '#ece2cc', crest: '#2c2a2c', web: '#4c4a4c', eye: '#1d1a1c', claw: '#3a3430' } },
    { name: 'Skeletor', finish: { body: '#5f82cc', crest: '#6c2888', web: '#3cb060', eye: '#e0bc18', bigeye: '#34a858' } },
    { name: 'Nosferatu', finish: { body: '#38302c', crest: '#e82c2c', web: '#dcd4cc', eye: '#e42830', claw: '#e4d4bc' } },
    { name: 'Aurora', finish: { body: '#5cae50', crest: '#a4d880', wing: '#84c868', eye: '#a4d880' } },
    { name: 'Retro', finish: { body: '#7a2c28', crest: '#443024', web: '#a4dc28', eye: '#b0e424', claw: '#eca020' } },
  ],
  // --- Stone Keys: City Rat
  kcd7efe96: [
    { name: 'Auntie', art: 'cityratauntie', finish: { body: '#e07cb8', head: '#e6e6b0', upper: '#ee9cb4', lip: '#e8409c', tooth: '#f4f2ec', eye: '#f6f4f0', pupil: '#1d1a1c' } },
    { name: 'Kush Fiend', finish: { body: clear('#2c9c40', 0.25), head: flaked('#174c30', '#48dc50', 0.2), lip: '#4c30a8', tooth: '#a8a050', eye: '#f0a0ac', pupil: '#1d1a1c', ear: '#d8b888', nose: '#dcc09c' } },
    { name: 'BTGGF', finish: { body: '#2a282c', tooth: '#dcdad6', eye: '#f1efec' } },
    { name: 'Kebbege Petch', art: 'cityratblush', finish: { body: '#c4c6c0', upper: '#b8bab4', lip: '#1c9c48', tooth: '#efe8cc', eye: '#f6f4f0', pupil: '#1d1a1c' } },
    { name: 'Cepelin', finish: { body: '#28262a', head: '#dcbc94', lip: '#f1efec', tooth: '#c8c4b8', eye: '#f6f4f0', pupil: '#1d1a1c', nose: '#dc2c24' } },
  ],
  // --- Bad and Booj Keys: Panickey
  k17ccaf26: [
    { name: 'Tenterhooked (/10)', finish: { body: metal('#94845a'), gum: '#e8848c', iris: '#5a7898', mouth: '#2a2018' } },
    { name: 'Hot Hands (/5)', finish: { body: '#2c2628', face: flaked('#33203c', '#a03cc0', 0.35), jaw: flaked('#33203c', '#a03cc0', 0.35), nose: '#33203c', hand: '#f07a28', nail: '#f8d23c', gum: '#ec8488', iris: '#48c0b8' } },
    { name: 'Typothermia (/10)', finish: { body: '#6cc4b4', nail: '#f1efec', gum: '#6a4cb0', iris: '#5838a0' } },
    { name: 'No Face (/10)', finish: { body: '#2e2a2c', face: '#f1efec', jaw: '#f1efec', nail: '#1d1c20', gum: '#d8505c', eye: '#8a80c0', iris: '#5a50a0' } },
    { name: 'Donut Simp (/10)', finish: { body: '#e4d824', jaw: '#ab957c', gum: '#ec8c98', iris: '#1d1c20', tooth: '#f0e4a4' } },
  ],
  // --- Bogwitch Brie: Oculinctus
  kd57ec838: [
    { name: 'Origins', finish: { body: '#f0cf98', lip: '#c02c40', lower: '#dc4650', eye: '#f4efe8', iris: '#5a90b8', pupil: '#1d1c20', glint: '#f6f2ea' } },
    { name: 'Cretin', finish: { body: '#28a838', eye: '#f1efec', iris: '#3c98b4', pupil: '#1d1c20' } },
    { name: 'Topogayfic', finish: { body: '#5c2478', lip: '#2c38ac', eye: '#1c8c60', iris: '#f4d020', pupil: '#f06a24', glint: '#f6f2ea' } },
    { name: 'Calavera', art: 'oculinctusspots', finish: { body: '#f1ecf0', lip: '#2a2a30', eye: '#f1efec', glint: '#d4d4d8' } },
    { name: 'Waifu 02', finish: { body: '#e8a8b8', lip: '#641820', eye: '#f1efec', iris: '#2a9c90', pupil: '#e4f0ec' } },
  ],
  // --- DCcaps: Astroboy
  kf21ce2ee: [
    { name: 'OG', finish: { body: '#ddd6c6', helmet: '#38322f', face: '#d6bb90', badge: '#2f4a9c', button: '#d8303c', patch: '#4a8cc8' } },
    { name: 'Metropolis', finish: { body: '#9fdab2', helmet: '#262a38', face: '#d2cbb6', badge: '#24242c', button: '#d8402c', patch: '#f0c030' } },
    { name: 'EVA-01', finish: { body: '#92289c', helmet: '#8c84e0', face: '#4c3070', eye: '#a4e41c', badge: '#e8542c', button: '#a4e41c', patch: '#f08c2c' } },
    { name: 'SUB-155', finish: { body: '#2444d0', helmet: '#d42c28', knob: '#f4cc20', face: '#f1efec', eye: '#78dc2c', slit: '#f4cc20', badge: '#f4cc20', button: '#d42c28', patch: '#24242c' } },
    { name: 'Noel', finish: { body: '#6cdcdc', helmet: '#f4aabc', face: '#f1efec', eye: '#14a8b4', badge: '#c8b0c0', button: '#e8546c', patch: '#58505c' } },
  ],
  // --- CozCaps: Paw Gaming Kit
  k8a3ac577: [
    { name: 'Copper', finish: { body: metal('#cc7c54') } },
    { name: 'Baby Blue', finish: { body: '#c4ccd8', top: '#18a8bc', paw: '#a4dce4' } },
    { name: 'Ember in the Night', finish: { body: flaked('#3a3440', '#d8482c', 0.05), paw: '#17151a' } },
    { name: 'Pollock’s Pallet', finish: { body: marble('#5c60d8', '#8458d0', '#4c84e0'), top: marble('#e83cac', '#c04cd0', '#4c8ce4') } },
    { name: 'Duo Fluro', finish: { body: '#cce494', top: '#78d85c' } },
  ],
};
