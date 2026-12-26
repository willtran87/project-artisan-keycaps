// What people say when there is something to do in a conversation: show them a cap, guess a price or a
// maker, listen to two switches, a question, two truths and a lie, or somebody else to talk about. The
// facts come from the game, and chatting.js puts them in. One line per row, as in sayings.js.

const list = (text) => text.trim().split('\n').map((l) => l.trim());

/** What to say to get them to bring something up. */
export const MORE = list(`
  So, how's your evening?
  What else is going on?
  What's on your mind?
  Go on. What else?
  Seen anything good?
  You look like you've got a story.
  Tell me something.
  What have I missed?
`);

export const SHOW = {
  ask: list(`
    Can I show you one of mine?
    Want to see something?
    Have a look at one of these.
    I've brought something you might like.`),
  says: list(`
    Go on, then. Which one? I'll wipe my hands.
    Ooh. Yes. Put it here, in the light.
    Show me. I'll be honest. I can't help it.
    I was hoping you'd ask. What have you got?
    One at a time. I get overexcited.
    I've got my glasses. Show me.`),
  yes: list(`
    Oh, that's exactly my sort of thing. {want}, always.
    Stop it. {want}! How did you know?
    I've been looking for {want} all evening. Don't move.
    See, that's what I'm here for. {want}. Look at it.
    Can I just hold it? I won't run. {want}. Oh, dear.`),
  no: list(`
    That's a good one. I'm more for {want}, but that's a good one.
    I can see why you like it. If it was {want} I'd be on the floor.
    Lovely. Not for me. {want} is what does it for me.
    It's very well made. I'd want {want}, but I'm like that.
    You've got an eye. Mine only sees {want}. It's a problem.`),
  one: list(`
    Hang on. That's the only one there is. And you just had it in your pocket?
    One of one. I'm going to put my hands behind my back now.
    There's only one of those. In the world. And you've brought it to a table with drinks on.`),
};

export const PRICE = {
  ask: list(`
    Test me on prices.
    How good are you with prices?
    Shall we play the price game?`),
  says: list(`
    Right. This one. What do you think it goes for these days?
    Guess what that's worth. No looking at my face.
    Everybody gets this one wrong. What would you say?
    Say you saw this on a table. What's it worth?`),
  yes: list(`
    Spot on. ${'$'}{price}, near enough. You've done this before.
    ${'$'}{price}. Yes! I'm not lending you anything.
    That's it. ${'$'}{price}. You've got a head for it. I'm sorry.`),
  no: list(`
    More like ${'$'}{price}. Don't feel bad. I paid the wrong price as well.
    ${'$'}{price}, these days. I know. I had to sit down too.
    No, it's about ${'$'}{price}. It changes every week, and never the way you'd like.`),
};

export const MAKER = {
  ask: list(`
    Bet I can tell you who made that.
    Test me on makers.
    Show me one. I'll say who made it.`),
  says: list(`
    All right. Who made this one? No turning it over.
    Look at that. Who's that by? Go with your gut.
    One look. Who made it?`),
  yes: list(`
    {maker}. Yes! You didn't even blink.
    It's {maker}. You can always tell, once you can tell.
    {maker}! That's right. Do you do parties?`),
  no: list(`
    That's {maker}. Look at the edges. No, I can't explain it either.
    No, {maker}. I got it wrong too, the first time. And the second.
    It's {maker}. Now you'll never not see it.`),
};

export const EAR = {
  ask: list(`
    Can you tell switches by ear?
    Play me something.
    I bet I know my switches.`),
  says: list(`
    Shut your eyes. Press them both. Which one's deeper?
    Two switches. One's lower than the other. Which one?
    This one, and this one. Which would you call the deep one?`),
  yes: list(`
    That's the one. {deep}. You've got ears.
    {deep}. Yes. Most people just nod and hope.
    Right first time. {deep}. I'd let you tune my piano.`),
  no: list(`
    It's {deep}, that one. Listen again. Further down.
    No, {deep}'s the deep one. It's all right. It's loud in here.
    {deep}. It's hard with people breathing. I've asked them not to.`),
};

