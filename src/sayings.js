// What people say. Only the words are in here, one line to a row, so that adding some is a
// matter of typing them. talk.js decides who says what, and when. What people say about one
// place is in venues.js, with the place.
//
// Keep a line short: a speech bubble on a phone holds about 80 characters. It has to be true of
// whoever may say it, whatever is on their table. test/talk.test.mjs checks what can be checked.

const list = (text) => text.trim().split(/\s*\n\s*/);
/** Two people taking turns, with | between what one says and what the other does. */
const talks = (text) => list(text).map((row) => row.split(/\s*\|\s*/));

// --- behind a keyboard at a meetup -----------------------------------------------------------

/** Anybody, about their own keyboard. */
export const COLLECTORS = list(`
  Look all you like. Don't touch the Esc.
  I came to show one cap. I brought the lot.
  My partner thinks these came free with the keyboard.
  It took me two years to get that Esc.
  I sold a bike for this row.
  I said I'd stop at ten. That was forty ago.
  I waited fourteen months for the keyset. It's the wrong shade.
  Third build this year. This one's the last one.
  It's in a different order every time I look at it.
  I type on something else. This one's for looking at.
  Every cap on it has a story. They're all about shipping.
  I carried it here on my lap. On two trains.
  You're the first one to look at the keys and not the caps.
  It's heavier than it looks. Everything I own is.
  I came for the snacks and brought this by accident.
  The case is brass. My bag has a hole in it now.
  Somebody offered me a car for it. An old car.
  I built it on a train. Don't.
  It sounds better at home. Everyone says that, but it does.
  I've got the same one in the other colour. And the other colour.
  The space bar took four tries.
  I don't want to talk about what it cost.
  My desk faces the wall. This is my view.
  I told them it was for work. I work in a bakery.
  I've stopped counting. The bank hasn't.
  It's travelled further than I have. It came from four countries.
  I clean it with a paintbrush. A good paintbrush.
  I wanted something simple. This is the simple one.
  My mum asked where the rest of it was.
  I can type on it with my eyes shut. Not well.
  I drew it on a napkin first. I've still got the napkin.
  My cat has a keyboard too. It's the last one I bought.
  I only meant to change the space bar.
  I take it to work in a cake tin. There's never any cake.
  You should have seen it last month. Nothing matched.
  It's quieter than my chair.
  I read the manual. It was one page. It said thank you.
  My desk is the only tidy thing I own.
  I've got a spreadsheet for this. The spreadsheet has tabs.
  I took a day off to build it. I took another to look at it.
  The first one was a gift. The rest were an accident.
  My landlord thinks I repair clocks.
  I pack it in a jumper. It's that jumper's only job.
  I've rebuilt it five times. It's always the same keyboard.
  It's not finished. It's never going to be finished.
  I learned to solder for this. My thumb remembers.
  My brother has a boat. I've got this. We don't compare prices.
  There was a cheaper one. I own that too.
  I've had it a year and I still say good morning to it.
  Ask me anything. Nobody at home does.
  It lives in the good cupboard, with the plates.
  The insurance man asked me to spell artisan.
  I show it to people at weddings. Not my wedding. Not yet.
  I haven't eaten at my desk since it arrived.
  My dentist has seen photos of this. He asked. Once.
  I swore I'd never build another. I've sworn that before.
  The colours took a week. The arguing took longer.
  I've been told to get out more, so I brought it out.
  It won't go any straighter. I've got a ruler in my bag.
  I dropped it once. I still hear it.
  My flatmate calls it the typewriter. I let that one go.
  It's insured for more than my bike. It's a nice bike.
  I've got the box as well. And the box it came in.
  My wrists say thank you. My savings don't.
  I named it. I'm not telling you.
  Somebody online said it was mid. I've had that framed.
  I practised setting it up at home. Twice, with a timer.
  Two people have asked if I made it. I said yes to one of them.
  It's my winter keyboard. Yes, there's a summer one.
  I brought a cloth. Would you like to borrow the cloth?
  My therapist says it's a fine hobby. She's seen the receipts.
  I sold my guitar for this. The neighbours sent a card.
  I've written two emails on it. They were about keyboards.
  My boss thinks I'm taking notes.
  I know which key's the loud one. I'm not going to say.
  It was in a box for a year. Then I thought, what for?
  It took a while to like it. We're past that now.
  The cable's handmade. Not by me. I'm not allowed near it.
  My gran has the old one. She's faster than me.
  I can't remember what I did with my evenings before.
  If there's a fire, I'm carrying this. The dog can walk.
  I brought two. The other one's shy.
  I've got a photo of it in my wallet.
  It's level. I checked with my phone, then with a marble.
  You're standing just where the light's best. Stay there.
  I'd let you lift it, but then you'd want one.
  My kid put a sticker on the bottom. It's staying.
  I went without a holiday for this. It's got a nicer view.
  It arrived on my birthday. Nobody had planned that.
  Nobody told me it was a hobby. I thought I was buying a keyboard.
`);

/** The first thing one of the regulars says when you have never met: their name, and what they are like. */
export const INTROS = {
  clackmaster9k: 'Clackmaster9k. You can call me Clack. You\'ll hear me before you see me.',
  tactile_tina: 'I\'m Tina. Tactile Tina. I like a key that tells me something.',
  sixtypercent: 'Sixtypercent. Sixty\'s fine. I don\'t need the rest of it.',
  moundsofcaps: 'Hello! Moundsofcaps. It started with one. Mind the pile.',
  budgetkeeb: 'Budgetkeeb. Pleased to meet you. Ask me what it cost. Go on.',
  onemorecap: 'Hi, I\'m onemorecap. I\'m stopping soon. After one more.',
  linear_larry: 'Larry. Linear Larry. Smooth all the way down, me.',
  ortho_otto: 'Hello, I\'m Otto. Ortho Otto. I like my keys in straight lines.',
  spacebarbara: 'Barbara, love. Spacebarbara on here. I collect the long ones.',
  numlock_ness: 'I\'m Ness. Numlock Ness. Yes, like the monster. No, I\'ve not seen it.',
  wristrest_wren: 'Wren. Wristrest Wren. Sit up straight and we\'ll get along.',
  barebones_bo: 'Bo. Barebones Bo. That\'s all of it.',
  capslock_carl: 'HELLO, I\'M CARL. CAPSLOCK CARL. IT\'S NOT STUCK. I LIKE IT.',
  fkey_faye: 'Faye. F-key Faye. All twelve of them, thank you for asking.',
  homerow_hana: 'Hana. Homerow Hana. I don\'t like to reach for things.',
  gasket_gus: 'Gus. Gasket Gus. Give the table a push. See? Nothing.',
  pcb_priya: 'I\'m Priya. PCB Priya. I only came for what\'s underneath.',
  lube_station_lou: 'Lou, from the lube station. I\'d shake hands, but, well.',
  stab_rattle_ray: 'Ray. Stab Rattle Ray. Shh. Did you hear that? I did.',
  tilde_tomas: 'Tomas. Tilde Tomas. Top left. Nobody ever looks there.',
  numpad_nadia: 'Nadia. Numpad Nadia. I count things. You\'re my ninth hello.',
  backlit_bea: 'I\'m Bea. Backlit Bea. It\'s better with the lights off. Everything is.',
  hhkb_henrik: 'Henrik. HHKB Henrik. Same keyboard since I was a student.',
  shift_shirley: 'Shirley. Shift Shirley. Left one or right one? Think about it.',
  plateless_petra: 'Petra. Plateless Petra. I took a bit out and never looked back.',
  keywell_kofi: 'Kofi. Keywell Kofi. I came a long way. So did my hands.',
};

