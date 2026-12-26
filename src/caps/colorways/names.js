// Guesses the colours of a colorway from its name. The archive has photos but no
// colour data, so this reads the name the way a collector would: "Blood Moon" is
// dark red and pale, "Olivia" is the black and pink of the keyset it is named
// after. Names that say nothing about colour get a palette of their own that never
// changes. These are guesses; colorways matched to photos live in colorways.js.

import { hexToLch, lchToRgb, rgbToHex } from '../../render/color.js';
import { dice, hash } from '../../season/chance.js';
import { dress } from './roll.js';

// word: colours, main one first. Techniques follow after a slash.
const WORDS = {};
const add = (text) => text.trim().split(/\s*;\s*|\n/).forEach((e) => {
  const [words, value] = e.split(':');
  const [colours, how] = value.trim().split('/');
  const entry = { c: colours.trim() ? colours.trim().split(/\s+/).map((c) => `#${c}`) : [], how: how?.trim().split(/\s+/) ?? [] };
  for (const w of words.trim().split(/\s+/)) WORDS[w] = entry;
});

// Plain colours.
add(`red:c5222e; crimson scarlet:b3162c; ruby garnet:a8143c/clear; maroon burgundy wine merlot:6e1a2c; blood bloody sangre vampire murder:8e1018; cherry cerise:c21a3e; rose:e0708c; pink pinky:f08cb0; hotpink magenta fuchsia:d8288c; blush:f2bcb8; salmon:f28e78; coral:f2705c; peach peachy apricot:f8b48c
orange:f07a22; tangerine clementine:f4862a; pumpkin:e8701c; rust rusty rustic:a44a24; amber:e89a24/clear; honey:e8a62c/clear; gold golden gilded:d6a032/metal; yellow:f2cc2c; lemon lemonade:f6e04c; banana:f4dc6c; mustard:c89a2c; sand sandy dune:dcc090; beige tan khaki:d4c0a0/matte; cream creamy ivory vanilla:f2e6cc
brown:6e4630; chocolate choco cocoa mocha brownie:52301f; coffee espresso cafe café latte:5e4030 e6d4bc; caramel toffee:b8743a; copper:b8683a/metal; bronze brass:a8783a/metal; terracotta clay:b86a4a/matte
green greens:3a9a4c; lime:9ad42c; mint minty minted:9fe4c4; emerald:128a58/clear; jade:4aa67c; olive:74783a; forest jungle:2c5a34; moss mossy:6a7a34; sage:a4b494; teal:17868a; turquoise:36c4bc; cyan aqua:38c8dc; seafoam:a0e0cc
blue blues:2f62c4; navy:1c2a54; azure:3a90e4; cobalt:2244a8; sapphire:1c44a0/clear; sky skies:8cc4ee; indigo:38308c; royal:2c3c9c; cerulean:2a86b4; denim:3c5478; periwinkle:98a4e8
purple purp:6e3aa8; violet:7a44c4; lavender lilac:b8a4e0; amethyst:8a54c0/clear; plum:5a2450; grape:5a2c8c; orchid:c470c8; mauve:a4808c; eggplant aubergine:3c1e44
black:1e1c20; noir void:16151a; obsidian onyx:1a191f; white:f3f1ec; snow snowy:eef3f6; pearl:efe8e0/flake; bone bones ossuary:e4d8bc/matte; grey gray:8c8e94; ash ashes ashen:a4a29e/matte; slate:5c6670; charcoal graphite:3a3b40; silver:b8bcc4/metal; steel iron titanium:7c848e/metal; chrome mirror:a8b0bc/metal; pewter tin aluminum aluminium:8c8a88/metal; platinum:c8c8c6/metal`);