export const ESC = {
  ask: list(`
    Need a second opinion on something?
    Got a problem I can solve?
    You look like you can't decide.`),
  says: list(`
    I've got two caps and one Esc. Which one would you put on it?
    Help me. One of these goes in the corner, for everybody to see. Which?
    It's between these two for my Esc. I've been at it since lunch.`),
  best: list(`
    That's what everybody else would look at, too. Done. That's done.
    Yes. It pulls you in. I knew. I only wanted to hear it.
    The loud one. You're right. The corner's no place to be shy.`),
  other: list(`
    Oh, the quiet one. The other turns more heads. But I like how you think.
    Really? People will look at the other one more. Maybe that's a reason.
    That's braver. The other one has more pull. I'll think about it on the bus.`),
};

/** One thing each, with what they add when it turns out to be true. */
export const FACTS = list(`
  I've been locked in a museum overnight | It was mostly the gift shop
  I once typed so hard I broke a table | It was a card table. It had it coming
  I've never seen the sea | I've heard it. On a switch tester
  I've got a twin who hates keyboards | We don't talk about what's in the loft
  I can say the alphabet backwards | Z, Y, X. The rest's just the rest
  I was on television as a child | I was behind a sheep
  I've shaken hands with a king | It was a chess thing. He was plastic
  I've got a keycap in my fridge | It's a cheese one. It seemed kinder
  I've been struck by lightning | Nearly. It hit the shed. I took it personally
  I can't ride a bicycle | I can carry one very well
  I named my car after a switch | Holy Panda. It's never passed a test
  I've eaten a keycap | It was dark, it was near the mints
  I once won a cow | She's called Tab. She lives with my aunt
  I'm afraid of balloons | It's the waiting
  I've got nine toes | It was a very heavy keyboard
  I speak to my plants | They like the clicky one best. They lean
  I ran a marathon by mistake | I was looking for the toilets
  I learned to type on a cash register | I still can't write "love" without a drawer opening
  I've never drunk coffee | I can smell what it does to people
  I was born on a ferry | It was going the wrong way. That explains a lot
  I've been on a jury | Eleven of them wanted to go home. So did he
  I sleep with a keyboard by the bed | It's not plugged in. I'm not mad
  I've got a tattoo of a stabiliser | It rattles when I run
  I used to be a magician | I can still make money disappear
  I once got a parking ticket on a boat | I'd stopped by a sign
  I can whistle the sound of a modem | Dogs come. So do people of a certain age
  I've read the dictionary | It goes downhill after Q
  I once met my hero and hid | Behind a plant. He came round the plant
  I'm colour blind | That's how I got the orange one. I thought it was grey
  I've been thrown out of a library | For cheering. It was a very good book
  I've got a ghost in my house | It only does the space bar
  I used to have a pet crab | He typed sideways
  I once lost a race to a goose | It cheated. I've got the video
  I've never sent anything back | I've got a whole room of not sending things back
  I can juggle | Three. Of anything. Not twice
  I once bought a door by accident | It was the photo. I thought it was a small one
`).map((l) => l.split(' | '));

export const LIES = {
  ask: list(`
    Tell me something about you.
    Tell me something I'd never guess.
    Two truths and a lie. Go.`),
  says: list(`
    Two of these are true. Which one did I make up?
    All right. One of these is a lie. Look into my eyes.
    I'm good at this. Which one's the lie?`),
  yes: list(`
    Was it my eyebrows? It's always my eyebrows.
    You've got me. I wish it was true, though.
    Yes. I made it up on the way here. I'm quite attached to it.
    That's the lie. I'd have done it if anybody had asked.`),
  no: list(`
    That one's true! {more}.
    No, that really happened. {more}.
    True. I've got witnesses. {more}.`),
};