/** The regulars and the locals, each in their own words. By name, as community.js and meetup.js have them. */
export const SELVES = Object.fromEntries(Object.entries({
  clackmaster9k: `
    I'm the one from the chat. Yes, I type like that.
    The nine K is nine thousand. I've forgotten nine thousand what.
    Go on. Hit it properly. It can take it.
    My neighbours moved. I like to think it was for work.
    Quiet keyboards make me nervous. What are they hiding?
    I've been asked to stop. I've never been asked twice.`,
  tactile_tina: `
    If there's no bump, how do you know you've typed?
    I'm here for the bump. Everything else is decoration.
    I tried linears for a week. It was like typing on butter.
    Larry and I don't talk about switches any more.
    Don't tell anybody, but I own one linear. It's for guests.
    I can feel a bump through a glove. I've been tested.`,
  sixtypercent: `
    You don't need the other forty. Nobody does.
    People ask me where the arrows are. I ask them where they're going.
    I've got a name to live up to. Don't count the keys.
    I've halved my desk. Next I'm doing the chair.
    My flat's about sixty per cent of a flat. It suits me.
    Every key I own has a job. Some of them have three.`,
  moundsofcaps: `
    They're in jars at home. By colour, then by year.
    I've brought the small box. You should see the van.
    I stepped on one in the dark. They heard me two streets away.
    I've run out of keys. I haven't run out of caps.
    It's not a hoard if they've all got names.
    My shelf came down in March. Nobody was hurt. I checked every one.`,
  budgetkeeb: `
    Guess what it cost. Lower. No, lower.
    I've got a coupon for that. I've got a coupon for everything.
    Nobody can hear the price.
    I waited for the sale. Then I waited for the other sale.
    It's amazing what people throw out. That's my whole method.
    I've spent less than you think, and more than I said.`,
  onemorecap: `
    This is the last one. Write down the date. Don't show me it.
    I only came to look. I brought my wallet to keep it company.
    I've got room for exactly one more. I always have.
    I counted them last night. Then I ordered one.
    It's a silly name. I picked it when I had one.
    One more and I'm done. I said that in a speech once.`,
  linear_larry: `
    Smooth. That's the whole review.
    No bump, no click, no surprises. I've had enough surprises.
    Tina says I've got no feeling in my fingers. We're good friends.
    A key goes down and comes up. That's all I ask of anybody.
    I've got nothing against bumps. I just take the other road.
    I lubed the garden gate. It's the best thing I own.`,
  ortho_otto: `
    This one's a grid. So are the other two. So is my kitchen.
    Straight rows. Straight columns. One day you'll all see.
    Keys are staggered because of typewriters. Typewriters are over.
    Whoever staggered these had a ruler and chose not to use it.
    I've lined up the chairs as well. You're welcome.
    I can draw a grid freehand. It doesn't come up much.`,
  spacebarbara: `
    Press the long one. That's the one I worked on.
    I've got eleven space bars. You only need one. I know.
    It's the key you press the most, and nobody ever thanks it.
    My name's Barbara. The rest was going to happen.
    I judge a keyboard by its space bar. And people, a bit.
    If yours rattles, I'll know. I'll be nice about it, but I'll know.`,
  numlock_ness: `
    Full size. How else would you know if it's on?
    There's a little light for it at home. I leave it on for company.
    People ring me when their numbers stop working. It's always that.
    I've never met anybody who pressed Num Lock on purpose.
    I press mine every morning. It's good to know where you stand.
    Is yours on? Go home and check. I'll wait.`,
  wristrest_wren: `
    Sit up. No, more than that. Lovely.
    I left the wrist rest at home. I feel undressed.
    Walnut. It's always walnut. Don't let them sell you pine.
    I can tell how you sit by how you stand.
    Stretch your fingers first. I'm serious. I'll wait.
    My wrists are thirty years younger than the rest of me.`,
  barebones_bo: `
    I don't do foam. If it's hollow, let it be hollow.
    I took out everything I could. It still works.
    I've got one mug, one chair and this.
    I own one screwdriver. It's a good one.
    Other people add things. I take things off. We meet in the middle.
    My flat echoes. I like that in a flat.`,
  capslock_carl: `
    I'M NOT SHOUTING. Sorry. I'm not shouting.
    EVERYBODY PUTS CTRL THERE. I THINK THAT'S SAD.
    I'VE BEEN ASKED TO KEEP IT DOWN. THIS IS DOWN.
    HAVE A LOOK. TAKE YOUR TIME. LOVELY TO SEE YOU.
    It's off at the moment. Enjoy it. It doesn't happen often.
    MY NAN TYPES LIKE THIS TOO. IT RUNS IN THE FAMILY.`,
  fkey_faye: `
    Nobody knows what F9 does. I do. I'm not telling.
    I count the F keys first. Some weeks it's a short count.
    The top row has the best seats, and nobody ever looks at it.
    F5. That's my whole evening when a raffle's on.
    There used to be twenty-four of them. We let that happen.
    I'm not angry about the small ones. I'm just disappointed.`,
  homerow_hana: `
    My fingers never leave home. The rest of me doesn't much either.
    F and J. The little bumps. That's where I live.
    I haven't looked down since school. Is it nice?
    A hundred and ten words a minute. Most of them are about caps.
    I don't reach for things. Things should be nearer.
    Put your hands on the middle row. See? You're home.`,
  gasket_gus: `
    It should give a little. So should people.
    I put gaskets in my front door. It closes like a whisper.
    People say they can't feel the difference. I can feel them saying it.
    I cut my own gaskets. The kitchen scissors have never forgiven me.
    Ask me about poron. Nobody ever asks me about poron.
    Everything I own bounces a bit. I've stopped noticing.`,
  pcb_priya: `
    You're all looking at the wrong side.
    The best part's inside. I've got photos. Do you want to see photos?
    I designed a board once. It spelled my name. It didn't do anything else.
    If it lights up, I've probably fixed it. If it doesn't, same.
    There's a tiny cat drawn on the board in mine. Nobody will ever see it.
    I've brought my iron. I always bring my iron. It isn't plugged in.`,
  lube_station_lou: `
    Thin coat. That's it. That's the whole secret.
    Bring me your scratchy ones. I'm here till late.
    My hands haven't been dry for years.
    I do seventy an hour. I did a wedding once.
    You can hear who's been heavy-handed. It sounds like soup.
    I've got a brush behind my ear. It's not for painting.`,
  stab_rattle_ray: `
    Hear that? No? Good. Neither do I. I check every hour.
    It's always the stabilisers. Even when it's the car.
    I can hear a loose wire from the car park.
    I wake up in the night and press Enter. Just to check.
    There's a rattle somewhere tonight. It isn't mine.
    Press the left side of the space bar. Now the right. Beautiful.`,
  tilde_tomas: `
    It's the best key there is, and nobody can say its name.
    About five of us ever press it. We've got a newsletter.
    I'm roughly glad to see you. That's what it's for.
    They gave the good corner to Esc. I've got feelings about that.
    On the small ones they hide it. I write letters about that.
    I put a cap on mine once. Eleven people asked what was under it.`,
  numpad_nadia: `
    I bring my own number pad. It's in the bag. Want to see it?
    You've all cut them off. I'd like to know where you put them.
    I do accounts. I'm the only one here who knows what this all costs.
    A phone has the numbers upside down. That still upsets me.
    I can add up that table from here. You don't want to know.
    A number pad's not extra. The rest of it's extra.`,
  backlit_bea: `
    It's better with the lights off. Most things are.
    My room's purple. The street outside's a bit purple as well.
    I've got sixteen million colours. I use the one.
    You can see my desk from the bus. People wave.
    Somebody told me RGB was over. I turned it up.
    I sleep with it on. It breathes. It's nice.`,
  hhkb_henrik: `
    Ctrl is where Caps Lock is. I'll say no more tonight.
    Arrow keys are for people who aren't sure.
    It isn't small. It's finished.
    I flew here with one keyboard. That's how many you need.
    I've used the same one for twenty years. I've nearly learned it.
    People ask if I've tried others. I've seen others.`,
  shift_shirley: `
    Left Shift or right Shift? Don't think. Just say it.
    I've worn out four left Shifts. The right one's like new.
    You can tell a lot from which Shift somebody uses.
    It's a wide key. It deserves a wide cap. Nobody listens.
    I've come a long way. I'm still wearing yesterday.
    Every good name starts with me. Yours does too, if you do it right.`,
  plateless_petra: `
    I take the plate out of everything. I eat off a napkin.
    They said it would bend. It bends. That's the idea.
    I took the plate out of my last one. It's never been happier.
    I came by ferry. The ferry flexes more than you'd like.
    Half the weight, half the noise, twice the explaining.
    You can't buy flex. You can only take things out until you have it.`,
  keywell_kofi: `
    Flat keyboards. You're all so brave.
    I put my hands in the bowl once. They never came out.
    Mine comes in two halves. So does my desk now.
    My wrists think I'm on holiday.
    I'm the only person here who needs a bigger bag.
    Sit with a curved one for a week. Then come and argue.`,
}).map(([name, text]) => [name, list(text)]));

/** About the size of the keyboard in front of them, by the sizes in boards.js. */
export const SIZED = {
  40: list(`
    Where are the numbers? On a layer. Where's the layer? Good question.
    It fits in my coat. That was the whole idea.
    You get used to it. I've nearly got used to it.
    Everybody asks where the rest of it is. This is all of it.
    I've got four layers. I can remember three.
  `),
  60: list(`
    No arrows. I've learned to plan ahead.
    More desk. That's what I tell people. Look at all that desk.
    Sixty-odd keys. I could name them all. Some of them twice.
    I still reach for the arrows. It's been a year.
  `),
  65: list(`
    It's a sixty with arrows. I'm not made of stone.
    I went up from a sixty for the arrows. There's no shame in that.
    Sixty-five per cent. The other thirty-five was dust.
    Small enough to carry, big enough to show off.
  `),
  75: list(`
    Seventy-five per cent. The F keys came back and I cried.
    It's a small keyboard for people who like big ones.
    The F-row's a shelf. Nobody needs F11. Everybody needs a shelf.
    It's got every key I use, and nine that I don't.
  `),
  tkl: list(`
    Tenkeyless. Full size, less the part I only ever dusted.
    It's the sensible size. Somebody has to be sensible.
    There's room on here. I intend to use it.
    Arrows with a bit of air round them. That's luxury.
  `),
  alice: list(`
    It's bent on purpose. So's my desk now.
    Everyone says it looks broken. Then they put their hands on it.
    I sit up straight now. My mum's noticed.
    It's split down the middle. So was my family, when I bought it.
  `),
};

/** Most of the caps on their keyboard are one colour. */
export const ONE_COLOUR = list(`
  It started with one {colour} cap. Then they all had to be.
  It's all {colour}. So are my curtains. It got out of hand.
  People see a {colour} cap and think of me. That's enough.
  I don't even like {colour}. I'm just very far in.
  I painted the wall {colour} to match. The wall was easier.
  Somebody had a {colour} one I didn't know about. I sat down.
`);
/** The same, for greys, blacks and whites, which the game calls neutral. */
export const NO_COLOUR = list(`
  It's not dull. It's quiet. There's a difference.
  I tried a red one. It was like having a visitor.
  No bright colours. I've got a job where I look at spreadsheets.
  People say it needs a bit of colour. People can go home.
`);
/** Most of them are by one maker. */
export const ONE_MAKER = list(`
  I only collect {maker}. It saves thinking.
  It's nearly all {maker}. I've got a type.
  My phone makes a special noise when {maker} posts.
  I've entered everything {maker} raffled. These are the ones that worked.
  Somebody asked who made them. I talked about {maker} for an hour.
`);
/** They have a case beside their keyboard with caps in it. */
export const IN_CASE = list(`
  There's more in the case. Go on, have a look.
  The keyboard's for typing. The case is for looking at.
  I carry that case like it's got an egg in it.
  Everything in the case has its own place. That took me an evening.
  The case came with me on the bus. It had its own seat.
  I only meant to buy the case. Then it looked empty.
  I like to open the case slowly. It's most of the fun.
`);
/** There is a one of one among them. */
export const HAS_ONE = list(`
  There's a one of one on there. No, have a proper look.
  One of these is the only one there is. Breathe the other way.
  There's exactly one of one of them. I still can't believe I'm the one.
  If somebody sneezes, I'm lying across it. There's a one of one on there.
`);
/** There are no artisans on it. */
export const NO_CAPS = list(`
  No artisans. I like to see the letters.
  I keep the caps in a drawer. I keep the drawer locked.
  You're the first to ask where the artisans are. Fine, the ninth.
  I'm still choosing. It's been two years.
  I came to look at yours. Mine's just holding my place.
`);
/** The keycaps came with the keyboard. */
export const PLAIN_KEYS = list(`
  Those are the keycaps it came with. Everybody starts somewhere.
  I ordered a keyset in spring. So these are staying a while.
  I've got nicer keycaps at home. They're on the nicer keyboard.
  They're not fancy. They've got all the letters, though.
`);
/** They have brought some caps along to part with. */
export const SPARES = list(`
  The ones at the side can go. The ones on top, I'd have to think about.
  Have a look at the little pile. I won't be offended.
  Some of these are looking for somewhere better to live.
  If one of them winks at you, make me an offer.
  I promised I'd go home with fewer than I came with.
  Those at the side are up for a chat. So am I.
  I've brought a few to part with. Be nice about them.
  Everything at the side needs a home. I'll want to hear about the home.
  I'm making room. Don't ask what for.
`);

/** To somebody they have dealt with before. */
export const KNOWN = list(`
  You again! Good. I was hoping.
  I've told people about you. Nice things.
  Last time went well. I've been thinking about next time.
  Oh, it's you. Come round this side, there's more room.
  I'd do the same deal again. I nearly rang to say so.
  I told my sister, that one knows what they're doing.
  I put the good ones out when I saw you come in.
  Wait, don't tell me. You're the one with the keyboard.
  I kept you a spot. Somebody sat in it, but I kept it.
  You turn up and you pay. You'd be surprised how rare that is.
  Look who it is. Go on, what do you make of this one?
  I said you'd come. I had a biscuit on it.
`);