// Keysets and cap culture.
add(`olivia:2a282c f0b8ac f4e8dc; dolch:3c4048 8a9098 c8383c; 9009:d8cfb6 a8ac94 d87c74; laser:f04a9c 32c8e0 2a1a60; miami:38c4d4 f068b0; hyperfuse:c4c8d0 5c3c92 34b4b0; carbon:38373a ec7a28 e8dcc0; botanical:ecebdc 3c5e44; bento:2c4c5c ea6450 f2eadc; nautilus:1e3650 e8c43a; oblivion:3c3f44 7cb878 d0605c; metropolis:28394c e8bc38 d84c4c 44b0a0; matcha:8cac60 ecebd0; taro:b8a0d4 efe6f2; bred:c4202a 1c1a1c; serika:e8b62c 38393e; mizu:bcd8ea 20386c; hana sakura hanami:f4bccc e87a98; lazurite:1f2c60 c89c48; modo godspeed:e8dcc0 3a6a9c e8963c; skeletor:7848b0 e6d44c 5a90cc; dracula:2c2c38 b890f4 fa78c4; vaporwave dreamscape:f078c8 48c8e8 6a3cc0; cyberspace cyber cyberpunk:18182c 38e0e0 e838a8; wob bow monochrome mono:1c1b1e f2f0ea; dmg gameboy:c8c4b0 8a2a5c 6a8a3a; analog retro:e0d4b8 d8683c 4a8c8c; kohaku:f2ece4 d83c2c; asagi:6a94b0 e8e4dc d85838; utsuri:1c1c20 e2582c f0ece4; sanke showa:f2ece4 d43a2c 222024; yugen:22282e 9aa4a8 d83828/marble; shinen:16243c 4a6c94/clear; sazanami:5ab4c8 e8f4f4/clear; midori:4c9450 b4d08c/clear; kokoro:c02c3c 7a3a90 d8d4d8; ginrin:c4ccd0 e8ecec/clear; hazakura:f2b8c4 7aa860; shoko:b4c8d0 e8e4dc c49c8c; superstar:e84c3c f0c43c 3c7cd0; terminal matrix:14201a 3ce06a; mictlan muertos calavera:1f1a22 e8408c f0a42c 2cb0a4; topre:c8c4bc 8a8a88; hfo epbt sa dsa gmk mx:; eva unit01:5c2c90 74dc3c ec7a2c; miku:38c4c0 e8449c; hyper:c83cc8 38c8e0; stock:b8b4a8; gid ghostflame:c8f0c0/glow; variant proto prototype master cast sculpt unknown:; telur:f0dcb0; ozone:4c8cc4; bushido:9c1c24 1c1a1c`);