/** Things that are so, with the right answer first. */
export const QUIZ = list(`
  How many keys on a normal American full-size keyboard? | 104 | 88 | 120
  How wide is one ordinary key, from middle to middle? | About 19 mm | About 12 mm | About 25 mm
  Which plastic goes shiny when you've typed on it for a year? | ABS | PBT | Neither
  What are the little bumps on F and J for? | Finding the home row | Grip | Decoration
  Which company made the Model M? | IBM | Cherry | Apple
  Who sold the first Cherry MX switches? | Cherry, in Germany | IBM, in America | Alps, in Japan
  Which of these is clicky: Cherry MX Blue, Red or Brown? | Blue | Red | Brown
  And which of these has no bump: Cherry MX Red, Brown or Blue? | Red | Brown | Blue
  What does PCB stand for? | Printed circuit board | Plastic key base | Pressed copper bar
  What does HHKB stand for? | Happy Hacking Keyboard | Half-Height Keyboard | Heavy Hand Key Block
  How many keys are left when you take the number pad off a 104? | 87 | 94 | 75
  Which long word can you type on just the top row of letters? | Typewriter | Keyboard | Alphabet
  How wide is the space bar on most American boards? | 6.25 keys | 5 keys | 8 keys
  Who made the first QWERTY typewriters famous? | Remington | Remarque | Olivetti
  When did QWERTY come up? | In the 1870s | In the 1920s | In the 1960s
  Which layout is named after a professor? | Dvorak | QWERTY | Colemak
  What does a stabiliser do? | Keeps a long key level | Stops the desk moving | Holds the cable
  How many keys does an ISO board have more than an ANSI one? | One | None | Five
  What's under a Topre key? | A rubber dome and a spring | A metal leaf | Nothing, it's magnets
  What does a gasket mount hold the plate with? | Soft strips | Screws | Glue
  Which is taller, an SA keycap or a Cherry one? | SA | Cherry | They're the same
  What do you put on a switch to make it smooth? | Grease | Water | Talcum powder
  Which of these is never on a 60% board? | A number pad | A space bar | An Enter key
  Who put the @ in email addresses? | Ray Tomlinson | Bill Gates | Tim Berners-Lee
`).map((l) => l.split(' | '));

export const QUESTION = {
  ask: list(`
    Ask me something hard.
    Test me. Anything.
    Go on, quiz me.`),
  yes: list(`
    Yes. You just knew that? You're one of us.
    Right. I had to look that up, and I wrote it.
    Correct. There's no prize. There's my respect.
    Yes! I've been asking people that all night.`),
  no: list(`
    No. {right}. Now you know it, and you'll never need it.
    {right}. I got it wrong too. That's why I ask.
    It's {right}. Tell somebody else. Pretend you always knew.`),
};

/** How they feel about somebody else who is there. What they say about them is in chats-folk.js. */
export const OPINION = {
  ask: list(`
    What do you make of {other}?
    Do you know {other}?
    I was going to go and see {other}.`),
  tell: list(`
    I'll tell them you said that.
    Can I pass that on?`),
  told: list(`
    Do. But say it like I'd said it nicely.
    Go on, then. Watch their face for me.
    You can. I'll be over here, looking at something else.
    Tell them. Then come back and tell me.`),
  nice: list(`
    You like them, really.
    Sounds like you're friends.`),
  liked: list(`
    Don't you dare tell them.
    Well. Somebody has to.
    I'd never say so. I've said so. Forget it.
    They're all right. That's as far as I'll go.`),
  why: list(`
    How long have you known them?
    How did you two meet?`),
  since: list(`
    Since a raffle. We both lost. It's a strong bond.
    Years. We've never once talked about anything else.
    Long enough to know their Esc key from behind.
    We got stuck in a lift at one of these. It was a good lift.`),
};
/** And how it goes down with whoever it was about. */
export const PASSED = {
  says: list(`
    {teller} said WHAT about me? Say it again. Slowly.
    You've come from {teller}, haven't you? You've got that look.
    {teller} sent you over. Go on. What did they say?`),
  replies: [
    ['k', 'Only nice things.', list(`
      That's not like them. Are they ill?
      Well. You can tell them I said something nice back. Make it up.`)],
    ['s', '"{quote}"', list(`
      Ha! That's fair. That's completely fair.
      They've been saying that for years. I'd miss it if they stopped.
      I'm having that on a cap.`)],
    ['j', 'I\'m sworn to secrecy.', list(`
      By {teller}? They tell everybody everything. It's how I know about you.
      Then why are you smiling?`)],
  ],
};