/** When it is that week of the season. */
export const WEEKS = {
  1: list(`
    First time showing one? Breathe. They're just people.
    Everybody starts at the small ones. I still like them best.
    It's early in the season. I've still got money.
    I've got a plan for this season. I had one for the last one, too.
    Eight weeks. That's nothing. I've waited longer for a cable.
  `),
  4: list(`
    Halfway. My wallet got here first.
    It's gone quick, this season. Most of it's still in the post.
    I've been to every one so far. My plants haven't seen me.
  `),
  7: list(`
    The convention's next week. I haven't slept and I haven't packed.
    One week to go. I'm not changing anything. I've changed two things.
    If you're saving something, next week's what you're saving it for.
    I've booked the time off. I've told them it's my knee.
    Order what you like. It all comes by express for the convention.
  `),
  8: list(`
    Last one of the season. I'll miss this. Not the queues.
    Everybody I've ever swapped with is in here. It's like a wedding.
    I've spent it all. I feel light.
    See you next year. I say that to the keyboard as well.
    Don't buy anything else. I'm not talking to you. I'm talking to me.
    I've been up since four. I ironed the cloth.
  `),
};

/** In the first week of every season but your first. */
export const AGAIN = list(`
  New season, same chair. I've put my name on it.
  Here we go again. I said I'd take a year off.
  I had a good rest. I reorganised all the drawers.
  Eight more weeks. I've warned the plants.
  I missed this. Don't tell the others.
  I've got the same plan as last season. It's on the same bit of card.
`);

/** About this week's news, by its id in market.js: at the tables, and in the chat. */
export const NEWS_TALK = {
  customs: list(`
    My keyset's in a warehouse. It sends me emails.
    I paid duty on a keycap. One keycap. The form was bigger.
    The postage cost more than the cap. I paid it. Don't look at me.
  `),
  blackout: list(`
    Reddit's gone dark, so I had to come and talk to people.
    No mechmarket all week. I read a book. A whole one.
    I refreshed it anyway. Every hour. It helps.
  `),
  closing: list(`
    The shop's closing. I bought three boxes to say goodbye.
    Forty per cent off, and I still felt bad about it.
    I learned what a switch was from that shop. I'm not crying.
  `),
  brand: list(`
    A gaming brand's selling resin now. My nephew's very excited.
    I said I wouldn't buy the one with the logo. I've set an alarm.
    I've been doing this for years, and now there's an advert for it.
  `),
  halloween: list(`
    Everything's got fangs this week. I'm not complaining.
    I came as a keyboard. Nobody's noticed.
    Three pumpkins and a skull. I entered for the lot.
  `),
  birthday: list(`
    A sculpt's got a birthday, and I'm the one hoping for a present.
    It gets a one of one. For my birthday I got socks.
    I sang to a keycap this week. Somebody filmed it.
  `),
  charity: list(`
    There's a charity raffle on. For once it really is for a good cause.
    I entered the charity one. If I lose, I've still been nice.
    My accountant asked what the donation was. I said it had horns.
  `),
  resin: list(`
    Resin's short. Everything went up ten per cent, me included.
    They can't get the resin. I'd send them mine, but it's a table.
    I've started looking at my old caps as raw materials.
  `),
  boom: list(`
    So many new people. One of them asked me what an Esc was.
    Everybody's new this week. I feel old, and quite rich.
    I explained group buys to six people. Four of them left.
  `),
  rerun: list(`
    They're making it again. I paid triple for the first one.
    A second run. My spare's worth half what it was on Monday.
    I'm happy for everybody who missed it. I'm saying that slowly.
  `),
};

/** After your board has been judged. The first of these had a good evening with you, the others didn't. */
export const AFTER = {
  passed: list(`
    I saw your board. I'm jealous, and I'm not hiding it.
    People are still talking about your board.
    Save me a spot by your table next time.
    You've got a crowd. Go and enjoy it.
    I took a photo of yours. I hope that's all right. I took nine.
    My mate's gone home to sell his. I told him that's not how it works.
    Where did you get that one in the middle? No, don't tell me.
    They don't usually clap. They clapped.
    I had the busy table until you put yours down.
    I'm going home to rearrange everything.
    I heard somebody say your name. In a good way.
    Hold on to your bag tonight. People are looking.
    That's how it's done. I was taking notes.
    Somebody asked if I knew you. I said yes. I hope that's fine.
    Can I stand next to you next time?
    I said it'd go well. I said it quietly, but I said it.
    Ten people walked past me to get to you. I was one of them.
    Enjoy it. You'll have to do it again next time.
  `),
  failed: list(`
    I liked yours. I came over twice, but you were talking.
    Have a doughnut. There are always too many.
    I'd like a proper look at yours when it's not so loud in here.
    We've saved you a chair.
    Somebody was asking who you are. In a nice way.
    I've brought the same board for two years. Nobody minds.
    Are you stopping for a drink after?
    I saw somebody take a photo of yours. They were shy about it.
    You put it on a table. Half of us only talk about ours.
    It always wants one more cap. Mine does, too.
    My first year, I knocked mine off the table. People were very kind.
    The numbers are for fun. I've never finished adding mine up.
    Come and sit with us. We've got crisps.
    I nearly asked to press a key. I'll ask next time.
    There's cake left. That's all I came to say.
    Nice evening, isn't it? I never want to go home from these.
    I like yours because it looks like yours.
    Tell me how you got into this, sometime. I like those stories.
  `),
};

/** Whoever has the stand with the lights. */
export const STAR = list(`
  Please, no flash. Fine, one with flash.
  I've been standing here for an hour. I'd do three more.
  They gave me the lights. I didn't even ask.
  I'm not allowed to sit down. People keep asking things.
  Anything looks good with lights on it. Don't tell them.
  Somebody cried a bit earlier. It was me.
  I polished it on the way here. And when I got here. And just now.
  One at a time, please. I've always wanted to say that.
  You can ask. Everybody asks. It's the answer that upsets them.
  My mum's seen the photos. She says well done, and what is it.
  I've answered the same four questions all evening. Ask me a fifth.
  They put a lamp on it. I've never had a lamp.
  I'll be impossible at work on Monday.
  Last year I was in the corner by the toilets. Look at me now.
  Don't lean on the table. Sorry. I say that in my sleep now.
  I don't know who any of these people are. They all know my switches.
  I had a speech. Nobody's asked for the speech.
  My shoes don't match. Nobody's going to look at my shoes.
`);

// --- behind the other tables ---------------------------------------------------------------------

export const MAKERS = list(`
  Raffles for these open next week. Tell your friends, or keep quiet.
  One of these took eleven tries. I won't say which.
  You can hold it. Two hands, please.
  I pour on Sundays and sand until Friday.
  These go up next week. No, I can't put one aside.
  The fumes are fine. I have a fan now.
  Go ahead, pick it up. They're tougher than they look.
  That colour took three weeks. The first one was an accident.
  Everybody asks how long they take. Longer than that.
  I dream in little shapes now.
  I've got resin on this shirt. I've got resin on all my shirts.
  I keep the ones that go wrong. They've got their own shelf.
  I do the small parts with a magnifying glass and no coffee.
  If you win one, pay soon. I can't start the next lot until you do.
  People send me photos of them on their keyboards. That's the best part.
  I drew that one on a bus ticket.
  My kitchen's a workshop now. We eat out.
  You get an email if you win. If you don't, you get my sympathy.
  I've been asked for a duck again. One day.
  Dust. That's the whole job. Keeping dust out.
  The best one's always the one I nearly threw away.
  I named them after people I went to school with. They don't know.
  Some of these I can't make again. The mould's had enough.
  I'm not tired. This is my face.
  I only make what fits in an evening. The evenings got longer.
  A few went in the bin before this lot. You don't need to know how many.
  Tell me which one you like. Don't say all of them.
  I'd do bigger runs, but I'd need more hands.
  They said get a hobby. Now I need a hobby.
  Somebody wears one of mine on a chain. I quite like that.
  Be kind to the box. I fold the boxes as well.
  I pack them myself, with too much tape. Sorry about the tape.
  I measure everything in grams. I weighed my dinner last night.
  My neighbour thinks I'm a dentist. It's the drill.
  I said I'd do fewer this time. This is fewer.
  Ask me why that one's smiling. I don't know either.
`);
/** The same, at the last meetup of the season. */
export const MAKERS_LAST = list(`
  These are for next season. You're the first to see them.
  I made extra for the convention. I did not make enough.
  Six hours of sleep since Tuesday. Ask me anything.
  That's the season. I'm going to sleep until it rains.
  Next year I'm getting help. I say that every year.
  I met somebody who's got forty of mine. I had to sit down.
  Don't lift the cloth. It's an ironing board.
  Thank you for coming over. I mean it. My feet mean it as well.
  I'm off to look at the others in a minute. I've not left this spot all day.
  People keep saying see you online. I'm right here.
  I brought a chair this year. That's how you learn.
  Next year's already sketched. It's on the back of a train ticket.
`);
export const SOLD_OUT = list(`
  Sold out. I have stickers.
  All gone in ten minutes. Take a card.
  I only brought the display ones. They're not for sale. I've had to say that a lot.
  You should have been here at six.
  There's nothing left but me, and I'm not for sale either.
  Somebody asked to buy the tray. I'm thinking about it.
  They went before I'd taken my coat off.
  I've got a photo of what was here. Want to see it?
  I could pour you one by Thursday. No. Friday. No.
  All gone. I've been tidying the leaflets.
  I kept one back for my mum. She's swapped it.
  Next month. I keep saying next month. My hands hurt.
`);

/** A maker, about the cap you are looking at. */
export const THEIR_WORK = list(`
  Good eye. That one nearly didn't come out of the mould.
  Everybody goes for that one second. First they pretend.
  That's the one I'd enter for.
  Turn it round. The back's my favourite part.
  I had the radio on for that one. You can sort of tell.
  That one's brother is in my bin.
  Nobody had picked that one up yet. I was starting to worry.
  That took a long evening and a short temper.
  I'm quite pleased with that one. I don't say that.
  I mixed that colour twice. The second time I wrote it down.
  That's an odd one. I like the odd ones.
  It looks better on a key than on a tray. They all do.
  That one was meant to be something else. It won.
  My sister chose the name. I just do the hard part.
  I've looked at that one so long I can't see it any more. Is it good?
`);
export const THEIR_ONLY = list(`
  There's one. That's it. There won't be another.
  Just the one. I took a photo, so I'd believe it.
  That's the only one. I carried it here in a sock.
  One of one. I won't lie to you about your chances.
`);
export const THEIR_THREE = list(`
  Three of those. I wanted four. The fourth had other ideas.
  Only three. I'll be sad when they go, and then I'll be paid.
`);
export const THEIR_MANY = list(`
  Twenty-five of those. That's a lot, for me.
  I made twenty-five. My hand still clicks.
`);
export const THEIR_WIDE = list(`
  It's a wide one. Check you've got the key for it.
  That's a lot of resin. I had to pour it with both hands.
`);
export const THEIR_TOPRE = list(`
  That's a Topre stem. You'd be amazed how many people don't check.
  Topre only, that one. There are dozens of us.
`);