// Creatures, places, weather, food and moods.
add(`night nights midnight nocturnal:1c1f3c 5a64a8; nightmare:241a34 b02c44; dark darkness shadow shade shadows:25232a; ghost ghosts ghoul spirit spectral phantom spooky:dfe6e2 8cb4a8/clear; moon lunar moonlight luna:d8d8d0 2c3050; sun solar sunny sunshine:f6c030 ee7a24; star stars starry starlight stellar:1f2350 f2dc88/flake; space galaxy galactic cosmic cosmos cosmo nebula universe astral astro celestial interstellar:241c4c 8c44bc 38a0d8/flake marble; nova supernova:f07a3c 6c2c9c/marble; twilight dusk:4a3a78 e8887c/fade; sunset:f0703c a83478/fade; sunrise dawn:f8b45c f07c84/fade; aurora borealis:1c3c50 48d8a0 8a5cd0/fade; rainbow roygbv pride spectrum prism prismatic:e8483c f0c43c 3cb45c 3c7ce0/bands
ocean sea seas oceanic marine:1c5c94 5cb8c8/clear; deep depths abyss abyssal:14284c 2a6a8c; reef lagoon:1c94a0 f07c6c; tide wave waves:2c78ac d8ecf0; water rain rainy droplet river lake pool:7cb8d8/clear; ice icy iced frozen frost frosty frosted frostbite glacier glacial:b8e0f0/clear; arctic winter blizzard:dceaf2 78a8c8; cold cool:88b4d4; storm stormy thunder:4a5468 f0d44c; lightning electric volt:2c3c9c f4e44c; cloud clouds cloudy:e6ecf2 a0b8d0; fog mist misty haze hazy smoke smoky smokey:b4b8c0 7c8090/marble; swamp bog:4c5a34 8a7a3c; algae kelp:4c7c3c; island tropical tropic paradise beach:f0d8a4 2cb0b8 f07c5c; oasis:38b0a4 e0bc7c; desert mojave:d8a05c a4503c; earth terra dirt mud muddy:6c5034 4c7a40; volcano volcanic lava magma molten:2a1c1c f0541c/marble; fire flame flames fiery inferno blaze burning burnt hot heat:e84818 f8b42c/fade; ember embers:2c2020 f0682c; hell infernal hellfire demon devil satan diablo:8c141c 1c1618; heaven angel holy angelic divine:f6f0dc e8c860
toxic poison venom nuclear radioactive acid sludge slime slimy goo biohazard:86dc28 26361c/glow; zombie zombies rot rotten decay undead corpse:7c9458 6c2c34; mold moldy fungus:8c9c74 d8d4bc; puke barf:a8a844; skull skeleton skeletal:e2d8c0 201c20; death dead grave reaper grim necropolis necro:26262c a8a89c; witch witching wizard magic mystic magician sorcerer:40206c 74d04c; halloween spooktober:ec6c1c 241c28 7c3cb0; christmas xmas noel santa holiday advent krampus:c0202c 1f6c3c f2efe6; easter:f8c8d8 bce4c8 f4e8a4; valentine valentines love heart hearts lover:d83058 f6c4d0; patriot freedom july liberty america american usa:b8242c f0eee8 24407c; money cash dollar:4c8c54 d8d8b4; joker:5c2c8c 3ca44c; clown klown pennywise:f0ebe0 d0242c 2c5cb4; jason:e4dcc8 b82c2c; pika pikachu:f4d02c 2a2320 d8482c; mimikyu:e8dcac 2a2622; totoro:747c84 e6e2d2; panda:f0eeea 201e22; tiger:ec8424 1e1a1c/bands; leopard cheetah:dca454 2a2020/spots; zebra:f0eeea 1e1c1e/bands; cow dalmatian holstein:f2f0ec 201e20/spots; bee bumblebee wasp hornet:f0c024 1e1a1a/bands; ladybug:cc2428 1c1a1c/spots; dragon:1c7c54 c89c3c; snake serpent viper:5c8c3c 2a2c1c; frog toad:5ca43c; koi:f2ece4 e2502c 201e22/spots; shark:6c7c8c e4e8ea; phoenix:e4481c f4b83c/fade; unicorn:f6eef4 e49ccc 94c4ec; bunny rabbit:f2e8e2 f0a8b4; fox kitsune:e47c2c f6efe4 261e1e; wolf:6c7078 d0d0cc; bear:7a5238; robot mecha machine cyborg android:8c949c 38b8d8/metal; alien aliens martian:6cd43c 2a1c44; monster beast goblin orc troll:5c9040 8c2c3c; oni hannya:b01c24 1c1a1e e8c04c; samurai ninja ronin:232228 b8242c; pharaoh egyptian anubis cleopatra:d8a42c 1c48a0; pirate:2a2220 c89c4c; royalty king queen crown prince princess:5c2c8c d8a83c; knight:5c6470 b8242c/metal; terror horror:1c181c 9c1420; vandal zooted wild:b43cc8 7cd83c
milk milky milkshake:f4efe6; candy:f05c94 78d0e8; bubblegum gum:f48cc0; cotton:f8b8d4 a8d8f4; sugar:f6eef0 f0a8c4/flake; jelly jello gummy gummies jellies:e8486c/clear; soda pop fizz:6cd0e4/clear; grapefruit:f47c6c; strawberry:ec4c64 f8dce0; berry berries raspberry:b4285c; blueberry:3c4c98; watermelon:e84c5c 4ca454; melon honeydew:a8d88c; apple:c4282c 6cac3c; mango papaya:f8a830; lychee:f4d8dc; guava:f08478; kiwi:84ac34; avocado:7c9c44 e0dc9c; carrot:f08028; corn:f4d054; tomato ketchup:d4341c; avocado:6c9438; pepper:3a3634; cookie cookies oreo:2a2426 f0e8dc/spots; cake birthday funfetti confetti sprinkles:f8d8e0 78c8e8 f8dc6c/spots; donut:e8a8b4 b47c44; toast bread:d8a464; honeycomb:e8a42c; gelato sorbet sherbet:f8b890 f09cb4 b4dcc0; juice:f49434/clear; tea:b48444/clear; soju:a8d8b4/clear; beer:e8a834 f8f0dc; whiskey bourbon rum:a8602c/clear; popcorn:f8e8b0 d83c34; sour:c8e03c f07cb0; sweet:f4a8c0; bean beans:5a3a2a
neon:e838b0 3ce0d8/glow; glow glowing glows glowy uv:c8f4b4/glow; pastel pastels:f4c8d8 c0dcf0 e4d4f4; metal metals metallic polished:848a94/metal; marble marbled marbling swirl swirled swirls:d8d4d0 6c6c78/marble; glitter sparkle sparkles sparkly shimmer disco diamond:c8d0dc/flake; crystal glass clear transparent translucent trans:cfe0e8/clear; opal opalescent holo holographic iridescent:c8e0e0 e0c0e4/flake clear; camo camouflage hunter:5c6a3c 3a3a28 9c9468/spots; terrazzo speckled splatter splash splatters:ece6dc e07c5c 4c8c9c/spots; static glitch:d8d8dc 202024/spots; patina verdigris:58a08c a8683c/metal marble; oil slick petrol:2c3448 7c4c94 2c8c84/metal marble; gradient fade ombre fading:/fade; split half duality duo two twoface:/split; stripes striped stripe:/bands; dirty dusty dust:9c8c78/matte; stone rock granite concrete cement:8c8c88/matte; muted soft:b0a8a4/matte; raw:c8b898/matte; blank:e4e0d8; sunglasses:; hidden mystery secret:3a2c5c; storm:4c5468; evil bad cursed:3c1c2c 9c2c3c; dream dreams dreamy dreaming:b8a8e8 f4c4dc; fairy pixie:f0b8e0 b4e8d4/flake; baby:c8e0f4 f8d4dc; angel:f6f2e4; cyberpunk:1c1838 f0dc2c 38dce4; vintage classic old ancient:c8b48c 6c5440; candle:f8d88c; tooth teeth:f0e8d4; eye eyes:; flower floral bloom blossom bouquet garden:f0a0bc 6cac5c; spring:f4b8cc a4d480; summer:f8c83c 38b4d4; autumn fall harvest:d86c24 8c2c24 d8a43c; tundra:c4d4d8; nordic:3c4c60 d8dce0; urban city:4a4e58 e8b43c; racing speed:d0242c f0f0ee 1c1c20; hockey:f0eee8 c4242c; military army:5c6440; police:1c2c5c e8e8e8; prison:e87c2c; hospital medical:e8f0f0 d8383c; bubble:b8e0f0/clear; soap:c8e8f0/clear; stained:c8303c 2c6cb8 e8b83c/clear; galaxy:241c4c 8c44bc 38a0d8/flake; peppermint:f4f0ee d0283c/bands; barbie:ec3c9c; shrek:7ca43c 6c4a30; hulk:4c9c3c 5c2c80; batman:26262c f0c82c; spiderman:c4202c 24409c; superman:2450a8 cc2430 f0c838; ironman:a01c24 d8a83c/metal; deadpool:b01c24 1c1a1c; venom:18181c e8e8ec; mario:d42c2c 2c54b0; luigi:3c9c3c 2c4c9c; sonic:2454c0 e8c8a0; kirby:f4a0bc e0405c; yoshi:5cb444 f0efe8; simpsons homer bart:f4cc34; spongebob:f4dc44 a86c34; patrick:f49c8c 7cb83c; smurf:4c94dc f0f0ee; minion:f4d034 3c5ca0; pokemon pokeball:d83030 f0f0ee 202024; gundam:f0f0ee 2c50a8 d0302c; vader sith:1a1a1e c4242c; jedi yoda:7c9c5c c0a47c; trooper stormtrooper:f0f0ee 1e1e22; zelda link:4c8c3c d8b43c; ganon:3c2c28 b8342c; brazil:2c9c4c f0d03c 24489c; germany:1e1c1e cc2428 e8b82c; france:24489c f0eeea cc2c34; japan:f2eee8 c4202c; ireland:3c9c5c f0eeea ec8c34; ukraine:2c6cc8 f4d03c; vietnam:d0282c f4d03c`);