export const ADVICE = {
  ask: list(`
    What would you change on mine?
    Any tips for my board?
    Be honest. How does mine look?`),
  empty: list(`
    You've got nothing on {zone}. I'd start there. It's like a smile with a gap.
    Fill {zone}. An empty one's worth nothing to anybody.`),
  part: list(`
    There's still room on {zone}. A full one counts for more than you'd think.
    I'd finish {zone} first. {n} of {of}. You're nearly there.`),
  full: list(`
    There's nothing left to fill. Now it's better caps for the ones that hold back the rest.
    It's all full. I'd swap the weakest on {zone}. That's what I'd do.`),
  replies: [
    ['s', 'That\'s useful. Thanks.', list(`
      You asked. Nobody ever asks. They just say "nice" and walk off.
      That's one more than I ever got told.`)],
    ['j', 'I was going for mysterious.', list(`
      It's working. I haven't got a clue what you're doing.
      It says "moved in last week". It could be a look.`)],
    ['n', 'What did you do first on yours?', list(`
      The Esc. Everybody does. Then I looked at the rest and felt bad for it.
      I put everything I had in one place. It looked mad. It looked great.`)],
  ],
};

export const NEXT = {
  ask: list(`
    Heard anything about next week?
    Any news for next time?`),
  says: list(`
    {maker} has a raffle next week. "{cap}". You didn't hear it from me.
    Next week? {maker} is raffling "{cap}". I've set four alarms.
    I know somebody who knows somebody. {maker}, "{cap}", next week.`),
  replies: [
    ['j', 'I never saw you.', list(`
      Who said that? Exactly. That's how it's done.
      I was never here. I'm somebody's coat.`)],
    ['k', 'Good luck with it.', list(`
      You too. Not too much. A bit less than me.
      If you win it I'll be happy for you. By about June.`)],
    ['s', 'That\'s good to know.', list(`
      It is, isn't it? Save up. I'm telling you what I should be telling me.
      Leave some money for it. That's all I'm saying.`)],
  ],
};

/** About what is on the table in front of them. */
export const GEAR = {
  ask: { board: ['What keyboard is that?', 'Tell me about the keyboard.'], switch: ['What switches are in it?', 'What am I hearing?'], set: ['What keycaps are those?', 'Where are the keycaps from?'] },
  says: { board: list(`
      It's a {name}. I say it in my sleep. I've been told.
      {name}. I waited for it. I'd wait again. Don't tell the next one.`),
  switch: list(`
      {name}. Press one. Go on. Everybody makes the same face.
      {name}. I tried nine others. I went back to these at three in the morning.`),
  set: list(`
      {name}. I had the box open before the door was shut.
      That's {name}. It looks different by daylight. I've only seen it once by daylight.`) },
  replies: [
    ['k', 'It suits you.', list(`
      Nobody's ever said that about a rectangle and me.
      Thank you. We've grown into each other.`)],
    ['n', 'Would you get it again?', list(`
      In a heartbeat. In a different colour. In both colours.
      Yes. And I'd open it slower.`)],
    ['j', 'Does it come in beige?', list(`
      Everything comes in beige if you wait long enough.
      Get out. No, come back. That was quite good.`)],
    ['s', 'I\'d have gone for something else.', list(`
      That's all right. Then there's more of these for me.
      I know. You've got the look of somebody who would.`)],
  ],
};

/** Somebody comes over to you. */
export const CALLS = list(`
  Excuse me. Have you got a minute?
  Hi! Sorry. Can I ask you something?
  There you are. I've been looking for you.
  Quick question. It isn't quick.
  You look like you'd know.
  Hello! Are you busy?
  Can I tell somebody something?
  Psst. Over here. I am over here.
`);
/** A friend does. */
export const CALLS_FRIEND = list(`
  There you are! Come here.
  Finally! I've got news.
  You! I saved you a spot.
  Oh good, it's you.
`);