export const TESTER = list(`
  Press them all. Everyone does.
  Start with the loud one. You were going to anyway.
  If you like the clicky one, please don't work near me.
  Close your eyes. Press two. Tell me which is dearer. They never can.
  You'll come back to the same one. Everybody does.
  I've heard every one of these today. I'm hearing them now.
  People pick a favourite, then ask the price. Do it the other way.
  If one's missing, it's in somebody's pocket. It's always the heavy one.
  You've got five minutes. Then your fingers start lying to you.
  Some of these aren't made any more. Press them nicely.
  No, I don't have a favourite. It's that one.
  Press it more than once. Nobody types one letter.
  Don't read the name first. Everybody reads the name first.
  Somebody's been here since we opened. They're on their second lap.
`);
export const RAFFLER = list(`
  They're free. No, you can't have two.
  All the prizes are real. I checked them, twice.
  Somebody has to win it. Might as well be you.
  Keep hold of your ticket. I can't read my writing.
  Last time the big one went to somebody who'd gone home.
  One each. It says so on the sign I haven't put up.
  I've done this for years. Nobody's ever thanked the box.
  That used to be a salad spinner. It's had a promotion.
  Check your number. Now check it again. People get excited.
  My nephew won once. We don't let my nephew in any more.
  If you win, shout. I'm a bit deaf on this side.
  No, I can't tell you the number. I don't know the number.
  Every prize was given by somebody. Be nice to it.
  I do like a draw. It's the only time you're all quiet.
  It's luck. Don't let anybody sell you a system.
  You can blow on the ticket. It doesn't help. Everybody does it.
  I've brought my good voice for this.
`);
export const CASTERS = list(`
  Pick a mould, pick your pots. I'll do the scary bit.
  Everybody's first one is ugly. Everybody keeps it.
  Gloves on. No, the other ones. You'll see why.
  Pick any colours you like. I've seen worse.
  It sets under the lamp in a minute. Sanding is most of this job.
  Sleeves up. Further. You'll thank me.
  I've done this a thousand times. I still hold my breath.
  Nobody's ever made a boring one. They've tried.
  Mind the floor. It's sticky. It's been sticky for years.
`);
/** Once you have cast yours. */
export const CAST = list(`
  You've had yours. Go and show it to somebody.
  Hold it up to the light. Everybody does.
  It's as hard as it'll ever be. You can stop poking it.
  One each, or we'd be here until morning.
`);

// --- the raffle and the casting bench, while something is going on ---------------------------------

export const DRAW = {
  open: list(`
    Tickets out, everybody.
    Quiet at the back. Here we go.
    I'm not looking. Nobody can say I looked.
    Everybody find your ticket. It's in the other pocket.
    Here we go. Hold on to somebody.
    Is everybody ready? I'm not, but here we go.
    If I drop it, we start again.
    Eyes on the box, please.
    No talking while it's turning. It's bad luck.
    Good luck, everybody. I mean that for all of you.
  `),
  first: list(`
    First, {prize}.
    We'll start with {prize}.
    To warm you up, {prize}.
  `),
  next: list(`
    Next up, {prize}.
    Now for {prize}.
    And this is for {prize}.
    Who wants {prize}?
  `),
  last: list(`
    Last one, {prize}.
    One to go, and it's {prize}.
    And finally, {prize}.
  `),
  yours: list(`
    That's you! Come and get it.
    You've got it! Don't drop it.
    It's yours! They all hate you now.
    You! Yes, you! Stop looking behind you.
    That's your number! Mind the cables.
    Well, look at that. Come up, come up.
    That's you, that is! Give them a hand, everybody.
    We have a winner, and they look terrified.
    Yours! Quick, before somebody says they dropped a ticket.
    There you are! Both hands, please.
  `),
  theirs: list(`
    There, by the door! Well done.
    Somebody's screaming. That'll be the one.
    Over here! Mind the tables.
    That one goes to the back row.
    A hand up at last. Congratulations.
    There, at the back! Somebody wake them up.
    You, with the bag. The other bag. Yes!
    That's a hug, that is. Two hugs.
    Somebody's jumping. I'll take that as a yes.
    Right at the front! You could have just reached over.
    It's the one who never wins. They'll have to stop saying it.
    Come on up! No, leave the keyboard.
    A first-timer! It's always a first-timer.
    They're checking it twice. Yes, it's you!
    Lovely. Somebody's mum is filming.
    Not you. Not you. You, there!
    It's gone to the one eating. Take your time.
    They've gone very quiet. That'll be a winner.
  `),
  won: list(`
    That's everything. Look after it.
    That's the lot. Straight into your bag with it.
    Well, you've had a good night. Go and sit down.
    That's all of it. You can breathe now.
    We're done. Try not to tell everybody. You're going to tell everybody.
  `),
  lost: list(`
    That's everything. Better luck next time.
    That's the lot. Keep the ticket, it's a nice bookmark.
    That's everything. It wasn't you. It's hardly ever anybody.
    All gone. Thanks for being a good sport.
    That's all of it. You've still got your health.
    We're done. Somebody had to not win it.
  `),
};

export const POUR = {
  start: list(`
    Stand back a bit. It smells.
    Here it goes. Nobody sneeze.
    Nice and slow. It's not a pint.
    Don't talk to me for a second. Right.
  `),
  second: list(`
    And the other one. Slowly.
    Now the second one. Watch the edge.
    Here comes the other. Don't jog the table.
  `),
  tap: list(`
    Now we shake the bubbles out.
    There's always bubbles. Out you come.
    A good rattle. This is the fun part.
  `),
  lamp: list(`
    Don't look at the lamp.
    Lamp on. Look at me, not at that.
    Eyes away. It's brighter than you think.
  `),
  out: list(`
    It came out! They don't always come out.
    Look at that! It's even got corners.
    There it is. You made that. I only did all of it.
    Ha! That's a keycap. That's really a keycap.
  `),
};

// --- the cat café, the sorting office and the funfair -------------------------------------------------

/** What they are called over their tables, and what the people behind them say when you come up. */
// `says` is for as long as there is something to do at it, and `done` for when there isn't.
export const EVENTS = {
  strays: { name: 'Lost caps', says: list(`
    Three this week. Last week it was a whole keyboard.
    They were under the sofa, with half a sausage.
    I know which cat did it. I can't prove it.
    I've washed them. Don't ask me what in.
    Somebody's missing these. They're all too polite to say.
    I found one in a shoe. It wasn't even my shoe.
  `), done: list(`
    They've all gone home. The basket feels a bit big now.
    That's everybody. The cats are looking at the next keyboard.
  `) },
  counter: { name: 'Post counter', says: list(`
    Name? No, don't tell me. You've got the look of a big order.
    I can have it out before the van's even loaded.
    You don't need the card through the door. I am the card.
    It'll only sit in a van all night. You may as well have it.
    Sign here. And here. That one's just for me.
    I've seen your name a lot this month. I'm not judging.
  `), done: list(`
    You've had yours. I've got nothing else for you but conversation.
    You're all signed for. Go on, they're waiting to see it.
  `) },
  parcels: { name: 'Unclaimed parcels', says: list(`
    Nobody's come for these. I've sent four cards.
    The labels fell off. The ledger's all we've got.
    You can shake them. I'm not supposed to say that.
    One of them's good. I don't know which. I've shaken them all.
    Take one. I'm tired of dusting them.
    They've been here longer than the kettle.
  `), done: list(`
    One each, I'm afraid. I'll be dusting the rest until spring.
    You've had yours. The others are staying with me and the kettle.
  `) },
  claw: { name: 'Claw machine', says: list(`
    It's fair. I've had it looked at. By me.
    Everybody aims for the big one. Everybody.
    Don't thump the glass. It thumps back.
    I fill it myself. It's the best part of my week.
    The claw's got a mind of its own. It's a kind one.
    Line it up, let it go, and don't breathe.
  `), done: list(`
    You've had the lot! I've never seen the back of it before.
    It's empty. I'll have to fill it with something else. I'm thinking socks.
  `) },
  weigh: { name: 'Guess the weight', says: list(`
    Have a good look. No picking it up. I'm watching your hands.
    Last night somebody said nine kilos. I had to sit down.
    They're always heavier than you think. Apart from the light ones.
    I weigh them myself. Then I weigh myself. We don't mention that.
    You can't tell from the price. I've tried.
    It's all in the case. Or it isn't. That's a hint.
  `), done: list(`
    That's all of them weighed. The scales need a sit-down.
    I've nothing left to weigh. Don't look at me like that.
  `) },
  feel: { name: 'Find the heaviest', says: list(`
    Five switches, one finger. Go on.
    I've taken the names off. People cheat with names.
    Slow down. It isn't a race. It's a queue, but it isn't a race.
    Your finger knows. Your head just gets in the way.
    One of them's built like a gate. Find me the gate.
    Press them all twice. The first time you're only being polite.
  `), done: list(`
    That's every tray. Your finger can have the night off.
    No more trays. You've pressed everything I own.
  `) },
  prizes: { name: 'Prizes', says: list(`
    Tokens only. I can't do cards. I can't do chat, either.
    Everything's real. The teddies aren't for sale, they live here.
    Have a look. Take your time. I'm here until it rains.
    The good one's on the top shelf. It always is.
    You can't take tokens home. Well, you can. They're not worth much.
    Somebody bought the lot once. I went home at seven.
  `) },
};

