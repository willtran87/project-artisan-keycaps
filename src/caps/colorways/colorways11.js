// Colorways matched by eye to archive photos, for the sculpts in models20.js and
// models21.js. Same format as the list in colorways.js, which includes these.

const BLACK = '#1d1c20', WHITE = '#f1efec', BONE = '#ece4d0';
const metal = (c, flake, density) => ({ c, metal: true, ...(flake && { flake, density }) });
const marble = (...c) => ({ c, mix: 'marble' });
const fade = (axis, ...c) => ({ c, mix: 'fade', axis });
const clear = (c, k = 0.4) => ({ c, clear: k });
const flaked = (c, flake, density = 0.25) => ({ c, flake, density });
const split = (l, r) => ({ c: [l, r], mix: 'split' });
const matte = (c) => ({ c, matte: true });

export const MATCHED11 = {
  // --- Latrialum: Flakes: Royal (Gold)
  kff52e2d6: [
    { name: 'Royal Soul', art: 'royalsoul', finish: { body: clear('#14607f', 0.3) } },
    { name: 'Royal Chaos', art: 'royalchaos', finish: { body: clear('#46860f', 0.3) } },
    { name: 'Royal Hallow (2019 Halloween Sale)', art: 'royalhallow', finish: { body: '#e2521a' } },
    { name: 'Royal Blossom', art: 'royalblossom', finish: { body: clear('#efb6bc', 0.3) } },
    { name: 'Royal Beastlord', art: 'royalbeast', finish: { body: '#2c2c36' } },
  ],
  // --- LazyCaps: Cherry Blanks
  k9ce834c8: [
    { name: 'Demon Days R1', art: 'lazydots', finish: { body: { c: '#8b8c90', matte: true }, top: { c: '#a8f0d4', matte: true } } },
    { name: 'Unholy Water Demon', art: 'lazydrops', finish: { body: clear('#2c54b8', 0.3), top: { c: '#ece9d8', matte: true } } },
    { name: 'Floating Fiend', finish: { body: { c: '#6e4a68', matte: true }, top: { c: '#b4b2ae', matte: true }, line: '#ecd83c' } },
    { name: 'Jack-O-Lantern', art: 'lazyjack', finish: { body: '#fba226' } },
    { name: '1987', art: 'lazyneon', finish: { body: { c: '#25262e', matte: true }, top: '#f036b0' } },
  ],
  // --- Hellbent Caps: très blank
  k8df450a5: [
    { name: 'For the Children', finish: { body: flaked('#dcd0bc', '#a8895c', 0.2), left: '#e01c1c', string: '#26201f' } },
    { name: 'April ha ha', finish: { body: '#98d0f6', left: '#f4607c', string: '#7450dc' } },
    { name: 'Tree Speak', finish: { body: flaked('#1c9c84', '#6cd4bc', 0.12), left: '#dce434', string: '#26282c' } },
    { name: 'Night Sins', finish: { body: '#26262a', left: '#f4f4f2' } },
    { name: 'Taro Treat', finish: { body: '#6c50b4', left: '#127a68', right: '#eec21c', front: '#7a5cc4', string: '#1e1b22' } },
  ],
  // --- Hunger Work Studio: Synth Blanks
  k935170ab: [
    { name: 'News Print Spiral', art: 'synthspiral', finish: { body: { c: '#d02c20', matte: true }, top: { c: '#28201f', matte: true } } },
    { name: 'Lantojackerns - Outdoors', art: 'synthjack', finish: { body: clear('#f04a16', 0.4) } },
    { name: 'Moondust - Outdoors', art: 'synthmoon', finish: { body: clear('#7a70e0', 0.4), top: '#5a50d0' } },
    { name: 'Atmosphere - Indoors', art: 'synthsky', finish: { body: { c: '#1c6c98', matte: true }, top: { c: '#b4aab6', matte: true }, line: '#e0cc22' } },
    { name: 'Terminal', art: 'synthterm', finish: { body: { c: '#2a282c', matte: true } } },
    { name: 'News Print Hapster', art: 'synthhapster', finish: { body: matte('#d8301f') } },
    { name: 'Binge Monster', art: 'synthbinge', finish: { body: '#a82228' } },
    { name: 'GID Sadster', art: 'synthsadster', finish: { body: { c: '#2e3238', matte: true, glow: '#92f569' } } },
    { name: 'News Print Vortex', art: 'synthvortex', finish: { body: '#f4e2d8' } },
    { name: 'Unnamed 1', art: 'synthquery', finish: { body: split('#a488d0', '#b4c8e0') } },
    { name: 'P^3 - Indoors', art: 'synthcurls', finish: { body: '#a4d2e6' } },
    { name: 'P^3 - Outdoors', art: 'synthcurls', finish: { body: '#9ccadc', top: '#ee6a28' } },
    { name: 'Drizzled Jam - Outdoors', art: 'synthjam', finish: { body: '#cac4dc', top: '#8c30cc' } },
    { name: 'Shit!? King Midas - Indoors', art: 'synthmidas', finish: { body: '#b0e08a' } },
    { name: 'Shit!? King Midas - Outdoors', art: 'synthcopper', finish: { body: fade('y', '#4c8290', '#3c649c') } },
    { name: '- Indoors', art: 'synthshreds', finish: { body: clear('#cfc2ba', 0.4) } },
    { name: '- Outdoors', art: 'synthshreds', finish: { body: clear('#d6a8bc', 0.4), top: '#d480b0' } },
    { name: 'Bastard Fly - Indoors', art: 'synthfly', finish: { body: '#aebcc4', top: '#c8d0c6' } },
    { name: 'Bastard Fly - Outdoors', art: 'synthflyred', finish: { body: '#9ad2fb', top: '#cc2c58' } },
    { name: 'Sunset Clouds - Indoors', art: 'synthclouds', finish: { body: '#e2d6b2' } },
    { name: 'Sunset Clouds - Outdoors', art: 'synthclouds', finish: { body: split('#b43c98', '#5470b4') } },
    { name: 'Sun Kissed - Outdoors', finish: { body: '#f2eed0', top: '#fbe355' } },
    { name: 'High Atmosphere - Outdoors', finish: { body: clear('#aadbff', 0.4), top: '#9aceff' } },
    { name: 'Whisky Sour - Outdoors', art: 'synthfroth', finish: { body: fade('y', '#d8142e', '#dc4a2c', '#e6dc2c') } },
    { name: 'Crouching Oasis, Hidden Zealios - Indoors', art: 'synthoasis', finish: { body: '#e8ac3c', top: '#a6a868' } },
    { name: 'Crouching Oasis, Hidden Zealios - Outdoors', art: 'synthoasisday', finish: { body: '#fb9c50', top: '#b070b4' } },
    { name: 'Bubble Trouble - Indoors', art: 'synthbubble', finish: { body: '#2c6cc4' } },
    { name: 'Lantojackerns - Indoors', art: 'synthjack', finish: { body: clear('#d4d0e0', 0.4) } },
    { name: 'Moondust - Indoors', art: 'synthmoon', finish: { body: '#2f98d8' } },
    { name: 'Sherbert Grapejuice Disaster - Indoors', art: 'synthgrape', finish: { body: '#dcc4dc' } },
    { name: 'Sherbert Grapejuice Disaster - Outdoors', art: 'synthsherbert', finish: { body: '#f46c5e' } },
    { name: 'Blue Kissed Mucus - Indoors', art: 'synthmucus', finish: { body: '#a8ac5a' } },
    { name: 'Moldy Honey - Indoors', art: 'synthhoney', finish: { body: clear('#8c9040', 0.4), top: '#d4d8e0' } },
    { name: 'Mint Hot Chocolate - Outdoors', art: 'synthcocoa', finish: { body: '#3c78d0', top: '#ac7a72' } },
    { name: 'Peach Schnapps - Indoors', finish: { body: { c: '#88825e', metal: true }, top: { c: '#6e6a50', metal: true } } },
    { name: 'Clearly Rotten Banana', art: 'synthbanana', finish: { body: clear('#c0bca8', 0.5) } },
  ],
  // --- Phage Caps: Hex Blank
  k21c348ad: [
    { name: 'Green Eggs No Hams', finish: { body: clear('#90e41c', 0.3), hex: metal('#7c8484') } },
    { name: 'Tundra', finish: { body: flaked('#3a6ca4', '#8cd0ee', 0.2), hex: '#1e3458' } },
    { name: 'Rabbit Splat', art: 'phagesplat', finish: { body: '#f4b4cc', hex: flaked('#e02c7c', '#ff80b8', 0.3) } },
    { name: 'Late/Never', finish: { body: flaked('#d01c5c', '#ffb0c8', 0.12), hex: '#fbf6f6' } },
    { name: 'Spookymanes', finish: { body: marble('#5a28b0', '#7a48d0', '#4a1c98'), hex: '#f4b8d8' } },
  ],
  // --- Frumpzkeys: Cherry Blank v7
  k5006125a: [
    { name: 'Santa Hat', art: 'frumpsanta', finish: { body: clear('#e0d6d0', 0.3), top: flaked('#ece4dc', '#ffffff', 0.25) } },
    { name: 'Black Hole Sun', art: 'frumpsun', finish: { body: '#eca61c', top: '#cc1c3c' } },
    { name: 'Splattershift White', art: 'frumpwhite', finish: { body: '#e8eaee', top: flaked('#cfc8e0', '#ffffff', 0.3) } },
    { name: 'Splattershift Purple', art: 'frumppurple', finish: { body: '#4c8088', top: flaked('#2c2860', '#9080d0', 0.2) } },
    { name: 'Cola Bepis', art: 'frumpcola', finish: { body: clear('#a88a58', 0.4), top: clear('#5c4a34', 0.4) } },
  ],
  // --- PrimeCaps: SA Blanks
  kfd5ab9a5: [
    { name: 'Rainbow Ribbon', art: 'primeribbon', finish: { body: '#d8322c' } },
    { name: 'Duo Chrome', art: 'primeduo', finish: { body: '#17171a' } },
    { name: 'Glacial Drift', art: 'primeglacier', finish: { body: '#1d4fae' } },
    { name: 'Tigers Eye', art: 'primetiger', finish: { body: '#a8410e' } },
    { name: 'The Hype', art: 'primehype', finish: { body: '#e27ad0' } },
  ],
  // --- Tokkipee: Esc / Ctrl / WASD / Fn (Topre)
  k115586f8: [
    { name: 'Crispy Lettuce', finish: { body: clear('#46b81c', 0.3), stem: '#58c42c', star: '#66c838' } },
    { name: 'Not From Concentrate', finish: { body: clear('#fcc030', 0.35), stem: '#fcd060', star: '#fcd468' } },
    { name: 'Tina Ballerina', finish: { body: clear('#f8a4c4', 0.3), stem: '#f48cb4', star: '#fab4cc' } },
    { name: 'Misty Surf', finish: { body: clear('#bce4f0', 0.3), stem: '#a8d8e8', star: '#d0eef8' } },
    { name: 'Dutch Tulip', finish: { body: clear('#f0dcb0', 0.3), stem: '#e8d0a0', star: '#f6e6c0' } },
  ],
  // --- KBK-KWK: Blanks
  k3462c397: [
    { name: 'Purple Reign', finish: { body: '#4450f0' } },
    { name: 'Orange Jubliee', finish: { body: fade('z', '#e23a20', '#e23a20', '#f0a48c', '#f8f0e4', '#f8f0e4', '#f8f0e4') } },
    { name: 'Snowmad', finish: { body: clear('#3a8cc0', 0.35), top: '#d4dce4' } },
    { name: 'Spirit Mint', finish: { body: '#7adcc4' } },
    { name: 'Fused', finish: { body: fade('z', '#dcdce0', '#c4c4dc', '#8078c4', '#6c60bc'), top: '#4ce8d0' } },
  ],
  // --- Latrialum: Flakes: Blank
  kab4526ed: [
    { name: 'Chromaticap', art: 'flakechroma', finish: { body: '#f5821e' } },
    { name: 'Spike (GMK Serika Collab)', art: 'flakespike', finish: { body: '#ccb822' } },
    { name: 'Ichor (GMK Sparta Collab)', art: 'flakeichor', finish: { body: clear('#e098a6', 0.35), top: '#a80f2e' } },
    { name: 'Kekkai (2023 Saber Sale)', art: 'flakekekkai', finish: { body: clear('#8088b8', 0.3), top: '#1450b4' } },
    { name: 'Sakura (GMK Darling Collab)', art: 'flakesakura', finish: { body: '#e85c80' } },
  ],

  // --- PrimeCaps: Cherry Blanks
  k7ff8b5bf: [
    { name: 'McFly Cloud Chaser', art: 'primemcfly', finish: { body: { ...fade('y', '#ec2c9c', '#ec2c9c', '#e858b4', '#3ca4dc'), clear: 0.5 } } },
    { name: 'Sublime cloud Chaser', art: 'primesublime', finish: { body: clear('#4cac30', 0.5) } },
    { name: 'Aeon Paradise', art: 'primeaeon', finish: { body: { ...flaked('#5c2c94', '#b46cdc', 0.14), clear: 0.4 } } },
    { name: 'Polychrome Beach', art: 'primebeach', finish: { body: clear('#dcdcdc', 0.4) } },
    { name: 'Into the void', art: 'primevoid', finish: { body: '#1c1a1f' } },
  ],

  // --- Stupid Fruit: Blanks
  k2c62c6b1: [
    { name: 'Bad Art Series: 5 Panels', art: 'fruitpanels', finish: { body: '#1d1c20' } },
    { name: 'Shined Up Like A Quarter', art: 'fruitquarter', finish: { body: '#d8d4c4' } },
    { name: '53 m/s', art: 'fruitwind', finish: { body: '#26252a', top: '#8c94a4' } },
    { name: 'Lightning Striking Again', art: 'fruitfilm', finish: { body: '#eeece4' } },
    { name: 'Dirty Copper Boy', art: 'fruitcopper', finish: { body: marble('#6c4840', '#845850', '#946860') } },
  ],

  // --- Frumpzkeys: Cherry Blank v3
  k576bd643: [
    { name: 'IRIDIUM POISON', art: 'frumpzpoison', finish: { body: '#1e1e22' } },
    { name: 'JAMES BOND DEATH SCREEN 1', art: 'frumpzbond', finish: { body: flaked('#28201f', '#5c4c48', 0.08), top: '#cc1c28' } },
    { name: 'SPYRO', art: 'frumpzspyro', finish: { body: '#442474', top: flaked('#c89420', '#f4d468', 0.3) } },
    { name: 'CYBERPUNK', art: 'frumpzcyber', finish: { body: '#dccc1c', top: '#e4e4ea' } },
    { name: 'SPOOKY SZN', art: 'frumpzspooky', finish: { body: clear('#ccccd4', 0.6) } },
  ],

  // --- Gothcaps: Lucifer
  kb71802cd: [
    { name: 'Heretic', finish: { body: '#28272b', seal: '#c42c2c' } },
    { name: 'Goth Angel Sinner', finish: { body: '#ec64ac', seal: '#26232a' } },
    { name: 'Nocturnal Animal', finish: { body: '#7c34bc', seal: '#74ec50' } },
    { name: 'Tiffany’s Epiphany', finish: { body: '#1cb4cc', seal: '#e8ecf0' } },
    { name: 'Necrolord', finish: { body: '#78a87c', top: '#2c3450', seal: '#74d4d4' } },
  ],

  // --- Dollartacos: Blesk
  k5319f223: [
    { name: 'Dubious Bits', finish: { body: '#28348c', bolt: '#f0b41c' } },
    { name: 'Aracaea', finish: { body: '#1c1a20', top: '#ac98dc', bolt: '#e0cc2c' } },
    { name: 'Bone ‘n Blood', finish: { body: '#ecdca4', bolt: '#e82c1c' } },
    { name: 'Kaiju', finish: { body: '#28444c', top: '#d8e0ec', bolt: '#c4542c' } },
    { name: 'Mono (black)', finish: { body: '#201e22', bolt: '#ecebe8' } },
  ],

  // --- LAZERCAPS: The Gatekeeper
  k1427b2b: [
    { name: 'OG (Savecaps Cast)', finish: { body: flaked('#30263c', '#6c5488', 0.08), frame: metal('#d49c34', '#f8dc84', 0.12), beard: '#a4a4b0', panel: '#d49c34', eye: '#1c9470' } },
    { name: 'Hyperkeeper (Savecaps Cast)', finish: { body: '#2c2c32', frame: '#1cb8cc', beard: '#b4b6ba', panel: '#3c3e44', eye: '#54409c' } },
    { name: 'Coalkeeper (Savecaps Cast)', finish: { body: '#232226', frame: '#e8582c', beard: '#dcdad8', panel: '#232226', eye: '#dcdad8' } },
    { name: 'Mono Trit (Savecaps Cast)', art: 'gatekeepervines', finish: { body: '#ecebe8', frame: '#2c2b30', panel: '#e4e2dc', eye: { c: '#f0f0e4', glow: '#c8f4d0' } } },
    { name: 'Fury', finish: { body: '#9c2028', frame: '#302e32', panel: '#8c1c24', gem: '#302e32' } },
  ],

  // --- SodieCaps: Crescent Cap
  kaf2e87b8: [
    { name: 'HyperSoup', finish: { body: '#3c9c9c', moon: '#6c4cc0' } },
    { name: 'The BAD side of the moon', finish: { body: '#1e1d22', top: flaked('#1e1d22', '#8c98b0', 0.12), moon: '#dcec84', star: '#ecebec' } },
    { name: 'Pink Lemonade', finish: { body: '#f49cb0', moon: '#f0dc3c' } },
    { name: 'Akoya Pearl', finish: { body: '#e8e4d4', top: flaked('#dcdce8', '#ffffff', 0.15), moon: '#242024' } },
    { name: 'Red Riot', finish: { body: flaked('#b43c54', '#e88ca0', 0.12), moon: '#d42434' } },
  ],

  // --- Fraktal Kaps: Dollface
  k44066d9: [
    { name: 'Red Primary Pigmentation', finish: { body: clear('#d0ccd8', 0.6), face: flaked('#cc1c1c', '#f06448', 0.12), button: '#f0c81c', other: '#2458cc', cross: '#f0ece4', nostril: '#5c1014', mouth: '#5c1014', tooth: '#f0e8dc' } },
    { name: 'Supersnorkler', art: 'dollfacesnorkel', finish: { body: clear('#b8dce4', 0.6), face: '#1c9cc4', button: '#d8e8ec', cross: '#28343c', nose: '#24689c', nostril: '#1c3454', mouth: '#143c5c', tooth: '#b8e0e8', flap: '#c4e42c' } },
    { name: 'Aku', art: 'dollfaceaku', finish: { body: clear('#dcdce4', 0.6), face: '#232024', button: '#ecebe8', cross: '#3c3a40', nose: '#f0ece8', nostril: '#d42428', mouth: '#c8202c', tooth: '#f0ece4', lip: '#34ac5c', flap: '#cc2430' } },
    { name: 'Skellington', art: 'dollfacestitch', finish: { body: clear('#ccd4dc', 0.6), face: '#eeeef0', button: '#1e1d22', cross: '#1e1d22', nostril: '#26252a', mouth: '#1e1d22', tooth: '#e4e6e8', flap: '#26252a' } },
    { name: 'Pennywise', art: 'dollfaceclown', finish: { body: clear('#c8c8d0', 0.6), face: '#ecebe8', button: '#f0941c', cross: '#1e1c20', nose: '#cc2028', nostril: '#6c1418', mouth: '#5c1418', tooth: '#ece4d4', lip: '#cc2028', flap: '#e4701c' } },
  ],

  // --- Clack Factory: Zwei-Color Skulls
  k3b9cdc41: [
    { name: 'Scotopic', finish: { body: '#28272c', eye: '#b4ec38', nose: '#141316' } },
    { name: 'Mr. Friday (Black Eyes)', finish: { body: '#4cc07c', eye: '#24242c' } },
    { name: 'Knight Cap (Unofficial)', finish: { body: '#38303c', skull: metal('#c8b06c'), eye: '#2c2630' } },
    { name: 'Drunken', finish: { body: clear('#e8a81c', 0.6), skull: '#f0ecdc', eye: clear('#c8943c', 0.4) } },
    { name: '2/3 Prime', finish: { body: '#1c2c84', skull: '#d4d444', eye: '#1c2c84' } },
  ],

  // --- Nightcaps: ETF x Primecaps, Al Buman
  k76bf0d5d: [
    { name: 'Cold Bath', finish: { body: clear('#2c98b8', 0.6), face: { c: '#cfe8f0', matte: true }, skull: { c: '#17191e', matte: true } } },
    { name: 'Black Gochu', finish: { body: { ...flaked('#b8b0c0', '#f0f0f4', 0.08), clear: 0.6 }, face: { ...flaked('#242228', '#d8d0dc', 0.06), matte: true }, skull: { c: '#cc2438', matte: true } } },
    { name: 'Goblin', finish: { body: { ...flaked('#7ca45c', '#d4f0c0', 0.06), clear: 0.5 }, face: metal('#84a03c') } },
    { name: 'June Blue', finish: { body: { ...flaked('#a4c4ec', '#f0f4fc', 0.12), clear: 0.5 }, face: { c: '#a8d0ec', matte: true }, skull: { c: '#3c94cc', matte: true } } },
    { name: 'Jeweled Spook', finish: { body: { ...flaked('#4c549c', '#8cd4d8', 0.08), clear: 0.5 }, face: '#4484c4', skull: { c: '#1c2438', matte: true } } },
  ],

  // --- Jelly Key: Zen Pond II: A Story of Everything
  ke39da103: [
    { name: 'Anka / SA row 1 - 1u', finish: { body: '#2c2828', side: '#403a3a', deep: '#33302f', weed: '#b4b0b0', pad: '#a87c68', fish: '#f2ece2', patch: '#e05a1c', rear: '#f0ccac' } },
    { name: 'Katsutoshi / SA row 1 - 1u', finish: { body: '#e02c30', side: { c: ['#3c6cb8', '#7c50b8', '#c03080', '#dc2c40'], mix: 'fade', axis: 'z' }, deep: '#22a470', weed: '#b4e0dc', pad: '#dc80dc', fish: '#f4ece8', crown: '#d0301c', patch: '#d8341c', rear: '#f4ece8' } },
    { name: 'Renriku / SA row 1 - 1u', finish: { body: '#2cb028', side: { c: ['#209c74', '#2cb03c', '#5cc438'], mix: 'fade', axis: 'z' }, deep: '#8c5030', weed: '#c0e88c', pad: '#b8dc78', fish: '#f0f0e8', patch: '#dc3418', rear: '#24242c' } },
    { name: 'Soraka / SA row 1 - 1u', finish: { body: '#e0202c', side: '#ec3c34', deep: '#e02430', weed: '#f8a088', pad: { c: ['#f07468', '#f4d060'], mix: 'spots', scale: 0.6 }, fish: '#f8ece4', patch: { c: ['#d83418', '#d83418', '#2c2020'], mix: 'marble', scale: 2.4 }, rear: '#d43c1c' } },
    { name: 'Tetsuya / SA row 1 - 1u', finish: { body: { c: '#e4d8c4', clear: 0.3 }, side: '#ece4d8', deep: '#dcccb0', weed: '#fcfaf4', pad: { c: '#c49c5c', flake: '#f4dc9c', density: 0.4 }, fish: '#fcf8f4', crown: '#cc1c24', patch: '#fcf8f4', rear: '#fcf8f4' } },
  ],

  // --- Dreadkeys: Wormhole
  kb5a28aa3: [
    { name: 'DCS Paperwork - Pink', finish: { body: '#ec84e4', groove: '#c418bc' } },
    { name: 'Cubed', finish: { body: '#8c70b8', heart: '#1ca074', arm: '#e8443c', core: '#ece0c8', twin: '#f0d020', rim: '#8c70b8', edge: '#8c70b8', groove: '#1c1a1c' } },
    { name: 'Pokéball', finish: { body: { c: ['#eceae8', '#e02024'], mix: 'split' }, groove: '#18161a' } },
    { name: 'Penny Lane', finish: { body: { c: ['#8c5438', '#34ccb8'], mix: 'split' }, groove: { c: ['#54301f', '#1c9c90'], mix: 'split' } } },
    { name: 'Junji Ito Uzumaki', finish: { body: '#a83c2c', arm: '#f2eeea', twin: '#262428', groove: '#7c2018' } },
  ],

  // --- Apothecary Caps: Gateway
  keb6733b6: [
    { name: 'Gateway', finish: { body: { c: '#38343c', flake: '#7c8cb4', density: 0.14 }, stone: '#c0aca8', pool: '#8c2c9c', swirl: '#c4acdc' } },
    { name: 'Pink Pony Club', finish: { body: '#f090a0', stone: '#f8ccdc', pool: { c: '#ec2c7c', flake: '#fcd0f0', density: 0.3 }, swirl: '#fc7cb0' } },
    { name: 'Shadow', finish: { body: '#b8b8b8', stone: '#6c6c6c', pool: '#1c1c1e', swirl: '#dcdcdc' } },
    { name: 'I’m Blue (Alert)', finish: { body: '#dcd8cc', stone: '#f2f0ec', pool: '#8cb0b8', swirl: '#1c60d4' } },
    { name: 'Goop', finish: { body: { c: '#58d830', clear: 0.2 }, stone: '#b0a098', pool: '#2cb83c', swirl: '#74ec5c' } },
  ],

  // --- Jelly Key: Men v. Droids: untold stories
  k5fe4978d: [
    { name: 'Heart of Gold / Anatomy Academy (SA R1)', art: 'droidpanels', finish: { body: '#ecc818', edge: '#5c3018', colon: '#2ca08c' } },
    { name: 'blueprint A / Bio-Implanted Droids (SA R1)', art: 'droidscales', finish: { body: '#48a4a8', edge: '#2c5c70', colon: '#ec6420', gut: '#3c9440', rib: '#a4a4a8', plate: '#a8a8ac', lens: '#b8b0ac' } },
    { name: 'Reptile-ish / Anatomy Academy (SA R1)', art: 'droidhide', finish: { body: '#a09468', edge: '#30b83c', colon: '#2ca08c' } },
    { name: 'beige range / Bio-Implanted Droids (SA R1)', art: 'droidcrease', finish: { body: '#dca898', edge: '#a4281c', colon: '#ec6420', gut: '#3c9440', rib: '#a4a4a8', plate: '#a8a8ac', lens: '#b8b0ac' } },
    { name: 'Marblenation / Anatomy Academy (SA R1)', art: 'droidgrain', finish: { body: '#84503c', edge: '#4c2820', colon: '#2ca08c' } },
  ],

  // --- Jelly Key: Born of forest: It listens
  kf25419da: [
    { name: 'Flora / 1u (SA R1)', finish: { body: '#a8602c', rock: '#b8b0a4', moss: '#5c9c3c', water: '#1c98b4', fall: '#a4dcec', cliff: '#7c7c54', peak: '#c8b88c', tree: '#189c48', flower: '#e890b4', crater: '#2c8c54' } },
    { name: 'Taiga / 1u (SA R1)', finish: { body: '#6c3420', rock: '#3cacd0', moss: '#f0f6fa', water: '#2c94d4', fall: '#c4ecf8', cliff: '#7c9ccc', peak: '#eef4fa', tree: '#2c9c5c', flower: '#f0f6fa', crater: '#f0f6fa' } },
    { name: 'Oakley / 1u (SA R1)', finish: { body: '#8c4c24', rock: '#a8a094', moss: '#4c8c34', water: '#2478e0', fall: '#94c8f4', cliff: '#68705c', peak: '#d0d0c4', tree: '#1c8444', flower: '#94a83c', crater: '#4c9c3c' } },
    { name: 'Timberland / 1u (SA R1)', finish: { body: '#5c3424', rock: '#b8b4ac', moss: '#ccb42c', water: '#20a8a8', fall: '#a4e8ec', cliff: '#847c64', peak: '#c8c0a8', tree: '#ec7c1c', autumn: '#ec7c1c', flower: '#e8cc3c', crater: '#dcbc2c' } },
    { name: 'Flora / (Cubic)', finish: { body: '#b4703c', rock: '#c4c4bc', moss: '#3cb468', water: '#0c8068', fall: '#4cd0d4', cliff: '#6c6c3c', peak: '#b4a468', tree: '#149058', flower: '#dc88c8', crater: '#1c7c70' } },
  ],

  // --- Jelly Key: Artifact Series: Savanna
  kf3d8ccc8: [
    { name: '1u (SA R1) - Verdant Rebirth', finish: { body: '#a8cc54', layer: '#1c9068', line: '#1c5498', ridge: '#54ac30', edge: '#dcc468', field: '#1ca4ac', patch: '#6cd834', river: '#1c4c94' } },
    { name: '1u (SA R1) - Sunburst Fields', finish: { body: '#f0a060', layer: '#ec7c1c', line: '#e4dcc4', ridge: '#7cb47c', edge: '#d0c878', field: '#e03c28', patch: '#f08454', river: '#3c9464' } },
    { name: '1u (SA R1) - Harvest Mirage', finish: { body: '#a898dc', layer: '#5c44b4', line: '#94941c', ridge: '#345c8c', edge: '#ccc470', field: '#e02c1c', patch: '#f0803c', river: '#241c4c' } },
    { name: '1u (SA R1) - Frostbound Saga', finish: { body: '#8cc4c4', layer: '#148494', line: '#c4c0dc', ridge: '#1c5ca4', edge: '#3c94cc', field: '#74d84c', patch: '#d8dcc0', river: '#142c5c' } },
    { name: '1u (Droplet) - Harvest Mirage', finish: { body: '#7c64cc', layer: '#5438ac', line: '#a0a01c', ridge: '#8ca024', edge: '#ecb860', field: '#ec2c18', patch: '#f47c5c', river: '#2c3c6c' } },
  ],

  // --- Jelly Key: 8-bit series II: Pipeline Bots
  k5e92bc: [
    { name: 'Oriental Quarter / 1u', finish: { body: '#1c84d4', wall: '#1c7478', right: '#1c8cd0', beam: '#7c4420', bridge: '#e05c1c', pillar: '#ec7c1c', grate: '#7c7470', cloud: '#e4eef4', pipe: '#2ca898', cog: '#ecc41c', robot: '#d4d04c' } },
    { name: 'Iris Station /1u', finish: { body: '#5c3c84', wall: '#4c2c5c', right: '#54307c', beam: '#e8a02c', bridge: '#7c50ac', pillar: '#f070b4', grate: '#34343c', cloud: '#e45ca4', pipe: '#5cc83c', cog: '#f0d020', robot: '#dcd02c' } },
    { name: 'Green Town Hall / 1u', finish: { body: '#1c84c0', wall: '#ecac1c', right: '#2c94d0', beam: '#3c3c34', bridge: '#3c9c2c', pillar: '#f0a41c', grate: '#a8581c', cloud: '#e4a024', pipe: '#4ca834', cog: '#e8d02c', robot: '#e4d844' } },
    { name: 'Pipeline Portal / 1u', finish: { body: '#243c9c', wall: '#1c74d4', right: '#1c2c84', beam: '#d8d4b0', bridge: '#ec9434', pillar: '#2c84dc', grate: '#1c64bc', cloud: '#5cbca4', pipe: '#dce0dc', cog: '#f4c01c', robot: '#ecd43c' } },
    { name: 'Monochrome / 1u', finish: { body: '#c4c8dc', wall: '#a8bcc4', right: '#c0c4e0', beam: '#404858', bridge: '#dce0e4', pillar: '#dcdcdc', grate: '#3c4454', cloud: '#f4f4f8', pipe: '#ccdce0', cog: '#d8dcdc', robot: '#c4ccd0', screen: '#e0e8ec' } },
  ],

  // --- Jelly Key: 8-bit series III: Neon era
  kb6d549d6: [
    { name: '1u - SA/OEM/Cherry - War Zone', finish: { body: '#4c2c84', roof: '#8c8c9c', tube: '#ec2c74', front: '#6c3ca4', lamp: '#8c94a8', teeth: '#a8a8bc', badge: '#a8a8b8', base: '#48c81c', right: '#54308c', stripe: '#9c98ac', rail: '#ec2c94', block: '#c4f0f0', bar: '#f0bc1c', sign: '#f0641c', neon: '#ec3cb0' } },
    { name: '1u - SA/OEM/Cherry - Neon at Dusk', finish: { body: '#d02420', roof: '#24242c', tube: '#f0b8ac', front: '#a49c9c', lamp: '#d4c4c0', teeth: '#c4bcb8', badge: '#bcb4b4', base: '#2c2424', right: '#d42c1c', stripe: '#dcd4d4', rail: '#f0b0a0', block: '#f4d41c', bar: '#f4c4b4', sign: '#f07c1c', neon: '#3c84d8' } },
    { name: '1u - SA/OEM/Cherry - Skyscraper Citybot', finish: { body: '#24549c', roof: '#1c8048', tube: '#d8e8cc', front: '#1c5c8c', lamp: '#dc342c', teeth: { c: ['#3c84cc', '#d8302c'], mix: 'bands', axis: 'x', scale: 1.76 }, badge: '#3c8cc0', base: '#1c4c74', right: '#c8c4ec', stripe: '#1c8cdc', rail: '#2c4c94', block: '#f0f4f4', bar: '#f0a41c', sign: '#ec5c1c', neon: '#f08cc4' } },
    { name: '1u - SA/OEM/Cherry - Pixel Town', finish: { body: '#c4e4e4', roof: '#1c4cc4', tube: '#ec8c3c', front: '#1c5cc0', lamp: '#1c3494', teeth: { c: ['#ecf0f0', '#d8342c'], mix: 'bands', axis: 'x', scale: 1.76 }, badge: '#a8b4c0', base: '#1ca8a8', right: '#2cc4cc', stripe: '#f0c81c', rail: '#d8281c', block: '#f4f0dc', bar: '#ecd884', sign: '#ec741c', neon: '#ec5c9c' } },
    { name: '1.25u (ctrl, alt) - SA/OEM/Cherry - Neon at Dusk', finish: { body: '#d42824', roof: '#c4c0c4', tube: '#f4b8a4', front: '#443c3c', lamp: '#d0ccd0', teeth: '#c8c4c8', badge: '#b8b4b8', base: '#f04c14', right: '#d42c2c', stripe: '#5c4848', rail: '#d43448', block: '#f0d41c', bar: '#f4c4b0', sign: '#ecc41c', neon: '#dcdc2c' } },
  ],

  // --- Jelly Key: 8-bit series: Pipeline City
  k5177c8d4: [
    { name: 'Pastel Outpost / 1u (SA r1)', finish: { body: '#34349c', ground: '#ece0c0', pond: '#1c74c0', grass: '#5cd040', wall: '#cc2c24', path: '#e8dcc0', tree: '#1c9434' } },
    { name: 'Mad Artisan’s Red Keep / 1u (SA r1)', finish: { body: '#7c2c94', ground: '#e42c24', pond: '#dc2418', grass: '#38b83c', wall: '#ec5424', path: '#a8602c', tree: '#1c7c30', star: '#f0a424' } },
    { name: 'Super Indie Underground / 1u (SA r1)', finish: { body: '#1ca4b0', ground: '#ec4c54', pond: '#7c50cc', grass: '#3cc04c', wall: '#e8501c', path: '#a85cc0', tree: '#1c8438', star: '#f0b42c' } },
    { name: 'Orion the Ranger / 1u (SA r1)', finish: { body: '#b8a888', ground: '#f0a07c', pond: '#7440a4', grass: '#94cc38', wall: '#a84824', path: '#f08c54', tree: '#2c9434' } },
    { name: 'Pastel Outpost / 1u (Cherry)', finish: { body: '#30348c', ground: '#ece4c4', pond: '#1c70b4', grass: '#54c044', wall: '#30348c', path: '#1c78bc', tree: '#209c3c' } },
  ],

  // --- Jelly Key: A Betta Saga
  ke0ab6dde: [
    { name: 'Chakrii Admiral / 1u (SA profile R1)', finish: { body: '#483834', side: { c: ['#a4602c', '#54382c', '#38302f'], mix: 'fade', axis: 'z' }, bed: '#4c4854', weed: '#f0d8a8', fish: '#f0ecf0', fin: '#dc4c50', tail: '#2c60bc', tip: '#e4dce8' } },
    { name: 'Sarai Commodore / 1u (SA profile R1)', finish: { body: '#2c9c30', side: '#34a438', bed: '#5cb880', weed: '#b8e868', fish: '#2c78c4', fin: '#eca420', tail: '#f0a81c' } },
    { name: 'Thong Khao Captain / 1u (SA profile R1)', finish: { body: { c: ['#8450b4', '#2470bc', '#2c8c84'], mix: 'fade', axis: 'x' }, side: { c: ['#7c4cb8', '#4c5cbc', '#2c7ca4', '#3c9c3c'], mix: 'fade', axis: 'x' }, bed: '#2c80bc', weed: '#f0ecb4', fish: '#cc1c2c', fin: '#c42434', tail: '#dc3c48', tip: '#f8d4d4' } },
    { name: 'Mekhala Commander / 1u (SA profile R1)', finish: { body: '#ec6c30', side: '#f04c34', bed: '#e87c68', weed: '#f8d874', fish: '#1c5480', fin: '#1c5c8c', tail: '#2c6ca0', tip: '#f4e0dc' } },
    { name: 'Chatmanee Lieutenant / 1u (SA profile R1)', finish: { body: '#1c8cd4', side: '#1c98e0', bed: '#3c9cdc', weed: '#84d4f4', fish: '#f4eef0', fin: '#bc1c2c', tail: '#c4202c', tip: '#9c1c24' } },
  ],

  // --- Jelly Key: Untouched by Civilization
  ke629337c: [
    { name: 'Fos', finish: { body: '#6c5c98', crest: '#7468a0', gem: '#2cb4d4', leaf: '#dc2c28', horn: '#f0eeec', stripe: '#40b4e0', brow: '#f07028', rim: '#a02c98', eye: '#28306c', nose: '#e83c24', lip: '#b8cc24', plume: '#2c70c8', belt: '#e4382c', root: '#a85c38' } },
    { name: 'Aether', finish: { body: '#606860', crest: '#6c7874', gem: '#58d090', leaf: '#dc3024', stripe: '#40bc6c', brow: '#f8b020', rim: '#dc3c38', eye: '#58584c', nose: '#8c68b8', lip: '#48cc88', plume: '#4c9c34', belt: '#e84424', root: '#6c7468' } },
    { name: 'Tamatoe', finish: { body: '#b0a0c4', crest: '#54c0e0', gem: '#ecf0f4', leaf: '#8c1c28', horn: '#50c8dc', stripe: '#f07024', brow: '#e02c2c', rim: '#6c30b0', eye: '#28203c', nose: '#f07820', lip: '#e42c28', plume: '#4cb4dc', belt: '#dc3028', root: '#f07c20' } },
    { name: 'Licht', finish: { body: '#1c98ac', crest: '#20a0b4', gem: '#c83cc0', leaf: '#e02828', stripe: '#c838b8', brow: '#f8b820', rim: '#e83c40', eye: '#8c8438', nose: '#a878c8', lip: '#c024a8', plume: '#8c60c0', belt: '#e02c30', root: '#c8a834' } },
    { name: 'Hudor Smile - Arctic Voyage', finish: { body: '#245088', crest: '#285890', gem: '#dcc8a0', leaf: '#4c7894', horn: '#2c5ca0', stripe: '#dcc8a0', brow: '#d8c094', rim: '#3c84b8', eye: '#2c3468', nose: '#2c5c98', lip: '#d8c090', plume: '#2c58a0', belt: '#3c6888', root: '#dcc49c' } },
  ],

  // --- Jelly Key: Dream Journey series: Harvest
  k5e99a819: [
    { name: 'Meadow Sprint / 1u keycaps', finish: { body: '#ecebe4', rim: '#74787c', grille: '#3c3c3e', hole: '#e4e2dc', lens: '#a0a8ac', shirt: '#c83028', hat: '#b8844c', face: '#d8c070', cargo: '#c04038' } },
    { name: 'Lavender Voyager / 1u keycaps', finish: { body: '#a888d0', rim: '#c8b8e0', grille: '#54acc0', hole: '#2c6478', lamp: '#6cacc4', lens: '#d87c54', shirt: '#7c5c3c', hat: '#8c9860', face: '#b87840', fruit: '#e08c34', cargo: '#e46c2c' } },
    { name: 'Orchard Delight / 1u keycaps', finish: { body: '#f06c1c', rim: '#f0ece4', grille: '#74cc2c', hole: '#2c7418', lamp: '#f08038', lens: '#a4acb0', shirt: '#5c4030', hat: '#a8a8a4', face: '#e0782c', cargo: '#c89c3c' } },
    { name: 'Emerald Fields / 1u keycaps', finish: { body: '#5c7c30', rim: '#e8e8d4', grille: '#b88c44', hole: '#5c401c', lamp: '#a8b848', lens: '#5c7434', shirt: '#38343c', hat: '#a87048', face: '#3c342c', fruit: '#a4c044', cargo: '#e8b428' } },
    { name: 'Harvest Cruiser / 1u keycaps', finish: { body: '#dc605c', rim: '#f0c8a4', grille: '#f0643c', hole: '#983024', lamp: '#e07c70', lens: '#e8b48c', shirt: '#34302c', hat: '#a87c54', face: '#5c9c6c', basket: '#38a044', cargo: '#f08070' } },
  ],

  // --- Jelly Key: Retro TV series: Classics Reimagined
  kd6ace524: [
    { name: '1u / Green Pulse / Skrik in TV', art: 'reimaginedskrik', finish: { body: '#98e01c', visor: '#241812', base: '#1c5830', ear: '#444c4c', knob: '#b8bcbc', lamp: '#4c5454', gear: '#90d434', dome: clear('#c4cccc', 0.3), toy: '#f07428', junk: '#606864' } },
    { name: '1u / Purple Void / From the other side', art: 'reimaginedghosts', finish: { body: '#8c3ca4', visor: '#10281a', base: '#209048', ear: '#ecebea', knob: '#b82028', gear: '#8c5cb0', dome: clear('#c8c4d0', 0.3), toy: '#e04084', junk: '#70747c' } },
    { name: '1u / Orange Eclipse / JK-Captain', art: 'reimaginedcaptain', finish: { body: '#ecebea', visor: '#24242a', ear: '#2c2b2e', knob: '#e42c1c', gear: '#c02c20', dome: clear('#c8ccd0', 0.3), toy: '#f0603c', junk: '#5c5c64' } },
    { name: '1u / Vivid Eclipse / NO-inter', art: 'reimagineddino', finish: { body: '#dc2458', visor: '#202026', base: '#2c2c30', seam: '#a8cc2c', ear: '#7c1838', knob: '#e83868', lamp: '#a8cc2c', gear: '#c8d83c', dome: clear('#c8ccd0', 0.3), toy: '#f07838', junk: '#8c9890' } },
    { name: '1u / Pink Cosmos / I am great', art: 'reimaginedwaves', finish: { body: '#ecb4c4', visor: '#181c38', seam: '#a86c80', ear: '#e0407c', knob: '#2c84c0', lamp: '#48b0d8', gear: '#38b4c4', dome: clear('#c8d0d8', 0.3), toy: '#38a8c4', junk: '#8c4ca4' } },
  ],

  // --- Jelly Key: Timber Haven: Peaceful
  k5788cc88: [
    { name: 'Forest Haven - 1u / Naked', art: 'timberivy', finish: { body: '#c0c0a4', mortar: '#54604c', ground: '#58ac28', roof: '#84d82c', wall: '#d8ccb4', frame: '#a4682c', door: '#1c4c48', tile: '#b04c34', flower: '#f06820', fence: '#7c5034', chimney: '#c4442c' } },
    { name: 'Witching Manor - 1u / Naked', art: 'timberfall', finish: { body: '#c4b4e0', mortar: '#64547c', ground: '#54a42c', roof: '#f48c1c', wall: '#d8c8b8', frame: '#9c6430', door: '#503080', tile: '#3cb4a4', flower: '#f0581c', fence: '#704c38', chimney: '#604080' } },
    { name: 'Candy Cottage - 1u / Naked', art: 'timbersprinkles', finish: { body: '#b46444', mortar: '#5c2c1c', ground: '#8478d0', roof: '#f498ac', wall: '#f4dcc4', frame: '#e03440', door: '#e0384c', tile: '#ec5c84', flower: '#f0a83c', fence: '#f4ecea', chimney: '#e04458' } },
    { name: 'Frostbite Haven - 1u / Naked', art: 'timbersnow', finish: { body: '#64c4e4', mortar: '#28688c', ground: '#1c8078', roof: '#1c7c80', wall: '#d4c49c', frame: '#4c98b4', door: '#28a8c0', tile: '#3c80bc', flower: '#1c9468', fence: '#a86850', chimney: '#e8e4e4' } },
    { name: 'The night of Witching Manor - 1u / Naked', art: 'timbernight', finish: { body: '#9c60c4', mortar: '#4c2874', ground: '#3460a0', roof: '#6c50ac', wall: '#c0a8b0', frame: '#8c4c30', door: '#4cb0a0', tile: '#8854b0', flower: '#f04c20', fence: '#68483c', chimney: '#68c02c' } },
  ],

  // --- Booper-Omniclectic: Leafy
  k3fbac83b: [
    { name: 'Midnight Dankbow', art: 'leafydankbow', finish: { body: flaked('#2c2438', '#8c74bc', 0.14), glass: flaked('#1c1826', '#8c74bc', 0.16), leaf: '#f4e020' } },
    { name: 'Orangesicle', finish: { body: '#f0a050', glass: '#f4d8c0', leaf: '#f8a01c' } },
    { name: 'Sativa', finish: { body: clear('#94189c', 0.4), leaf: '#1cc05c' } },
    { name: 'Indica', finish: { body: clear('#1cc82c', 0.4), leaf: '#9c1c94' } },
    { name: 'Canada Day (Weed)', finish: { body: '#f0ecea', glass: '#f4e4e0', leaf: '#d41828' } },
  ],

  // --- Latrialum: Encapsulated: Year of the Rabbit
  k42794d64: [
    { name: 'Oni (2023 LNY Sale)', art: 'lunaroni', finish: { body: clear('#d02840', 0.3), glass: clear('#c81430', 0.3), rabbit: '#f4eceb', edge: '#e02c3c' } },
    { name: 'Fun Guy (2023 Last of Bunnies Sale)', art: 'lunarfunguy', finish: { body: marble('#1c7c28', '#2c5c34', '#24902c'), glass: clear('#147c1c', 0.3), rabbit: '#a4e480', edge: '#80b868' } },
    { name: 'Rebuild (2023 August Bunny: Evangelion Sale)', art: 'lunarrebuild', finish: { body: marble('#a888b8', '#8460a0', '#b8a0c4'), glass: clear('#782ca4', 0.3), rabbit: '#a464cc' } },
    { name: 'Boro (2023 December Bunny: Boro Sale)', art: 'lunarboro', finish: { body: marble('#8cacb8', '#6890a0', '#a4c0c8'), glass: clear('#54808c', 0.3), rabbit: '#f4f2f0' } },
    { name: 'Pride (2023 Happy Pride Sale)', art: 'lunarpride', finish: { body: marble('#4c4c50', '#38363c', '#6c5c84'), glass: { ...marble('#1c1a20', '#28222e', '#4c3c68'), clear: 0.1 }, rabbit: '#19181c', edge: '#2c2a30' } },
  ],

  // --- Dreadkeys: Altered Ego
  kaf2f9285: [
    { name: '20 Minutes Adventure (OG)', art: 'egolime', finish: { body: clear('#4c681c', 0.3), skull: '#c4b07c', eye: '#94cc3c', drip: '#8ce01c', tooth: '#9ccc30', socket: '#5c5838' } },
    { name: 'Starry Nights', art: 'egostars', finish: { body: { c: ['#2c4484', '#3c5898', '#24346c'], mix: 'marble', flake: '#8cb0f0', density: 0.2 }, skull: '#c4bcd4', eye: '#5ca4dc', drip: '#f89c20', tooth: '#f0ac4c', socket: '#4c5478' } },
    { name: 'Analog Dreams', art: 'egodreams', finish: { body: '#d8d4d0', skull: '#d4ccd0', eye: '#c448d8', drip: '#b430d0', tooth: '#ece6dc', socket: '#584c60' } },
    { name: 'Murder Face', art: 'egomurder', finish: { body: clear('#341418', 0.2), skull: '#c42c1c', eye: '#d8d020', drip: '#ec3420', tooth: '#e0cc24', socket: '#3c1414' } },
    { name: 'Pineapple Under The Sea', art: 'egopineapple', finish: { body: '#dcb828', skull: '#dcbc30', eye: '#54b0d8', drip: '#1c5c84', tooth: '#f0ead0', socket: '#4c5438' } },
  ],

  // --- CYSM: Ice Cube
  k9c6d47f3: [
    { name: 'OG Clear', art: 'icebadge', finish: { body: clear('#ccd4d8', 0.6) } },
    { name: 'Lime', finish: { body: '#c0d42c' } },
    { name: 'Sky Juice', finish: { body: { c: ['#48a0e4', '#3c8cd8', '#64b8f0'], mix: 'marble', clear: 0.35, flake: '#9cf4e8', density: 0.05 } } },
    { name: 'No Face', art: 'icenoface', finish: { body: '#e8ebee' } },
    { name: 'Sweetheart', art: 'iceheart', finish: { body: clear('#f0b8c0', 0.5) } },
  ],

  // --- EchoppCaps: GlassKey
  k6f7a6239: [
    { name: 'Glasskey *', art: 'glasscitrus', finish: { body: clear('#d83c24', 0.35), frame: '#f0eeec' } },
    { name: 'Pink', finish: { body: '#e080bc', frame: '#eceaf0' } },
    { name: 'Blue Midnight', finish: { body: '#2c3040', frame: '#50b8d4' } },
    { name: 'Blue Crystal', art: 'glasscross', finish: { body: clear('#18a4b8', 0.35), frame: '#f0eeea' } },
    { name: 'Watermelon', art: 'glassmelon', finish: { body: clear('#a82c40', 0.35), frame: '#f0eeec' } },
  ],

  // --- Black Mage Caps: Mage Hat V3
  k8ff9ed2a: [
    { name: 'Master', finish: { body: '#d41c24', hat: '#f0e8ec' } },
    { name: 'Blizarra', finish: { body: marble('#2c8ce4', '#1c6cd4', '#7cc0f0', '#3498e8'), hat: '#e4e8f8' } },
    { name: 'OG Beige', finish: { body: '#d4ccb8', hat: '#232226' } },
    { name: 'Chocobo', finish: { body: marble('#f0ac1c', '#f4b828', '#e89c14'), hat: '#e4541c' } },
    { name: 'MM16 - Alley Cat Attack', finish: { body: '#28242a', hat: '#e0a4c4' } },
  ],

  // --- Goldenstar Keycap: Hogzilla
  k66f849ac: [
    { name: 'Camping', finish: { body: '#5c8a4c', spike: '#f0ece0', snout: '#6c9a54', nostril: '#2c4a28', tusk: '#a83034', face: '#f0e6dc', mouth: '#d8c8b0', lip: '#f4ece0', hoof: '#942c34', bead: '#942c34', strap: '#4a703c' } },
    { name: '300', finish: { body: '#6c2420', ear: '#c8843c', spike: '#d8a04c', snout: '#702824', nostril: '#30100e', tusk: '#f0e8d0', eye: '#e8dcc0', face: '#c8883c', mouth: '#4c2014', lip: '#e8dcc0', hoof: '#d09444', bead: '#f0e6cc', strap: '#4c1c1a' } },
    { name: 'Tropicana', finish: { body: '#7cbc2c', ear: '#2c8c30', spike: '#f0ece0', snout: '#c0d02c', nostril: '#6c8018', face: '#f4c41c', mouth: '#c88c14', lip: '#f8d040', hoof: '#ecc494', bead: '#ecc494', strap: '#40281c' } },
    { name: 'Cyber', finish: { body: '#3440ac', ear: '#dc3044', spike: '#40c8b0', snout: '#e03c4c', nostril: '#8c1828', face: '#d02c40', mouth: '#701424', lip: '#4cc4ac', hoof: '#34c09c', bead: '#40c8a8', strap: '#242c70' } },
    { name: 'Nauti', finish: { body: '#1c5c80', spike: '#f0c430', snout: '#2c80b0', nostril: '#103850', tusk: '#f0c030', face: '#8cdcc4', mouth: '#c8c42c', lip: '#a0e4cc', hoof: '#f0b828', bead: '#f0c030', strap: '#184c6c' } },
  ],

  // --- Goldenstar Keycap: Anatomy Velites
  k75290f20: [
    { name: 'Icy Inferno', finish: { body: { c: ['#4c4c54', '#f0a028', '#4c4c54'], mix: 'marble' }, mane: '#f0ece8', brain: '#3cb4cc', bone: '#b4c0cc', eye: split('#f0a828', '#3c9cd0'), nose: '#d8d8dc', fang: split('#d83828', '#48a8dc'), skin: '#e8e6e4', lip: '#2c2a30', skull: '#c0c4cc', flesh: '#2450a8', curl: '#e8ecf4', pad: '#f0982c' } },
    { name: 'Miami Pop', finish: { body: '#58d0e0', mane: '#a8e02c', brain: '#c848b8', bone: '#c8b8a4', eye: split('#b0e034', '#34486c'), pupil: '#24304c', nose: '#ec4c98', fang: split('#b4dc30', '#7c40b4'), skin: '#e0408c', lip: '#e0404c', skull: '#78c43c', flesh: '#d83c80', curl: '#48c0c8', pad: '#f07838', seam: '#3c6c28' } },
    { name: 'Porcelain', finish: { body: { c: ['#f0f2f6', '#f0f2f6', '#2c54c0'], mix: 'marble', scale: 1.3 }, mane: '#e4eaf4', brain: '#2c54c4', bone: '#7ca4e0', eye: split('#3458c0', '#e4ecf8'), pupil: '#1c2c6c', nose: '#2848ac', fang: '#d4e0f0', skin: '#5480d0', lip: '#4470c8', skull: '#24408c', flesh: '#3c68cc', curl: '#88b0e8', pad: '#2c54c0', seam: '#142456' } },
    { name: 'Scar', finish: { body: { c: ['#a83420', '#a83420', '#382420'], mix: 'marble', scale: 1.2 }, mane: '#80503c', brain: '#e05c9c', bone: '#e0d0b8', eye: '#e8c830', nose: '#2c2224', fang: '#f0dca4', skin: '#b85428', lip: '#a04420', skull: '#d8c8a8', flesh: '#c43c28', curl: '#b06460', pad: '#dca82c', seam: '#6c5040' } },
    { name: 'Sakura', finish: { body: { c: ['#f0ecec', '#f0ecec', '#e4707c'], mix: 'marble', scale: 1.2 }, mane: '#e8909c', brain: '#dc5064', bone: '#f2eeec', eye: '#e8606c', pupil: '#a02c3c', nose: '#d84858', fang: split('#f4f0ee', '#d84050'), skin: '#f0b4bc', lip: '#d83c50', skull: '#e8a0ac', flesh: '#e47c88', curl: '#f0ecec', pad: '#f4d4d8', seam: '#6c1c28' } },
  ],

  // --- Goldenstar Keycap: Anatomy Wooloo
  k90b74812: [
    { name: 'Graffiti', finish: { body: '#38a0dc', horn: split('#3480c8', '#e03c84'), tip: split('#2c60a4', '#d83880'), ram: '#5c5a64', nose: '#f0cc28', bone: '#f0eeec', tooth: '#f0cc34', face: '#e8e6e6', eye: '#e8488c', lip: '#dc3c6c', skull: '#dcdcdc', socket: '#5c5450', paw: '#e03c84' } },
    { name: 'Icy Inferno', finish: { body: '#f0f0f0', right: { c: ['#f0f2f4', '#f0f2f4', '#40a0dc'], mix: 'marble' }, horn: split('#f0a030', '#2c84c4'), tip: split('#f0ac34', '#3cc0c8'), ram: { c: ['#54525a', '#54525a', '#f0a02c'], mix: 'marble' }, nose: '#f0f0ee', bone: '#c0d4e4', tooth: '#eceef0', face: '#ecebea', eye: '#e08c20', lip: '#24222a', skull: '#d8dadc', socket: '#242832', paw: split('#d84430', '#2c70c8') } },
    { name: 'Sakura', finish: { body: '#d8485c', right: '#d8485c', horn: { c: ['#e05868', '#e05868', '#f4eeee'], mix: 'marble', scale: 1.4 }, tip: split('#c83c50', '#f4eeec'), ram: '#f0a8b4', nose: '#d84c5c', bone: '#f2ecea', face: '#f0b0bc', eye: '#d45464', pupil: '#742030', lip: '#d02c44', skull: '#e8949c', socket: '#702430', paw: '#f4eeec' } },
    { name: 'Cruella', finish: { body: '#ecc878', horn: { c: ['#f0eeea', '#28262a'], mix: 'spots', scale: 1.8 }, tip: '#f0ece4', ram: { c: ['#f0eeea', '#28262a'], mix: 'spots', scale: 1.8 }, nose: '#28262a', bone: '#3a383e', tooth: '#f0ece4', face: '#ecd4bc', eye: '#b8c0c4', lip: '#c82c34', skull: { c: ['#f0eeea', '#28262a'], mix: 'spots', scale: 1.8 }, paw: '#c42c34' } },
    { name: 'Ronald', finish: { body: '#c8242c', right: '#5c4430', horn: '#ecb428', tip: split('#f2eeea', '#ecb428'), ram: '#ecb428', nose: '#d02c30', bone: '#322c2c', tooth: '#ecb830', face: '#f2efec', eye: '#3c7ccc', lip: '#d02830', skull: '#d8bc94', paw: '#f0ece8' } },
  ],

  // --- Goldenstar Keycap: Anatomy Bara
  kb1d9b54b: [
    { name: 'N.Y', finish: { body: { c: ['#c0302c', '#c0302c', '#f0e4d8'], mix: 'spots' }, face: '#e8bc8c', nose: '#d02c40', ring: '#1c5c4c', tusk: '#d8a058', eye: split('#5ca05c', '#2c3c34'), mark: '#2c5c3c', ear: '#1c6444', hair: '#b84828', skull: '#b8dcec', brain: '#d03038', rib: '#c08448', flesh: '#1c6048', gap: '#7c2c24' } },
    { name: 'Hades', finish: { body: '#2c84d4', face: '#5c5c64', nose: '#7c868c', ring: '#64d0c8', tusk: '#c0ac74', eye: '#f09824', mark: '#44444c', ear: '#48484f', hair: '#2c74c4', skull: '#5c5c64', brain: '#2c8ce0', rib: '#7ce0dc', flesh: '#9c64a8' } },
    { name: 'Sakura', finish: { body: '#e85c70', face: '#f0b4bc', nose: '#e05c6c', ring: '#f4f0ee', tusk: '#f4f0ee', eye: split('#e4606c', '#8c2c38'), pupil: '#6c1c28', mark: '#dc4c5c', ear: '#f0e4e4', hair: '#e05468', skull: '#f4f0ee', brain: '#e4647c', rib: '#f0c8cc', flesh: '#e08890', gap: '#c46470' } },
    { name: 'Miami Pop', finish: { body: '#a8dc30', face: '#5cc8dc', nose: '#e84c90', ring: '#ec7830', tusk: '#f0f0ea', eye: split('#e8e03c', '#2c3440'), mark: '#e84c50', ear: split('#e0489c', '#f08c3c'), hair: '#5c5c68', skull: '#d0b494', brain: '#c050b4', rib: '#5cc8c8', flesh: '#b85ca8', gap: '#3c6c70' } },
    { name: 'Ronald', finish: { body: { c: ['#cc2c30', '#cc2c30', '#f2eeea'], mix: 'marble' }, face: '#f2efec', nose: '#d42c30', ring: '#f0b428', tusk: '#f2eee6', eye: split('#3c80cc', '#2c2424'), mark: '#e0486c', ear: split('#f0ece8', '#4c3474'), hair: '#d02c30', skull: '#d4b07c', brain: '#54387c', rib: '#e0c08c', flesh: '#c49c64', gap: '#3a2a28' } },
  ],

  // --- Goldenstar Keycap: Anatomy Sokratis
  kcbe95fc: [
    { name: 'Graffiti', finish: { body: '#3890cc', wood: '#54505c', leaf: '#e03c8c', brain: '#58a8e0', braid: '#f0c428', ruff: '#d8d8da', eye: split('#d0347c', '#3c8cac'), pupil: split('#e8b030', '#c06c28'), beak: '#f0b828', bone: '#ecebea', finger: '#c8408c', flesh: '#443c58' } },
    { name: 'Miami Pop', finish: { body: '#8c50b0', wood: '#6c7078', leaf: '#ec4898', brain: '#c848b0', braid: '#c87850', ruff: '#5cc040', eye: split('#ecece4', '#3c4858'), pupil: split('#24242c', '#c8c0a8'), beak: '#f08030', bone: '#d4bc9c', finger: '#e85c2c', flesh: '#48a8a0' } },
    { name: 'Porcelain', finish: { body: '#4878d0', wood: '#80a8e4', leaf: '#2c50bc', brain: '#2848b0', braid: '#f0f2f6', ruff: split('#d8e4f4', '#d8e4f4'), eye: split('#6494dc', '#2c4ca8'), pupil: '#1c3484', lens: '#e4e8f0', beak: '#84b0e8', bone: '#eef2f8', socket: '#24408c', finger: '#dce6f4', flesh: '#2c50b4' } },
    { name: 'Icy Inferno', finish: { body: { c: ['#3c3a40', '#e87c28', '#3c3a40'], mix: 'marble' }, wood: '#4c4c52', leaf: '#f0a828', brain: '#38b8c0', braid: '#f0f0ee', ruff: '#f0efec', eye: split('#e8a020', '#2c74b8'), pupil: '#201e24', beak: '#eceae8', bone: '#bcd0e0', finger: '#ccd0d4', flesh: '#343238' } },
    { name: 'Ronald', finish: { body: '#c42c2c', wood: '#d03834', leaf: '#f0b428', brain: '#d8a454', braid: '#f0ece6', ruff: '#c82c30', eye: split('#3c84d0', '#e8d8b0'), pupil: '#241c1c', beak: '#f0a828', bone: '#ecbc5c', finger: { c: ['#f0ece6', '#d8303c'], mix: 'bands', axis: 'x', scale: 2 }, flesh: '#c03430' } },
  ],

  // --- Goldenstar Keycap: Unipilot
  k117ba81b: [
    { name: 'Carbon', finish: { body: '#e8642c', visor: '#44444a', hair: '#2c2424', horn: '#e8742c', bill: '#f0962c', phone: split('#e8642c', '#3c3c42'), core: '#c8c8c8', gem: '#e8a040', badge: '#d85c28', jaw: '#44444a' } },
    { name: 'Ronald', finish: { body: '#dc9428', visor: '#e0a02c', hair: '#6c2420', horn: '#f0c030', eye: '#4c4420', bill: '#f0a428', phone: '#d42c28', core: '#e84c40', gem: '#d42c34', badge: '#f0ece4', jaw: '#d42c28' } },
    { name: 'Pride', finish: { body: '#f2a8ac', visor: '#ec98a0', hair: { c: ['#ec7c50', '#f0c040', '#5cb4dc'], mix: 'marble' }, horn: '#f0d050', bill: '#f0a8b0', phone: '#a0d8d8', core: '#d8ecec', gem: '#7cc4c8', badge: '#f4ecea', jaw: { c: ['#e8443c', '#f0a030', '#f0dc50', '#58b8d8'], mix: 'fade', axis: 'x' } } },
    { name: 'EVA-01', finish: { body: '#6c4cac', visor: '#6444a4', tooth: flaked('#b4b0b4', '#f0eef0'), hair: '#4c3488', horn: '#58c050', face: '#7858b0', eye: '#e8c830', bill: '#5464b4', hand: '#8060b8', phone: '#58b84c', core: '#3c3450', gem: '#f0c038', badge: '#7cc850', jaw: '#f09428' } },
    { name: 'Blue Alert', finish: { body: '#dcc4a4', hair: '#2c6cb4', horn: '#e8dcc8', eye: '#2c343c', bill: '#cdbea4', phone: '#b0d4e8', core: '#e0ccac', gem: '#c8cc3c', badge: '#ece4d4', jaw: '#3478bc' } },
  ],

  // --- Goldenstar Keycap: Magnus
  k5c33db4d: [
    { name: 'Nauti', finish: { body: '#1c4c6c', hide: '#20608c', horn: '#f0bc30', skin: '#d8c83c', stache: '#88dcd0', beard: '#5cd0bc', clasp: '#2c80a0', bead: '#f0c030' } },
    { name: 'Firework', finish: { body: '#9c9ca4', hide: '#eceae8', horn: split('#b4d434', '#f07028'), skin: '#f0ccb0', stache: '#c42c5c', beard: split('#f0a028', '#d42c30'), clasp: '#f0eee8', strap: '#55545c', bead: { c: ['#e83c2c', '#f08c28', '#f0c838'], mix: 'fade', axis: 'z' }, claw: '#f0a030' } },
    { name: 'Jade (YCYK#1)', finish: { body: '#4cc4ac', hide: '#e8eae8', horn: '#e8ebe8', skin: '#6c4430', stache: '#44b4a0', beard: '#40b098', clasp: '#98d43c', strap: '#1c5c48', bead: '#eceee8', claw: '#90cc48' } },
    { name: 'Tropicana', finish: { body: '#4c3028', hide: '#e8c084', horn: '#f48c3c', skin: '#e4a83c', stache: '#a4342c', beard: '#7c2424', clasp: '#80c438', strap: '#2c4c28', bead: { c: ['#ec5030', '#f0a030', '#f0d040'], mix: 'fade', axis: 'z' }, claw: '#ecdcb8' } },
    { name: 'Kozuki', finish: { body: '#54505c', hide: '#701c30', horn: '#ece4c0', skin: '#e4d4a8', stache: '#74707c', beard: '#605c68', clasp: '#e4b868', strap: '#5c1c30', bead: '#ece4c4', claw: '#ece4c4' } },
  ],

  // --- P.Craft Studio: Limited Raffle: Butora
  ke1aecdb7: [
    { name: 'Firefly', finish: { body: '#28262c', crest: '#f03cb0', cord: '#7cbce4', bead: '#f0eef0', pad: '#36343a', stud: '#4c4a50', rope: split('#c8a8e4', '#c8a8e4'), face: '#94949c', eye: '#f4c8f0', lip: '#38363c', tusk: '#f478c8', chin: '#e85058' } },
    { name: 'Jungle', finish: { body: '#54281c', crest: '#ec6c28', cord: '#f0dc3c', bead: '#d83c28', pad: '#7cd4b4', stud: '#64bc9c', rope: '#e44828', face: '#7c3c28', eye: '#f4e048', lip: '#e03c28', chin: '#a83820', tusk: '#f0dc3c' } },
    { name: 'Ashes', finish: { body: '#2c2c32', crest: '#b8bcc4', cord: '#f4f4f6', bead: '#ecedf0', pad: '#7c808a', stud: '#4c4e56', rope: '#4c4e58', face: '#989ca6', eye: '#f4f4f6', lip: '#6c707a', tusk: '#f0f0f2', chin: '#7c8088' } },
    { name: 'Flame', finish: { body: '#2c2a2e', crest: split('#38363a', '#f06820'), cord: '#ece4d8', bead: '#f0901c', pad: '#3c3a3e', stud: '#ece6dc', rope: '#e8dfd0', face: split('#f47428', '#64626c'), eye: '#e85020', lip: split('#6c6c74', '#ece6dc'), tusk: split('#ece6dc', '#f06820'), chin: '#ec6420' } },
    { name: 'Eminence', finish: { body: '#2c2834', crest: '#50d83c', cord: '#403c4c', bead: '#8c58c0', pad: '#383444', stud: '#7c4cb0', rope: '#7044a4', face: { c: ['#54d048', '#544c60', '#8458b0'], mix: 'marble' }, eye: '#f49c30', lip: '#3cb84c', tusk: '#f49838', chin: '#48d040' } },
  ],

  // --- Gaia’s Creature: Aubrey
  kb0dc8cff: [
    { name: 'Peach', finish: { body: '#8c9080', face: '#f6e8d8', blush: '#ec7c64', mark: '#7c9070', hair: '#ec9474', crown: '#ec7c60', panel: '#98a484', gem: '#74847c', pearl: '#f4e8d8', ear: '#f0c4a4', pet: '#f4d0a4', muzzle: '#f4d8b4', nose: '#ec7c60' } },
    { name: 'Christmas', finish: { body: '#24683c', face: '#f6ead4', blush: '#d83c30', mark: '#2c7040', hair: '#a86434', crown: '#c4a888', panel: '#c02c34', gem: '#c82434', pearl: '#f4ede0', pet: '#a45c2c', muzzle: '#f0dcb8', nose: '#d42c30' } },
    { name: 'Lucky Tiger', art: 'aubreytiger', finish: { body: '#c87434', face: '#f8e8c0', blush: '#d84830', mark: '#a42c28', hair: '#ec8c24', crown: '#f0c020', panel: '#cc2824', gem: '#282428', pearl: '#f4e8b0', pet: '#f08c20', muzzle: '#f4c070', nose: '#d8502c' } },
    { name: 'Cotton Candy', finish: { body: '#b4cced', face: '#f8ecec', blush: '#f0a0b4', mark: '#8cb0e4', hair: '#f0b0c8', crown: '#90b4e4', panel: '#f0b4cc', gem: '#f090b0', pearl: '#f4f0f4', ear: '#f4d4dc', pet: '#f2ecee', muzzle: '#f4dce2', nose: '#ec90ac' } },
    { name: 'Sakura Mochi', finish: { body: '#ecdc6c', face: '#f8e8dc', blush: '#f08c94', mark: '#f0909c', hair: '#f4b0b4', crown: '#98b42c', panel: '#7c9c28', gem: '#f49cac', pearl: '#f4eec4', pet: '#f0a0a4', muzzle: '#f48c94', nose: '#e0707c' } },
  ],

  // --- Gaia’s Creature: Finn
  kf77a282f: [
    { name: 'Christmas', finish: { body: '#8c5c38', face: '#f6e8cc', blush: '#4c9c4c', scar: '#d42c38', hair: '#94643c', hat: '#24803c', band: '#8c6444', buckle: '#2c9048', ear: '#f0dcb8', hand: '#2c6c3c', cuff: '#c42c38', bag: '#a42434', strap: '#2c8040' } },
    { name: 'Spring Whispers', finish: { body: '#f0b0a8', face: '#f4eed8', blush: '#f0c038', scar: '#ec8488', hair: { c: ['#e88c80', '#e88c80', '#ecc85c'], mix: 'marble' }, hat: '#f0d02c', band: '#f0cc40', buckle: '#ec6c6c', ear: '#ece4cc', hand: '#e86c7c', cuff: '#f0c8b8', bag: '#ec9088', strap: '#ece0b0' } },
    { name: 'Lucky Tiger', finish: { body: '#d07c30', face: '#f8e8b8', blush: '#e06c30', scar: '#3c2820', hair: { c: ['#f0a020', '#f0c030', '#ec8824'], mix: 'marble' }, hat: '#c82c24', band: '#e8b428', buckle: '#f0c838', ear: '#f4dca4', hand: '#b82c24', cuff: '#f0c030', bag: '#6c3c24', strap: '#d8902c' } },
    { name: 'Avocado', finish: { body: '#a4b424', face: '#f6ecc4', blush: '#f0a03c', scar: '#4c5c2c', hair: { c: ['#ec9430', '#b0b42c', '#ec9430'], mix: 'marble' }, hat: '#7c5024', band: '#94a42c', buckle: '#e0e0b8', ear: '#f0e4bc', hand: '#6c7440', cuff: '#ec8c30', bag: '#8c5828', strap: '#a8a440' } },
    { name: 'Pool Party', finish: { body: '#1cb4ec', face: '#f8f0d8', blush: '#f0c838', scar: '#38b8e4', hair: '#f46c20', hat: '#f4c428', band: '#5ccccc', buckle: '#bcdc30', ear: '#f4e4c4', hand: '#b4cc30', cuff: '#f07c28', bag: '#ecb82c', strap: '#58c8d0' } },
  ],

  // --- Artkey: Porcus
  kcc6c810d: [
    { name: 'Mondrian', art: 'porcusmondrian', finish: { body: '#d8383c', helmet: '#23222a', band: '#2f9cc0', ear: '#d8384a', lobe: '#f08a90', snout: '#e2505c', phone: '#2f9cc0', knob: '#e8b42c', hose: '#e8b42c', tusk: '#f2ecdc' } },
    { name: 'Passiflora', finish: { body: '#3a3840', helmet: flaked('#1d1b2c', '#6a7ad8', 0.3), band: '#34323a', ear: '#4a4650', lobe: '#d8508c', snout: '#d8408c', phone: '#7a4cae', knob: '#c4d42c', hose: '#d8d4cc', tusk: '#d8d43c' } },
    { name: 'Talkative', art: 'porcustalkative', finish: { body: '#a8284c', helmet: '#d01e2c', band: '#2c262e', ear: '#d8384a', lobe: '#3a3238', snout: '#f0d8c8', phone: '#3a3238', knob: '#5a5058', hose: '#4a4048', tusk: '#4a4048' } },
    { name: 'Minterberry', finish: { body: '#7fd8bc', helmet: flaked('#c8401c', '#f0a83c', 0.3), band: '#2c2a2c', ear: '#7fd8bc', lobe: '#a8e8d2', snout: '#f0a49c', phone: '#33302f', knob: '#d8442c', hose: '#4a4440', tusk: '#f0e8d8' } },
    { name: 'Tidal Wave', finish: { body: '#eef2f4', helmet: marble('#4cb4dc', '#c8ecf6', '#2a7cb8'), band: '#28507e', ear: '#8ad4e8', lobe: '#c4eaf2', snout: '#f2f2f2', phone: '#2f6ca8', knob: '#6ac0e0', hose: '#2f5c90', tusk: '#f4f0e8' } },
  ],
  // --- Artkey: Ursa MkX
  ka0223c67: [
    { name: 'Blastoff', finish: { body: '#e0642c', goggle: '#ece0d0', well: '#6c2080', cross: '#f0a42c', stud: '#38a8c0', fur: '#f2dcc4', muzzle: '#f4e6d6', nose: '#2cb0cc', tongue: '#e8642c', eye: '#e8b03c', lens: clear('#48c8d4'), clip: '#d8383c', phone: '#4c2a6c', hose: '#4cb8d4' } },
    { name: 'So Soju', finish: { body: '#2f3a34', goggle: '#b4e43c', well: '#e88844', cross: '#f4ecdc', stud: '#f4ecdc', fur: '#c89474', muzzle: '#f0e2d0', nose: '#a4dc3c', tongue: '#d8683c', eye: '#8cb43c', lens: clear('#a8d88c'), clip: '#b4e43c', phone: '#2f3a34', hose: '#a4d43c' } },
    { name: 'Equilibrium', finish: { body: '#2c4a9c', goggle: { c: ['#d8304c', '#28489c'], mix: 'split' }, well: '#23305c', cross: { c: ['#8cc4e8', '#e84c8c'], mix: 'split' }, stud: '#c4ccd8', fur: '#9ca0ac', muzzle: '#b8bcc4', nose: '#2c50a8', tongue: '#e0649c', eye: '#c8305c', lens: clear('#8c98b8'), clip: '#8c98b8', phone: '#a8304c', hose: '#c83c6c' } },
    { name: 'Gummybud', finish: { body: '#5c4cb0', goggle: '#5c50c0', well: '#c4ec4c', cross: '#d8303c', stud: '#c4ec5c', fur: '#f48cb4', muzzle: '#f8a4c4', nose: '#3c3498', tongue: '#b8242c', eye: '#d8dc8c', lens: clear('#f0b45c'), clip: '#c4e44c', phone: '#6c64d0', hose: '#e4dc9c' } },
    { name: 'Malachite', finish: { body: '#1c6c4c', goggle: '#1c7050', well: '#143c30', cross: metal('#c8b078'), stud: metal('#c8b078'), fur: '#e8e8e0', muzzle: '#f0f0ea', nose: metal('#b09858'), tongue: metal('#b89c60'), eye: '#3c4c3c', lens: clear('#c4a868'), clip: '#1c6c4c', phone: '#1c6c4c', hose: '#1c6c4c' } },
  ],
  // --- Artkey: Joker
  k9e05cd18: [
    { name: 'Bushido', finish: { body: '#2a2a2e', hat: '#2e2e34', stripe: '#c8342c', face: '#f0e4d0', brow: '#3c3e46', nose: '#d83830', lip: '#d02c28', crease: '#a01c1c', tuft: '#4a4c54', bell: '#4a4c54', collar: '#d03830' } },
    { name: 'Cyber Overload', finish: { body: '#2c2470', hat: '#2f3c9c', stripe: '#e03c60', face: '#4ccce0', nose: '#f03c74', lip: '#4434a4', crease: '#2c2078', tuft: '#f0386c', bell: '#f0386c', collar: '#d8387c' } },
    { name: 'Dracula', finish: { body: '#26262c', hat: '#f484a8', stripe: '#26262c', face: '#5c6484', brow: '#a890d0', nose: '#566084', lip: '#30323e', crease: '#1c1c24', tuft: '#30323e', bell: '#4cb4dc', collar: { c: ['#5cc4e4', '#f0e08c', '#f484a8'], mix: 'bands', axis: 'z', scale: 6 } } },
    { name: 'Oasis', finish: { body: '#2c3030', hat: '#ecd478', stripe: '#3cb4b0', face: '#f0dcb8', nose: '#8cd4d8', lip: '#f0a03c', crease: '#c4702c', tuft: '#f0a43c', bell: '#ecc84c', collar: '#38b0ac' } },
    { name: 'Matrix Yunshu', finish: { body: '#c8b8c4', hat: '#e4a8bc', stripe: '#c87c98', face: '#ece4dc', nose: '#e08cac', lip: '#8c7490', crease: '#6c5470', tuft: '#a8a8b0', bell: '#d4d4d8', collar: '#a894b0' } },
  ],
  // --- Artkey: Leuleu
  kc7e293ac: [
    { name: 'Gemstar', finish: { body: '#1c98a4', dome: '#f0642c', skin: '#1ca4a4', curl: '#a4eca4', eye: '#6c3424', finger: '#f0702c', lug: '#f08c2c', tooth: '#d8d8d4' } },
    { name: 'Gumpy', finish: { body: '#4c7cd0', dome: '#f49c94', skin: '#e044a0', curl: '#f47cb0', eye: '#b86c34', finger: '#4c80d8', lug: '#5c8cdc', tooth: '#e4e0e4' } },
    { name: 'Kintsugi', finish: { body: '#3c4254', dome: flaked('#e8a828', '#f8dc7c', 0.4), skin: '#f0e8cc', curl: '#5c6478', eye: '#8c5c30', finger: '#3c4458', lug: '#f0b02c', tooth: metal('#e0ac34') } },
    { name: 'Terror', finish: { body: '#7c3cc4', dome: flaked('#3c5c44', '#5cd458', 0.35), skin: '#8c5cc0', curl: marble('#8c7cb4', '#8ccc94'), eye: '#c8c43c', finger: '#4c4260', lug: '#8444cc', tooth: '#4cc850' } },
    { name: 'Lava', finish: { body: '#2a262a', dome: '#e83038', skin: '#2e2a2e', curl: '#5a545c', eye: '#d83028', finger: '#e8dcd4', lug: '#d8382e', tooth: '#c83434' } },
  ],
  // --- Artkey: Hipo
  k89555dee: [
    { name: 'Bubblegum', finish: { body: '#f4c49c', helmet: '#dc305c', trim: '#a81c3c', ear: '#dc305c', inner: '#ecdc84', nostril: '#f08444', hole: '#f0a45c', lip: '#f4c49c', foot: '#f4ccac' } },
    { name: 'Cycler', finish: { body: '#f4b888', helmet: '#4c3878', trim: '#38c8bc', ear: '#4c3878', inner: '#e04848', nostril: '#f4d8d0', lip: '#24bcb0', foot: '#f0e4d8' } },
    { name: 'Hi-Hulk', finish: { body: '#4ca830', helmet: '#444848', trim: '#2c2e2e', ear: '#444848', inner: '#4cb43c', nostril: '#4cb034', lip: '#8c5cac', foot: '#4ca830' } },
    { name: 'Decora', finish: { body: '#f0909c', helmet: '#9070c0', trim: '#e8942c', ear: '#9070c0', inner: '#1c848c', nostril: '#1c7c84', lip: '#f0909c', foot: '#1c7c88' } },
    { name: 'Piranha', art: 'hiposhroom', finish: { body: '#f0b890', helmet: '#d82c34', trim: '#f0e8dc', ear: '#f0ece4', nostril: '#f0a078', lip: '#5ca838', foot: '#c4cc4c' } },
  ],
  // --- Artkey: Skeleton
  k95b2ef47: [
    { name: 'Nebula', finish: { body: '#30348c', visor: '#26222e', slot: '#8c54b4', trim: '#2ca48c', side: '#26222e', edge: '#8c4cac', guard: '#26222e', keel: '#2ca48c', skull: '#5c489c', eye: '#8c3c94', pupil: '#f4f0f4', tooth: '#f0ecec' } },
    { name: 'Dawn SE', finish: { body: metal('#5c4a30'), visor: metal('#8c7440'), slot: '#4c3c24', trim: metal('#7c6638'), side: metal('#7c6638'), edge: metal('#c4a460'), skull: '#eef2f2', eye: '#3a3c40', pupil: '#f4f2ee' } },
    { name: 'Carboneum', finish: { body: '#2c4440', visor: '#2f4a46', slot: '#22342f', trim: '#e8a84c', side: '#e8a84c', guard: '#2f4844', skull: '#f0642c', eye: '#f8ece0', tooth: '#f07c40' } },
    { name: 'Oasis', finish: { body: '#ecd088', visor: '#9cdcd0', slot: '#6cb4a8', trim: '#4c2028', side: '#ecd088', edge: '#ecd088', guard: '#4c1c24', skull: '#f0e4cc', eye: '#ecdcc0', pupil: '#2c1c1c', tooth: '#8cd8c8' } },
    { name: 'Livingdead', finish: { body: '#4c2c84', visor: '#4c2c88', slot: '#2f1c5c', trim: '#6c3ca4', side: '#5c3490', guard: '#a83c84', skull: '#5cd49c', eye: '#e84c8c', pupil: '#f4f0ec' } },
  ],
  // --- Artkey: Devourer
  kcb6b3925: [
    { name: 'Sumi', art: 'devourersumi', finish: { body: '#d8242c', head: '#e8e8ec', crown: '#d8242c', strap: '#4c4c58', rim: '#4c4e58', lens: '#e0282c', pupil: '#1c1a20', gem: '#a4acc0', lip: '#d8242c', tooth: '#f4f0ec', hand: '#3c3a44' } },
    { name: 'Deku', finish: { body: '#1c9c98', head: '#e8e0d4', crown: '#28282c', strap: '#3a3438', rim: '#c02434', lens: '#f0ece0', pupil: '#1c1a1e', gem: '#e87c84', lip: '#1c9c98', tooth: '#f4eedc', hand: '#c42434' } },
    { name: 'Matrix', finish: { body: '#1c74b8', head: '#2c84c4', crown: '#e8e0c8', strap: '#2450a0', rim: '#2c9cdc', lens: '#e8d48c', pupil: '#1c5ca8', gem: '#4cb4e8', lip: '#2c80c0', tooth: '#e8cc84', hand: '#3c94cc' } },
    { name: 'Black Lotus', finish: { body: '#8c3490', head: '#7c2c80', crown: '#f0e4ec', strap: '#3a2c38', rim: '#3a2c38', lens: '#f4d8ec', pupil: '#d858b4', gem: '#c454b0', lip: '#b43ca8', tooth: '#f0e4e8', hand: '#b4a8c0' } },
    { name: 'Goblin', finish: { body: '#4c8c2c', head: '#5c9c34', crown: '#c87c70', strap: '#a4a08c', rim: '#4a4846', lens: '#f2f0ea', pupil: '#1b181c', gem: '#d83c2c', lip: '#4c882c', tooth: '#e8cc94', hand: '#5c9c34' } },
  ],
  // --- Artkey: Mumkey
  kf50af255: [
    { name: 'Yellow & Brown', finish: { body: { c: ['#8c5418', '#f0c418', '#f0c418'], mix: 'fade', axis: 'z' }, skull: '#f0c81c', band: '#f0c81c', eye: '#a49c88' } },
    { name: 'Red & White Swirl', finish: { body: '#c81c30', skull: marble('#e84c60', '#f8e0e0', '#d02840'), band: '#cc2034', eye: '#f0d4d4' } },
    { name: 'Green & White', finish: { body: '#24805c', skull: '#ece8dc', band: '#24845e', eye: '#1c5c44' } },
    { name: 'Bone & Black', finish: { body: '#2a2a30', skull: '#e8c070', band: '#2a2a30', eye: '#28262a', tooth: '#ecc87c' } },
    { name: 'TM Mumkey', finish: { body: marble('#6c2ca8', '#6c2ca8', '#8cc83c'), skull: '#7c38b8', band: '#7430b0', eye: '#8cc840' } },
  ],
  // --- Artkey: Euphik
  ke6607f67: [
    { name: 'Troubled Minds', finish: { body: '#48a834', lip: '#8444a8', eye: '#e8302c', tusk: '#e8dc34', mouth: '#2c1c34' } },
    { name: 'Rainbow', finish: { body: '#ece8dc', lip: { c: ['#3458a8', '#2c9c5c', '#e8c43c', '#e0402c'], mix: 'fade', axis: 'x' }, eye: '#e84c24', pupil: '#ecc43c', tusk: '#3c5464' } },
    { name: 'Golden', finish: { body: metal('#a87838'), lip: '#c89458', eye: '#a83c24', tusk: '#d8b478' } },
    { name: 'Blue', finish: { body: '#4c94c4', lip: { c: ['#4c8cbc', '#4c8cbc', '#d8784c'], mix: 'fade', axis: 'z' }, eye: '#ece6dc', tusk: '#f0e8dc', wart: '#d8784c' } },
    { name: 'Purple-Rainbow', finish: { body: '#e4e4f4', lip: '#6c34c0', eye: '#4c2c84', pupil: '#241a3c', tusk: '#f4f2f4', wart: '#6c34c0', mouth: '#38206c' } },
  ],
  // --- Hunger Work Studio: Revthulhu
  kc6b4398e: [
    { name: 'Old Flame (Hex-Girlfriend)', finish: { body: '#3f6a1c', skull: '#a4a8ac', eye: '#f0801c', arm: '#4c9c24', cup: '#7cb498' } },
    { name: 'Naughtyless Monster', finish: { body: '#1c4c8c', skull: '#20549c', eye: '#2ce0dc', arm: '#f4bc1c', cup: '#1c3c6c' } },
    { name: 'Singles Night: Cold Cast Copper', finish: { body: metal('#a86448') } },
    { name: 'Singles Night: TU2 Nautilus', finish: { body: '#12c0cc' } },
    { name: 'Singles Night: A Violet', finish: { body: '#6448bc' } },
  ],

  // --- Simulacra Caps: Bonerider
  k88e5421a: [
    { name: 'Goblin', finish: { body: '#6c1c50', strap: '#6c1c50', helmet: '#7c2058', goggle: '#2cb42c', skull: '#34c02c', eye: '#d8583c' } },
    { name: 'Yeti', finish: { body: '#eceef0', strap: '#e6eaec', helmet: '#28a4b0', skull: '#2cacb8', eye: '#c8343c' } },
    { name: 'Watermelon', finish: { body: '#28a03c', strap: '#b4d484', helmet: '#e43c2c', skull: '#e8402c' } },
    { name: 'Charcoal', finish: { body: '#5c5a62', helmet: '#5c5a62', skull: '#66646c', eye: '#e02c24' } },
    { name: 'Sunset', finish: { body: '#fc9c84', strap: '#fc6c98', helmet: '#a42c94', skull: '#a42c90', eye: '#f0b41c' } },
  ],
  // --- Bro Caps: Reaper Classic
  k3e36ff9: [
    { name: 'Timescape Blue', finish: { body: flaked('#1c2038', '#5c7cd8', 0.25), skull: '#ece6da' } },
    { name: 'Purple People Eater', finish: { body: '#3c2c84', rim: '#f0eeea', hollow: '#4834a0', skull: '#f0eeea' } },
    { name: 'Obsidian', finish: { body: '#222124', skull: metal('#d41c3c') } },
    { name: 'Iron Man', finish: { body: '#dc1c40', skull: metal('#a89468') } },
    { name: 'OG', finish: { body: '#38246c', skull: '#c8ec1c' } },
  ],
  // --- KeyForge: Mulder v2
  k8718e947: [
    { name: 'Zodiac', finish: { body: marble('#1c8ca4', '#e08424', '#2c6c9c') } },
    { name: 'Candy Striper', finish: { body: marble('#cc1434', '#d8183c', '#b8102c', '#f0c4cc') } },
    { name: 'Psyilocybin', finish: { body: marble('#3c2c94', '#9c8cd4', '#5438a8') } },
    { name: 'THC', finish: { body: fade('z', '#4c4cb0', '#a44ca4', '#ec5c94') } },
    { name: 'Procycon', finish: { body: flaked('#64506c', '#b884b4', 0.14), socket: '#241c28' } },
  ],
  // --- Simulacra Caps: Pompaskull v2
  k8bdd8ba3: [
    { name: 'Joker', finish: { body: '#e8e4ee', hair: '#3cb43c', eye: '#7c1c5c', mouth: '#d42430' } },
    { name: 'Skeletor', finish: { body: '#742c84', hair: '#4c94b4', eye: '#8cc42c', mouth: '#64a4c4' } },
    { name: 'Jack', finish: { body: '#d8541c', hair: '#3c3438', eye: '#2c9cd4', mouth: '#3c3034' } },
    { name: 'Frostbite', finish: { body: '#4ca4cc', eye: '#d42c24' } },
    { name: 'Sunstone - Yellow eyes', finish: { body: '#842444', eye: '#ecc81c' } },
  ],
  // --- Lividity: Moses
  k557cde4b: [
    { name: 'Rite', finish: { body: '#4c4e58', skull: metal('#c89c2c') } },
    { name: 'Reptar', finish: { body: '#7c50c4', strand: '#8458c8', skull: '#f49c28', tooth: '#dc3428', mark: '#38d070' } },
    { name: 'Dexter', finish: { body: '#2070c0', strand: '#5cd890', skull: '#64e488', tooth: '#ec7c28', mark: '#5c3c98' } },
    { name: 'Eddy', finish: { body: '#d8c418', skull: '#40ace0', tooth: '#4c30a0', mark: '#dc3820' } },
    { name: 'Djent', finish: { body: '#5830ac', strand: '#eceaf0', skull: '#2c2a30', tooth: '#d42c6c' } },
  ],
  // --- Lividity: Viscera
  k9ac3cf13: [
    { name: 'Viscera', finish: { body: '#8c9294', gut: '#147c7c' } },
    { name: 'Cavity Filling', finish: { body: '#e8c43c', rib: '#f4f0e8', gut: '#dc3028' } },
    { name: 'Trick or Treat?', finish: { body: '#e028c0', rib: '#34d844', gut: '#e02cb4' } },
    { name: 'Sacrifice', finish: { body: '#ec8c8c', gut: '#2c2a2e' } },
    { name: 'Karma Chameleon', finish: { body: '#40e034', gut: '#e0d0dc' } },
  ],
  // --- Maison of the West: The Longest Hug
  kb775666f: [
    { name: 'Miami Skull (Pink)', art: 'hugmiami', finish: { body: '#f0eef0', hand: '#98a4a4' } },
    { name: 'Vintage Sony VHS', finish: { body: '#dcd8d0', hand: '#c02454', far: fade('x', '#d8301c', '#f4a41c') } },
    { name: 'Gingerbread Hug', art: 'huggingerbread', finish: { body: '#ac6c44', hand: '#f4f2f4' } },
    { name: 'Porcelaine', art: 'hugporcelain', finish: { body: '#f2f1f3' } },
    { name: 'Cold Cast Brass (Fulfillment)', finish: { body: metal('#a89a5c') } },
  ],
  // --- Archetype: Sýn (Reaper)
  kf9bbfb7a: [
    { name: 'Azrael', finish: { body: '#2c2c30', skull: '#e8dfcc', eye: '#74747c' } },
    { name: 'Scavanger', finish: { body: '#5c342c', skull: '#34363c', eye: '#f08424' } },
    { name: 'Victor', finish: { body: '#5c8434', skull: metal('#8c8c94'), eye: '#1c1b20' } },
    { name: 'Maelstrom', finish: { body: flaked('#54689c', '#d8a040', 0.12), skull: metal('#b08c38'), eye: '#2cb0b4' } },
    { name: 'Hydra', finish: { body: flaked('#4c3434', '#a86c5c', 0.35), skull: '#cc2c24', eye: '#1c1b20' } },
  ],
  // --- KBK-KWK: Death Lives FC
  kdb6d356f: [
    { name: 'Nightmare', finish: { body: metal('#705c50'), face: metal('#7c98a4'), eye: '#a81c74' } },
    { name: 'Lucky Charm', finish: { body: clear('#a8d034', 0.3), face: metal('#a87848'), eye: '#4c8c1c' } },
    { name: 'Disco Melon', finish: { body: '#28262a', face: '#e84c68', eye: metal('#8c9094') } },
    { name: 'Concentrated Orange', finish: { body: '#fc6428' } },
    { name: 'Kissed Taffy', finish: { body: '#e8c4a0', face: metal('#a878cc') } },
  ],
  // --- Navacaps: Dethmask
  kf47f4f81: [
    { name: 'Funeral Mast', finish: { body: '#242228', mask: '#efe8e0', horn: '#2c2a30', eye: '#5c5c54' } },
    { name: 'Teal Hymnal', finish: { body: '#2090c0', mask: '#e2e8bc', horn: '#2c9ccc', eye: '#2450b4' } },
    { name: 'High On Ganja', finish: { body: '#1c7430', eye: '#ec5088' } },
    { name: 'Thyrsif', finish: { body: '#7c80d4', horn: '#38345c', eye: '#b42c30' } },
    { name: 'Miami', finish: { body: '#20707c', mask: '#ec4c80', eye: '#d4921c' } },
  ],

  // --- ProjectKey: Soul Eater
  k4c07909f: [
    { name: 'Minimal', finish: { body: '#2c2a2e', skull: '#f0eeec', eye: '#8c8a8c', crest: '#f4f2f0', horn: '#f6f4f0', tab: '#f0eeec' } },
    { name: 'Divider', finish: { body: '#2a3038', skull: '#eceaea', eye: '#8a8c92', crest: '#f0641c', emblem: '#2c5c74', horn: '#f0eeea' } },
    { name: 'EVA01', finish: { body: '#7462d0', skull: '#c4c2cc', eye: '#8c8a98', crest: '#64d434', emblem: '#8c8aa0', horn: '#f49a1c' } },
    { name: 'MYMK 2022', finish: { body: '#e8b41c', skull: '#f0ece4', eye: '#8c7c50', crest: '#2c3440', emblem: '#5c6470', horn: '#f0ece4' } },
    { name: 'Hell Envoy', finish: { body: '#28262a', skull: '#eeecea', eye: '#848286', crest: '#dc2c2c', emblem: '#2c5468', horn: '#f0eeea' } },
  ],

  // --- SM caps: SM X Bro Caps: Bang Pilot
  k14d5669a: [
    { name: 'OG', finish: { body: '#24262c', gum: '#f0a0c0', tooth: '#e4e6e4', hair: '#8c5c40', skull: '#f0e4cc', eye: '#e01c20', lens: '#e81c1c', badge: '#f0f0ee', pad: '#b07850', bolt: '#f0a0c0' } },
    { name: 'The Mask', finish: { body: '#f87024', gum: '#f0e8dc', tooth: '#302e34', hair: '#f0d01c', skull: '#1c8c40', grin: '#f0ece0', eye: '#5c4030', lens: '#2c9c3c', badge: '#48a43c', bolt: '#2ca048' } },
    { name: 'Coco', finish: { body: '#84bce8', gum: '#e88c9c', tooth: '#f0f0f0', hair: '#3444c4', skull: '#7cacec', eye: '#1c2050', lens: '#2c2c74', pad: '#2c3890', bolt: '#e8d020', tongue: '#2c3890' } },
    { name: 'Tuzi', finish: { body: '#8460dc', gum: '#74203c', tooth: '#f0eeee', hair: '#b4b2b8', skull: '#6c2444', grin: '#f0eeee', lens: '#54182c', pad: '#54182c', bolt: '#a484e8', tongue: '#e890a8' } },
    { name: 'Analog Dreams', finish: { body: '#e88cd4', gum: '#e8e4c0', tooth: '#f2f0ea', hair: '#e4c84c', skull: '#5cc8c8', grin: '#f0ecdc', eye: '#40186c', lens: '#1c98b0', badge: '#e8d05c', pad: '#e8d05c', bolt: '#8c1ca0' } },
  ],

  // --- Crystal Pieces: Skeleton Drageris
  k483227cb: [
    { name: 'Baxeris', finish: { body: '#4c3c5c', bone: marble('#ece6da', '#f4f0ea', '#d8ccb8'), muzzle: '#e8d09c', belly: '#e8cc94', guts: '#94442c', iris: '#d42020', socket: '#2c2024', glow: '#f4401c', horn: '#ece4d4', spike: '#a02c30', hair: '#7c50b4', claw: '#f0ece2', mouth: '#5c3038' } },
    { name: 'Beast Dragant', finish: { body: '#e0a880', bone: '#e6eaec', belly: '#e4ac88', guts: '#7c3024', eye: '#f0d44c', socket: '#24262a', horn: '#f0c820', spike: '#e8dcc0', hair: '#7c5038', claw: '#f4f0ea', mouth: '#d8282c', limb: '#e8c4a8', wing: '#eceff0' } },
    { name: 'Jegeris', finish: { body: '#ece8ec', bone: '#6c50b8', muzzle: '#f0ecee', belly: '#f0d820', guts: '#24484c', eye: '#2cb4a4', socket: '#201c24', glow: '#e83420', horn: '#e85028', hair: '#2ccc78', claw: '#2c2a30', mouth: '#e03c20', tooth: '#f2efe8', limb: '#5cd42c', wing: '#b48cdc' } },
    { name: 'Attack Dragant', finish: { body: '#ecbc8c', bone: '#ece8e4', belly: '#e8b080', guts: '#a43028', eye: '#f0ece4', iris: '#289c54', glow: '#8cc83c', socket: '#28201e', horn: '#ece4d8', hair: '#3c4450', claw: '#f0ebe0', mouth: '#7c1c1c', limb: '#ec9c88', wing: '#e0584c' } },
    { name: 'Skegrinch', finish: { body: '#2c9c3c', bone: '#1c6464', muzzle: '#d0dc6c', belly: '#dc2c28', guts: '#6c3c28', eye: '#f0a820', iris: '#c82420', glow: '#e83c2c', horn: '#ec4c3c', spike: '#f0ece6', hair: '#28402c', claw: '#58d0dc', mouth: '#9c4c30', limb: '#1c7474' } },
  ],

  // --- Crystal Pieces: Phelix
  k3bd5f552: [
    { name: 'Christmas ELF', finish: { body: '#1c8c44', cheek: '#f4dcc8', brow: '#744430', eye: '#f0c41c', beak: '#f4c41c', flame: '#f4c820', band: '#e02c24', tip: '#f4c81c', foot: '#e02c24', claw: '#f0ece4', belly: '#d02824', bib: '#64cc50' } },
    { name: 'Trunkix', finish: { body: '#7050c0', cheek: '#e4dcd0', brow: '#e4b41c', iris: '#1c6c50', beak: '#b4683c', flame: '#ecbc20', tip: '#a894dc', foot: '#a0663c', claw: '#34262a', belly: '#34303a', bib: '#e4b828' } },
    { name: 'Kannabisu', finish: { body: '#6cdc8c', cheek: '#7ce498', brow: '#28262a', eye: '#e8301c', iris: '#ecb41c', beak: '#c82428', flame: '#9ce41c', band: '#48b424', tip: '#f0742c', wing: '#a47cdc', foot: '#6cdc8c', claw: '#f0ece4', bib: { c: '#e4e8ea', clear: 0.3 } } },
    { name: 'Sakura', finish: { body: '#f090a8', cheek: '#f4e8e8', mask: '#ec6c84', brow: '#e0b448', iris: '#2c9c48', beak: '#e4485c', flame: { c: '#d4285c', clear: 0.3 }, foot: '#8ccc3c', claw: '#e4406c', belly: '#e85c74', bib: { c: '#ec94dc', clear: 0.2 } } },
    { name: 'Akai-Gesshoku', finish: { body: '#a42820', cheek: '#f0ece8', brow: '#f0ece8', eye: '#f0ece8', iris: '#741c1c', beak: '#2a2628', flame: '#4c2c2c', band: '#2c2628', foot: '#8c2420', claw: '#f0ece6', belly: '#2a2628', bib: '#d8302c' } },
  ],

  // --- Crystal Pieces: Kirineris
  k2595e091: [
    { name: 'Fox Devil', art: 'kirineriseyes', finish: { body: '#f0eef0', mane: '#a4a6ae', ear: '#d4d0d4', eye: '#f46c20', iris: '#b41c1c', rim: '#28201f', nose: '#6c3c9c', mouth: '#241e20', crest: '#f4f2f2', horn: '#8c94a4', cuff: '#dc2824', claw: '#54183c' } },
    { name: 'Chewkiri', finish: { body: '#b06c1c', mane: '#54443c', streak: '#7c5c40', ear: '#94581c', eye: '#5c2820', iris: '#1c1618', rim: '#2c201c', nose: '#2c2422', crest: '#94602c', horn: '#34282a', chest: '#c08038', cuff: '#3c302c', claw: '#f0e8d8' } },
    { name: 'Brolyrin', finish: { body: '#e0a878', coat: '#a83424', muzzle: '#ecc09c', mane: '#5c9c54', streak: '#dcecd4', nose: '#6c9c34', mouth: '#3c2420', iris: '#f4f2f0', crest: '#9cd07c', horn: '#388c30', chest: '#e0b030', cuff: '#94c44c', claw: '#c82820' } },
    { name: 'Sanjirin (Black suit)', finish: { body: '#ecbc94', coat: '#34343f', muzzle: '#f4ccac', mane: '#f0d41c', streak: '#f4eeb0', ear: '#b4643c', rim: '#3c2c28', nose: '#34343c', crest: '#f4dc28', horn: '#a49c28', chest: '#3c78a8', cuff: '#e84c20', paw: '#34343e', claw: '#5c606c' } },
    { name: 'Raikirin', finish: { body: '#f2f0f2', coat: '#e8d43c', mane: '#7048c0', ear: '#28262a', iris: '#c82c1c', rim: '#e0c020', nose: '#48a0c8', mouth: '#2c2428', crest: '#28262c', horn: '#ecd81c', chest: '#742474', cuff: '#2c2a30', paw: '#ecdc3c', claw: '#f0ece4' } },
  ],

  // --- MelonKeys: Hayabusa
  kc58bb9e0: [
    { name: 'Olivia', finish: { body: '#38363a', crown: '#403e44', feather: '#605e62', plume: '#ecb8a8', pipe: '#6c6a6e', gem: '#ecb4a4', beak: '#6a686c', eye: '#eceaea', lash: '#e4e2e0', braid: '#46434c', collar: '#e8b4a4', bolt: '#e0dedc' } },
    { name: 'Indigo', finish: { body: '#284c84', feather: '#3460a4', plume: '#e4c450', vee: '#2c5494', pipe: '#305ca0', gem: '#2c549c', shield: '#f0eeea', beak: '#ecd074', eye: '#e4e6e8', lash: '#e4c858', braid: '#3460a4', collar: '#305a9c', bolt: '#dce4ec' } },
    { name: 'Ranger', finish: { body: '#2c2c34', feather: '#f0c81c', plume: '#f0cc28', vee: '#28262c', pipe: '#2c6cb8', gem: '#28262c', shield: '#f0ead8', beak: '#ece0bc', lid: '#3468b0', eye: '#f0ece0', lash: '#ece6d4', bolt: '#3070bc' } },
    { name: 'Carbobusa', finish: { body: '#30343c', feather: '#ec6c24', vee: '#2c2c32', plume: '#2f3138', pipe: '#ec7024', gem: '#7c828c', beak: '#dcece8', lid: '#dce8e6', eye: '#e4eeee', lash: '#4c545e', collar: '#5c646e', bolt: '#dcecea' } },
    { name: 'Scarlet', finish: { body: '#4c2430', crown: '#b42040', feather: '#d42448', vee: '#28303c', plume: '#e02c50', pipe: '#2c343e', ring: '#d8284c', gem: '#262e3a', shield: '#f4c840', beak: '#f4c844', eye: '#f4cc50', lash: '#f0c448', bolt: '#30363e' } },
  ],

  // --- Archetype: Oni
  k4a53c100: [
    { name: 'Kambei', finish: { body: '#4c8ca0', rim: metal('#c49c50'), horn: '#28282e', nose: '#7c868c', eye: '#24343c', tusk: '#f0eeea', mouth: '#28505c' } },
    { name: 'Kikuchiyo', finish: { body: '#a8a8b4', rim: metal('#c8a050'), horn: '#28282e', nose: '#74747e', eye: '#3c3c44', tusk: '#f2f0ec', mouth: '#5c5c68' } },
    { name: 'Blood Born', finish: { body: '#dc2820', horn: '#e4302c', eye: '#5c1410', third: '#8c1a16', tusk: '#cc241c', mouth: '#5c1410' } },
    { name: 'Horizon', finish: { body: '#24606c', face: '#eca898', rim: '#e09c8c', horn: '#2a282e', eye: '#5c7468', third: '#8c9cb4', tusk: '#ece8ec', mouth: '#5c3438' } },
    { name: 'Keeper', finish: { body: '#6c5c50', horn: '#64dccc', eye: '#5c9c98', third: '#483c34', tusk: '#64d8c8', mouth: '#342c28' } },
  ],

  // --- TXD: Care Bare
  k618a8590: [
    { name: 'Electro Mouse', art: 'carebarecheeks', finish: { body: '#f4b43c', inner: '#f0ac38', ear: '#232024', nose: '#201e22' } },
    { name: 'Golden God', finish: { body: metal('#b09c48'), eye: '#a09432', hollow: '#b8ac3c' } },
    { name: 'Cepheid', finish: { body: '#38446c', bear: '#84a4c4', ear: '#404c78', nose: '#d42024', eye: '#24242c' } },
    { name: 'Wistar', finish: { body: '#f0f0ee', nose: '#f49c94', eye: '#f01c24' } },
    { name: 'Watermelon', finish: { body: '#1c7c44', bear: '#f03c28', nose: '#1e1c20' } },
  ],

  // --- KrakenKap: Threadward
  kb5aec131: [
    { name: 'White', finish: { body: '#242328', thread: '#f0f0f0' } },
    { name: 'Laser', finish: { body: '#2c2878', thread: '#50d4bc', eye: '#2cacec', socket: '#ec5468' } },
    { name: 'GentleWard', finish: { body: '#f2f0ee', thread: '#262428', eye: '#1c1b1e' } },
    { name: 'Carbon wave', finish: { body: '#2a292e', thread: '#f4742c', socket: '#e8682c' } },
    { name: 'Rorschach Blind eye', finish: { body: '#f0e4bc', thread: '#34343a', eye: '#44444a', socket: '#34343a' } },
  ],

  // --- trmk: Ominous Pinhead
  kec243f7f: [
    { name: 'Weathered Ivory', finish: { body: '#d0ccb8', eye: '#f49c1c', mouth: '#a89c8c', pin: '#2c2624', drip: '#4c3c30' } },
    { name: 'Weathered Tangerine', finish: { body: '#cc6424', eye: '#ec1c30', slot: '#741c18', mouth: '#a05424', pin: '#2c2220' } },
    { name: 'Weathered Chicago', finish: { body: '#84c4c4', eye: '#f01c3c', mouth: '#7ca09c', pin: '#2c2826', drip: '#38302c' } },
    { name: 'Weathered Mustard', finish: { body: '#d49c38', eye: '#28b06c', mouth: '#a87c34', pin: '#30241c' } },
    { name: 'Weathered Denim', finish: { body: '#3c68a8', eye: '#f068c8', slot: '#8c2c5c', mouth: '#34507c', pin: '#2c2628' } },
  ],

  // --- Just Another Keymaker: Rose
  k65fbab18: [
    { name: 'Vibrant Red', finish: { body: '#d8142c' } },
    { name: 'Dandelion', finish: { body: '#f2cc1c' } },
    { name: 'Carnation', finish: { body: '#f4a4b6' } },
    { name: 'Ocean Wave', finish: { body: { c: ['#faf6cc', '#faf6cc', '#1c4cb4'], mix: 'fade', axis: 'z' }, bloom: '#1c4cb4' } },
    { name: 'Purple Victorian', finish: { body: marble('#8878d4', '#7060c0', '#5a4a9c') } },
  ],
  // --- Just Another Keymaker: Peony
  kb677533: [
    { name: 'Light Purple', finish: { body: '#a48cc8' } },
    { name: 'Mint', finish: { body: '#a8d8c0' } },
    { name: 'Passion', finish: { body: '#c01430' } },
    { name: 'Autumnal', finish: { body: '#d09c30' } },
    { name: '70’s', finish: { body: '#e8502c', heart: '#78c8a4', foot: '#6cd0b4' } },
  ],
  // --- Nightcaps: Tomatie
  ka8dc0e79: [
    { name: 'T.O.M.A.T.O.', finish: { body: '#d8182c', leaf: '#1c6c48' } },
    { name: 'Sun Sugar', finish: { body: '#f8a814', leaf: '#1c6c48' } },
    { name: 'Wyrmfruit', art: 'tomatiewyrm', finish: { body: '#ece8e0', leaf: '#1c6c48' } },
    { name: 'Nightshade', finish: { body: metal('#8c9098'), leaf: '#2468ac' } },
    { name: 'Blaze', art: 'tomatieblaze', finish: { body: '#f0a02c', leaf: '#4c6840' } },
  ],
  // --- Just Another Keymaker: Rose v2
  k317ac19: [
    { name: 'Glimmer Kiss', finish: { body: flaked('#f0607c', '#ffd0d8', 0.12) } },
    { name: 'Royal Pine', finish: { body: '#1c7c54', bloom: '#68b838' } },
    { name: 'Blood Orange Radiance', finish: { body: '#f0401c', heart: flaked('#f47848', '#fff0d8', 0.3) } },
    { name: 'Starry Night', finish: { body: flaked('#1c5ca4', '#e0ecf8', 0.08) } },
    { name: 'Lager', finish: { body: clear('#e0980c', 0.45), bloom: '#f4e8d4' } },
  ],
  // --- CozCaps: Volkeyno v2
  k5aec2503: [
    { name: 'Green Frost', finish: { body: '#2c8040', snow: flaked('#94b884', '#e8e0a0', 0.15), line: '#1c5c34', crater: '#4f9a68' } },
    { name: 'Sweet Dream', finish: { body: marble('#7c4ca8', '#f0a868', '#e8d0c8', '#5c3c98') } },
    { name: 'Deep Blue Nothing', finish: { body: marble('#3c2c94', '#2c2480', '#4c389c'), snow: '#1c5cd0' } },
    { name: 'Acrophobia', finish: { body: '#b4ccdc' } },
    { name: 'League Toxicity', finish: { body: marble('#5c7c44', '#2c9c54', '#8c6c44'), snow: flaked('#1ca854', '#b4f0b0', 0.12) } },
  ],
  // --- Jelly Cap: Jelly Kun!
  k383c83b0: [
    { name: '1. O.G', finish: { body: '#fce0dc', icing: '#f88c94', leaf: '#4cd484', face: matte('#a82038') } },
    { name: '2. Choco', finish: { body: '#ecd8ac', icing: '#7c4830', leaf: '#5c5458', face: matte('#2c1810') } },
    { name: '6. Banana', finish: { body: '#f8f4ec', icing: '#fcc81c', leaf: '#8c7450', face: matte('#a85c10') } },
    { name: '12. Blueberry', finish: { body: '#f4f4f8', icing: '#9488f0', leaf: '#6c60d4', face: matte('#38288c') } },
    { name: '5. Strawberry', art: 'jellyseeds', finish: { body: '#f8ecec', icing: '#ec4848', leaf: '#1cb464', face: matte('#6c101c') } },
  ],
  // --- BoomSnap Caps: Sneakey
  k90ba1eff: [
    { name: 'Mk LXXXVIII', finish: { body: flaked('#a01c24', '#e06058', 0.15), toe: metal('#c49c50'), collar: '#d4b468' } },
    { name: 'Naughty Bits 02', finish: { body: '#1c3c9c', collar: '#e8e41c', logo: '#4cc4dc' } },
    { name: 'Chi 04', finish: { body: '#7c2450', guard: BLACK, lace: BLACK, toe: WHITE, collar: WHITE } },
    { name: 'Carbon Neutral', finish: { body: '#8c8880', collar: '#e8dcc4', logo: '#e86c1c' } },
    { name: 'Sneakey Protato', finish: { body: '#5c24b0', toe: flaked('#3c8c88', '#9cd8c8', 0.2), collar: '#3c9c90' } },
  ],
  // --- Lo-Ki Caps: Bag
  kfe756c05: [
    { name: 'Clay Master', finish: { body: '#8c6c58', rope: '#a08068' } },
    { name: 'Vice', finish: { body: '#24b0ac', rope: '#f050a0' } },
    { name: 'Launch', art: 'bagstars', finish: { body: clear('#ccd840', 0.3), rope: '#2474e0' } },
    { name: 'Six Demon', finish: { body: flaked('#28242c', '#c86440', 0.05), rope: '#701c24' } },
    { name: 'Sunshine in a Bag', finish: { body: { c: ['#fcdc20', '#f8a01c'], mix: 'fade', axis: 'z' }, mouth: '#fc7c14', rope: '#d42018' } },
  ],
  // --- CozCaps: Idlekey 2
  kd089aaa8: [
    { name: 'Royal Flow', finish: { body: '#4c343c', hand: '#ece8e4', half: '#7040b0', right: '#7040b0', ring: metal('#c49860') } },
    { name: 'Sky High', finish: { body: flaked('#3c5cb8', '#8cc4f0', 0.06), hand: '#e8d824', right: '#68d0dc', ring: '#6c348c' } },
    { name: 'Cozmic Night', finish: { body: '#34323c', hand: flaked('#5c50a8', '#c8c0f0', 0.12), ring: '#e8a878' } },
    { name: 'Chemically Enhanced', finish: { body: clear('#24e83c', 0.35), hand: '#34363a', right: '#dcdcd0', half: { c: ['#a4a89c', '#34363a', '#34363a'], mix: 'fade', axis: 'z' }, ring: '#34a0a4' } },
    { name: 'R5D', finish: { body: '#2c2a30', hand: '#34b8c4', right: '#ecebe8', ring: '#2c2a30' } },
  ],
  // --- CozCaps: Idlekey
  kba198049: [
    { name: 'Copper Clamp', finish: { body: '#a85c3c', ring: '#54543c' } },
    { name: 'Zested', finish: { body: '#3c94d4', ring: '#f06428' } },
    { name: 'Lemon Latch', finish: { body: '#ecdc24', ring: '#34348c' } },
    { name: 'Charred Zinc', finish: { body: flaked('#4c4a4c', '#a8a4a0', 0.08), ring: '#6cf480' } },
    { name: 'Black Plague', finish: { body: '#e4dcdc', hand: '#2c2a2e', ring: '#f0eeea' } },
  ],

  // --- MelonKeys: Tamago
  ka2495ba5: [
    { name: 'OG', art: 'tamagoog', finish: { body: '#f4ead8', ear: '#e8a040', mask: '#f0ac2c', face: '#f6ecdc', eye: '#2a2020', nose: '#e88430', pad: '#e88c50' } },
    { name: 'Stella', art: 'tamagomoon', finish: { body: '#f2eef4', ear: '#e87c98', mask: '#e03c64', clip: '#e09820', face: '#f8f4f8', eye: '#2c84d8', nose: '#ec8ca4', pad: '#e07090' } },
    { name: 'Tom', art: 'tamagotom', finish: { body: '#48484e', mask: '#7c9cd0', clip: '#28262a', face: '#e8d8d0', eye: '#c0dc50', nose: '#f08c80', paw: '#f0d8cc', pad: '#ec7c68' } },
    { name: 'Soju', finish: { body: '#149868', ear: '#90d030', mask: '#8cd02c', face: '#f0e0d8', eye: '#f0648c', nose: '#8c3c2c', paw: '#f2e2da', pad: '#ec6858' } },
    { name: 'Chaos Nir', art: 'tamagoswirl', finish: { body: '#ee8488', ear: '#f8e0dc', mask: '#a0a4d0', face: '#f4d4d4', eye: '#5c1c30', nose: '#7c2c40', pad: '#f8e4e0' } },
  ],
  // --- ALMONDcaps: TakoGato
  kba3fdb1a: [
    { name: 'OG', finish: { body: '#cdbfa8', arm: '#ded2be', pearl: '#0c78a8', ear: '#7a5238', ring: '#8a6248', beard: '#18a052' } },
    { name: 'OG MIDNIGHT', finish: { body: '#7ca4cc', arm: '#94bce0', pearl: '#5038a0', ear: '#28407c', ring: '#34508c', beard: '#a48cec' } },
    { name: 'DarthTako', art: 'takomaul', finish: { body: '#dc2c14', arm: '#ea3416', pearl: '#b89c88', ear: '#2a2628', ring: '#2a2628', pupil: '#f0dc20', beard: '#2c2a2c' } },
    { name: 'Stepping Razor', finish: { body: '#4c6078', pearl: '#f4e010', side: { c: ['#109050', '#d01424'], mix: 'split' }, eye: '#d84068', beard: '#58dca4' } },
    { name: 'Ōkami V2', art: 'takookami', finish: { body: '#f0ebe0', pearl: '#f4f2ee', eye: '#1c1a1c', beard: { c: ['#f4603c', '#f8a030'], mix: 'fade', axis: 'x' } } },
  ],
  // --- Matae Keycaps: Keymera
  ka6953e37: [
    { name: 'OG', finish: { body: '#d8c8b8', ear: '#b89082', horn: '#684c4c', nose: '#cc9c8c', pad: '#bc9084' } },
    { name: 'Snow', finish: { body: '#f2f0f0', ear: '#34343c' } },
    { name: 'Anubis', finish: { body: '#44464e', ear: metal('#a8843c'), eye: metal('#a8843c') } },
    { name: 'Synthesizer', finish: { body: '#fc5cb4', ear: '#5cb4bc', horn: '#f0eaea', nose: '#f0eaea', eye: '#84b8c4' } },
    { name: 'Scorbunny', art: 'keymeraspots', finish: { body: '#f4f0ee', ear: '#ee5030', horn: '#f8a02c', nose: '#f8a02c', pad: '#f8a02c' } },
  ],
  // --- Avocaps: Shelby
  kd6a01ef0: [
    { name: 'Pink lemonade', finish: { body: clear('#fc9cb8', 0.3), ear: clear('#fcc4d0', 0.4), eye: '#e87448' } },
    { name: 'Lemon drop', finish: { body: clear('#f8dc10', 0.2), eye: '#f8f8f0' } },
    { name: 'Sky blue', finish: { body: clear('#2c98cc', 0.4), ear: clear('#6cb4d8', 0.5), eye: '#1868b0' } },
    { name: 'Dusty lilac', finish: { body: clear('#a468e4', 0.4), ear: clear('#c49cf0', 0.5), eye: '#b89cfc' } },
    { name: 'Cream Matcha (GMK Cream Matcha collab)', finish: { body: clear('#efe6cc', 0.15), ear: clear('#6cb48c', 0.2), eye: '#84bc7c', cheek: '#fcccbc' } },
  ],
  // --- BasilKeys: Gertie
  kc624a413: [
    { name: 'v1', finish: { body: '#9c4c38', comb: '#e83c34', beak: '#f4b428' } },
    { name: 'Daisy', art: 'gertiedaisy', finish: { body: '#b8b450', comb: '#206040', beak: '#f8ac14' } },
    { name: 'Marshmallow', finish: { body: fade('x', '#f07ca4', '#f8b8a4'), comb: '#d42c60', beak: '#f0a83c', wing: '#d83c6c' } },
    { name: 'Frost', finish: { body: flaked('#8cc8f0', '#dcf0fc', 0.05), comb: '#3088e0', beak: '#3088e0' } },
    { name: 'Alhambra', finish: { body: '#b8b8c8', comb: '#80808f', beak: '#b48454', wing: '#9494a6' } },
  ],
  // --- okeydokey studio: Rex
  keb535962: [
    { name: 'Mimosa (OG)', finish: { body: { c: '#c2dc8c', matte: true }, face: '#eaf2dc', beak: '#f4c040', cheek: '#9cc85c', wing: '#dcecc0' } },
    { name: 'Superstar (ePBT Superstar collab)', art: 'rexpatches', finish: { body: { c: '#fcbab0', matte: true }, face: '#fcf0ec', beak: '#f4b4a4', cheek: '#7c4ca4', wing: '#f88c84' } },
    { name: 'Sogurt (MW Sogurt collab)', art: 'rexdrips', finish: { body: { c: '#205c94', matte: true }, face: '#c4ecf4', beak: '#c8dca0', cheek: '#4c98d0', wing: '#78b0dc' } },
    { name: 'Monster', art: 'rexfringe', finish: { body: { c: '#b4d0a4', matte: true }, face: '#f0f4f0', beak: '#4c9c4c', cheek: '#f0b4b8', wing: '#ecf2e8' } },
    { name: 'Alpenglow (MW Alpenglow collab)', finish: { body: { c: '#9058c8', matte: true }, face: '#f0dcf0', beak: '#f4b098', cheek: '#b468d0', wing: '#dcc8ec' } },
  ],
  // --- CYSM: Olifu
  kf22ceb92: [
    { name: 'OG Spanish', finish: { body: '#c6be86', olive: '#dc6450', eye: '#6c2018', pick: '#f0e8e4' } },
    { name: 'Classic Blue', finish: { body: '#12387c', olive: '#2c78cc', eye: '#103058', pick: '#f2eef0', cheek: '#e09cb8' } },
    { name: 'Islander', finish: { body: '#a8dcc0', olive: '#7c5a50', eye: '#38241f', pick: '#f4f0ec', cheek: '#e4a4a8' } },
    { name: 'White Rabbit', finish: { body: '#e8ece8', olive: '#246888', eye: '#0c2c40', pick: '#ec5450' } },
    { name: 'Amethyst', finish: { body: '#bc9ccc', olive: '#6c3090', eye: '#341048', pick: '#f0c42c' } },
  ],
  // --- shirouu.kaps: Kitsune Mask
  k2483e5d5: [
    { name: 'Original', finish: { body: '#eef2ec', ear: '#dc2c30', mouth: '#26262c', whisker: '#c49018' } },
    { name: 'BG (black gold)', finish: { body: '#2c3048', ear: '#b48428', mouth: '#ece8f0' } },
    { name: 'RT (ruby teal)', finish: { body: '#d41468', ear: '#7cc4b4', mouth: '#281c28' } },
    { name: 'LPB (lavender pink blue)', finish: { body: '#d4cce8', ear: '#f068ac', mouth: '#2c2830', whisker: '#94ccdc' } },
    { name: 'MBW (moss black white)', finish: { body: '#5c8450', ear: '#201f22', mouth: '#201f22', whisker: '#f0f0ea' } },
  ],
  // --- shirouu.kaps: Tsuneko
  k378686e3: [
    { name: 'Spoopy (orange)', finish: { body: flaked('#34363c', '#84888f', 0.04), ear: '#8c9098', ring: '#ecc42c', eye: '#141316', whisker: '#a4a8b0', bow: '#e4703c' } },
    { name: 'Holly', finish: { body: '#dcd2bf', ear: '#a83428', ring: '#8ca03c', eye: '#4c3428', bow: '#7c9c3c' } },
    { name: 'Stroobery', finish: { body: '#f0b8c4', ear: '#a42830', eye: '#7c2028', bow: '#b43038' } },
    { name: 'Fancy Lad', art: 'tsunekoshine', finish: { body: '#28b090', ear: '#dcece4', ring: '#f0f8f4', eye: '#0c7c70', nose: '#e4f2ea', bow: '#58c8a8' } },
    { name: 'Mountbatten', art: 'tsunekomauve', finish: { body: '#94707e', ear: '#d4c4c8', ring: '#f4ecee', eye: '#4c3440', whisker: '#f0e6e8', bow: '#4c303c' } },
  ],
  // --- Nuhz Caps: Retto
  kfd7cad11: [
    { name: 'Leaf Teddy', art: 'rettoleaf', finish: { body: { c: '#7cb484', matte: true }, ear: '#7cb484', belly: '#eef0ea' } },
    { name: 'No Face', art: 'rettonoface', finish: { body: { c: '#1c3044', matte: true }, face: '#f0f4ec', glint: '#1b191d' } },
    { name: 'Coco', art: 'rettococo', finish: { body: { c: '#8c5430', matte: true }, belly: '#f0ece6', nose: '#4c4448' } },
    { name: 'PB', art: 'rettopatch', finish: { body: { c: '#f4a4c4', matte: true }, ear: '#c84cd0', belly: '#f8ecf0' } },
    { name: 'Froggie', art: 'rettofroggie', finish: { body: { c: '#4c8c34', matte: true }, face: '#f4f4ee' } },
  ],
};