/** What people say to themselves, about the keyboard they are looking at. A line needs everything that is in its brackets. */
export const REMARKS = list(`
  Is that the {cap}?
  I'd give my left arm for the {cap}.
  Oh, hello, {cap}.
  They've got the {cap}. I'm fine. I'm fine.
  {cap}. In the flesh.
  I lost a raffle for that {cap}.
  That's {maker}, that is.
  You can tell it's {maker}. Look at it.
  Is that a real {board}?
  So that's what a {board} looks like.
  I nearly bought a {board}.
  A {board}. My wallet felt that.
  {switch}? Don't mind if I do.
  I can hear the {switch} from here.
  Those are {switch}. I'd bet my shoes.
  That's {set}. I missed {set}.
  {set}! I've only seen photos.
  {set} looks better in person.
  {who} never lets me touch it.
  {who} has done it again.
  One day I'll have {who}'s eye.
  I want to be {who} when I grow up.
  Don't touch it. Don't touch it.
  Just one press. Just one.
  I'm not breathing on it.
  My eyes are full.
  Who's a good keyboard?
  I'm only looking.
  I could live in that Esc key.
  Where's the price? No. Don't.
`);
/** At a maker's stall, the raffle, the switches and anywhere else. */
export const REMARKS_AT = {
  maker: list(`
    I can feel my rent leaving.
    They made that by hand. With hands!
    I'll take one of each. I won't. I will.
    How do they get the eyes so small?
    Look at the back of it. Look!
    {maker}, you've done it to me again.
    I'm on my third lap of this table.
    I only came to say hello.`),
  raffle: list(`
    Come on, forty-one.
    My ticket's gone soft.
    I never win. Watch.
    If I win I'll scream.
    Lucky pocket. Lucky pocket.
    I've got a good feeling. I always do.`),
  switches: list(`
    Ooh. No. Ooh.
    Click. Click. Click. Sorry.
    That one. No, that one.
    I've been here an hour.
    It's like popping bubble wrap.
    This one tickles.`),
  pour: list(`
    Don't bump the table.
    It's setting. I think it's setting.
    Can I stir it?
    It smells like the future.`),
  any: list(`
    Where did I put my drink?
    I should've worn other shoes.
    Is that the time?
    I've lost my friend. And my other friend.
    I could eat a keycap.
    I love it here.
    Just one more lap.
    What was I doing?
    I said I'd be home by nine.
    My phone's full of keyboards.
    Did somebody say brass?
    It smells of new plastic. Lovely.
    I've spent the bus money.
    Nobody panic. I've found a chair.`),
};
/** To you, as you go past. By what you have on, how the evening went, and who they are to you. */
export const TO_YOU = {
  any: list(`
    Evening!
    Nice to see you.
    Mind your back. Sorry.
    After you.
    Having a good one?`),
  friend: list(`
    There's my friend!
    Oi! Come and talk to me.
    Save me a dance.
    Later? Yes? Later!`),
  passed: list(`
    That's them. That's the board.
    You smashed it!
    Your keyboard! Wow!
    Can I touch your elbow?`),
  failed: list(`
    I liked yours. I liked the Esc.
    That was a good chat, earlier.
    You've got crisps? You've got friends.
    I'm coming back to yours in a minute.
    Is that your one? It's got a nice face.
    Nobody's in a hurry at your table. I like that.
  `),
  hat: { wizard: ['Evening, wizard.', 'Do you do weddings?'], frog: ['Great frog.', 'Ribbit.'], crown: ['Your Majesty.', 'Make way! Make way!'], bunny: ['Love the ears.', 'Hop on over!'], propeller: ['Does it fly?', 'Safe landing!'], santa: ['Is it that time already?', 'I\'ve been good. Mostly.'], mushroom: ['What a fun guy.', 'Lovely mushroom.'], keycap: ['Nice cap. Nice CAP.', 'What profile\'s your head?'], cats: ['Miaow.', 'Nice ears.'], flowers: ['You smell like spring.', 'Lovely flowers.'], bow: ['Love the bow.'], beret: ['Bonsoir.'], turban: ['Lovely colour, that.'], headscarf: ['Lovely colour, that.'], beanie: ['Cosy hat.'], phones: ['WHAT ARE YOU LISTENING TO?'], bucket: ['Good hat. Good bucket.'], sunvisor: ['Is it sunny out?'], earmuffs: ['CAN YOU HEAR ME?'], sweatband: ['Been for a run?'], bandana: ['Ahoy.'], cap: ['Nice cap.'], backcap: ['Your hat\'s on backwards.'] },
};