/** Whoever is missing a cap, and you hold one out to them. */
export const STRAY = {
  colour: list(`
    Not mine. Mine goes with the {colour} one on my board.
    No, mine's {colour}. I've got another like it here.
    Sorry, no. Look for something {colour}.
  `),
  maker: list(`
    Not mine. Mine's by {maker}. I've got another of theirs here.
    No, but close. Well, not close. Mine's by {maker}.
    Sorry, no. I'm missing one by {maker}.
  `),
  cash: list(`
    That's the one! Here, have this. Don't argue.
    You found it! Let me give you something for it.
  `),
  cap: list(`
    My cap! Take this one. No, really, I've got a drawer.
    You star. Here, have one of mine. Fair's fair.
  `),
  word: list(`
    That's it! I'll be telling everybody about you.
    You're a good one. I'll put in a word for you.
  `),
  all: list(`
    All three! And only one of them's been chewed.
    That's the lot. The cats send their regrets. They don't, really.
    Everybody's got theirs back. Same time next week, I expect.
  `),
};
/** The two tables at the sorting office. */
export const POST = {
  here: list(`
    There you are. That's one less for the van.
    All yours. Mind the tape, it bites.
    That's everything with your name on it. I counted twice.
  `),
  none: list(`
    Nothing in your name tonight. I looked under it, too.
    There's nothing here for you. It's nice of you to visit, though.
  `),
  late: list(`
    It's gone on the van now. It'll be with you on Mail Day.
    You've just missed it. Your post's gone out.
  `),
  weigh: list(`
    That's what it weighs. The scales don't have opinions.
    There. I'd charge you for that if I could.
  `),
  shake: list(`
    Go on, give it another. Nobody's looking.
    Careful. Well, not that careful.
  `),
  read: list(`
    Hold it to the light. There, that's a postmark.
    Lovely clear stamp, that. You don't often see them.
  `),
  best: list(`
    That's the one. I'd have put money on the other.
    Well, look at you. That was the good one.
    You've done this before. That's the best of them.
  `),
  kept: list(`
    Somebody's loss. It's nice that it's going somewhere.
    There you go. It's been waiting for you, I reckon.
    That's a good home for it. I'll cross it off.
  `),
};
/** And everybody at the funfair. */
export const FAIRGROUND = {
  down: list(`
    Here it goes. Nobody lean on anything.
    Down she goes.
    That looked straight to me.
  `),
  got: list(`
    It's got it! It's actually got it!
    Up it comes! Hands under, hands under!
    That's a clean grab. I'm slightly annoyed.
  `),
  missed: list(`
    Ooh. That was close. Here, have a token back.
    It had it. It had it! No, it didn't. One token back.
    Nothing but air. Never mind, take a token back.
  `),
  spot: list(`
    On the nose! Do you do parties?
    Spot on. I'm checking your pockets for scales.
    You're good. You're very good. I don't like it.
  `),
  near: list(`
    Not far off. That'll do for me.
    Close enough. I've seen experts do worse.
    Near enough to be proud of.
  `),
  far: list(`
    Not quite. It fools everybody, that one.
    Ah, no. It's all right, it doesn't mind.
    You were miles off, but you said it nicely.
  `),
  heaviest: list(`
    That's the one. That's the gate.
    You've got it. What a finger.
    Spot on. You could do this for a living. I do.
  `),
  second: list(`
    That's the next one down. So close.
    Second heaviest. Your finger blinked.
  `),
  light: list(`
    That one? A moth could press that one.
    Not that one, no. Have a token anyway.
    No, but I like how sure you were.
  `),
  bought: list(`
    Good choice. I'd have had that one.
    It's yours. Mind the wasps.
    Sold! Well, swapped. For tokens. You know what I mean.
  `),
};

// --- trying a keyboard, and asking about a cap -------------------------------------------------------

/** When you press their keys. */
export const TAPPED = list(`
  Go on, type something.
  Lubed by hand. All of them.
  Nice, isn't it?
  That's the tape you can hear.
  Everyone presses that one.
  Careful, it's plugged in.
  You've got a light touch.
  Again. Go on, again.
  Try the Enter key. That's the good one.
  I think you've just sent an email.
  Do the whole alphabet. I've got time.
  Everybody types hello. You'd be the first who didn't.
  You can hit it harder than that.
  That's how I know you're one of us.
  Don't stop on my account.
  You'll leave a fingerprint. It's fine. I've got a cloth.
  I could listen to that all day. I do.
  The corner keys sound different. See if you can hear it.
  No, that's not broken. That's the sound.
  I've got a recording of that. It's forty minutes long.
  You hold your hands nicely.
  Somebody typed their whole address on it earlier.
  That key's been pressed more than my doorbell.
  Everybody ends up at the space bar.
  Two hands, if you like.
  I'd know that sound anywhere.
  It sounds better when you're not trying.
  That's my favourite key. How did you know?
  Slowly. You're not late for anything.
  Type your name. Everyone does, in the end.
  You type like somebody with a deadline.
  Stop. Listen. Lovely. Carry on.
  If it types back, tell me.
  I'd offer you a chair, but then you'd never leave.
`);
/** The same, by the kind of switch. */
export const TAPPED_KIND = {
  clicky: list(`
    There it is. That's why I live alone.
    You've woken somebody up.
    Click. Lovely. Click.
    My neighbours know when I'm typing. They know what I'm typing.
    That's not a bug. That's two noises for the price of one.
  `),
  silent: list(`
    You did press it. I promise.
    Nothing. Beautiful, isn't it?
    Lean in. Further. That was it.
    I can type all night and nobody knows.
    I thought it was switched off, the first time.
  `),
  tactile: list(`
    Feel that? That's the bump.
    There's a bump, and then you're through. Like a door.
    Press it halfway. Now you see.
    The bump tells you when to stop. I never stop.
  `),
  linear: list(`
    Straight down. Nothing in the way.
    No bump. You just sort of arrive.
    It doesn't argue. That's what I like about it.
    Smooth, isn't it? You're allowed to say it's smooth.
  `),
};

/** About a cap of theirs, whether or not it is for sale. */
export const ASKED = list(`
  That one took me a year.
  Won it on my first try. Nobody believes me.
  Swapped it for two others. No regrets.
  It was a present. To me, from me.
  I check the raffles every day because of that one.
  Second-hand. Don't ask what I paid.
  It's nicer in daylight.
  It's looking at you. It does that.
  I've had it on four keyboards. It's never liked any of them.
  That was number fourteen. The other thirteen raffles don't count.
  It came in a box the size of a microwave.
  I got the email on a bus. I got off the bus.
  My sister picked that one. She's got better taste than me.
  You can't see it from there, but the back's good too.
  I thought it would be bigger. Everybody thinks that.
  I paid the invoice before I'd finished reading it.
  I can't say its name out loud. I've only ever read it.
  It fell behind the desk for a month. We were both fine.
  I've got a photo of it next to a coin. Everybody needs one of those.
  I entered on my phone, in a lift, with one bar.
  It's been through the post twice. The first time it went without me.
  It's the only one my dad likes. He calls it the little fella.
  I'd forgotten I'd entered. Best email I've ever had.
  Somebody offered me three for it. I said three what?
  There's a tiny scratch on the left. Now you'll always see it.
  It matched for about a week. Then I changed everything else.
  I bought it tired. It was the right decision.
  I showed it to my doctor. She asked if it was food.
  I turn that one round when I'm cross with it.
  I learned what a stem was because of that one.
`);
/** One they are keeping. */
export const ASKED_KEPT = list(`
  I nearly sold it once. Never again.
  Look at that one all you like. It's staying.
  I'd sell the desk first.
  Everybody asks. It's always no. I do like being asked.
  My name's on the bottom. In pencil, but it's on there.
  If I sold it, I'd spend ten years finding it again.
  My niece gets that one when I'm gone. She's six. She's asked twice.
  That one isn't going anywhere. Neither am I, by the look of it.
`);
/** One with a price on it. */
export const ASKED_SELL = list(`
  That one can go. I've had my fun with it.
  I need the money for another one. You know how it is.
  I've got two. One of them should see the world.
  Out with the old one, in with the next one. That's the old one.
  I've looked at it enough. Your turn.
  It never matched anything I own. It might match you.
  I'll be sad for a day. Then I'll buy something.
  Make me an offer. No, wait, I've already put a price on it.
`);
/** One they would only swap. */
export const ASKED_SWAP = list(`
  I won't take money for that. Show me something instead.
  Not for cash. I'd only spend it. What have you got?
  It came from a swap, so it leaves in a swap.
  Money I've got. Well, I haven't. But I'd rather have a cap.
  It's a trade or nothing. It's a rule. I made it up just now.
`);
/** One that you have just bought or swapped for. They have it until everybody packs up. */
export const ASKED_YOURS = list(`
  That one's yours. I'm only minding it.
  You've bought that. I'm allowed to look at it until we pack up.
  I'd started to miss it already, and it's still here.
  Yours. I've told the others.
`);
export const ASKED_ONLY = list(`
  That's the only one there is. Breathe over there.
  One of one. I had to read the email four times.
  There isn't another. I've looked. I still look.
  I've washed my hands twice today. Both times were for that.
`);
export const ASKED_THREE = list(`
  There are three. I know where the other two live.
  One of three. We've got a group chat.
`);
export const ASKED_MANY = list(`
  There are twenty-five of them. I like knowing the others are out there.
  Twenty-five of those. I've met four of the owners. Nice people.
`);
/** A colorway that everybody wants, and one that nobody does. */
export const ASKED_WANTED = list(`
  Everyone wants that colour. I wanted it first. Write that down.
  I've had eleven messages about that one. This week.
  I shut the window when that one's out.
`);
export const ASKED_UNLOVED = list(`
  Nobody else wanted that one. That's why I did.
  People walk straight past it. More for me.
  It's an acquired taste. I acquired it.
`);
export const ASKED_WIDE = list(`
  That one only goes on a wide key. It makes the others look shy.
  It's twice the cap, and twice the dusting.
  I had to measure the key first. Then I measured it again.
`);
export const ASKED_TOPRE = list(`
  Topre only. I had to buy the keyboard as well.
  It doesn't fit anybody else's. That keeps it safe.
`);

// --- dealing ------------------------------------------------------------------------------------------

/** All of these say when it changes hands, because it isn't now. */
export const DEAL = {
  sell: list(`
    Got any {wants}?
    I'm after {wants}. Have you got any?
    You don't have any {wants}, do you?
    Show me what you've got. I like {wants}.
    If it's {wants}, I'm listening.
  `),
  swap: list(`
    What have you got?
    Go on, then. What's in your bag?
    Show me. I might surprise you.
    What would you give me for it?
    A swap? I like a swap.
    I never say no to looking.
  `),
  cap: list(`
    {name} is yours. I'll wrap it for you later.
    Sold. {name} goes home with you when we pack up.
    It's yours when we pack up. Look after {name} for me.
    Done. I'll miss {name}. Let me have it until we pack up.
  `),
  set: list(`
    It's yours. I'll pull the keycaps when we pack up.
    Sold. Give me until we pack up, I've got to pull every key.
    Done. They come off when we pack up. Bring a bag.
  `),
  gear: list(`
    It's yours. Come and get it when we pack up.
    Sold. I'll need it until we pack up, then it's all yours.
    Done. Find me when we pack up, and bring both hands.
  `),
  sold: list(`
    Here's your {price}. I'll pick it up when we pack up.
    {price}, as agreed. I'll come round for it when we pack up.
    There. {price}. I'll fetch it at the end, so don't let anybody touch it.
    Count it. {price}. I'll be over when we pack up.
  `),
  keen: list(`
    Just what I wanted. Here's your {price}. I'll fetch it when we pack up.
    Finally! {price}. I'll be over the minute we pack up.
    I've looked everywhere for one. {price}, and I'll fetch it at the end.
  `),
  swapped: list(`
    Deal. We'll swap when we pack up.
    Shake on it. We'll swap at the end.
    Deal. Nobody's allowed to cry. We'll swap when we pack up.
    Done. I'll bring it round when we pack up.
    I think we've both done well. We'll swap when we pack up.
  `),
  /** And if nobody has seen your board yet, it changes hands there and then. For anything but a cap they have a second one with them, which stays on the table. */
  now: {
    cap: list(`
      {name} is yours. Go and put it on, I want to see it.
      Sold. {name} is yours now, so be nice.
      It's yours. Look after {name} for me.
      Done. I'll miss {name} a bit. Go, before I change my mind.
    `),
    set: list(`
      They're yours. I've got a second set with me, so take them now.
      Sold. I brought two, so you can have yours right away.
      Done. Go and put them on. I'll time you.
    `),
    gear: list(`
      It's yours. I've got another one with me, so take it now.
      Sold. I brought two. Don't ask why.
      Done. There you go. Bring both hands.
    `),
    sold: list(`
      Here's your {price}. I'll take it now, before you think about it.
      {price}, as agreed. Pleasure.
      There. {price}. It's in good hands.
      Count it. {price}. And don't look so sad.
    `),
    keen: list(`
      Just what I wanted. Here's your {price}.
      Finally! {price}. I know exactly where it goes.
      I've looked everywhere for one. {price}, and you can't have it back.
    `),
    swapped: list(`
      Deal. Here you go.
      Shake on it. Now it's yours.
      Deal. Nobody's allowed to cry.
      Done. No going back now.
      I think we've both done well.
    `),
  },
};