// More names that come up again and again in the archive.
add(`tiffany:7cd4cc f2f0ea; noface faceless kaonashi:1a191d f0eeea 6a4a9c; symbiote carnage:18181c b81c24; tuzi:f2e8e4 f0a0a8; yeti yeeti:e4eef4 7cb0d8; lantern lanterns:e8701c 2a2230/glow; deku:2c7c50 f0ece4 c83030; doom doomed:7c2418 4c5c34; tiramisu:e8d4b0 5c3a28; bird birb:4c8cc8 f0c040; treasure loot:d4a23a 8c1f2c; nightfall:1a1c38 6a4c9c/fade; haunted:3c3250 a8c878; daifuku mochi:f8dce0 f4f0ea; chalk:eceae4/matte; ink inky:1c1c28 3c4c90/marble; jester harlequin:7c2ca0 2cb060 f0c030/split; striker:d8b43c 24448c; porcelain delft delftware:f2f4f6 2c58a8; holly:1f6c3c c42430; verdant:2f7a44; grinch:7cbc34 c42430; mummy:d8c8a0/matte; calico:f4ece0 e08a3c 2c2424/spots; stardust twinkle stargaze:2a2c64 e8d8f0/flake; tears:78b4e0/clear; squid kraken cthulhu:3c4c7c 2ca898; kaiju godzilla:2c4c3c 5cd8e0; lollipop:f04c7c f4f0ee/bands; daruma:c8242c f4eee0 1f1c1e; potion elixir:a03ccc 58d878/clear; bloodmoon redrum:7c1218 e4d4c0; arcane:3c2c7c 48c8e0; primary:d8302c f0c82c 2c54b8; sloth:8c7458 e4d4b8; brain brains:e8a4a8; cheese:f4c84c; egg eggs:f8f0dc f4b83c; faded:a8a4a0; shamrock leprechaun irish:2c9c50 e0b440; iris:6c4cc0; rudolph reindeer:7c4c30 d42c2c; gingerbread:a8683c f4f0ea; dog doge corgi shiba:e0a058 f8f0e0; cat meow kitty:f0a050 f8f0e4; crayon crayons cmyk:2ca8e0 e8388c f4d42c/marble; toy:e84038 f4c830 3078d0; camping camper:3c6448 d88c3c; captain:24408c c8283c f0eee8; titan:6c6460 c0482c; gem gems jewel jeweled:2c8c8c 8c3c9c/clear; cupid:f04c78 f8dce4; arcade:241c4c f048a0 40d8e0; garage:5c6068 e09030; chemical:a8e02c 5c3c9c; wyvern:3c6c7c a04c34; siren mermaid:38b0a8 a06cd0/flake; doll:f4c8cc c84c6c; mudbeam:7c5c3c e4c890; sleeves:c8c8d0; honeywell:e0d8c0 5c6468; mushroom shroom shrooms toadstool:c83028 f0e8d8/spots; nugget:e0b040/metal; spice spicy:c84020; sushi:f4f0e8 f08860; ramen:e8b858 c83828; pizza:e8a83c c8302c; burger:c88440 5c9c3c; wasabi:a4c464; ube:6c4494 e0d0ec; sesame:3c3836 e0d8c8; ginger:e8c070; cinnamon:a85c34; mojito margarita:b4e08c/clear; plasma:c838e0 4c60f0/glow; laserdisc cd:c0d0dc/metal flake; carbon:38373a ec7a28 e8dcc0; ivory:f4ecd8; fossil:c4b494/matte; coal:28282c; brick:a4483c/matte; bubbles:b8e0f0/clear; feather:e4dcd4; velvet:8c1c3c/matte; silk satin:e8dce0; leather:7c4c30/matte; wood wooden oak walnut birch:8c603c/matte; bamboo:a8b464; cactus:4c9450 e87ca0; lotus:f0a8c4 5c9464; rosewater:f4ccd0; jasmine:f8f4e4 9cb878; heather:a88cb4; wisteria:a48cd4; hydrangea:7c94d8 c4a0dc; poppy:e44430 2c2428; sunflower:f4bc28 5c3c20; dandelion:f4d440; tulip:e85478 6cac54; marigold:f0a020; daisy:f8f6ee f4c838; clover:4ca04c; ivy:2c6438; fern:5c8c48; pine evergreen spruce:24543c; cedar mahogany:7c3828; ebony:28201e; bubblegoose:7ca8c8; peacock:0c7484 2c3c94 58b048; flamingo:f48ca4; parrot macaw:d83428 2c78d0 f0c430; raven crow:1e1e28; dove swan:f0f0f0; penguin:22242c f4f4f0 f0a030; octopus:c04c70; lobster crab:d84028; turtle:5c8c4c c8b078; elephant:9094a0; mouse rat:a0989c; bat vampire:2c2034 a81c2c; spider:201e22 b82c2c; moth:b8a480; butterfly:f08c2c 241e20; firefly:2c3428 d8f04c/glow; jellyfish:b89ce4 80d4ec/clear glow; whale:4c6c94; seal walrus:8c847c`);

