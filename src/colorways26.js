// Colorways matched by eye to archive photos, for the sculpts in models50.js and
// models51.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const dimsumBamboo = (body, slat, ring, gap = '#3a2618') => ({ body, slat: { c: slat, matte: true }, ring, gap });

export const MATCHED26 = {
  // --- Level caps: Woodsman
  kf68755a0: [
    { name: 'Eden', art: 'woodseden', finish: { body: '#647c4c', face: '#1f9c48', eye: '#b01c24', hair: '#22a848', lip: '#1f9450', bead: '#2c6c3c' } },
    { name: 'Decamp', art: 'woodsdecamp', finish: { body: '#1f5460', face: '#cc2c34', eye: '#a01820', hair: '#d03038', lip: '#8a9490', bead: '#c02830' } },
    { name: 'Checkmate', art: 'woodscheck', finish: { body: '#d0c6b8', face: '#d0c6b8', eye: '#d0c6b8' } },
  ],
  // --- Level caps: oculus
  kc854168e: [
    { name: 'Eden', art: 'oculuseden', finish: { body: '#22a043', side: { c: ['#3c7038', '#5c8450'], mix: 'marble' }, face: '#1c9850', eye: '#c41c28', chest: { c: ['#8c9c68', '#4c6040', '#84945c'], mix: 'marble', scale: 1.2 } } },
    { name: 'Decamp', art: 'oculusdecamp', finish: { body: '#1c4c58', side: { c: ['#1c4854', '#90a49c', '#24545e'], mix: 'marble', scale: 2 }, face: '#cc2834', eye: '#d02834', chest: '#d4ccb8' } },
    { name: 'Checkmate', art: 'levelcheck', finish: { body: '#d0c6b8', face: '#d0c6b8' } },
  ],
  // --- Level caps: Profane
  kd21d8c19: [
    { name: 'Eden', art: 'profaneeden', finish: { body: { c: ['#3c7440', '#7c9c60', '#2c6838'], mix: 'marble' }, hem: '#20b04c', thorn: '#b4cc74', face: '#1c9450', chest: '#2c5038', yoke: '#90a068' } },
    { name: 'Decamp', art: 'profanedecamp', finish: { body: '#1c4c5c', hem: '#d0c6ac', thorn: '#90868a', spike: '#c02430', face: '#b42434', chest: '#3c302e', yoke: '#b82434' } },
    { name: 'Checkmate', art: 'profanecheck', finish: { body: '#d0c6b8', face: '#d0c6b8', chest: '#d0c6b8' } },
  ],
  // --- Level caps: Dollface
  k796ebfc4: [
    { name: 'Eden', art: 'dolleden', finish: { body: '#22a043', side: { c: ['#3c7038', '#5c8450'], mix: 'marble' }, face: '#1c9850', eye: '#c41c28', chest: { c: ['#8c9c68', '#4c6040', '#84945c'], mix: 'marble', scale: 1.2 } } },
    { name: 'Checkmate', art: 'levelcheck', finish: { body: '#d0c6b8', face: '#d0c6b8' } },
  ],
  // --- Level caps: Dogface
  k7b1a100d: [
    { name: 'Decamp', art: 'dogdecamp', finish: { body: '#1f5868', side: { c: ['#1c4854', '#90a49c', '#24545e'], mix: 'marble', scale: 2 }, face: '#9084bc', eye: '#e43440', tongue: '#dc3040', chest: '#dcd6c6' } },
    { name: 'Checkmate', art: 'levelcheck', finish: { body: '#d0c6b8', face: '#d0c6b8' } },
  ],
  // --- Bro Caps: BroBot: Defender Class
  k6ca9bdeb: [
    { name: 'War-Torn', art: 'defenderworn', finish: { body: flaked('#2c8cec', '#5cacf4', 0.2), eye: '#e41c14', scrap: metal('#a4a4a4'), hole: '#1c1c20', lens: '#2c2c32' } },
    { name: 'Corrupted', art: 'defendercorrupt', finish: { body: flaked('#333236', '#5c5a5e', 0.18), eye: '#28c038', scrap: metal('#9c9c98'), hole: '#1c8c2c', lens: '#1c1c20' } },
    { name: 'Power Core', finish: { body: { c: ['#8ccc00', '#88e408', '#90fc20'], mix: 'fade', axis: 'z', clear: 0.35 }, eye: '#34c820', hole: { c: '#3cd01c', clear: 0.3 } } },
    { name: 'Prototype', finish: { body: '#84888e', eye: '#4c544e', hole: '#64686e', lens: '#8c9096' } },
  ],
  // --- Bro Caps: Tongue Pilot
  k679ff046: [
    { name: 'Nom', art: 'pilotmask', finish: { body: '#28262b', gum: '#c8605c', tooth: '#f4ece8', tongue: '#ec2c3c', maw: '#7c2434', mask: '#f4eef0' } },
    { name: 'Dr Greentongue', finish: { body: metal('#4cc428'), gum: '#a85c58', tooth: '#f2f2ec', tongue: '#14582c', maw: '#6c2c38', mask: '#f0f4f0' } },
    { name: 'V-Day', finish: { body: flaked('#841c28', '#d83444', 0.4), gum: '#f0b0c8', tooth: '#fcf8fa', tongue: '#6c3cc4', maw: '#d08cb4', mask: '#fcfafa', badge: '#fc4cb0' } },
    { name: 'Fceless', art: 'pilotmask', finish: { body: '#2a282c', gum: '#b42c2c', tooth: '#ece4d4', tongue: '#e02430', maw: '#5c1820', mask: '#f0ead8' } },
  ],
  // --- Bro Caps: Tongue Pilot 2
  k7141add: [
    { name: 'Original', finish: { body: '#8c9890', gum: clear('#ec8474', 0.4), tooth: '#f0c88c', tongue: clear('#f83018', 0.35), eye: '#f4ecd0', iris: '#e8b420' } },
    { name: 'Killing Spree', art: 'pilotblood', finish: { body: '#34403a', gum: clear('#ec6c60', 0.3), tooth: '#f4f0ec', tongue: clear('#f84434', 0.35), maw: '#5c645c', eye: '#f4f2ea', iris: '#f4c81c' } },
    { name: 'Frozen', finish: { body: '#ece8e0', gum: clear('#80dce4', 0.2), tooth: '#f8f2e4', tongue: clear('#3c9cc4', 0.25), maw: '#5c1c10', eye: '#f8f6f0', iris: '#3cb8c0', pupil: '#f0ece0' } },
    { name: 'Herbed Up', finish: { body: '#642460', gum: clear('#a0a820', 0.3), tooth: '#dcd8a8', tongue: clear('#2cb42c', 0.35), uvula: '#30a030', eye: '#ec8878', iris: '#3cbc24' } },
  ],

  // --- Bro Caps: Undead Pilot
  k5ae6efc3: [
    { name: 'Original', finish: { body: { c: ['#8fa0a6', '#7c8c92'], mix: 'marble', metal: true }, gum: '#b03440', tooth: '#ecdcc4', hair: '#26242a', skin: '#6c58ac', rim: '#eef0a0', eye: '#c4cc20', mouth: '#7c1c24', lens: '#24242a', stitch: '#1a181c' } },
    { name: 'Killing Spree', art: 'undeadspree', finish: { body: '#3a423e', gum: '#d02428', tooth: '#f2eeea', hair: '#26242a', skin: '#ecd0c0', rim: '#f4ecc0', eye: '#f4c010', mouth: '#e08088', lens: '#2c3230', stitch: '#4c4440' } },
    { name: 'Rotten Esla', finish: { body: { c: ['#34c4c8', '#c8e8e4', '#d8eeea'], mix: 'marble' }, gum: '#e0ece8', tooth: '#f4f4ee', hair: '#28b8b8', skin: '#f6f0e4', rim: '#d8ece0', eye: '#4cb8a8', mouth: '#d04430', lens: '#38ccd4', fang: '#38a8b0', stitch: '#4c4440' } },
    { name: 'Herbed Up', finish: { body: { c: '#94307c', metal: true }, gum: '#4c5c34', tooth: '#eeecdc', hair: '#2c4038', skin: '#98c084', rim: '#b83440', eye: '#28b040', mouth: '#d8708c', lens: '#d8d41c', stitch: '#c4c424' } },
  ],
  // --- Bro Caps: Egg Pilot
  kcd5bad52: [
    { name: 'Starman', art: 'eggstarman', finish: { body: { c: ['#2a2c44', '#1f2030'], mix: 'marble', flake: '#7ca8e8', density: 0.1 }, face: metal('#c8beb6'), eye: metal('#7c706a'), lens: { c: '#2c54b0', flake: '#58d0e8', density: 0.2 }, pad: metal('#b4b0b4') } },
    { name: 'Mr Friedegg', finish: { body: '#40b048', gum: '#d0d428', tooth: '#f4f4ee', face: '#48a048', eye: '#dc2424', lens: '#1c3444', pad: '#dcd824' } },
  ],
  // --- Bro Caps: War Pilot
  kbce47d4b: [
    { name: 'Original', art: 'warstripe', finish: { body: { c: '#2c5cb8', flake: '#6c9ce4', density: 0.15 }, frame: metal('#b0803c'), gum: '#a83044', hair: '#4c2c24', face: '#ffecdc', eye: '#2c94c0', red: '#dc2c2c', wheel: metal('#b0b4b8'), wing: metal('#b0803c'), skull: metal('#b8b8b8'), block: '#dc302c' } },
    { name: 'Unit 01', finish: { body: '#5a349c', frame: '#2c2a36', gum: '#f4742c', hair: '#8cbce4', face: '#fff0e8', eye: '#d8202c', red: '#dc2430', wheel: '#3cdc40', skull: '#3c3c44' } },
    { name: 'Unit 01 Bloody', art: 'warblood', finish: { body: '#5a349c', frame: '#2c2a36', gum: '#f4742c', hair: '#8cbce4', face: '#fff0e8', eye: '#d8202c', red: '#c41c28', wheel: '#3cdc40', skull: '#3c3c44' } },
  ],
  // --- Bro Caps: Bro Caps x TRMK: Pinbot
  k24aa44ba: [
    { name: 'A.I. Skeletor', art: 'pinbotfangs', finish: { body: { c: '#5c5c88', flake: '#8484b4', density: 0.1 }, face: '#f2ead8', jaw: { c: '#54547e', flake: '#8484b4', density: 0.1 }, eye: '#84141c', pin: '#f0b45c', shell: '#56567c' } },
    { name: 'Super Earth', finish: { body: { c: '#2440c4', clear: 0.4 }, face: { c: ['#3c9cd8', '#2c9058', '#a8dce8', '#2c9058'], mix: 'marble' }, jaw: { c: ['#3c94d8', '#2c9058', '#94d0e4'], mix: 'marble' }, eye: '#7c74dc', pin: '#eceeec', tab: marble('#c8ccc8', '#a4a8a4'), shell: { c: '#2c50c8', clear: 0.3 } } },
    { name: 'Weathered Retro', art: 'pinbotrust', finish: { body: '#b4444c', eye: '#24a878', pin: metal('#5c5a60'), shell: { c: ['#56545a', '#6c6a6e'], mix: 'marble' } } },
  ],
  // --- Bro Caps: Bro Caps x KWK: KultBot
  k955f75f6: [
    { name: 'Shadow Kreeper', finish: { body: clear('#3c3c38', 0.35), mask: '#dcdcbc', lid: '#f4f0d0', eye: '#982420', ear: '#2c2c2c', nose: '#8c8c80' } },
    { name: 'Space Jam', finish: { body: clear('#5c2cd0', 0.4), mask: '#a8c860', lid: '#dcf050', eye: '#5c3c94', ear: '#4824a8', nose: '#a494b8' } },
    { name: 'Fossilized', finish: { body: { c: ['#e87c14', '#f4a020', '#d06410'], mix: 'marble', clear: 0.4 }, mask: marble('#f4981c', '#e47c14', '#f8b840'), lid: '#fcc048', eye: '#5c3414', ear: '#d06c14', nose: '#a87850' } },
  ],
  // --- Bro Caps: CreepBot
  k98f1e16b: [
    { name: 'Stardust Simula', art: 'creepbotflame', finish: { body: { c: ['#7c4cd8', '#3030d0', '#2828c4'], mix: 'fade', axis: 'x', flake: '#b48cf0', density: 0.12 }, face: '#211f2a', slit: '#3444dc', goo: { c: ['#3434d0', '#4438d4', '#c88ce0', '#e0a4e0', '#e0a4e0', '#e0a4e0', '#e0a4e0'], mix: 'fade', axis: 'y', flake: '#a884f0', density: 0.12 }, tab: '#24222c', shell: { c: '#5c40d4', flake: '#b48cf0', density: 0.12 } } },
    { name: 'C-Morph', finish: { body: '#fc6c28', goo: { c: ['#d01c14', '#dc2818', '#f86420', '#fc7c20', '#fc7c20', '#fc7c20', '#fc7c20'], mix: 'fade', axis: 'y', clear: 0.2 }, tab: '#c8c4c0', shell: '#c4bcb8' } },
    { name: 'Cherub Copycat', finish: { body: '#f4e8e6', goo: { c: ['#dc5470', '#e8748c', '#fcd8cc', '#fce8dc', '#fce8dc', '#fce8dc', '#fce8dc'], mix: 'fade', axis: 'y' }, tab: '#8c8c88', shell: '#a09c98' } },
  ],
  // --- Bro Caps: Duckbro
  k5b726a58: [
    { name: 'Faceless', art: 'duckbroface', finish: { body: '#34323a', mask: '#f0eee6', leaf: '#2a282e', eye: '#232126', beak: '#ecebe2', mouth: '#242226' } },
    { name: 'Otori-Sama', finish: { body: { c: '#ffdc24', clear: 0.15 }, leaf: '#5cd440', eye: '#f6f6f2', pupil: '#1a181c', beak: '#ec5c1c', mouth: '#d84c60' } },
  ],
  // --- Bro Caps: GPK
  ke065e507: [
    { name: 'Littie Green', finish: { body: '#48cc4c', skin: '#f0e8dc', slime: { c: '#50d828', clear: 0.3 }, ball: '#f07818', bow: '#d82424', knot: '#ece0b4', tooth: '#f6f4ec' } },
    { name: 'Purple Puff', finish: { body: '#9c80d4', skin: '#ece8e2', slime: { c: '#6c1c94', clear: 0.3 }, ball: '#f07818', bow: '#d02428', knot: '#e4dcb0', tooth: '#f6f4ec' } },
  ],
  // --- Bro Caps: Drone
  k6a81520d: [
    { name: 'Limited Edition Drone', finish: { body: metal('#b0b0ae'), dome: { c: '#50545e', matte: true }, plate: '#34343a', eye: { c: '#1cd42c', glow: '#1cd42c' }, hollow: '#222126' } },
    { name: 'Accumulator', finish: { body: { c: ['#5cac10', '#a4dc1c', '#bce834'], mix: 'fade', axis: 'z', clear: 0.35 } } },
  ],
  // --- Bro Caps: Zombro: Jawless
  kcc00b9ea: [
    { name: 'OG Sculpt', art: 'jawlessglint', finish: { body: '#74747a', eye: metal('#26262e'), stump: '#66666c', cave: '#4c4c52' } },
    { name: 'Toxic', finish: { body: { c: '#84dc18', clear: 0.35 }, stump: { c: '#74cc14', clear: 0.35 } } },
    { name: 'Purple Haze', finish: { body: '#6030bc', eye: '#f0b4cc', tooth: '#dcd0f4', stump: '#5028a4', cave: '#2c1660' } },
  ],

  // --- ProjectKey: Evil Bros: Green Oni
  kcf4bc8e: [
    { name: 'Goblin', finish: { body: '#4cac60', horn: '#1f6e40', hair: '#f0f4e2', crest: { c: ['#84dc4c', '#3c9c30', '#c4f08c'], mix: 'marble', clear: 0.4 }, gem: '#1c4c24', eye: '#46544e', beard: { c: ['#3c9c34', '#74d440', '#e0ecb0', '#2c6c2c', '#e4c030'], mix: 'marble', scale: 1.3, clear: 0.4 }, cloth: '#2c7c4a', rope: '#e0922c', stud: '#44b0a0', tooth: '#e8f0d8', mouth: '#1c3420' } },
    { name: 'Joker', art: 'greenonijoker', finish: { body: '#f2f0f0', horn: '#d8343c', hair: '#7cc42c', crest: { c: ['#f2f0f0', '#c8c4c6', '#8c4c50'], mix: 'marble', clear: 0.4 }, gem: '#4c3438', eye: '#8c8e94', beard: { c: ['#f0eef0', '#d43440', '#44444c', '#f0eef0', '#f0c030'], mix: 'marble', scale: 1.3, clear: 0.35 }, cloth: '#c83040', rope: '#f0a824', stud: '#4cb4b0', nose: '#e03c38', mouth: '#a02834' } },
    { name: 'Ronin', finish: { body: '#ece4d4', horn: '#cc2e3c', hair: '#dc9e2c', crest: { c: ['#a87438', '#6c4420', '#d0a468'], mix: 'marble', clear: 0.4 }, gem: '#2c1a14', eye: '#84807a', beard: { c: ['#8c5c2c', '#44302c', '#c49458', '#2e2428', '#a49c98'], mix: 'marble', scale: 1.3, clear: 0.35 }, cloth: '#902838', rope: '#eaac30', stud: '#e0d4bc', mouth: '#481c20' } },
    { name: 'Skeleton', finish: { body: '#ece4da', horn: '#e6dccf', hair: '#e2d8cc', crest: { c: ['#dcd2c8', '#aca098', '#ece4dc'], mix: 'marble', clear: 0.4 }, gem: '#5c4c44', eye: '#92867e', beard: { c: ['#ddd3ca', '#a89c94', '#f2ebe4', '#84766e'], mix: 'marble', scale: 1.3, clear: 0.4 }, cloth: '#dcd0c4', rope: '#e2d6c8', mouth: '#5c4c46' } },
    { name: 'Crystal', finish: { body: { c: '#8cd2ea', clear: 0.45 }, horn: { c: '#a8def0', clear: 0.5 }, hair: { c: '#7cc8e4', clear: 0.45 }, crest: { c: '#b4e4f4', clear: 0.6 }, gem: { c: '#6cbcdc', clear: 0.5 }, eye: '#74bcd4', beard: { c: ['#a0dcf0', '#74c4e0', '#c8ecf6'], mix: 'marble', scale: 1.8, clear: 0.6 }, tooth: { c: '#b8e6f4', clear: 0.5 } } },
  ],
  // --- ProjectKey: HugeBeast
  k137ba133: [
    { name: 'TransparentBlue', finish: { body: { c: '#2474dc', clear: 0.4 }, groove: { c: '#1c50b8', clear: 0.3 }, edge: { c: '#4c98ec', clear: 0.5 } } },
    { name: 'TransparentRed', finish: { body: { c: '#e2484e', clear: 0.4 }, groove: { c: '#b82c34', clear: 0.3 }, edge: { c: '#f08484', clear: 0.5 } } },
    { name: 'Black', finish: { body: { c: '#4a4a4e', matte: true }, groove: '#26262a', edge: '#66666a' } },
    { name: 'Metallic Black', finish: { body: { c: '#4e5652', flake: '#a4a48c', density: 0.14 }, groove: '#26292a', edge: '#8c9a98' } },
    { name: 'Weathered', finish: { body: { c: ['#3a3a40', '#34343a', '#74747a', '#38383e'], mix: 'marble', scale: 2.4, flake: '#c8c8cc', density: 0.1 }, groove: '#1c1c20', edge: '#d4d4d8' } },
  ],
  // --- ProjectKey: Powcore
  k6ab4e3b4: [
    { name: 'Ruby', finish: { body: { c: '#d02c44', flake: '#f4a0a8', density: 0.16 }, base: '#48484e', lens: { c: ['#26282a', '#303230', '#5a5a3e'], mix: 'marble', clear: 0.15 } } },
    { name: 'Sapphire', finish: { body: { c: '#1c60cc', flake: '#7cb0f4', density: 0.16 }, base: '#48484e', lens: { c: ['#26282a', '#303230', '#5a5a3e'], mix: 'marble', clear: 0.15 } } },
    { name: 'Emerald', finish: { body: { c: '#14a47e', flake: '#7ce4c0', density: 0.16 }, base: '#48484e', lens: { c: ['#26282a', '#303230', '#5a5a3e'], mix: 'marble', clear: 0.15 } } },
    { name: 'Silver', finish: { body: { c: '#b8babe', flake: '#f4f4f6', density: 0.16 }, base: '#48484e', lens: { c: ['#26282a', '#303230', '#5a5a3e'], mix: 'marble', clear: 0.15 } } },
    { name: 'Gold', finish: { body: { c: '#cc943c', flake: '#f4d08c', density: 0.16 }, base: '#48484e', lens: { c: ['#26282a', '#303230', '#5a5a3e'], mix: 'marble', clear: 0.15 } } },
  ],
  // --- ProjectKey: Warrior
  kcd6e96a9: [
    { name: 'Light Blue', finish: { body: { c: '#80d4ec', matte: true }, recess: { c: '#4ea8c8', matte: true } } },
    { name: 'Purple', finish: { body: { c: '#b896f0', matte: true }, recess: { c: '#8862cc', matte: true } } },
    { name: 'Black', finish: { body: { c: '#54555a', matte: true }, recess: { c: '#38383e', matte: true } } },
    { name: 'Metal Black', finish: { body: { c: '#4c5a5e', flake: '#90a8ac', density: 0.12, matte: true }, recess: '#3c5054' } },
  ],
  // --- ProjectKey: Bone Bear
  kb63f8d0d: [
    { name: 'Honey', finish: { body: { c: '#fcbe20', clear: 0.45 }, hollow: { c: '#e09a20', clear: 0.3 } } },
    { name: 'Laser Pink', finish: { body: { c: '#fc3cb0', clear: 0.45 }, hollow: { c: '#ec3480', clear: 0.3 } } },
    { name: 'Aurora Blue', finish: { body: { c: '#24b8e4', clear: 0.45 }, hollow: { c: '#1c8cc0', clear: 0.3 } } },
    { name: 'Pumpkin Orange', finish: { body: { c: ['#fc6c1c', '#fc7c24'], mix: 'fade', axis: 'z', clear: 0.45 }, hollow: { c: '#dc4010', clear: 0.3 } } },
  ],
  // --- ProjectKey: Evil Beast
  k9f948b40: [
    { name: 'Light Blue', finish: { body: { c: '#80d4ec', matte: true }, mouth: { c: '#4ca4c0', matte: true } } },
    { name: 'Purple', finish: { body: { c: '#b896f0', matte: true }, mouth: { c: '#8460c4', matte: true } } },
    { name: 'Black', finish: { body: { c: '#54555a', matte: true }, mouth: '#2c2c30' } },
    { name: 'Metal Black', finish: { body: { c: '#4a5458', flake: '#94a4a8', density: 0.12, matte: true }, mouth: '#2c2426' } },
  ],
  // --- ProjectKey: Freki Boar
  kd60e5a6c: [
    { name: 'Pure Grey', finish: { body: { c: '#d8d8dc', matte: true }, dark: { c: '#b4b4bc', matte: true } } },
    { name: 'Silver', finish: { body: { c: '#a8a290', metal: true }, dark: { c: '#645e50', metal: true }, eye: '#5c6070' } },
    { name: 'Bronze Gold', finish: { body: { c: '#ccb47c', metal: true }, trim: { c: '#a4623a', metal: true }, dark: { c: '#8c7444', metal: true } } },
    { name: 'Black Red', finish: { body: '#44444a', trim: '#e44440', dark: '#2a2a2e', eye: '#1c1c22' } },
  ],
  // --- ProjectKey: Geri Wolf
  k7ff06a00: [
    { name: 'Pure Grey', finish: { body: { c: '#d8d8de', matte: true }, dark: { c: '#a8a8b2', matte: true } } },
    { name: 'Silver', finish: { body: { c: '#a8a290', metal: true }, dark: { c: '#5c564a', metal: true }, eye: '#4c5468' } },
    { name: 'Bronze Gold', finish: { body: { c: '#ccb47c', metal: true }, trim: { c: '#a4623a', metal: true }, dark: { c: '#8c7444', metal: true } } },
    { name: 'Black Red', finish: { body: '#44444a', trim: '#e44440', dark: '#2a2a2e', eye: '#8c8c98' } },
  ],
  // --- ProjectKey: Star Skull
  k790fa2a: [
    { name: 'Obsidian', finish: { body: '#ece2d2', dome: '#1c1b20', seam: '#7c5c3c' } },
    { name: 'Blood Agate', finish: { body: { c: '#4c4440', flake: '#b88850', density: 0.1 }, dome: { c: ['#d42028', '#e03038', '#98141c', '#d82830'], mix: 'marble', scale: 2.2 }, eye: '#b42834', seam: '#26201e' } },
    { name: 'Moonstone', finish: { body: { c: '#dce4ea', clear: 0.5 }, dome: { c: ['#98e0f0', '#84d8ec', '#38b0dc', '#a0e4f2'], mix: 'marble', scale: 2.2 }, eye: '#40bce0', seam: { c: '#a0b4c0', clear: 0.3 } } },
    { name: 'Green Phantom', finish: { body: '#4a4c5a', dome: { c: ['#28b04c', '#3cc05c', '#147034', '#2cb450'], mix: 'marble', scale: 2.2 }, eye: '#38b050', seam: '#22222a' } },
  ],

  // --- ProjectKey: Ghost Servant
  k84930ffd: [
    { name: 'Red', finish: { body: '#c42434', horn: metal('#d8683c'), tooth: metal('#b8733c'), bolt: metal('#a87a40'), seam: '#a8623a', mouth: '#2a1012' } },
    { name: 'Blue', finish: { body: '#2460b0', horn: metal('#8d8078'), tooth: metal('#a08c74'), bolt: metal('#94805c'), seam: '#8f8474', mouth: '#101424' } },
    { name: 'Black', finish: { body: '#43464b', horn: metal('#5d6064'), tooth: metal('#97825e'), bolt: metal('#937a50'), seam: '#8d7452', mouth: '#0e0e10' } },
  ],
  // --- Grimey as Fuck: Grimace Remastered
  k506d9a4f: [
    { name: 'Akira (T)', finish: { body: '#ead9b0', nose: '#a88ad0', hook: '#ead9b0', fold: '#dca0a4', fold2: '#ead9b0', fur: '#a01e30', coil: '#d892a0', eye: '#eeebe4', gum: '#c0405c', mouth: '#6a1428', ear: '#7a7480', cord: '#a4bcc8' } },
    { name: 'The Lich (T)', finish: { body: '#4fc49a', nose: '#5aa890', hook: '#62c8a0', fold: '#b04a50', fold2: '#c87a70', fur: '#1c7a4c', coil: '#1d5a48', eye: '#8ff0c4', tooth: '#e4f0e6', gum: '#a83a44', mouth: '#0f2420', ear: '#2f9468', cord: '#2a8a5c' } },
    { name: 'Hype Refused (T)', finish: { body: '#8a4fa8', nose: '#7d7378', hook: '#7d7074', fold: '#5f3a80', fold2: '#7d7378', fur: '#1fa0ac', coil: '#4e464c', eye: '#dfe6ea', gum: '#5a3a78', mouth: { c: '#1f3a8c', flake: '#58d0d8', density: 0.25 }, ear: '#7d7074', cord: '#e8e4e8' } },
    { name: 'EVA-01 (T)', finish: { body: '#8c3fb4', nose: '#5b45b8', hook: '#6a4cc4', fold: '#7a3cae', fold2: '#5640b0', fur: '#ea7a1e', coil: '#5a3244', eye: '#f0e6d8', gum: '#b83038', mouth: '#1f3a28', ear: '#6cc832', cord: '#7a9a34' } },
    { name: 'Rathalos (MX)', finish: { body: '#b82a2a', nose: '#4a3a3c', hook: '#d4ac74', fold: '#b02c28', fold2: '#c89c58', fur: '#2e3432', coil: '#3a2e34', eye: '#4fb8c0', tooth: '#efe0c4', gum: '#e87c74', mouth: '#fbeadb', ear: '#8a2424', cord: '#b82a2a' } },
  ],
  // --- Grimey as Fuck: Garbo Remastered
  kc2205d8: [
    { name: 'Stimpson (T)', finish: { body: '#a81c34', mask: '#ecd8a8', muzzle: '#8b96a8', nose: '#4fa8ec', eye: '#eeece8', star: BLACK, goo: '#3ecb5a', ring: '#c8a07c', ear: '#a81c34', inner: '#dc5a6a', mouth: '#7a2038' } },
    { name: 'Bastet’s Bastard (T)', finish: { body: '#8d8c94', mask: '#6fd83c', muzzle: '#74c83c', nose: '#8a5cb4', eye: '#ee5c98', star: '#a82458', third: '#b8a8c4', goo: '#e0408c', ring: '#a8b84c', ear: '#6fe03c', inner: '#4a9c2c', mouth: '#33323a' } },
    { name: 'Hype Refused (T)', art: 'garborhype', finish: { body: '#a39aa2', mask: '#6b3f8c', muzzle: '#eceaf0', nose: '#5e3a7c', eye: '#e8ecec', third: '#8f7f98', star: '#5fc0b8', goo: { c: '#5a48b0', clear: 0.25, flake: '#58d8e0', density: 0.2 }, ring: '#5a86cc', ear: '#a39aa2', inner: '#6b3f8c', mouth: '#2a6a78' } },
    { name: 'EVA-01 (T)', art: 'garboreva', finish: { body: '#9450b4', mask: '#9450b4', muzzle: '#4f34a4', nose: '#1c1a20', eye: '#ece4b4', third: '#58d840', star: '#3a4a8c', goo: '#ec6a1c', ring: '#94a834', ear: '#8248ac', inner: '#d86a34', mouth: '#1a1428' } },
    { name: 'Year of the Rat Garbo (MX)', finish: { body: '#a81a34', mask: metal('#eab040'), muzzle: metal('#e8a838'), nose: '#1b1d28', eye: '#dfe4f4', third: metal('#dcb050'), star: '#1b1d28', goo: '#a01830', ring: '#e4dce4', ear: metal('#eab040'), inner: '#2a3450', mouth: '#1c1c20' } },
  ],
  // --- Grimey as Fuck: Flipped Flipper (Topre)
  k33c5f072: [
    { name: 'Tetsuo', art: 'flippertetsuo', finish: { body: '#eee4de', line: '#e8746c', fish: '#8b8688', eye: '#5a3034' } },
    { name: 'What You Dessert', art: 'flipperdessert', finish: { body: '#dc6c98', top: '#f4efe8', line: '#dcb888', fish: '#f3ead8', head: '#f09cbc', eye: '#7c4a30' } },
    { name: 'Hype Refused', finish: { body: '#8463ac', line: '#ece6f0', fish: '#35acbc', eye: '#7a8088' } },
    { name: 'Akira', finish: { body: '#b01a44', line: '#1c1a1e', fish: '#3a9ee4', head: '#ee9aa8', eye: '#1c1a1e' } },
  ],
  // --- Grimey as Fuck: Garblank
  k3273f63: [
    { name: 'Klaws Redux (Prototype)', finish: { body: '#3f4146', eye: '#8fe0b8', third: '#a83a7c', star: '#b0387c', goo: '#b0408a', paw: '#eeeeec', tail: '#c4c4b8', tooth: '#eeeeec', inner: '#8fe0b8' } },
    { name: 'Old Timey Grimey', finish: { body: '#5d584e', mask: '#35323a', muzzle: '#3a373f', eye: '#eceae6', third: '#3c3942', star: '#8a8680', goo: '#eceae6', ring: '#55524e', paw: '#3e3b44', tail: '#5d584e' } },
    { name: 'Menthol Mange', finish: { body: clear('#3fae82', 0.2), mask: clear('#3fae82', 0.2), muzzle: '#eef4ee', eye: '#f0eeea', star: '#d8808c', goo: clear('#52b890', 0.35), ring: '#7ccfb0', paw: '#b8e0cc', tail: '#e4ece4', tooth: '#f4f4f0' } },
    { name: 'Hype Refused', art: 'garblankhype', finish: { body: '#8f8388', mask: '#6a3f94', muzzle: '#eeeaf2', eye: { c: '#e4bcc4', flake: '#8ce0c8', density: 0.18 }, third: { c: '#b88aa8', flake: '#8ce0c8', density: 0.18 }, star: '#8fb4d0', goo: { c: '#4a58a8', flake: '#6ce0d8', density: 0.25 }, paw: '#6a3f94', tail: '#8f8388', tooth: '#eeeaf2', inner: '#8f8388' } },
  ],
  // --- Grimey as Fuck: Trash Panda Remastered (Topre)
  k758e6463: [
    { name: 'Contaminated Corgi', art: 'pandarcorgi', finish: { body: '#c08a50', mask: '#b8803f', chin: '#f3f1ee', eye: '#1c1a1e', pupil: '#666a74', nose: '#1b1a1e', tongue: '#ee7c94', goo: '#6cc0e4' } },
    { name: 'Nosfe-Rat-Turd', art: 'pandarrat', finish: { body: '#93254c', mask: '#3f3b3b', chin: '#cfc6ba', eye: '#c87888', pupil: '#7c3048', nose: '#c02c50', tongue: '#a82448', goo: '#b0284c' } },
    { name: 'Hype Refused', art: 'pandarhype', finish: { body: '#a19ba4', mask: '#64397e', blaze: '#35a0a8', chin: '#eae9f0', inner: '#38aab4', eye: '#3cb8bc', pupil: '#a89a94', nose: '#6a3d86', tongue: '#5e3480', goo: '#4a48b8' } },
  ],
  // --- Grimey as Fuck: Typebeast Remastered (Topre)
  kc11c640d: [
    { name: 'Foulkor', finish: { body: '#f0e8de', face: '#f2ece6', rim: '#deb68a', socket: '#ea86aa', eye: '#f4f2ee', iris: '#6e2230', pupil: '#4c1822', nose: '#dcaf80', tongue: '#ee8cb0', tooth: '#d4dee4', bead: '#d4dee4', lip: '#deb68a', mouth: '#c85a82' } },
    { name: 'TarHound', art: 'beastrtar', finish: { body: marble('#1f6468', '#2c7c7c', '#86d0bc'), face: marble('#2a7274', '#3a8886', '#90d4c0'), rim: marble('#3c8c8a', '#8cd4c0'), socket: '#17383e', eye: '#f0eeea', iris: '#d01c20', pupil: '#3e4044', nose: '#28262c', tongue: '#d81e26', tooth: '#f2f0ea', bead: '#c81820', lip: '#1f6a6e', mouth: '#2a0e14' } },
    { name: 'EVA-01 [Berserk]', art: 'beastreva', finish: { body: '#7040a8', face: '#5f4cb8', rim: '#7e46a8', socket: '#6a2a38', eye: '#2a262c', iris: '#2a262c', pupil: '#f0d468', nose: '#1f1d22', tongue: '#5cc82c', tooth: '#f0b8b8', bead: '#eeb0b0', lip: '#5a2f58', mouth: '#241018' } },
  ],
  // --- Grimey as Fuck: Grimblank (Topre)
  k70ec13d0: [
    { name: 'Lich’s Enchiridion', finish: { body: '#8d8488', coil: '#55494e', eye: '#1f2a30', nose: '#8d8488', pouch: '#8d8488', gum: '#d05a5e', tooth: '#e6ece6', mouth: '#1a2420', fold: '#c8545a', band: '#a83a3c', fur: '#2f6a50', ear: '#3c7a5c' } },
    { name: 'Hype Refused', finish: { body: '#6a3a90', coil: '#1f8a94', eye: '#efe6e8', nose: '#80756c', pouch: '#80756c', gum: '#5a2f74', tooth: '#efe8ea', mouth: '#20305c', fold: '#5f3a84', band: '#3a62b0', fur: '#24a4b8', ear: '#80756c' } },
    { name: 'EVA-01 [Berserk]', finish: { body: '#7a4298', coil: '#5a3046', eye: '#ecdc84', nose: '#6a58c4', crest: '#5cc83c', pouch: '#6a50c0', gum: '#4e3446', tooth: '#f2c8c4', mouth: '#2c5a34', fold: '#6a2f78', band: '#d85a1c', fur: '#7a7a2c', ear: '#58c030' } },
  ],
  // --- Grimey as Fuck: Gafkanbe
  k244be074: [
    { name: 'Juiceless (MX)', finish: { body: { c: ['#c0aebb', '#c0aebb', '#a4ccb8'], mix: 'marble', clear: 0.15 }, socket: '#a4c8b6', eye: '#b8ccbe', beak: '#dfe6de', hand: '#8ed4b0', chest: '#ccd0b8', gut: '#94c4ac', feather: '#c4a0b4' } },
    { name: 'Bloodlust (MX)', finish: { body: marble('#2c252b', '#2c252b', '#7c1c38'), socket: '#241d22', eye: '#584850', beak: '#3a2c32', hand: marble('#a02444', '#5c2434'), chest: '#3a3036', gut: '#2c252b', feather: marble('#8c1f3c', '#33262e') } },
    { name: 'Gemini (MX)', finish: { body: { c: '#e2e4c8', glow: '#c8f0a0' }, socket: '#5c5030', eye: '#b8ac68', beak: '#4c3c2a', hand: '#e6e8d0', chest: '#dcdec0', feather: '#dedfc8' } },
  ],
  // --- Grimey as Fuck: GAF x Nightcaps: Smegface
  kc5faf731: [
    { name: 'Goo-Detama (Regular and Luddit(?))', art: 'smeggoo', finish: { body: '#fcc414', shell: '#f2eeee', socket: '#f4b40c', mouth: '#e89c08', eye: '#1b191c', drool: '#f6f2ea' } },
    { name: 'Watermelon', art: 'smegmelon', finish: { body: clear('#d02c54', 0.2), shell: '#3cae88', socket: '#b82452', mouth: '#a81c50', lip: '#dc4468', eye: '#1d1418', drool: '#ec6c84' } },
  ],

  // --- Bogan Caps: Bangeroo
  k4c557e15: [
    { name: 'OG', finish: { body: '#ae9a7a', eye: '#c8ecdc', nose: '#1e1e22', scar: '#d42838', socket: '#4c4034' } },
    { name: 'Golf With Your Friends', finish: { body: '#8f72f0', eye: { c: '#dcf8b4', glow: '#c8f890' }, nose: '#4c5468', scar: '#e0205c', socket: '#4e3aa4' } },
    { name: 'Pink Bits', finish: { body: '#e890ac', eye: '#dcf020', nose: '#e27a5c', scar: '#d41a5c', socket: '#b05878' } },
    { name: 'Proto', finish: { body: '#86a2a0', eye: '#e4f4ec', socket: '#3e5252' } },
  ],
  // --- Bogan Caps: Reflux
  k9dec653e: [
    { name: 'Rick Roller', finish: { body: '#b4aca4', fur: '#9cbcd8', eye: '#a81c2c', gum: '#dca4dc', tooth: '#e4ead8', housing: '#1d1d22', stem: '#8fded4', tongue: '#d870a8', spot: '#c8d8f0' } },
    { name: 'Oh Jee', finish: { body: '#d4ccc0', fur: '#a49682', eye: '#f0ece0', gum: '#eeb4ac', tooth: '#eee6ac', housing: '#1a1a1c', tongue: '#e88a90', spot: '#c01424' } },
    { name: 'Beach Bum', art: 'refluxfleck', finish: { body: '#cf9482', fur: '#c8188c', eye: '#f0ecd0', nose: '#ec8088', gum: '#e298a4', tooth: '#eaeaa4', housing: '#c8a8e0', stem: '#54209c', tongue: '#128c80' } },
  ],
  // --- Bogan Caps: Moonblank
  k3fdb81a0: [
    { name: 'Oh Jee', finish: { body: '#d0c9ba', tooth: '#f8efe8', flesh: '#ee5a68', gum: '#e48c9a', under: '#1c1d22', corner: metal('#c89a3c') } },
    { name: 'HFO', finish: { body: '#ead9ca', tooth: '#f0eee0', flesh: '#22c4b4', gum: '#9460ac', under: '#26262a' } },
    { name: 'Prototype', finish: { body: '#bcbfda', tooth: '#c6c9e2', flesh: '#b2b5d2' } },
  ],
  // --- Bogan Caps: Big Boy
  ke23e32d8: [
    { name: 'Wizard Blizzard (⅓)', finish: { body: '#564d48', skin: '#d2cac4', head: '#8a806c', trousers: '#40393a', foot: '#908884', socket: '#201c1a' } },
    { name: 'Technicolor', finish: { body: '#62c8b6', socket: '#2c786e' } },
  ],
  // --- Bogan Caps: BrainRot
  k312cfcff: [
    { name: 'Sky rat', finish: { body: '#acadb2', slot: '#16161a', gap: '#5c5c64', rib: '#30303c', brain: '#dc9090' } },
    { name: 'Flamango', finish: { body: '#dc5ca4', slot: { c: '#ff6484', glow: '#ff6484' }, nostril: '#e08a28', lip: '#ec84b8', tooth: '#dc9c40', gap: '#8c4c1c', rib: '#34343e', brain: '#e88424' } },
  ],
  // --- Bogan Caps: Brian
  ka8c1e9e3: [
    { name: 'Oh Jee (⅓)', finish: { body: '#9c9684', mouth: '#7c1c2a', gum: '#c05c50', tooth: '#f2e8de', tongue: '#cc6874', lid: '#84767a', white: '#f6f2ee', drip: '#b8182e', stump: metal('#c89a3c') } },
    { name: '420', art: 'brianfleck', finish: { body: '#9ad48a', mouth: '#4a4456', gum: '#3f8c4e', tooth: '#dcd892', tongue: '#3f8450', lid: '#2f7c40', white: '#f0e0e6', bag: '#5c4e64', drip: '#544a5c' } },
  ],
  // --- Bogan Caps: Goonbag V2
  k160925b4: [
    { name: "Back from the Dead II 'Please Recycle'", art: 'goonbag2film', finish: { body: '#f2f2f0', eye: '#dcd8b6', gum: '#ec8c7c', tooth: '#f6e0ca', throat: '#8c3c4a', tongue: '#6c3644' } },
    { name: 'Grosseries', art: 'goonbag2fleck', finish: { body: { c: '#9aa49c', clear: 0.2 }, eye: '#e0bea4', gum: '#dc6c56', tooth: '#f6e8e2', throat: '#5c3642', tongue: '#3a3048', nose: '#3c3430' } },
  ],
  // --- Bogan Caps: Giant
  k93d00200: [
    { name: 'Heartfelt', art: 'giantheart', finish: { body: { c: '#7c1a28', clear: 0.25 }, tooth: '#fffaf4', gum: '#f48cb4', mouth: '#c890a0', palate: '#a4645e' } },
    { name: 'Absolutely Naught', art: 'giantnaught', finish: { body: { c: '#c08c38', clear: 0.45 }, tooth: '#faeae2', gum: '#eca8a4', mouth: '#5a3038', palate: '#cc6a50' } },
  ],

  // --- Gothcaps: Sunken Furball
  k8f8f3357: [
    { name: 'Feral Curse (Glow in the Dark)', art: 'furballferal', finish: { body: '#3c3e44', top: '#26262e', cat: { c: '#ccd2c8', glow: '#a4f4b0' }, eye: '#232226' } },
    { name: 'Withering Manawraith', art: 'furballwraith', finish: { body: { c: ['#6c5868', '#7c6880', '#5c4c60'], mix: 'marble', clear: 0.2 }, top: { c: ['#8880a4', '#7470a8', '#9888a8'], mix: 'marble', scale: 2, flake: '#b4c4fc', density: 0.4 }, cat: '#4c4c58', eye: '#747480' } },
    { name: 'Miss Jingles (glow in the dark)', art: 'furballjingles', finish: { body: '#ccc8b0', top: '#dcd8d0', cat: '#20202a', eye: { c: '#74a49c', glow: '#8cf4d0' } } },
    { name: 'Tiffany (glow in the dark)', art: 'furballtiffany', finish: { body: '#6c80c8', top: '#40c8dc', cat: { c: '#dce8f0', flake: '#ffffff', density: 0.35, glow: '#9cf0f4' }, eye: '#8cc8c8' } },
    { name: 'Beige Bandit (glow in the dark)', art: 'furballbeige', finish: { body: { c: '#c0c2b2', clear: 0.2 }, top: '#ccccba', cat: { c: '#eef0ee', glow: '#a4f4b0' }, eye: '#f4dcdc' } },
  ],
  // --- Gothcaps: Sunken Fleurcap
  kb58cb478: [
    { name: 'Fiery Eminence', art: 'fleurcapfire', finish: { body: '#4c4a54', top: '#2c343c', seal: { c: '#c0c4cc', flake: '#ffffff', density: 0.5 } } },
    { name: 'Beige Bandit', finish: { body: '#c4c2b4', top: '#cac7b8', seal: '#20202e' } },
    { name: 'Alter Boy', finish: { body: { c: '#34323e', clear: 0.15 }, top: '#24232c', seal: flaked('#c8d6e6', '#ffffff', 0.3) } },
    { name: 'Black Drank Communion', finish: { body: flaked('#48284c', '#7058c0', 0.2), top: { c: ['#c89c58', '#b060b4', '#9048e4', '#8c50ec', '#5c58e8', '#2c50d4'], mix: 'fade', axis: 'y', flake: '#e4a8f4', density: 0.35 }, seal: '#1e1a28' } },
  ],
  // --- Gothcaps: Sunken Heartbreak
  k8c4a24f5: [
    { name: 'Love Sick', art: 'heartbreaksick', finish: { body: { c: '#ec2c84', clear: 0.15 }, top: '#fc4c9c', seal: { c: '#dca4bc', flake: '#fcf0f4', density: 0.45 } } },
    { name: 'Sad Boy', art: 'heartbreaksad', finish: { body: { c: '#302e38', clear: 0.1 }, top: '#24242e', seal: '#e8e8e2' } },
    { name: 'Beige Bandit', finish: { body: '#c4c2b4', top: '#cac7b8', seal: '#28283c' } },
    { name: 'Love Blind (glow in the dark)', art: 'heartbreakblind', finish: { body: '#c4c2b4', top: '#cac7b8', seal: { c: '#eceaf0', flake: '#ffffff', density: 0.3, glow: '#a4f4b0' } } },
  ],
  // --- Gothcaps: Sunken Necrocap
  k35fb5a51: [
    { name: 'Alter Boy', finish: { body: '#34323a', top: '#28272e', seal: '#eef2ee' } },
    { name: 'Beige Bandit', finish: { body: '#c4c2b4', top: '#cac7b8', seal: '#24262e' } },
    { name: 'King’s Blood', finish: { body: { c: '#ac1c24', clear: 0.2 }, top: '#cc1828', seal: '#30141c' } },
    { name: 'Faerie Fire', art: 'necrocapfaerie', finish: { body: { c: '#5c34b4', flake: '#c49cfc', density: 0.4, clear: 0.15 }, top: { c: '#5830b8', flake: '#b48cfc', density: 0.4 }, seal: '#1c1a30' } },
  ],
  // --- Gothcaps: Grave Robber
  k13b522f8: [
    { name: 'Leaking Spacesuit', art: 'robbersuit', finish: { body: '#a49c90', ankh: '#ece2d0' } },
    { name: 'Oasis', art: 'robberoasis', finish: { body: '#5c3c2c', ankh: '#44c4cc' } },
    { name: 'Caramel Redux', art: 'robbercaramel', finish: { body: '#c86c38', ankh: '#38c0dc' } },
    { name: 'Freak Shake', art: 'robbershake', finish: { body: marble('#9898b8', '#a4a4c4', '#8c8cac'), ankh: { c: ['#6c64d8', '#54a4d0', '#78dc9c', '#8ce494', '#c0e85c', '#f4d068', '#fc8cbc', '#fc84bc'], mix: 'fade', axis: 'y' } } },
  ],
  // --- Gothcaps: Sunken Deathy
  k2ef7960e: [
    { name: 'Death Spell', art: 'deathyspell', finish: { body: { c: '#2c2e3a', clear: 0.1 }, top: '#1e202c', seal: { c: ['#1c94b0', '#2cd488', '#2464e4', '#38e85c'], mix: 'marble', scale: 3.5, flake: '#8cfcb4', density: 0.35 } } },
    { name: 'Beige Bandit', finish: { body: '#c4c2b4', top: '#cac7b8', seal: '#242430' } },
    { name: 'Leviosa', finish: { body: '#d0cebc', top: '#d8d6c6', seal: '#8c60ec' } },
  ],
  // --- Gothcaps: Cursed Hellcap
  kaff9d12c: [
    { name: 'Prismatic Sin', art: 'cursedsin', finish: { body: { c: '#8c868a', flake: '#bcb4b8', density: 0.2 }, top: { c: '#989298', flake: '#c4c0cc', density: 0.2 }, deep: '#242026', line: '#d4d0d4' } },
    { name: 'Supernova', art: 'cursednova', finish: { body: { c: '#40289c', flake: '#6448d0', density: 0.3 }, top: { c: '#4434bc', flake: '#7070f0', density: 0.35 }, deep: '#8c68a8', line: '#8078e8' } },
    { name: 'White Knight', art: 'cursedknight', finish: { body: { c: '#54545c', flake: '#8c8c94', density: 0.2 }, top: '#26343a', deep: '#d0d6de', line: '#8ca0a8' } },
  ],
  // --- Gothcaps: Space Blank
  kc34f6249: [
    { name: 'Alien Bloodstone', art: 'blankbloodstone', finish: { body: { c: '#201e2a', flake: '#6c60a8', density: 0.08 } } },
    { name: 'Aurora Polaris', art: 'blankaurora', finish: { body: { c: '#2c2842', flake: '#7c68e4', density: 0.12 } } },
    { name: 'Purgatory Maelstorm', art: 'blankmaelstrom', finish: { body: { c: '#2a2836', flake: '#6060a0', density: 0.08 } } },
  ],
  // --- Nightcaps: Absolute Unit
  k75681c80: [
    { name: 'Day 8 - Hypercubed', finish: { body: { c: ['#2c94a4', '#2450cc'], mix: 'split', clear: 0.3, flake: '#8cd4f0', density: 0.12 }, base: { c: ['#1c5c8c', '#1c30a0'], mix: 'split', clear: 0.4 }, eye: { c: '#d4f4fc', glow: '#6cf4f0' } } },
    { name: 'Pennyroyal Ink-Drop', finish: { body: { c: ['#1c3c80', '#2c6cb0', '#1c2c60', '#4c84b8'], mix: 'marble', clear: 0.35 }, base: clear('#7c8898', 0.55), eye: '#4c94d4', nose: '#5c7ca8' } },
    { name: 'Wolfsbane Ink-Drop', finish: { body: { c: ['#8c2c84', '#b04ca8', '#6c2884', '#54308c'], mix: 'marble', clear: 0.35 }, base: clear('#90647c', 0.55), eye: '#d468bc', nose: '#9c5c9c' } },
    { name: 'Umbra', finish: { body: '#34303c' } },
    { name: 'Cracked LCD', art: 'unitlcd', finish: { body: { c: ['#a8283c', '#2c5cb0', '#28242e', '#b03040', '#24468c'], mix: 'marble', scale: 1.1, flake: '#8cd4d0', density: 0.05 }, nose: '#1c1c24', eye: '#a84c58' } },
  ],
  // --- Nightcaps: Giant Gelatinous v2
  k46db9b77: [
    { name: 'Silver Tear Guardian', finish: { body: metal('#94a0ac'), dent: metal('#a8b6c4') } },
    { name: 'You Can’t Do That On Television', art: 'giantslime', finish: { body: '#5c409c' } },
    { name: 'Gallow Jelly', art: 'giantgallow', finish: { body: '#4cacdc' } },
    { name: 'Urban Decay (Warms', art: 'giantwarm', finish: { body: { c: ['#7c5c6c', '#8c6470', '#6c4c5c'], mix: 'marble', clear: 0.45 }, dish: marble('#e04438', '#5c4494', '#7c3c5c', '#c85048') } },
    { name: 'Urban Decay (Colds)', art: 'giantcold', finish: { body: { c: ['#9c8074', '#84685c', '#a89084'], mix: 'marble', clear: 0.5 }, dish: marble('#3c84b8', '#58b098', '#2c5cb0', '#84b4b4') } },
  ],
  // --- Nightcaps: Gelatinous Cubes
  k9f81a847: [
    { name: 'Gelatinous Cube I', art: 'jellycubeone', finish: { body: clear('#80d850', 0.55), foot: clear('#c4d890', 0.6), skull: '#c8e494', socket: '#7cb450' } },
    { name: 'Gelatinous Cube II Green', art: 'jellycubegreen', finish: { body: clear('#a8dc40', 0.55), foot: clear('#ccd8a0', 0.6), skull: '#dcec9c', socket: '#98bc48' } },
    { name: 'Gelatinous Cube II Pink', art: 'jellycubepink', finish: { body: { c: '#f05464', clear: 0.55, flake: '#fcb4bc', density: 0.1 }, foot: clear('#e8a0a4', 0.6), skull: '#f4949c', socket: '#cc4c5c' } },
    { name: 'Gelatinous Cube II Blue', finish: { body: clear('#20bcb4', 0.55), foot: clear('#a8d4d4', 0.6), skull: '#a8d8cc', socket: '#549c98' } },
  ],
  // --- Nightcaps: Half-Shell v1.5
  k1165b629: [
    { name: 'Mutant Green', art: 'halfmoongreen', finish: { body: { c: '#48c448', matte: true }, moon: '#7cec70', shell: '#1c88a8' } },
    { name: 'Mutant Pink', art: 'halfmoonpink', finish: { body: { c: '#6c38b8', matte: true }, moon: '#9860e4', shell: '#e03484' } },
    { name: 'Mutant Violet', art: 'halfmoonviolet', finish: { body: { c: '#2c7cd0', matte: true }, moon: '#5cacf4', shell: '#2cbc50' } },
    { name: 'Box of Crayons', art: 'halfmooncrayons', finish: { body: { c: '#48464a', matte: true }, moon: '#7c787c', shell: '#38363a' } },
  ],
  // --- Nightcaps: Devil Idyllwild
  k4ebdf338: [
    { name: 'Oni #1', art: 'idyllone', finish: { body: '#c8bcb0', face: '#f0eeec', hair: '#1c1a1e', horn: metal('#c08c34', '#fce08c', 0.3), tooth: '#a87c34', ear: '#3c3a40' } },
    { name: 'Oni #2', art: 'idylltwo', finish: { body: '#74747c', face: '#f0eeec', hair: '#f0eeec', horn: metal('#c08c34', '#fce08c', 0.3), tooth: '#dcc4a0', ear: '#241c1c' } },
    { name: 'Oni #3', art: 'idyllthree', finish: { body: '#2c282c', face: '#8c8a8c', hair: '#8c8a8c', horn: metal('#c08c34', '#fce08c', 0.3), tooth: '#dcb888', ear: '#94682c' } },
  ],
  // --- Bogan Caps: Snitch
  k6a19c0a7: [
    { name: 'Villain', finish: { body: '#a89c4c', fur: '#2c2a2e', nose: '#1c1a1e', eye: '#e4cce8', lid: '#c0b474', tooth: '#e4e6d4', mouth: '#443818', cheek: '#c8985c' } },
    { name: 'Test Subject', finish: { body: '#e08c9c', fur: '#ece6e4', nose: '#f48cac', eye: '#e0189c', lid: '#f0605c', tooth: '#f4ecac', mouth: '#a01c34' } },
  ],

  // --- Nightcaps: Dad Garlic
  kf9c18524: [
    { name: 'Giveaway', finish: { body: { c: ['#1a2a2e', '#1b3440', '#203c5c', '#28468c', '#304ea6'], mix: 'fade', axis: 'z', clear: 0.2, matte: true, flake: '#58c8e8', density: 0.22 }, groove: '#14203a' } },
    { name: 'You Can’t Do That On Television', art: 'dadgarlicslime', finish: { body: { c: '#5e50a8', matte: true }, groove: '#2c2458' } },
    { name: 'Carpet Juice', finish: { body: { c: ['#2f98a8', '#58a0b0', '#c890a8', '#dc9ca4', '#e8b070', '#ecbc50'], mix: 'fade', axis: 'x', clear: 0.3, matte: true } } },
  ],
  // --- Nightcaps: Giant Nutria
  kd6ac8200: [
    { name: 'R.O.U.S.', art: 'giantrous', finish: { body: '#858284', base: '#28272b', claw: '#7c7a7c', ear: '#4a484c', inner: '#d4463a', nose: '#b82a2c', nostril: '#1a1416', tooth: '#ecd890' } },
    { name: 'R.O.U.C.', art: 'giantrouc', finish: { body: '#2a62c0', base: '#c8301c', claw: '#2a62c0', ear: '#1a191d', inner: '#ec5a24', nose: '#17161a', nostril: '#17161a', tooth: '#d84a28', eye: '#c42a30' } },
    { name: 'Giant Phantom', art: 'giantphantom', finish: { body: { c: '#d6cac4', clear: 0.45, matte: true }, eye: { c: '#c4b8a8', clear: 0.3 } } },
  ],
  // --- Nightcaps: Egghead
  k10a43f9c: [
    { name: 'Golden Raisin', art: 'eggheadraisin', finish: { body: { c: '#d2cac0', clear: 0.6 }, nest: { c: '#d8d2ca', clear: 0.4, matte: true }, eye: { c: '#e4ddd4', clear: 0.4 }, brow: { c: '#a4968a', clear: 0.3 } } },
    { name: 'White Blueberry', art: 'eggheadberry', finish: { body: { c: '#aed4cc', clear: 0.6 }, nest: { c: '#a8d0c6', clear: 0.5 }, eye: { c: '#dcecea', clear: 0.4 }, brow: { c: '#7cb0a8', clear: 0.4 } } },
  ],
  // --- Artkey: CreepBot
  kac1ca2f5: [
    { name: 'Memento Mori', art: 'creepmemento', finish: { body: '#e8e2d0', plate: '#ece6d6', eye: '#7a1418', flesh: { c: ['#222024', '#222024', '#2a282b', '#6c625c', '#847a72', '#847a72', '#746a64', '#746a64'], mix: 'fade', axis: 'y' }, maw: '#141315', tip: { c: ['#8a8078', '#8a8078', '#746a64', '#4c4644', '#2e2b2d'], mix: 'fade', axis: 'x' }, tab: '#e6dfcc', disc: '#29272a', panel: '#29272a' } },
    { name: 'C-Morph', art: 'creepmorph', finish: { body: '#f4701e', flesh: { c: ['#b01410', '#c81a12', '#dc2814', '#f4681e', '#f88830', '#f88830', '#f88030', '#f88030'], mix: 'fade', axis: 'y', clear: 0.35 }, maw: '#7c0e0c', tip: { c: ['#fc9a3c', '#fc9a3c', '#f88430', '#ec5a20', '#d83016'], mix: 'fade', axis: 'x', clear: 0.35 }, tab: '#d8d2cc', disc: '#d4cec8', panel: '#ddd8d2' } },
    { name: 'Cherub Copycat', finish: { body: '#ddd4d2', plate: '#e8dfdc', flesh: { c: ['#e45a68', '#e8626e', '#f07a78', '#fbd2c4', '#fdeae0', '#fbe0d8', '#fbe0d8', '#fbe0d8'], mix: 'fade', axis: 'y', clear: 0.35 }, maw: '#a82c40', tip: { c: ['#fdf0e8', '#fdf0e8', '#fcdccc', '#f8a894', '#f07870'], mix: 'fade', axis: 'x', clear: 0.35 }, tab: '#8c8684', disc: '#8a8482', panel: '#94908e' } },
  ],
  // --- Nightcaps: Devil Dreamer
  k632a1c65: [
    { name: 'Red Oni', art: 'devilredink', finish: { body: '#dc2e20', side: '#58585e', horn: metal('#b8902c', '#f0d878', 0.3), eye: metal('#c09a34', '#f0d878', 0.3), pupil: '#e02c24', tooth: metal('#c89a2c', '#f4dc80', 0.3), ear: '#b8281e' } },
    { name: 'Blue Oni', art: 'devilblueink', finish: { body: '#2c7ccc', side: '#4c4844', horn: '#aaa49c', eye: '#f4f2ee', tooth: '#f1efe8', ear: '#2a68a8' } },
  ],
  // --- Artkey: Antlerix
  k979d49ed: [
    { name: 'Goldflare', art: 'antlerixgold', finish: { body: '#c4c8cc', ring: '#8a6440', glass: '#33261a', fur: '#6e5c50', muzzle: '#9a8c80', antler: { c: '#dc9c30', clear: 0.45, flake: '#ffe49a', density: 0.4 }, disc: '#a87a44', paw: { c: '#7a675a', clear: 0.4 }, chest: '#8c2c22' } },
    { name: 'Wendighost', art: 'antlerixwendi', finish: { body: '#7e868c', ring: '#d2cec8', glass: '#1a1b1f', eye: '#ec2418', fur: '#242427', muzzle: '#dedad2', antler: { c: '#4c5a64', clear: 0.5 }, disc: '#c8ccca', paw: { c: '#80878e', clear: 0.45 }, chest: '#303236' } },
    { name: 'Hellbeast', art: 'antlerixhell', finish: { body: '#a09c98', ring: '#3a3434', glass: '#241f1c', fur: '#d8701e', muzzle: '#ec7a1e', antler: { c: '#d42414', clear: 0.45 }, disc: { c: '#d42414', clear: 0.2 }, paw: '#c8c0ac', chest: '#80201a' } },
  ],
  // --- Artkey: Shito
  k5d799bf5: [
    { name: 'Original', finish: { body: '#2a2a30', skin: '#ecc488', eye: '#17151a', plate: '#8e969c', mark: '#2a2a30', sash: '#c41e22' } },
    { name: 'Master', finish: { body: { c: '#8fa2ac', matte: true }, eye: '#56666f' } },
    { name: 'Mint', finish: { body: '#8fb27c', eye: '#527046' } },
  ],
  // --- Artkey: Penguin
  k3db18787: [
    { name: 'Original', finish: { body: '#24242a', face: '#f4f2ee', beak: '#f09a24', foot: '#f28a1c' } },
    { name: 'Master', art: 'penguinnavel', finish: { body: { c: '#5e666e', matte: true }, eye: '#33383f' } },
  ],
  // --- Artkey: 51RIUS Nomnom
  k9112bf30: [
    { name: 'Biohazard', art: 'nomnomlight', finish: { body: { c: '#2cae3c', clear: 0.4 }, stripe: { c: '#a4e028', clear: 0.3 }, arm: { c: ['#1f8a5c', '#22a044', '#34c040'], mix: 'fade', axis: 'z', clear: 0.45 }, hand: { c: '#34c440', clear: 0.45 }, ring: metal('#4a474a'), wall: '#9a948e', inner: '#dce838' } },
    { name: 'Carbonyx', art: 'nomnomlight', finish: { body: { c: '#ee6820', clear: 0.35 }, stripe: { c: '#f6bc28', clear: 0.3 }, arm: { c: '#e87420', clear: 0.4 }, hand: { c: '#4c2420', clear: 0.2 }, ring: metal('#4a474a'), wall: '#9a948e', inner: '#f4a030', light: '#c02820' } },
  ],

  // --- Artkey: Burrito
  k91a6d34b: [
    { name: 'Maniac', art: 'burritotargets', finish: { body: '#25404c', band: '#2f7690', bone: '#e6d6ac', knot: '#f2672a', ear: '#b4e02e', nose: '#3388a4', muzzle: clear('#ecdfb4', 0.5), tooth: '#2f6c86', tip: '#e2d5aa', dot: '#f76f2c', mouth: '#7d6e48' } },
    { name: 'Sunrise', art: 'burritocrown', finish: { body: '#f58624', cheek: '#b9aca6', tuft: '#f4721c', band: '#2a2627', bone: '#f1eeea', ear: '#a89b95', nose: '#2c2627', muzzle: clear('#f8f4ee', 0.5), tooth: '#f3efe9', dot: '#f56a1e', mouth: '#8f7d72' } },
  ],
  // --- Artkey: Chicken
  k5056983b: [
    { name: 'Chicken', finish: { body: '#8d9496' } },
    { name: 'Red Chicken', finish: { body: '#9c2c22', comb: '#e0662a', eye: '#23202a', beak: '#e6cf62' } },
  ],
  // --- AsianJoyCo: Mooncake
  k1a0a74e0: [
    { name: 'OG Mooncake and Stem Reveal', finish: { body: '#cc8e60', crust: '#b05a30', stamp: '#d98a3c', groove: '#a55a22' } },
    { name: 'OG Mooncakes felt cute, might delete later.', finish: { body: '#f0c8a0', crust: '#c26a36', stamp: '#c96c28', groove: '#e8b040' } },
  ],
  // --- AsianJoyCo: Jiaozi
  kde92f743: [
    { name: 'OG Jiaozi (Crispy Bottom)', finish: { ...dimsumBamboo('#dcbc94', '#c4a27c', '#b9c1d6'), dough: '#e4e2c0' } },
    { name: 'Seen In Action', finish: { ...dimsumBamboo('#cdb9a4', '#c8b298', '#9a93a0'), dough: '#e6e8dc' } },
  ],
  // --- AsianJoyCo: Har Gow
  k8d217edc: [
    { name: 'OG Hargow', finish: { ...dimsumBamboo('#e4bd84', '#c89c68', '#c3c8d4'), dough: fade('z', '#eec6cc', '#eec6cc', '#eec6cc', '#eec6cc', '#eec6cc', '#ecb4bc', '#efccd8', '#f2f4ff') } },
    { name: 'Mounted Hargow', finish: { ...dimsumBamboo('#e6bc80', '#c4945a', '#b4b9c6'), dough: fade('z', '#eeae92', '#eeae92', '#eeae92', '#eeae92', '#eeae92', '#ec9e80', '#f3bfa6', '#f8ece4') } },
  ],
  // --- AsianJoyCo: XLB
  k27cca100: [
    { name: 'OG XLB', finish: { ...dimsumBamboo('#f4cc9c', '#d2a274', '#a9a4b4'), dough: '#f3ebc4' } },
    { name: 'In action', finish: { ...dimsumBamboo('#d8ac92', '#b88a6e', '#b8b0b2'), dough: '#e9e6c6' } },
  ],
  // --- AsianJoyCo: Dan Tat
  k480c9eb6: [
    { name: 'OG Egg Tart', finish: { ...dimsumBamboo('#d2ac92', '#bc947a', '#bcc4d8'), foil: metal('#5a5d68'), pastry: '#e8c096', custard: '#f6d022' } },
    { name: 'Shiny Tin Upgrade', finish: { ...dimsumBamboo('#dabc94', '#c4a076', '#a6aab4'), foil: metal('#c6cacc'), pastry: '#dcab58', custard: '#fadc10' } },
  ],
  // --- AsianJoyCo: Mantou
  kac3ca66c: [
    { name: 'OG Mantou', finish: { ...dimsumBamboo('#e6cca4', '#d2b48c', '#a9b5d0'), dough: clear('#f8f7ea', 0.35), fold: clear('#dedcc8', 0.5) } },
    { name: 'Many Mantous', finish: { ...dimsumBamboo('#cfab82', '#b08a62', '#7f8aa8'), dough: clear('#eef3ec', 0.35), fold: clear('#c8d1c8', 0.5) } },
  ],
  // --- AsianJoyCo: Feng Zhao
  k517c4938: [
    { name: 'OG FengZhao', finish: { ...dimsumBamboo('#ceac88', '#b48e68', '#c6cad8'), dish: '#ebebe6', oil: '#cdb878', meat: '#8e2a1a', claw: '#b8642c', leaf: '#6c7a52' } },
    { name: 'In Action', finish: { ...dimsumBamboo('#dfc8ac', '#c6a88a', '#c2c2c8'), dish: '#e6e0d2', oil: '#c4ac88', meat: '#8c3038', leaf: '#8a7f74' } },
  ],

  // --- AsianJoyCo: Dim Sum Teapot | 茶壶
  k31d2fdb3: [
    { name: 'Teapot', finish: { body: '#f2f3ee', hole: '#a09c90' } },
    { name: 'Mounted Teapot In action', finish: { body: '#eae6ee', hole: '#8c8894' } },
  ],

  // --- KB Keycraft: The Block
  k3ecd1f41: [
    { name: 'Untitled # 1', art: 'blockone', finish: { body: { c: '#7c50a0', matte: true } } },
    { name: 'Untitled # 2', art: 'blocktwo', finish: { body: { c: '#29292e', matte: true } } },
    { name: 'Untitled # 3 A', art: 'blockthreea', finish: { body: { c: '#dcdcd4', matte: true } } },
    { name: 'Untitled # 3 B', art: 'blockthreeb', finish: { body: { c: '#efefea', matte: true } } },
    { name: 'Untitled # 3 C', art: 'blockthreec', finish: { body: { c: '#f3f2ee', matte: true } } },
  ],

  // --- KB Keycraft: Jupi
  k5c5fe610: [
    { name: 'Earth Tones', art: 'jupiearth', finish: { body: '#24707c', eye: '#d07838', pupil: '#b8602c', tongue: '#f0dcb4' } },
    { name: 'Dorayaki', art: 'jupidora', finish: { body: '#2064c0', eye: '#f2f2f2', pupil: '#1f2024', tongue: '#f49890', mouth: '#f0eeec' } },
    { name: 'Toxic', art: 'jupitoxic', finish: { body: { c: '#23252c', matte: true }, eye: '#7034c8', pupil: '#5c28ac', tongue: '#7034c8', mouth: '#18181c' } },
    { name: 'Blue Void', art: 'jupivoid', finish: { body: { ...flaked('#20467f', '#4c90e0', 0.08), matte: true }, eye: '#b8dcf8', pupil: '#d4ecfc', tongue: '#3c5478' } },
  ],

  // --- KB Keycraft: Mong V2
  k5409ce20: [
    { name: 'Red Pill', finish: { body: { c: '#2c2c32', matte: true }, face: { c: '#5c6672', matte: true }, eye: '#981c1a' } },
    { name: 'Blue Pill', finish: { body: { c: '#2c2c32', matte: true }, face: { c: '#5c6672', matte: true }, eye: '#2838b0' } },
    { name: 'Bubbagum', art: 'mongbubble', finish: { body: { c: '#84c8b8', matte: true }, face: { c: '#90d4c4', matte: true }, eye: '#ec7484', muzzle: { c: '#f0ecec', matte: true } } },
    { name: 'Dead', finish: { body: { c: '#8c2c30', matte: true }, face: { c: '#943034', matte: true }, mask: { c: '#222126', matte: true }, eye: '#f2f2f0', muzzle: '#943034' } },
  ],

  // --- KB Keycraft: Mong V1
  kcd009f9a: [
    { name: 'Tan', finish: { body: { c: '#c8b898', matte: true }, muzzle: { c: '#b88c3c', matte: true }, nose: '#2c3844' } },
    { name: 'Cool Blue', finish: { body: { c: '#b4c8cc', matte: true }, muzzle: { c: '#c4dce4', matte: true }, nose: '#28346c', eye: '#24305c' } },
    { name: 'Purp', finish: { body: { c: '#80445c', matte: true }, muzzle: { c: '#a85c94', matte: true }, nose: '#4c3440', eye: '#3c2c34' } },
  ],

  // --- KB Keycraft: M33co
  k9688dc24: [
    { name: 'Broken', finish: { body: { c: '#742c34', matte: true }, face: '#d8ac80', mask: '#5c626c', eye: '#ecebe8', plate: '#5c626c', lens: '#7c2024', dot: '#3c1418', tie: '#d8a03c' } },
    { name: 'Distracted', finish: { body: { c: '#8c5024', matte: true }, face: '#b47440', mask: '#f0efec', nose: '#c02420', eye: '#f2f2ee', pupil: '#1c1a1c', plate: '#b47440', lens: '#f2f2ee', dot: '#1c1a1c', tie: '#2c7440' } },
    { name: 'Blue Void', art: 'm33covoid', finish: { body: flaked('#3c5c8c', '#7ca4dc', 0.06), mask: '#48689c', eye: '#b0d8f8' } },
  ],

  // --- KB Keycraft: Wibby
  k98d97c56: [
    { name: 'Grey', finish: { body: '#8a8982', face: '#807f79', hair: '#a9a89e', cheek: '#a19f96', eye: '#f2f1e2', nose: '#f2f1e8' } },
    { name: 'Old', finish: { body: '#ebe7d4', muzzle: '#94938c', lock: '#23232c', eye: '#23232c', nose: '#eeeee4' } },
    { name: 'Maycarbonbanito', finish: { body: '#ec6418', face: '#f6e8d0', cheek: '#f6e8d0', eye: '#28262c', nose: '#f0981c', tooth: '#28262c' } },
  ],

  // --- KB Keycraft: Skara
  k9cb82643: [
    { name: 'Grey', finish: { body: '#92918a', eye: '#e6e5da', shell: '#d0d1c6', tooth: '#e8e8e0', corner: '#e2e2d6' } },
    { name: 'Old', finish: { body: '#ebe7d4', eye: '#1c1c22', shell: '#90918a', tooth: '#24242a', corner: { c: ['#dcdccc', '#90918a'], mix: 'split' } } },
    { name: 'Maycarbonbanito', finish: { body: '#ee6418', eye: '#1f1c20', shell: '#f2e2cc', mouth: '#2a282c', tooth: '#ece4d4', corner: '#f4e0cc' } },
  ],

  // --- Archetype: Clifford (Mustache)
  kc8753fa8: [
    { name: 'WoB', finish: { body: '#34343a', eye: '#d8d8dc', stache: '#f0f0f0', crack: '#1f1f24' } },
    { name: 'BoW', finish: { body: '#ecebe9', eye: '#1c1c1f', stache: '#26262b', crack: '#d0ced0', socket: '#5c5a60' } },
    { name: 'Oddjob', finish: { body: '#28448c', eye: '#ecebe8', stache: '#303036', crack: '#182858' } },
    { name: 'Charlie', art: 'cliffordjaw', finish: { body: '#ac9480', eye: '#d8cfc4', stache: '#404046', crack: '#6c5848', socket: '#2c2624' } },
  ],

  // --- Archetype: Milo (Drunk)
  k62763fb1: [
    { name: 'Weeble', finish: { body: '#5ca428', helmet: '#5ca428', hair: '#24242a', face: '#fac6aa', lip: '#c8485c', arm: '#b0cc20', gear: '#1c4c3c', box: '#a09c98', base: '#2a2c2e', pack: '#bcd81c', bottle: '#1c4438' } },
    { name: 'Wobble', finish: { body: '#ecebe8', helmet: '#f0efed', hair: '#24242a', face: '#fac6aa', lip: '#c8485c', arm: '#b0cc20', gear: '#1c4c3c', box: '#a09c98', base: '#24403a', pack: '#bcd81c', bottle: '#1c4438' } },
    { name: 'Biff', art: 'milobiff', finish: { body: '#7c4a38', face: '#f6e8d2', brow: '#2c2426', lip: '#94304c', bottle: '#2c2c30' } },
    { name: 'Buzzed Lightyear', art: 'milobuzz', finish: { body: '#58c838', helmet: '#eeeef2', hair: '#50408c', face: '#dcc4b4', brow: '#302838', lip: '#e03828', arm: '#e8e8ec', gear: '#5c44a0', box: '#3c70c4', base: '#4c3c8c', pack: '#4cb82c', bottle: clear('#34a08c', 0.4) } },
  ],

  // --- Archetype: Space Peepo
  k90c8313a: [
    { name: 'OG', art: 'peepoglint', finish: { body: metal('#8c7466'), lining: '#22202a', blanket: '#a89c90', robe: '#645448', skin: '#1f8444', eye: '#f2f0ec', pupil: '#17161c', lip: '#e44464', cup: '#e03c40' } },
    { name: 'Eddy', art: 'peepoeddy', finish: { body: '#ecece6' } },
    { name: 'Asset', art: 'peepoglint', finish: { body: { c: ['#b4a08c', '#c8b8a8', '#a8927c'], mix: 'marble', scale: 2 }, rim: '#dcd2c6', lining: '#dc3024', clasp: '#d42c20', blanket: '#7c6858', robe: '#584a40', skin: '#1f8444', eye: '#f2f0ec', pupil: '#17161c', lip: '#e44c3c', cup: '#dc3428' } },
    { name: 'Bad Acid Trip', finish: { body: { c: '#ac1f28', matte: true }, rim: '#b4242c', lining: '#cc9c94', blanket: '#e0c4b8', robe: '#b47c74', skin: '#94602c', eye: '#f6ac34', lip: '#a8d4dc' } },
  ],
  // --- Archetype: Space Goblin
  kf4a0ae58: [
    { name: 'Hero (HP)', art: 'goblinglint', finish: { body: '#4c3c34', rim: '#5c4e46', lining: '#28221f', blanket: '#84786c', robe: '#9c8c7c', skin: '#a8d0c0', eye: '#17151b', ear: '#ccc0a8', mouth: '#54746c' } },
    { name: 'Villain (HP)', finish: { body: '#34313a', rim: '#3c3944', lining: '#232128', blanket: '#494650', robe: '#3a3742', skin: '#35323b', mouth: '#1e1c22', eye: { c: ['#f4a028', '#f07c1c', '#c02c14'], mix: 'marble', scale: 8 } } },
    { name: 'Kopper (HP)', art: 'goblinpatina', finish: { body: metal('#6c5c54'), rim: metal('#b87c5c'), lining: '#38b4a4', clasp: metal('#94705c'), blanket: '#54b4a4', robe: metal('#b08064'), skin: metal('#b07c60'), eye: metal('#b88468'), ear: '#4cbcac', mouth: '#4c3228' } },
  ],
  // --- Archetype: Chimera
  k72bad7e8: [
    { name: 'Bronze', finish: { body: metal('#8c7060'), gap: '#3a2a20', eye: metal('#b8947c'), base: metal('#7c6456') } },
    { name: 'Brass', finish: { body: metal('#a4905c'), gap: '#443824', eye: metal('#d0b874'), base: metal('#988458') } },
    { name: 'Silver', finish: { body: metal('#b0b2b6'), gap: '#44464c', eye: metal('#dcdee2'), base: metal('#a0a2a6') } },
    { name: 'Marble', finish: { body: { c: ['#f2ece4', '#ece2d6', '#f4f0ea'], mix: 'marble', clear: 0.12 }, gap: '#b89c80', eye: '#f0e4d4', base: { c: ['#f0e8de', '#e4d0b4', '#f0eae2'], mix: 'marble', scale: 1.6, clear: 0.12 } } },
  ],
  // --- Archetype: Kolkrabba (Monocle)
  k51bb8898: [
    { name: 'WoB', finish: { body: { c: '#403e46', matte: true }, rim: '#f0eff2', lens: '#a4a4ac' } },
    { name: 'BoW', finish: { body: '#eeeeee', rim: '#2a292e', lens: '#46454c', eye: '#eeeeee' } },
    { name: 'Le Chiffre', finish: { body: '#24469c', rim: '#dcdee8', lens: '#a0a6bc', base: '#4a4a52' } },
  ],
  // --- Frumpzkeys: Rinnegan v1
  kd3f8d575: [
    { name: 'Pain', art: 'rinneganpain', finish: { body: '#25232a', shell: clear('#8c8c9c', 0.35), eye: '#ecebf0' } },
    { name: 'Akatsuki Leader', art: 'rinneganleader', finish: { body: '#201e22', shell: clear('#8c8088', 0.35), eye: '#ecebee' } },
    { name: 'Manga', finish: { body: '#e6e1d8', shell: clear('#dcd8d0', 0.45), eye: '#dedad2' } },
    { name: 'Cyberpunk', art: 'rinnegancyber', finish: { body: '#5a24a8', shell: clear('#a898cc', 0.4), eye: '#9ce054' } },
  ],
  // --- Frumpzkeys: Uzumaki v1
  ka36ba58e: [
    { name: 'OG Uzumaki Clan', finish: { body: flaked('#ee9422', '#f8c060', 0.08), shell: clear('#f0bc78', 0.45), field: '#d82840' } },
    { name: 'Blizzard', art: 'uzumakisnow', finish: { body: clear('#a4d0b8', 0.35), shell: clear('#b4dcc8', 0.45), field: '#4c94b8', line: '#56706e' } },
    { name: 'End of Tears', art: 'uzumakitears', finish: { body: '#f47420', shell: clear('#f09868', 0.45), field: '#d41c34' } },
    { name: 'Manga', finish: { body: '#ecebea', shell: clear('#dcdcde', 0.45), field: '#eeedec' } },
  ],
  // --- Frumpzkeys: Uchiha Crest v1
  k22930201: [
    { name: 'OG Uchiha Crest', finish: { body: '#1c4ca4', shell: clear('#8c9ccc', 0.4), dome: '#b41c40', bowl: '#ecebee' } },
    { name: '"Uchiha Goes to the Beach"', finish: { body: clear('#1c84dc', 0.25), shell: clear('#58a8e8', 0.4), dome: '#dcc4e4', bowl: '#6cd0dc' } },
    { name: '#134', art: 'uchihaberry', finish: { body: '#2084cc', shell: clear('#78a8dc', 0.4), dome: '#a42440', bowl: '#f0e4e6' } },
    { name: 'Manga', finish: { body: '#ebeaea', shell: clear('#d8d8dc', 0.45), dome: '#f0efee', bowl: '#f0efee' } },
  ],
  // --- Frumpzkeys: Hopper v1
  kffe80885: [
    { name: 'Shortcake Bun Bun', finish: { body: clear('#d0ccca', 0.35), shell: clear('#d4d0ce', 0.45), fur: '#f4f2f0', nose: '#f09428', carrot: '#f4b8c4' } },
    { name: 'OG', finish: { body: clear('#ccd2da', 0.35), shell: clear('#c8ccd0', 0.45), fur: '#f6f7f8', nose: '#f0dce0', carrot: '#f4781c', leaf: '#3ccfb4' } },
    { name: 'Omen', finish: { body: clear('#d0ced4', 0.35), shell: clear('#cccad8', 0.45), fur: '#eae8ec', eye: '#22212c', pupil: '#22212c', nose: clear('#d0ced4', 0.35), carrot: '#23222e', scar: '#23222e' } },
    { name: 'Candy Corn', finish: { body: clear('#dcd6d6', 0.35), shell: clear('#dcd4d8', 0.45), fur: '#eeeaea', eye: '#26242c', pupil: '#26242c', nose: clear('#dcd6d6', 0.35), carrot: { c: ['#f4e03c', '#f4dc3c', '#f49c2c', '#f48c2c'], mix: 'fade', axis: 'x' }, leaf: '#f0ecec' } },
  ],
  // --- Frumpzkeys: Itachi Sharingan v1
  k19e740c7: [
    { name: 'Betrayal', art: 'itachistone', finish: { body: '#9c9a9a', shell: clear('#c0bebe', 0.4), iris: '#ec2844' } },
    { name: 'OG Itachi Sharingan', art: 'itachinight', finish: { body: '#28232a', shell: clear('#a4949c', 0.35), iris: '#e42c48' } },
    { name: 'Miami', finish: { body: clear('#1c88e4', 0.2), shell: clear('#4ca4ec', 0.4), iris: '#38ccf4', dot: '#c8b0e0' } },
  ],
  // --- Frumpzkeys: Akatsuki Cloud v1
  k53fc0c10: [
    { name: 'OG Akatsuki Cloud', finish: { body: '#232124', shell: clear('#b4b2b2', 0.45), cloud: '#dc2c2c' } },
    { name: 'Bloody Akatsuki Cloud', art: 'akatsukiblood', finish: { body: '#232023', shell: clear('#a8a0a0', 0.4), cloud: '#d81c34' } },
    { name: 'Inverse', art: 'akatsukisplash', finish: { body: '#eceaea', shell: clear('#dcdadc', 0.45), cloud: '#2a2a34', rim: '#d01c40' } },
  ],
  // --- Frumpzkeys: Uzi-Key v1
  k856a3b3d: [
    { name: 'Monochrome', art: 'uzidots', finish: { body: '#dcd6d6', shell: clear('#dcd6d8', 0.45), gun: '#2a282c' } },
    { name: 'Terror', art: 'uzibubbles', finish: { body: '#4c24a8', shell: clear('#9c88cc', 0.4), gun: '#84e41c' } },
    { name: 'Purple-Shift', finish: { body: { c: ['#5c3c58', '#7c5060', '#54507c'], mix: 'marble', flake: '#9c80b8', density: 0.14 }, shell: { c: '#a08ca4', clear: 0.4, flake: '#ccb4dc', density: 0.08 }, plate: '#22303c', gun: '#d4ccc6' } },
  ],
  // --- Frumpzkeys: One Piece
  kad7005f6: [
    { name: 'Manga (OG)', finish: { body: '#e6eaf2', shell: clear('#d4dae8', 0.45), bone: '#f0f2f6' } },
    { name: 'Giveaway', finish: { body: flaked('#2c94dc', '#c4ecfc', 0.22), shell: clear('#7cb8e4', 0.45), bone: '#f2f1ec', hat: '#f4d43c', band: '#dc2c34' } },
  ],
};