// --- the card with things to find, and the swap that goes round -----------------------------------------------

/** You ask somebody to sign your card. */
export const SIGN = {
  yes: list(`
    Well spotted. Where do I sign?
    That's me. Have you got a pen?
    You looked properly. Nobody looks properly.
    Guilty. Give me the card.
    Yes! I was hoping somebody would ask.
    You found it. My signature's terrible, sorry.
    That's the one. There you go.
    I've been waiting all evening for that.
    Correct. I'm signing it big.
    It is. You've got good eyes.
  `),
  no: list(`
    Not mine, sorry. Try somebody else.
    I wish. That's not me.
    No, and now I want one.
    You're guessing. I can tell.
    Not here. Have another look at the others.
    That isn't mine. Nice try, though.
    Not me. That's my turn gone, too.
    Sorry, no. Everybody only signs once.
    Close. Well, no. Not close.
    I'd love to say yes. It's no.
  `),
};

/** People who have a cap to swap and are after one particular other one, and those who aren't. {colour} is a word like green. */
export const TALK = {
  colour: list(`
    Something {colour}. Somebody here has the one, I'm sure of it.
    It has to be {colour}. I've got a gap that shape.
    I'm after a {colour} one. I saw it when I came in.
    One {colour} cap, that's all. It went past me at the door.
    I only came for something {colour}. It's in here somewhere.
    A {colour} one. My row's wrong without it.
    You'll laugh. I need something {colour}, and only that.
    A certain {colour} cap. I dreamt about it. Twice.
    Something {colour}. I've said it so often it sounds odd now.
  `),
  maker: list(`
    One by {maker}. Somebody's got it in their pocket.
    I want the {maker}. I know it's here tonight.
    It has to be by {maker}. I'm like that.
    There's one by {maker} in this room. I can feel it.
    I'm after one by {maker}. It's the only thing on my list.
    Somebody brought one by {maker}, and I lost sight of them.
    Anything by {maker}. Well, not anything. The one that's here.
    I missed the {maker} raffle. Somebody here didn't.
    One by {maker}. I've been round the room twice.
  `),
  colour2: list(`
    And {colour}. Any other colour, I'll pass.
    The {colour} one. The others I can live without.
    It's {colour}. That's how you'll know it.
    Properly {colour}. Not nearly {colour}.
    It's the {colour} one. Don't bring me another.
    It was {colour}. I only saw it for a second.
    The {colour} one. I've had the talk with my wallet.
    It's got to be the {colour} one. I've measured.
    It's {colour}. I'd know it anywhere.
  `),
  maker2: list(`
    It's by {maker}. I checked.
    By {maker}. I'd swap for that and nothing else.
    One of {maker}'s. I'd know the bottom of it.
    It's one of {maker}'s. That's the whole point.
    By {maker}. Bring me another maker's and I'll cry.
    It's a {maker}. I've got a shelf ready.
    By {maker}. I missed it the first time round.
    One by {maker}. My other half's been warned.
    By {maker}, or I go home with what I've got.
  `),
  gives: list(`
    This. It's been in my pocket all evening.
    This one. It's lovely, it just isn't me.
    I'd give this for it. Mind, it's warm.
    This. I don't sell it, I swap it.
    Here. It deserves a better row than mine.
    This one. I've had two years with it. It's time.
    I brought this. Money's no good, I'd only spend it.
    This. Fair's fair, they're worth about the same.
    You can hold it. This is what I'd swap.
  `),
  notme: list(`
    Me? Nothing. I've got everything I need tonight.
    I'm not after anything. I'm not even sure why I came.
    Nothing tonight. I promised somebody.
    Oh, I'm only here to look.
    Nothing I haven't already got two of.
    No swaps for me. The last one hurt.
    I'm done for the year. Ask me next year.
    I've got all mine. Well, all that fit.
    Not me. I came with one bag and I'm leaving with one.
    I'm after a chair, if you see one.
    Nothing. My shelf's full and so's the other shelf.
    I'm happy as I am. It's very odd.
  `),
  /** Who else to try. */
  ask: list(`
    {who} is looking for something, though.
    Try {who}. They've asked everybody but you.
    {who} asked me the same thing before.
    You want {who}. They've got one to swap.
    {who} has been round the room twice. Ask them.
    Have you talked to {who}? They're after something.
    {who} wouldn't stop talking about a swap.
  `),
  /** Once you have been to everybody who is. */
  all: list(`
    I think you've talked to everybody who's looking.
    That's all of them, as far as I know.
    You know more than I do by now.
    Nobody else that I've heard of. You've got them all.
  `),
  /** Three people who can't help each other. */
  wrong: list(`
    Nobody here has the one I'm after.
    That's not what I'm looking for. Any of it.
    They're lovely caps. None of them's mine.
    So who's got the one I want?
  `),
  /** And three who can. */
  right: list(`
    That's it. That's the one! Where have you been all night?
    You had it? You were next to me at the door!
    I can't believe it. All three of us. You're a genius.
  `),
};

// --- people talking to each other at a meetup, while you walk past -------------------------------------

export const OVERHEARD = talks(`
  Is that the one from the raffle? | It's the one from the other raffle.
  How much was it? | How much do you think? | Oh no.
  I'm only looking. | You're holding your wallet.
  Smell this. | Is it supposed to smell? | No.
  What do you do? | Caps, mostly. | I meant for work.
  That's cream. | That's beige. | We've been friends for ten years.
  I'm selling everything. | Can I have first look?
  Do you type on it? | I've pressed it.
  My group buy shipped! | Which one? | I don't remember.
  Have you seen my ticket? | You're wearing it.
  That one's got eyes. | They've all got eyes. | I know. I counted.
  I could make that. | Go on, then. | I could buy that.
  Who's that by? | Read the label. | I like it more if I don't know.
  One more lap and then we go. | You said that at seven.
  I brought my girlfriend. | Where is she? | Buying a keyboard.
  Is it heavy? | The bag's got wheels.
  What's it made of? | Regret. | And brass.
  Is thocky a word? | It is in here.
  They let me press it. | What was it like? | Short.
  I've got that one. | Which one? | All of them, I think.
  Are those snacks for everyone? | Those are keycaps.
  I nearly bought it. | What stopped you? | Somebody bought it.
  I can hear the difference. | Which is better? | I didn't say that.
  How many have you got? | On me?
  My wife's picking me up later. | Does she know? | She knows about some of it.
  That keyboard's better dressed than me. | It cost more.
  What's the plan? | Look casual. Walk past it again.
  I lubed all of it. | The switches? | And the door.
  You said no more keyboards. | This is a deskmat.
  Is it rare? | There are three. | So no.
  Take a photo of me with it. | With you in it? | Not much of me.
  When does yours arrive? | What month is it?
  I've got a cap that looks just like you. | Is that nice? | It's a frog.
  They said no touching. | Who did? | Everybody. At once.
  Is this the queue? | It's a queue.
  I know all of those words. | But? | Not in that order.
  I'd never pay that. | You paid that. | That was different.
  Which one's the Esc? | The one with the face.
  What are you saving for? | The thing after this thing.
  Who needs two of them? | I've got two. | I didn't know that.
  My hands are cold. | Type something.
  Do you think anybody noticed? | The price? | My haircut.
  I learned to solder last week. | What happened to your thumb?
  Don't say the price out loud. | Why? | It can hear you.
  I'll regret it if I don't. | And if you do? | That as well.
  My mum thinks it's a calculator. | What did you say? | I said thank you.
  That's an old one. | How can you tell? | I'm an old one.
  First time? | Is it obvious? | You asked what it does.
  You smell of resin. | Thank you.
  I've swapped mine. | For what? | I'm not sure. I got excited.
  I can stop whenever I like. | Stop now. | I don't like.
  Did you see that one over there? | Four times. | Shall we go again?
  What's your endgame? | Being buried with it.
  Do they wash? | Do you?
  That's a lot of money for a key. | It's a small sculpture. | That does a key's job.
  I had one like that. | What happened? | Rent.
  Can you hear that? | That's your phone. | It's a raffle.
  Do you want to hold it? | I daren't. | Good answer.
  I said I'd be home by nine. | Which nine?
  What's a Topre? | How long have you got? | Ten minutes. | Not enough.
  Are you two together? | We're in the same group buy.
  Is it finished? | It's never finished. | It hasn't got an Enter key. | Oh. No, then.
  Did you lock the car? | We came by bus. | Did I lock the bus?
  You've got something on your face. | Where? | It's a smile.
  How's your mum? | She's got an Alice now.
  I dreamt about this place. | Was I in it? | You were a chair.
  Are you hungry? | I had a mint in March.
  Who was that? | No idea. | You hugged them. | They started it.
  What time is it? | Late. | How late? | Raffle late.
  Is that your real hair? | It's somebody's.
  I've lost my coat. | You're in it. | Whose is this, then?
  My knee hurts. | Which one? | The one I like.
  Do you believe in ghosts? | I believe in that one. | That's a keycap.
  I've stopped biting my nails. | How? | I bite the bag now.
  Smile! | I am smiling. | Smile more. | That's all of it.
  Where's the exit? | Through the gift shop. | There's a gift shop?
  My phone's dead. | What happened? | I looked at it.
  You look tired. | This is me rested.
  Did you hear that? | What? | Never mind. It's gone.
  I made a list. | What's on it? | "Make a list."
  How was the drive? | I was in the boot. | Why? | Legroom.
  We should do this more. | We do this every week. | More, though.
  Is that a new jumper? | It's an old one. I turned it round.
  I'm cold. | Stand by the lights. | Now I'm hot. | Stand by me.
  What's your star sign? | Exit.
  He never says hello. | That's a cardboard cutout. | Still.
  I've got a stone in my shoe. | Take it out. | We've bonded.
  Do you want half? | Of what? | I don't know yet.
  I told her I'd be ten minutes. | When? | Easter.
  Can you hold this? | What is it? | Just hold it. | It's warm.
  Are we lost? | It's one room. | Are we, though?
  I like your bag. | Thanks. It's a pillowcase.
  My dog can count. | Up to what? | He won't say.
  What's that smell? | Success. | It's burning. | Slightly.
  Guess who I saw! | Who? | You were meant to guess.
  I'm on a budget. | How's it going? | It's over there. I waved.
  Did you eat my crisps? | What crisps? | The ones you're eating.
  Is it Tuesday? | It's Saturday. | It feels like Tuesday.
  Can you whistle? | No. | Nor can I. | Good talk.
  I bought a plant. | What sort? | Dead, now.
  Have we met? | Every month. | I thought so.
  That's a big sandwich. | It's for both of us. | Who's both?
  Read me the label. | "Do not lick." | What else does it say?
  My neighbour's got a drone. | What does he do with it? | Waves.
  I can't feel my feet. | Those are my feet. | That's a relief.
  Want to see a trick? | Go on. | That was it.
  What would you save in a fire? | You. | And then? | The brass one.
  I'm learning French. | Say something. | "Clavier." | Ooh.
  Do I look worried? | A bit. | Good. I'm very worried.
  She proposed! | What did you say? | "How many pieces?"
  I've been up since five. | Why? | The bin men. And hope.
  Where did you get those shoes? | I woke up in them.
  We need milk. | We're at a meetup. | We still need milk.
  Do you ever feel watched? | It's the caps. | It's the caps, yes.
  I had a good idea earlier. | What was it? | It was good.
  Your lace is undone. | It's a slip-on. | Then whose lace is it?
  I've got a new job! | Doing what? | They'll tell me Monday.
  I'm not crying. | I didn't say anything. | It's the resin.
  What's in the box? | Another box. | And in that? | Hope.
  Is this seat taken? | It's a radiator. | Is it taken?
  My gran wants one. | A keyboard? | A meetup.
  How do you spell "tactile"? | With feeling.
  He's very quiet. | He's on silent switches.
  I nearly said hello to her. | How near? | I breathed in.
  You're standing on my foot. | Is that why I'm taller?
  Let's split up. | We'll cover more ground. | No, I meant us. | Oh.
`);
/** The same, about what is there. {star} has the lights, {who} has another table, {maker} has a stall and {cap} is the best cap on your board. */
export const OVERHEARD_ABOUT = {
  star: talks(`
    Have you seen {star}'s? | Twice. I'm going again.
    {star} got the lights. | Have you seen it? | No. | Go and see it.
    What's under the lights? | That's {star}'s. | I'll need a minute.
  `),
  who: talks(`
    {who} said I could hold it. | And did you? | I'm not washing this hand.
    {who} talked to me for twenty minutes. | What about? | Foam.
    Which one's {who}? | The one behind the keyboard. | They're all behind a keyboard.
    {who} waved at me. | That was at me. | Was it?
  `),
  maker: talks(`
    {maker} has a table. | Where? Don't point. | I pointed.
    I entered for {maker} again. | How many is that? | Let's not count.
    That's {maker} over there. | Say something. | I said hello. I meant to say more.
  `),
  // Before your board goes on show,
  before: talks(`
    Who's that? | No idea. They've brought a keyboard, though.
    Somebody's still to show theirs. | Is it good? | It's in a cloth.
    I like it when there's a new one. | New keyboard, or new person? | Yes.
  `),
  // and once they have seen it.
  passed: talks(`
    Whose is the busy table? | Theirs. Look, right there. | Act normal.
    I want what they've got. | The keyboard? | The crowd.
    Did you get near it? | I saw the space bar. | Lucky.
  `),
  cap: talks(`
    They had {cap} on it. | On a keyboard? | On an actual keyboard.
    Did you see {cap}? | I saw people looking at it.
  `),
  failed: talks(`
    I liked that one. | Did you tell them? | I'm going to.
    Shall we go and say hello? | What do we say? | Hello.
    How did it go for them? | They've been laughing since eight. | Well, then.
  `),
};