const TONE = { dark: [-0.18, 0.9], deep: [-0.12, 1.05], light: [0.12, 0.75], pale: [0.16, 0.5], pastel: [0.16, 0.6], bright: [0.05, 1.25], muted: [0, 0.55], soft: [0.08, 0.7], dirty: [-0.08, 0.6], toned: [0, 0.6] };
const shift = (hex, [dl, kc]) => { const [L, C, h] = hexToLch(hex); return rgbToHex(lchToRgb(Math.min(0.96, Math.max(0.17, L + dl)), C * kc, h)); };

const find = (w) => {
  if (Object.hasOwn(WORDS, w)) return WORDS[w];
  for (const end of ['s', 'es', 'y', 'ed', 'ish', 'n']) if (w.length > end.length + 3 && w.endsWith(end) && Object.hasOwn(WORDS, w.slice(0, -end.length))) return WORDS[w.slice(0, -end.length)];
};

/** The colours and techniques a name suggests. */
export function readName(name) {
  const words = name.toLowerCase().replace(/[’']s\b/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const colours = [], how = new Set();
  let tone;
  for (const w of words) {
    const hit = find(w);
    hit?.how.forEach((h) => how.add(h));
    if (TONE[w] && words.length > 1) tone = TONE[w]; // "dark" shades the next colour
    else if (hit?.c.length) {
      const next = hit.c.slice(0, colours.length ? 2 : 3);
      if (tone) next[0] = shift(next[0], tone);
      tone = undefined;
      for (const c of next) if (!colours.includes(c)) colours.push(c);
    }
  }
  return { colours: colours.slice(0, 4), how, tone };
}

const HARMONY = [0.5, -0.5, Math.PI, 2.5, -2.1];

/** Paint for a colorway known only by its name. */
export function finishFrom(sculpt, name, key) {
  const d = dice(hash(`${sculpt.maker}/${sculpt.archive}/${name || key}`));
  const { colours, how, tone } = readName(name);
  const made = (L, C, h) => rgbToHex(lchToRgb(L, C, h));
  if (!colours.length) {
    const dark = d.odds(0.3), hue = d.in(0, 6.28);
    let c = d.odds(0.14) ? made(d.in(0.2, 0.9), 0.012, hue) : made(dark ? d.in(0.24, 0.36) : d.in(0.5, 0.86), dark ? d.in(0.03, 0.1) : d.in(0.06, 0.2), hue);
    if (tone) c = shift(c, tone);
    colours.push(c);
  }
  const [L, C, h] = hexToLch(colours[0]), dark = L < 0.42, grey = C < 0.04;
  const hue = grey ? d.in(0, 6.28) : h, gap = d.pick(HARMONY);
  const second = colours[1] ?? (grey && d.odds(0.5) ? made(dark ? 0.86 : 0.3, 0.02, hue) : made(dark ? d.in(0.6, 0.84) : L > 0.7 ? d.in(0.36, 0.56) : d.in(0.7, 0.88), d.in(0.09, 0.19), hue + gap));
  const third = colours[2] ?? made(d.in(0.55, 0.86), d.in(0.08, 0.18), hue + gap * 1.7 + 0.8);
  const palette = { base: colours[0], second, third, dark, pale: made(0.93, 0.022, hue + gap), ink: made(0.19, 0.025, hue) };

  // How it was cast: what the name says, or else what makers use most.
  const has = (w) => how.has(w);
  const spread = colours.length > 1 ? colours.slice(0, 3) : [colours[0], second];
  let mix = ['marble', 'fade', 'spots', 'bands', 'split'].find(has);
  if (!mix && colours.length > 1 && d.odds(0.38)) mix = d.pick(['marble', 'marble', 'fade', 'split']);
  if (!mix && colours.length < 2 && !how.size && d.odds(0.2)) mix = d.pick(['marble', 'fade']);
  const body = { c: mix ? spread : colours[0] };
  if (mix) { body.mix = mix; body.scale = mix === 'bands' ? d.in(1.2, 2.4) : d.in(0.7, 1.5); if (mix === 'fade' || mix === 'bands') body.axis = d.pick(['z', 'z', 'x']); if (mix === 'split') body.c = spread.slice(0, 2); }
  if (has('metal') || (!how.size && d.odds(0.04))) body.metal = true;
  if (has('matte') || (!how.size && d.odds(0.18))) body.matte = true;
  if (has('clear') || (!body.matte && !body.metal && d.odds(0.14))) body.clear = d.in(0.45, 0.75);
  if (has('flake') || (!body.matte && d.odds(0.08))) { body.flake = colours[1] ? second : d.pick(['#f3c65a', '#eaf4ff', '#e8b8f0']); body.density = d.in(0.06, 0.18); }
  if (has('glow')) body.glow = made(0.88, 0.2, grey ? 2.4 : h);
  if (mix && !body.metal) palette.second = colours[1] ? third : second;
  return dress(sculpt, { ...palette, body }, d.next);
}