/** The same, by the place, as venues.js calls them. */
export const OVERHEARD_AT = Object.fromEntries(Object.entries({
  catcafe: `
    There's a cat on my keyboard. | Is it heavy? | It's a sixty-five.
    Is this one friendly? | Which end?
    Who's typing? | Nobody. | Then who's "mmmmmmmm"?
    I'm allergic, you know. | To cats? | To going home.`,
  sorting: `
    Is that one mine? | Is your name Fragile?
    What's in it? | Shake it. | I have. It shook back.
    Second class, that. | How dare you.
    I came for a parcel in March. | And? | I live here now.`,
  funfair: `
    Did you win anything? | A cap. | And before that? | Hope.
    I've been on the horses. | Which one? | He's called Kevin.
    Is that candyfloss? | It's a jacket. | It tastes fine.
    How much for the bear? | He's on his break.`,
  coffee: `
    What are you having? | The one with the brass plate. | To drink.
    The cat's on somebody's keyboard. | Is it typing? | Better than me.
    Is this oat milk? | It's a keycap in a saucer. | Is it oat, though?
    They spelt my name wrong. | What does it say? | "Enter."`,
  store: `
    Are you buying that? | I'm visiting it.
    Do they do returns? | On what? | This whole evening.
    I work here. | Do you? | No, but people keep asking.
    Can I try it on? | It's a keyboard. | Can I try it on?`,
  workshop: `
    Is it meant to be warm? | A bit. | How much of a bit?
    What colours did you pick? | Pink and green. | And what came out? | Brown.
    Don't touch that. | Is it wet? | It is now. So are you.
    How long till it's hard? | Till tomorrow. | I'll wait.`,
  library: `
    Can you hear that? | No. | Exactly.
    She's looking at us. | Type slower.
    My book's overdue. | Since when? | Since school.
    Is there a quiet section? | This is it. | Oh. Sorry. SORRY.`,
  arcade: `
    Who's winning? | The machine.
    Is that your keyboard? | That's the dance floor. | Mine's louder.
    Have you got a coin? | I've got a keycap. | Try it.
    That's my name on there! | You're ninth. | Out of nine!`,
  campus: `
    What are you studying? | That one, mostly.
    When do the sprinklers start? | Did you feel that?
    I had a lecture here once. | What about? | I slept very well.
    Are you a student? | For eleven years now.`,
  studio: `
    Say something. | Is it on? | It is now.
    What are they recording? | Your jacket.
    Are we live? | We've always been live.
    Can you take my hum out? | Can you stop humming?`,
  hall: `
    Who made the cake? | Nobody will say. | Don't eat the cake.
    Is the urn on? | The urn's always on.
    Who's got the key? | Which key? | Not that sort.
    It's bingo here on Tuesdays. | Is it loud? | It's vicious.`,
  ballroom: `
    Do you dance? | Only with the left hand.
    How did you get in? | There's a list. | Are we on it?
    Is that a real chandelier? | Don't sneeze.
    I hired this suit. | It's got a name in it. | Hello, Gerald.`,
  convention: `
    Where did you park? | In a different town.
    Have you seen everything? | I've seen the same aisle three times.
    What's in the goody bag? | Another bag.
    Meet you by the big keyboard. | Which big keyboard?`,
  laundromat: `
    Is that one yours? | The keyboard? | The washing.
    What's that banging? | My shoes. | And that? | Clicky switches.
    I've lost a sock. | That's a cable sleeve. | I've lost two, then.
    Is it done? | Nine minutes. | It was nine an hour ago.`,
  records: `
    Is that a limited pressing? | It's a keycap.
    What's this we're listening to? | Side two. | Of what?
    Side A or side B? | There's a side B?
    Do they do requests? | They do sighs.`,
  noodles: `
    Did you order? | A year ago. | Food, I mean.
    Is that spicy? | I can't feel my home row.
    Is that my bowl? | It's the raffle. | It was delicious.
    You've splashed the Enter key. | It's called patina.`,
  makerspace: `
    Does it work? | It lights up. | Does it work?
    Who's got the small screwdriver? | Everybody had it last.
    Is it meant to smoke? | Only the first time.
    Whose drill is this? | Nobody's. It just comes here.`,
  bowling: `
    Your go. | I'm looking at something. | It's been your go for an hour.
    Was that a strike? | That was somebody's keyboard.
    What size are your feet? | Today? A nine.
    You threw my keycap case. | It got seven, though.`,
  rooftop: `
    Don't look down. | I'm looking at the keyboards. | Good.
    Is it going to rain? | Cover the keyboard. | What about us?
    Is that my hat? | It was. | Goodbye, hat.
    You can see my house. | Is the light on? | Oh no.`,
  glasshouse: `
    What's that one called? | The plant? | The plant's got a label.
    I'm melting. | Stand by the brass one.
    That plant moved. | It wants your sandwich.
    My glasses have steamed up. | What can you see? | Hope.`,
  pier: `
    Was that a gull? | It had a keycap in its mouth. | Which one?
    Do you want a chip? | Not near that.
    Win anything? | A fish. | A toy one? | We're not sure.
    The tide's coming in. | Into where? | Our stuff.`,
  aquarium: `
    Is it feeding time? | For the fish? | For anybody.
    What does that one do? | It glows. | The fish? | Both.
    It's looking at me. | It's looking at your lunch.
    What do they do at night? | Mostly this.`,
  museum: `
    How old is it? | The dinosaur? | The keyboard.
    Is that real? | It's a cast. | So's mine.
    Don't touch the bones. | I was shaking hands.
    What did they type on? | Rocks, mostly. | Linear?`,
  nightmarket: `
    How much is that? | For you? | Oh dear.
    Have you eaten? | Twice. | Again?
    Is that a lantern? | It's a lit keyboard. | It's lovely.
    I only came for dumplings. | That's a brass plate.`,
  station: `
    Which platform? | The one with the keyboards.
    When's the next train? | You've missed it. | By how much? | Sixty years.
    Mind the gap. | It's a split keyboard. | Mind it, though.
    Was that our announcement? | It was a cough.`,
  train: `
    Where are we? | Carriage one. | I meant the country.
    Is this seat taken? | By a keyboard. | Has it got a ticket? | It has.
    Where's the buffet? | You're leaning on it.
    We've stopped. | Is this it? | It's a cow.`,
  garage: `
    Whose car is that outside? | Nina's. | It looks sad.
    What does this switch do? | Don't. | It was the door.
    Is that oil? | It's lube. | It's a lot of lube.
    Will she start? | She started in 2009. She hasn't stopped.`,
  treehouse: `
    What's the password? | There isn't one. | Correct.
    Did you feel that? | It's the wind. | It's the brass one.
    How do we get down? | One of us goes first.
    There's a squirrel on your board. | Is he any good?`,
  observatory: `
    Is that a planet? | That's a plane. | It's very bright. | It's very near.
    How far is that one? | Four light years. | So it'll ship first.
    Make a wish. | That's a plane. | It might still work.
    What's out there? | Mostly nothing. | Like my wallet.`,
  pool: `
    Can you swim? | It's empty. | That's not what I asked.
    Listen. Echo! | Everybody can hear you. | Echo!
    Where's the water? | It left. | Did it say why?
    No running. | I'm walking excitedly.`,
  skilodge: `
    Did you ski today? | I looked at it.
    Is that fire real? | Put your mat nearer and see.
    My fingers are frozen. | Type something. | Hhhhhhh.
    Whose skis are these? | Whose legs are those?`,
  castle: `
    Who lives here? | Ravens, mostly.
    Is that the dungeon? | It's the toilets. | Same stairs?
    Is it haunted? | Only on weekdays. | It's a weekday.
    I'd like a moat. | You've got a puddle. | It's a start.`,
  theatre: `
    What's my line? | How much is it? | How much is it?
    Is there an interval? | There's ice cream. | That's a yes.
    Break a leg. | I'd rather break in a switch.
    Who's in the box? | A dummy. | He waved. | He's good.`,
  cruise: `
    Is it moving? | The ship? | The table.
    When do we dock? | Monday. | I've run out of money. | It's Saturday.
    Is that land? | That's the buffet. | Land!
    I feel a bit green. | It suits you.`,
  hangar: `
    Does it fly? | Not any more. | And the plane?
    Is there an echo? | Wait for it.
    Where's the toilet? | Do you see the horizon?
    Is that plane for sale? | Ask about shipping.`,
  arena: `
    Can you skate? | I can stand. | That's a start.
    Where's your drink? | Frozen. | The coffee? | Yes.
    I've sat on something cold. | That's the floor. | It's ice.
    Who's winning? | It hasn't started. | Who's losing?`,
}).map(([id, text]) => [id, talks(text)]));

// --- the chat server ------------------------------------------------------------------------------------

export const SMALL_TALK = list(`
  I said no more caps this month. That was two days ago.
  Does anyone actually type on theirs?
  My shelf has more keyboards than books.
  What's everyone's endgame? Mine changes weekly.
  Finally lubed all 87. I can't feel my hands.
  Zero for twelve on raffles. Still here.
  The postman knows my name now.
  Wearing the same hoodie as last meetup. Say hi.
  I've muted this chat twice today. Hello.
  My group buy has a birthday coming up. It's turning two.
  Somebody talk me out of it. Nobody? Right. Ordered.
  I was going to sell one before I bought one. Anyway, here's my new one.
  My partner found the box. The big box.
  Raffle closes at midnight. Whose midnight?
  I set an alarm for a sale and slept through the alarm.
  Who else has a drawer? You know the drawer.
  Same Esc cap for a whole year. I think that's my record.
  Does anybody want 29 switches? I always end up with 29 switches.
  I put foam in it. Then I took the foam out. Then I put the foam in.
  Tracking says out for delivery. I've moved a chair to the window.
  Rearranged my whole board at 2am. It's the same as it was.
  Anyone else refresh the page as if that helps?
  What do you all do with the little boxes? I've got sixty little boxes.
  Dropped a cap down the sofa. Found two others.
  It's 3am and I'm reading about plastic.
  My nephew asked what it does. I said it's the Esc key. He said no, what does it DO.
  I've got a meeting at nine and a raffle at nine. Sorry, Janet.
  New rule: one in, one out. Newer rule: ignore that.
  My switches came. Cancel my weekend.
  Is it beige or is it cream? This is important.
  The courier asked what's in the boxes. We had a coffee.
  Not buying anything this week. Checking in hourly to say so.
  My keyboard's worth more than my laptop. I think the laptop knows.
  Put a cap on my keyring. Lost my keys. Lost the cap.
  Can we stop saying endgame? It never ends and it's not a game.
  Showed my dentist a photo. He said "teeth?"
  I took photos of it for two hours. My dinner's cold.
  Somebody at work has a mechanical keyboard. We nodded.
  Typed on a laptop today. Like an animal.
  I won a raffle in a dream. I got up and checked.
  Found my receipts. Put them back.
  Measured my desk again. It's shrinking.
  What do you tell people it cost? Asking for me.
  Cleaned my keyboard. There was a whole biscuit in there.
  Bought a cap to match the mat. Bought a mat to match the cap. Help.
  It ships soon. It's been shipping soon since summer.
  I've just counted them. I'm not telling you what I counted.
  Good morning to everybody except whoever won that last one.
  The cat walked over my keyboard. Best message I've sent all week.
  Don't iron a deskmat. Don't ask.
  I've got nothing to say. I just like the noise it makes.
  Third coffee, second raffle, first of the month.
`);
/** Something, and what somebody else says to it. */
export const REPLIES = talks(`
  Is it normal to dream about colourways? | It's normal in here.
  How many keyboards is too many? | One more than you've got shelves for.
  I'm quitting. Selling everything. | See you on Thursday.
  What's a good first artisan? | Whichever one you win.
  My space bar squeaks. | So does mine. We should introduce them.
  Is this photo any good? | It's a lovely photo of your elbow.
  Can I put a cap in the dishwasher? | Once.
  Anybody awake? | It's two in the afternoon.
  I won! I finally won! | Have you seen the invoice?
  How do I tell my partner? | Slowly, and with flowers.
  Do I need switch films? | No. You'll buy them, though.
  My board sounds like rain. | Nice rain or gutter rain?
  Which one do you actually type on? | The one from work. We don't speak of it.
  I've only got one artisan. | Enjoy it. It doesn't last.
  It says it ships in spring. | It doesn't say which one.
  Are linears better than tactiles? | Don't start. It's late.
  I've been good all month. | It's the second.
  My new cap doesn't match anything. | Time for a new everything, then.
  Who keeps winning all the raffles? | Not me, and I've checked.
  I dropped it. | We heard.
  Should I get the matching mat? | You've already ordered it, haven't you?
`);

/** About this week's drops. {pieces} is how many there are, as "only 3 pieces" or "a one of one". */
export const CHAT = {
  rare: list(`
    {name} is {pieces}, and {odds} odds. Entering anyway.
    {odds} on {name}. The bus has let me down more often.
    {name} is {pieces}. Nobody else enter, please.
    I don't need {name}. It's {pieces}, though.
    Everyone's after {name}. {odds}, if you're wondering.
  `),
  easy: list(`
    If you just want a win, {name} is at {odds}.
    Nobody's talking about {name}. {odds}, by the way.
    My safe one this week is {name}, at {odds}.
    {name} at {odds}. I'll take a sure-ish thing.
  `),
  news: list(`
    Did everyone see the news? {news}.
    {news}. I go to bed for one night.
    {news}. Well, that's my week planned.
    {news}. Discuss.
  `),
  flash: list(`
    Flash sale tonight. Who's staying up?
    Flash sale tonight. I've had a nap and two coffees.
    Sale's tonight. I've been stretching my finger since lunch.
    Flash sale tonight. Good luck to everybody. Well, to me.
    There's a flash sale tonight. Everybody else is busy, right?
    Flash sale's on tonight. My finger's fine. My nerves aren't.
    Flash sale tonight. I missed the last one by a sneeze.
    Is the flash sale tonight? I've cancelled dinner, so I hope so.
  `),
  private: list(`
    The private raffle is up. Regulars only, so keep it quiet.
    Private raffle's up. You didn't hear it from me.
    There's a private one this week. Walk, don't run.
  `),
  meetup: list(`
    Who's coming to the meetup {at}? I'll be by the snacks.
    Meetup's {at} this week. Wear a name badge, I'm hopeless.
    See you all {at}. I'm bringing the good one.
    It's {at} this week. Has anybody got a lift?
  `),
  last: list(`
    Convention week. I've packed four keyboards and no socks.
    Convention week. Nobody talk to me until I've picked an Esc.
    Last week of the season. It's been an honour and an expense.
    Everybody's sending by express this week. My postie's stopped waving.
  `),
};

/** Beside a cap for sale on the Discord, after the seller's name. */
export const PATTER = list(`
  mounted once
  never mounted
  still in its bag
  funding a board
  my loss, your gain
  was my Esc key
  needs the space
  bought two by mistake
  changed colours again
  sold the matching set
  moving house
  kept it in a drawer
  kept it out of the sun
  only ever looked at it
  regrets this already
  first come, first served
  has the box and the card
  wants it to be used
  promised to sell one
  no pets, no smoke
`);

// --- the post, and the verdict -----------------------------------------------------------------------------

/** On a raffle result before you open it, when you lost and when you won. */
export const RESULT = {
  sealed: list(`
    Did you get it?
    Well? Did you?
    Only one way to find out.
    Deep breath.
    This could be the one.
    It's from the raffle.
  `),
  lost: list(`
    Not picked this time.
    It went to somebody else.
    Not this one. Thanks for entering.
    Your name didn't come up.
    Somebody else got the email.
    No luck with this one.
    Better luck next raffle.
    So near. Well, you entered.
  `),
  won: list(`
    You won the raffle.
    They drew your name!
    You won! Here's the bill.
    It's your name on it. You won.
    You won. Read it again.
  `),
};

/** Over your board when everybody has seen it. Where switches are what counts, they come to listen. */
export const VERDICT = {
  passed: list(`
    They're lining up to see your board
    Nobody wants to leave your table
    Everybody wants a photo of your board
    You can't see your board for people
    Your board stops the room
  `),
  failed: list(`
    Somebody stayed for a proper chat
    A few people came over to say hello
    Somebody had a lot of good questions
    A small crowd, and a nice one
    You ended up sharing the good biscuits
  `),
  heard: ['They\'re lining up to hear your board', 'They want to hear it again', 'They\'ve all got their eyes shut'],
  unheard: ['Somebody asked about your switches', 'One person pressed every key twice', 'Somebody said it sounds like rain'],
};

/** In the price check thread on r/mechmarket: whoever it is, and then by the eye they have for a price. pricecheck.js knows whose is whose. */
export const PRICED = {
  any: list(`
    That's where I'd put it.
    Nice one. About this.
    Saw one go for this.
    Somewhere round here.
    That's my honest guess.
    Good photo, by the way. This much.
    Don't hold me to it, but this.
  `),
  sharp: list(`
    Two like it sold this month, both near this.
    I went back through the sales before I answered.
    I'd have said more a month ago.
    I keep a list of what things go for. It says this.
    People ask more than this. They don't get it.
    One went last week. I wrote it down.
  `),
  dreamer: list(`
    Ask high. Somebody always bites.
    Don't let it go for less.
    People forget how few of these there are.
    You only need one person who really wants it.
    Start here, and don't answer the rude ones.
    Somebody has been looking for this for years.
    Wait a month. It can only go up.
  `),
  bargain: list(`
    That's what I'd pay, and not a dollar more.
    The hype is over. Take what you can get.
    Everybody is selling right now.
    I'd want the postage included, too.
    Nobody pays the asking price.
    They'll make more of them. They always do.
    Would you buy it for more? Be honest.
  `),
  dear: list(`
    I only follow the expensive stuff.
    I buy one thing a year, never a cheap one.
    My whole shelf is big names.
    I don't open a post under two hundred.
    Everything I own lives in a safe.
    The last thing I bought came with a certificate.
  `),
  cheap: list(`
    I mostly deal in cheaper things.
    I never pay more than a hundred.
    I buy and sell a lot of small stuff.
    Most of what I buy costs less than lunch.
    I've got a whole drawer of ten-dollar caps.
    Never had a grail. I've had most other things.
  `),
};

/** On the forum, when somebody says that a new set looks like another. */
export const LOOKALIKE = list(`
  says it looks just like {set}
  can't tell it from {set}
  thinks it's {set} all over again
  says we've already got {set}
`);
