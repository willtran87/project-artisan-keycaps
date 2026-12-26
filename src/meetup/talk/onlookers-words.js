// What people say about your board when you show it. onlookers.js looks at what is on it and picks.
//
// "# name" begins a list, and each row under it is a line. In a row with |, somebody else answers. A name in {braces}
// is filled in: {cap} {maker} {colour} {key} for a cap, {set} {mat} {switch} {board} {case} {at} {n} for the rest. A line
// is left out when there is nothing to fill in, or when a long name makes it too long, so every list needs some
// without. It has to be true whenever its list is used, which onlookers.js explains list by list. Nobody is
// unkind, about a board that didn't do well least of all. test/onlookers.test.mjs checks what can be checked.

/** Anybody, by what they see. */
export const SEEN = `
# any
I'd walk back from the car to see that again.
Give it here. No, don't. I've got butter on me.
That's the sort of thing you leave to somebody in a will.
I was talking to somebody. I've no idea where they went.
What I like is that it isn't showing off. | It's on a table, with lights on it. | Quietly, though.
You could put that in a window and people would miss their bus.
I've been doing this for years, and I still go "ooh". Ooh.
Did you bring it here on the bus? You're braver than you look.
It looks different from down here. It's better from down here.
I'd let my mum look at that. She'd say, "Very nice, dear," and mean it.
It makes me want to answer an email.
My glasses have steamed up. That's either the soup or the keyboard.
Somebody asked me what I see in all this. I'll send them here.
Hands behind your backs, everybody. Like a museum. There we go.
I came over to be polite. Now I'm in the way and I don't care.
Leave some room for the short people. Thank you. Oh, that's good.
I've got a word for that. It isn't a real word.
Is it for sale? | Is your dog for sale? | Fair enough.
I had a thing to say and then I saw it properly. Give me a minute.
Can I look at it from the side? People never show you the side.
I like that you put it down so carefully.
You've cleaned it. I can tell. I respect that.
I'd know this was yours. I couldn't say how.
It looks like somebody uses it. That's a compliment.
It's got a good face. Keyboards have faces. | They don't. | This one does.
I've walked past twice. This is me stopping.
Is it straight, or is the table not?
I'm going to describe this to my wife. Badly.
What do you type on it? | They look at it. | That counts.
I had a nice evening planned. Now I want to go home and move things.
Mine's in the car. It's staying in the car.
I'd like to press one. Just one. You pick.
I keep looking at the corners. They're good corners.
It's nice to see one that isn't trying to be somebody else's.
I took a photo and then I just looked at it with my eyes.
Somebody's thought about this. In the bath, I expect.
You can tell a lot about a person from a keyboard. I won't say what.
I'm not going to touch it. I'm going to stand near it.
That's a proper evening's work, that.
I've got one question, and it's how long have you got.

# bare
No artisans at all. That's either very brave or very early.
Not one artisan. I can finally see the keys.
It's so tidy. I'd forgotten that they come like this.
No sculpts. | Maybe they're shy. | The sculpts?
I like it plain. It looks like it's listening.
Every one of us started with exactly this. Some of us should have stopped.
You could put anything on that. That's the exciting part.
No caps on it. I'm oddly calm.
That's a keyboard with its whole life in front of it.
It's a clean plate, that. I've never left a plate that clean.
There's an Esc there with no idea what's coming.

# few
A few caps and a lot of patience. That'll get you further than money.
That's a nice start. Don't let anybody call it a start.
I can tell you what order you got them in. No, I can't. But I'd like to guess.
There's one there that you love more than the others. I can see which.
You look at each one twice when there's only a few.
I'd sooner have those few than my whole drawer.
It's not a crowd. It's a dinner party.
You're picky. I can tell. Stay picky.
One good cap makes the keys round it stand up straight.
They look as if they know each other.
Leave a gap next to {cap}. It's earned it.
Two or three, in the right places. I could learn from that.
You've left it room. I never leave mine room.
Not many, and I looked at every one. That's the trick, isn't it?
That's how it starts. I know, because that's how it started.
Is that all of them? | It's all of them so far.
It's a small collection with good manners.
I like it when I can count them. I can't count mine.
The {cap} has got all that space to itself. Lucky thing.
You've gone for a few good ones. I went for many bad ones.
{cap} is doing a lot of work there, and doing it well.
They've each got room to breathe. Do they breathe?
A handful's a nice number. You can still remember their names.
Don't rush to fill it. I rushed. I've got nine of the same frog.

# many
There's always another one! Every time I look, there's another one.
I tried to pick a favourite and had to sit down.
{n} caps. I counted, then I counted again, because I enjoyed it.
Which ones are still keys? | The big one at the bottom.
How do you type on it? | You don't ask that. | I'm asking it.
It's like a street where I'd like to know everybody.
I haven't blinked since the second row.
I'd need a map for this. A small one, with a frog on it.
You could look at this for a week and still find somebody new.
It's full, and it isn't crowded. I don't know how you've done that.
I'd be scared to sneeze.
Somebody dusts all of these. One at a time.

# full
There isn't an empty place on it. I checked.
Every zone's full. I need to lean on something.
That's what finished looks like. I'd always wondered.
You've run out of keyboard.
Nothing missing. I've gone looking for a gap and I can't find one.
What happens if you win another? | Another keyboard happens.
I've never seen one all the way done. It's quieter than I thought it'd be.
There's nowhere left to put a cap. I'm nearly relieved for you.

# esc
Whatever's on Esc is what a person's really like.
Good Esc. You can build a whole keyboard on a good Esc.
I went straight to the Esc. Everybody does. It holds up.
That's a corner worth walking over for.
{cap} on Esc. Yes. That's where it lives.
I'd have put {cap} there too. I'd have told everybody.
Is that {cap}? In real life? It's smaller. It's better.
I've only ever seen {cap} in photos. It's got a back!
{maker} on Esc. You've got taste, or a good email address.
That's {maker}, that is. I'd know those edges anywhere.
Look in the corner. | Which corner? | You'll know.
I'd escape with that.
Do you ever press it? | Only when they mean it.
{cap} has been looking at me since I came in.
The Esc's doing the talking. The rest of it's nodding.
I'd build a room round that Esc. A small room. A cupboard.
You press that when you want to leave. I don't want to leave.
I've been to three meetups for a look at a {maker}. There it is.

# esc empty
Nothing on Esc! That's like leaving the front door open.
You've left the best seat empty. Is somebody coming?
There's a gap at Esc. I'm not worried. I'm a bit worried.
Everything's dressed but the corner.
Who's Esc for? | They're waiting for the right one. | I waited for the right one. I'm still waiting.
An ordinary Esc. You're saving it. I can see you saving it.
You've got caps on the letters and none on Esc. I like a rule-breaker.
I'd put one of those in the corner. But I'm not in charge.

# one
One of one. There isn't another. Not even a bad one.
{cap}. One of one. I've lowered my voice.
That's the only one there is, and it's in the same room as my sandwich.
They made it once. Once! And it's here.
Is that a one of one? | It is. | Should we be standing up?
If you drop that, there are none.
I'll never see {cap} again unless you come back. Come back.
One of one. I've never been this close. Do I bow?
Nobody else on earth has that. It's quite a small earth, tonight.
I'd have to carry a one of one in my mouth to feel safe.
{maker} made one of those. I'm looking at the whole edition.
I came for a drink and saw a one of one. I've forgotten the drink.

# three
Three of those were made. The other two must be somewhere nice.
Only three {cap}. I'd like them to meet one day.
One of three. That's rarer than my cousin, and there's only four of him.
Three in the world. I've seen a third of them now.
You've got one of the three. I know where one of the others is. I've said too much.
Three made. I entered. I've still got the email that says no.
I missed that raffle by about four thousand people.

# common
They made twenty-five of those, and that's still the best of them.
A few people have {cap}. None of them have it there.
I nearly got one of those! | How near? | I was on the page.
I've got that one's brother at home.
It isn't rare. It's just good. People forget you can have that.
There are a few of those about, and I say hello to every one.

# wanted
Do you know what people would do for {cap}? I've seen the messages.
Everybody's after {cap}, and it's just sitting there, being looked at.
There's a list for that one. I'm on the list. It's a long list.
You'd get asked about {cap} at a petrol station.
Hands in pockets, everybody. That's {cap}.
I've made two offers on one of those. One was a bicycle.
That's the one from all the photos. It's got no idea.
Somebody's going to ask if you'd trade {cap}. It's me. Would you?

# unloved
Nobody wants {cap}. I do. I always have. I've just not said it out loud.
I'm glad somebody took {cap} in.
That one never got the attention. It's getting it now.
People walked past {cap} for months. More fool them.
You put {cap} on the board. That's kindness, that is.
Everybody said no to that one. It looks like it's forgiven them.
I'll say it. {cap} is underrated.

# dear
That one cap's worth more than my chair. It's a good chair.
I know what {cap} goes for. I'm trying to look relaxed.
My car's worth less than {cap}. My car's worth less than most things.
I'd have {cap} insured. I'd have it driven home separately.
Is that one bolted on? | It's a stem. | It wants a bolt.
I looked up {cap} once. I closed the page and went for a walk.
Don't let anybody eat crisps near that.

# won
You won that one in a raffle, didn't you? You've got the face.
Somebody has to win them. I'd just never met anybody who had.
That's a raffle win. I can smell the luck on it.
What did you do differently? | Nothing. That's the worst part.
I entered for one of those four times. I've got four very polite emails.
{maker}'s raffle! So they are real. I'd started to wonder.
Can I rub it? The table. I meant the table.

# cast
Hold on. You cast that yourself?
You made that one. With your hands. I'd never stop telling people.
Of all of them, I like the one you poured.
There's a bubble in it. | It's meant to be there. | That's what I'd say.
That's the only cap here with your own fingerprints on the inside.
A home-made one. Well, a bench-made one. It's my favourite.
It's not perfect, and I'd not swap it for one that is.

# tonight
Wait. That wasn't on there an hour ago.
You got {cap} tonight and it's already on the board. No messing about.
Fresh tonight! It hasn't even learned the names of the others.
You didn't even wait to get it home. I like that.

# dealt tonight
That's still warm from somebody else's table.
I watched that one change hands. It's come up in the world.
{cap} came here in one bag and it's going home in another.

# old friend
That one's been on there for weeks. It's settled in.
{cap} is still there! I look for it, you know. When I get here.
I remember {cap} from before. It's like seeing somebody at the bus stop.
You've kept {cap} on. Everybody else changes theirs with the weather.
Same old {cap}. I'd have been upset if it had gone.
Some things should stay where they are, and {cap} is one of them.

# one maker
That's all {maker}. You've picked a side.
They're nearly all {maker}. It's like a family photo.
Does {maker} know about you? | They must do. They must have a folder.
One maker, the whole way across. It hangs together, doesn't it?
If {maker} has a bad year, it won't be your fault.
It's a shrine. A small, tasteful one.
I can hear {maker}'s kettle from here. You paid for that kettle.

# many makers
There must be six workshops on that board.
Everybody's on there! They'd never all fit in one room.
All those makers, and nobody's arguing.
I'm trying to name who made each one. I've got four. I've made up a fifth.
Half my bookmarks are on that keyboard.
You've spread it round. Six people had a nice month because of you.

# one colour
All {colour}. You had a plan and you stuck to it. I never do either.
That's a lot of {colour}. I mean that in the best way.
You must see {colour} when you shut your eyes.
{colour}, {colour}, and then a bit of {colour}. Lovely.
Did you look for {colour} ones, or did they find you?
It's so {colour} that my shirt feels wrong.
Somebody said, "Pick a colour," and you actually did it.
I didn't know there were that many ways to be {colour}.

# greys
Blacks, whites and greys. It looks like a very good film.
No colour, and I don't miss it.
It's like it's always raining there. I love it when it rains.
You could put that in any room. You could put it in a bank.
All neutrals. It's the quietest loud thing I've ever seen.
I kept waiting for a bright one. Then I got it.

# rainbow
Every colour there is, and they're all getting on.
It's like somebody dropped a sweet shop. In a good way.
I can't find a colour that's missing. | Beige. | There's always one.
It shouldn't work. I've been standing here working out why it does.
That's a cheerful thing. I feel better, and I felt fine.
You didn't pick a colour. You picked all of them. That's honest.
My eyes don't know where to go. They're having a lovely time.

# cap
Who's that on {key}? | That's {cap}. | Hello, {cap}.
{cap}, on {key}. I'd have walked straight past it. I'm glad I didn't.
I like {cap} where it is. It's got neighbours.
Everybody's at the Esc, so I've got {cap} to myself.
Is that a {sculpt}? I've wanted a good look at a {sculpt} for ages.
The {sculpt}! I've had that as my wallpaper.
You've gone for the {colour} one. I'd have gone for the {colour} one.
That {colour} is exactly right. I'd like a wall in that {colour}.
That's one of {maker}'s, on {key}. You can always tell. I can sometimes tell.
{maker} doesn't make a dull one, and that one isn't it.
I'd type a lot more words with {key} in them.
What does {key} do in your house? | It gets looked at.
That one there. No, next to it. No. That one. That's my favourite.
I bent down to look at one cap and I've been down here a while.
The light goes right into that one and doesn't come out.
Second from the left. | Your left or my left? | Both. They're both good.

# zone colour
All {colour} on the {zone}. Look at that. All of it.
You've done the {zone} in {colour}, end to end. That's not luck. That's months.
All {colour}, right along the {zone}. I feel very calm.
Look at the {zone}. Not one of them's the wrong {colour}.
How long did it take to fill the {zone} in {colour}? | Don't. They'll tell you.
Every key of the {zone} matches! I've only read about that.

# zone sculpt
It's the same one, all the way along the {zone}. It's a choir!
That's a full {zone} of one sculpt. I need to tell somebody.
They're lined up along the {zone} like they're waiting for a bus.
You got the whole set for the {zone}. How many favours is that?
Same sculpt, every key of the {zone}. My hands are shaking and I'm only looking.
I count one. I count another one. I see what you've done.

# triplets
Three of the same one. Two's a pair. Three's a problem. I love it.
Three of them! They're going to start a band.
There are three. | They look the same to me. | Look at the colours. Slowly.
I keep going from one to the next. It's like a very small lift.
Once you've got three, you have to get them all. I'm sorry. It's the law.
Three of one sculpt. I know what the inside of your wallet looks like.

# twins
You've got two of the same one! Do they talk?
Those two are a pair. I'd never split them up.
Same sculpt twice, two different colours. That's how it gets you.
It's the same fella again, in his other coat.
They've got a twin on there. | Where? | Follow its eyes.
Two of those. One to look at, and one for the other one to look at.

# matching
The caps go with the keys. I know that's the idea. I've never seen it happen.
You matched {cap} to the set. I've got mine next to things it hates.
It's {colour} on {set}. Of course it is. Why didn't I think of that?
Everything on there's been introduced to everything else.
{cap} could have come in the box with {set}.
Did you buy the caps for the set or the set for the caps? | There's no safe answer to that.
It's all one picture. I kept looking for where the keyboard stopped.
{set} with a {colour} cap. That's a couple who finish each other's sentences.

# clashing
None of it matches, and I've stopped minding. How did you do that?
{colour} on {set}. I'd never have dared.
You don't care whether it matches. I'd like to be you for a day.
It's a bit of an argument, that. A good one. I want to hear both sides.
The caps are wearing one thing and the keys are wearing another. It's a party.
My eyes went to it straight away. That's what a clash is for.

# elsewhere
You've got them on the ordinary letters too. Nowhere's safe.
There's one on the {key} key. Just living there.
{cap} on {key}. That's not where they go. I like it more for that.
Who puts a cap on {key}? | Somebody who presses {key} a lot.
You've gone past the edges and into the middle. That's a commitment.
You'll be typing and suddenly there it is, under your finger. {cap}.

# wide
That one isn't even one key wide. Where did you find it?
It's a big one! I didn't know they came in that size.
You've dressed the big keys as well. That's going the whole way.
Wide ones are hard to find. Everybody makes them small, for the corner.
That's got shoulders, that cap.
You don't often see one lying down.

# space bar
That's the space bar. | Where? | You've been looking at it for a minute.
An artisan space bar. That's not a cap, that's a piece of furniture.
How do you hit that without apologising to it?
It's the longest thing on there and it's the first thing I saw.
Everybody forgets the space bar. You didn't.
You could serve lunch on that space bar.

# topre
That's got the other stem. I didn't think I'd see one of those out.
A cap for Topre. There are about nine of you, and you all know each other.
It only fits on a few keyboards in the world, and you've got one.

# plain set
Plain keys. The caps look like guests at a very quiet hotel.
Give it a month and you'll be up at three, looking at keycap photos.
I can read every letter on it. You'd be amazed how rare that is here.
Everybody's got opinions about keycaps. Those haven't got any. It's restful.
Black keys. They go with everything, like shoes.
Those keys don't want anything from you.
I'd keep them on till you find the set. You'll know the set when you see it.
Do you know which set you'd like? | Don't start them off. | I'm only asking.
The keys it came with. They're doing their best.
I had those exact keys. I miss them, a bit.
Stock keycaps, and every one of them has been somebody's first.
You've spent it on the caps and not the keys. I did that. I'd do it again.
Plain keys, so you look at the rest. Clever, or broke. I've been both.
You've not got a set on it yet. You've got that ahead of you. I'm jealous.
Those legends will wear off by spring. Then it's a different keyboard.
Nothing wrong with the ones out of the box. They got it here.

# set
{set}! I've only ever seen the renders.
Is that {set}? It looks better than the photos, and the photos were good.
I nearly joined that one. I had the page open. My soup got cold.
That's {set}. I waited a year for mine. It's still on a boat.
{set}. I'd know it across a car park.
I said I wouldn't buy {set}. I can feel that going.
How long did {set} take to come? | You don't ask people that.
I had a favourite set when I walked in. Now I've got two.
{set}. My other half would call that "grey". It's four colours.
Good keys. The sort you'd notice if they were gone.
You chose the set first, didn't you? You can see everything else leaning on it.
I like how the modifiers sit back and let the letters talk.
{maker} did well with that one.
I've been saying {set} wrong for a year. You've got it, so you tell me.

# set about
What's the set? | {set}. {about}
That's {set}, isn't it? {about}
{set}. {about} I read the page twice.
I looked into {set} once. {about}
Tell them about the set. | {about} | See? I didn't know that.
{about} That's {set} for you.

# designer
{designer} drew that set. I hope they get to see it like this.
That's one of {designer}'s. You can tell somebody lost sleep over it.
{designer} designed those colours. On a laptop, at night, I expect.
I follow {designer}. Not in the street.

# old set
Those keys are from {year}! They've aged better than I have.
{set}. That's {year}, that is. I had hair.
You can't get those now. You couldn't really get them then.
Keys from {year}. Somebody's grandad bent over a machine for those.
They don't make that one any more. I ask every year. They're sick of me.

# rare set
You'd have to sell something to get {set} now. I've picked out what I'd sell.
I didn't think anybody actually used {set}. They're under your actual fingers.
{set}, and you've just got it out. On a table. With people about.
There weren't many of {set} made. I've been counting how many I've seen. One.

# mixed set
Those aren't all from one set. | Aren't they? | Look at the modifiers. Now you can't stop.
You've mixed two sets! And it works! Don't tell the people who said it can't.
Letters off one, modifiers off another. That's cooking, that is.
I had to look twice. The mods are from somewhere else.
You've made your own set. You ought to give it a name.
My mum mixes her plates like that. It's the best table I know.

# tall
Look how tall those keys are! It's like a little city.
Tall caps, that. You don't type on those, you climb them.
Your wrists must have a view.
Those keys go up and up. I love them. I could never.
You can see that keyboard coming.
I tried tall ones. I kept knocking on Enter like a door.

# uniform
Every row's the same height. It's so flat. I want to roll a marble on it.
You could swap any of those keys round and they'd never know.
All one height. It makes the caps stand up like people in a field.
It's like a calm sea. Then there's somebody standing in it.

# dished
Those keys have got a proper dip in them. Your fingers must go home and stay there.
I bet your fingers fall into those.
Deep ones, those. You could serve soup in them. Very small soup.

# blank keys
There's nothing on the keys! How do you know? | They know.
Blank keys. You're either very good or very stubborn.
I looked for the letters for longer than I'd like to say.
No legends at all. I'd never log in again.

# odd stuff
What are those keys made of? Can I tap one? I've got clean nails.
Those keys aren't plastic. I heard it before I saw it.
I've never touched keys made of that. I'd like that to change.

# mat
Good mat. People forget the mat. It's the floor of the whole thing.
I came over for the mat. I'm being honest with you.
That's {mat}, isn't it? I've got the one next to it on the page.
It's not on a table, it's on a mat on a table. That's the difference.
I'd stand on that mat, if I were a cap.
The mat ties it together. I hate that I've just said that.
I bet you've eaten your tea on that. | They wouldn't. | Everybody has once.
You've got it dead straight on the mat. Did you measure? You measured.

# mat shows
Have you seen what's on the mat? {shows}
Look under the keyboard. {shows} That's under a keyboard!
{shows} And you've put a keyboard on it. I'd frame it.
What's on the mat? | {shows}
I was looking at the keys, and then I saw the mat. {shows}

# mat match
That mat's made for that set! You've got the pair!
The mat and the keys were drawn by people who'd met. You can see it.
{set} on its own mat. That's like seeing it at home.
You got the matching mat. I told myself nobody does that.

# plain mat
It's a cork mat. If it doesn't work out, you can pin things to it.
Cork! It's warm, it's quiet, and it was once a tree with a job.
A mat's a mat until you've seen a good one. Don't look. Save yourself.
I like the smell of that mat. Is that odd? Don't answer.
That mat's never let anybody down.
You could stand a hot pan on that afterwards.
It's on cork. My mum's got pans that sit on that. They've never looked this good.
I like the cork. It's honest. It smells like a noticeboard.
A cork mat. You're spending it in the right order.

# no mat
No mat. Straight on the table. You live dangerously.
It's right on the wood. I can hear it through my feet.
Nothing under it. I'm not saying a word. I'm looking at the corners and not saying a word.

# clicky
Go on, press one. | Don't. | Go on.
Clicky ones! You must live alone, or very happily.
I heard this before I saw it. I followed it in.
That's a proper click. You always know where you are with a click.
{switch}. My neighbours would write to somebody.
I pressed one and a man on the other side of the room said, "Yes?"
You can hear yourself think on that. One letter at a time.
It clicks! I'd forgotten that they click. I'm so happy.
Those are clicky. That's not a switch, that's a personality.

# tactile
There's a little hello in every key.
I like a bump. I like knowing where I am.
You press it, there's a bump, and it's done. I wish everything was like that.
I'd type my name on that a few times, just to feel it go by.
There's a bump in it. A good one. Not a speed bump. A pebble.
Tactile. It tells you something every time you press it.
{switch}. I like a switch that answers.
I pressed it and it pressed back.
Can you feel that? | Yes. | I just wanted to check that it wasn't me.
That bump's in exactly the right place. I've been looking for that bump.
You can feel somebody at the other end of that key.

# linear
Straight down, no fuss. Like a good lift.
Linears. There's nothing there, and it's a lovely nothing.
{switch}. It goes down like it's been told a secret.
Smooth, that. I pressed it and forgot to stop.
I like a switch that keeps its opinions to itself.
It's like pushing a spoon into cold butter. Warm butter. The right butter.
I pressed one key and now I can't remember what we were talking about.

# silent
Is it on? | It's a keyboard. | I pressed it and nothing happened!
Silent ones. You're a considerate person. Or up to something.
I can't hear it at all. I can only hear people being impressed.
You could type on that in a library and they'd stamp your hand.
It makes the noise a cat makes when it sits down.
So quiet. I leaned in, and now I'm just very close to your keyboard.

# switch sound
What does it sound like? | {sound}.
Listen to that. {sound}.
I've read about how those sound. {sound}. They were right.
{switch}. {sound}. That's what the page said, and that's what it does.

# heavy switch
You've got to mean it with those. My finger's been to the gym.
Those are heavy! You must have forearms like a baker.
You'd never press that by accident. I like that in a key.

# light switch
I breathed on it and it typed an E.
So light! I'd only have to think about a letter.
Those switches are like pressing on fog.

# lubed
Those come lubed. Somebody at the factory was thinking of us.
Lubed, and nobody had to spend a Sunday with a tiny brush.
There's oil in those. You can feel somebody's been kind to them.

# board
{board}. I've had that tab open since spring.
Is that {board}? I thought it'd be bigger. I thought I'd be braver.
That's {board}. I sat on a waiting list for one. I got to like the list.
I've never seen {board} outside of a photo. It's got weight, hasn't it?
Take the caps off and I'd still have stopped for that case.
{maker} built that. You can tell by how it's just sitting there.
{board}. My partner thinks they're all the same one. I've stopped correcting it.
Good case. It's the bit nobody photographs. I've photographed it.
I'd know that shape in the dark. I've knocked one off a table in the dark.
That's {board}! I've got the instructions. I haven't got the keyboard.
The {hue} was the right one to get. I'd have dithered.
{board} in {hue}. I voted for that colour. I vote in everything.

# board note
Is that {board}? {note}. That's how you tell.
That's {board}. {note}. I've read about it.
What's special about it? | {note}. | Oh, that's nice.
{note}. That's a {board}, that is.
{board}. {note}. I'd bore you with the rest, given a chair.

# basic board
There's nothing wrong with that keyboard. There's never been anything wrong with it.
I learned to touch-type on one of those. I learned to swear on it, too.
That one's been to more meetups than I have. Not that one. Its family.
You can always tell who started where. We all started there.
It's a good, honest keyboard. It turns up.
If mine broke, I'd want that one. I've checked. It's in the cupboard.
Everybody says they'll get rid of theirs. Nobody does.
It works without a wire, and it asks for nothing. I could learn from it.
First keyboard? | First proper one. | It's always the first proper one.
I like it when the caps cost more than the keyboard. It's like a good hat.
That's what I started on. It's a good one. It still gets me out of trouble.
I've got that exact keyboard in a drawer. It works. It's always worked.
A Keychron! There's one under half of these fancy ones, at home, in a box.
It's the sensible one. I miss being sensible.
You don't need a dear one. You need a good Esc and somewhere to put it.
That's a keyboard that'll do anything you ask. Mine needs warming up.

# small board
Where's the rest of it? | That's all of it. | I love it. Where are the numbers?
It's tiny! It's like a keyboard for a doll with a job.
You've got rid of everything, and it's still a keyboard. How much more can go?
I'd need both hands and a leaflet.
Forty keys. That's less than I've got in my cupboard.

# sixty
A sixty. All the keys you need, and about four that you'll miss.
No arrows, no fuss. You must know some shortcuts.
It's a neat size, that. It'd fit in a loaf tin.
Sixty percent of a keyboard and a hundred percent of the looks. I've been saving that.

# seventyfive
Everything's in there and nothing's lonely.
Seventy-five percent, and I couldn't tell you which quarter's gone.
You get the arrows, you get the F-row, you get room for a sandwich.
It's packed like a good suitcase, that size.
No gaps anywhere. I'd hit Delete by mistake all day. I'd forgive it.
That's the size I tell people to get. Nobody listens. You did.
A seventy-five. It's all there. It's just standing closer together.
That's my favourite size. You get the arrows and you get your desk back.
It's got the F-row and it's still small. That's just good packing.

# tkl
A proper tenkeyless. You can see where everything stops.
No number pad, and nobody ever came looking for it.
It's a classic shape, that. If you drew a keyboard, you'd draw that.
All that room between the blocks. Very civilised.

# alice
It's bent! In a nice way! Like it's pleased to see you.
That's an Alice. It opens up like a book.
Your elbows must love that.
I tried one of those split ones. I found out I've been pressing B wrong for thirty years.

# heavy board
Can I lift it? | You can try. | Oh. Oh no.
{kg} kilos! That's not a keyboard, it's an anchor.
If there's a storm, I'm holding on to that.
You carried that here? In a bag? With your arms?
That table's doing well. Good table.

# light board
I picked it up and nearly threw it at the ceiling.
It weighs nothing! You could post that. With one stamp.

# old board
That's from {year}! It's older than half this room.
{board}. My first office had a cupboard full of those. We threw them out. Don't tell anybody.
It's from {year} and it still works. I can't say that about my knee.
They built that to be hit by accountants for thirty years.
Somebody typed a letter on that in {year}. I hope it went well.

# dear board
I know what {board} costs. I'm standing a bit further back now.
{board}. I sold a sofa and still didn't get one.
I'd have to sit down with somebody at the bank before I touched that.
That costs more than my first car. It's got better corners, too.

# case
There's a case as well! There's a second course!
What's in the box? | More of them. | There are more of them?
You've brought your own museum. Is there a leaflet?
I like the ones in the case. They look like they're watching a play.
{case}. That's what I need. Mine are in an egg box.
Everybody's looking at the keyboard. I'm looking at the case. I've got it to myself.
The ones on the board are working, and the ones in the case are on holiday.

# full case
That case is full. You know what that means. | What? | Another case.
Not one empty hole in it. It's so satisfying I might cry.
You've filled the case. I've got a case with one cap in it. It echoes.

# first time
First time showing it? You're doing fine. Breathe out.
I've not seen you up here before. I like it already.
Somebody new! Everybody be normal.
It's a good feeling, isn't it? The first time they all come over.
I remember my first one. I put the Esc on upside down.

# new board
That's not the keyboard you had last time. You've moved house!
You had {was} last time! What happened to {was}?
New keyboard! And you've moved everybody in already.
I got used to {was}, and now there's this. I'll need a minute.
Turn up with a new keyboard every time and we'll start to talk.

# new set
New keys! It's like it's had its hair cut.
You had {was} on it before. This is a whole different mood.
You've changed the set. It's the same caps, and they look surprised.
Last time it was {was}. I liked {was}. I like this. I'm no help.
That's a fresh set. You can still see that nobody's eaten near it.

# new mat
That's a new mat, isn't it? I notice floors.
You've changed the mat. The whole thing's standing somewhere else now.

# new switches
It sounds different to last time. You've had it open!
You've swapped the switches since I saw it. That's an evening and a half.

# new esc
There's a new one on Esc! What did you do with {was}?
It was {was} in the corner last time. I hope they parted friends.
New Esc. That changes everything. It's only one key, and it changes everything.
{was} has moved off the Esc. | Is it all right? | It's on a letter now. Or in a drawer.
You swapped the Esc. I'd be up all night.

# grown
It's got more on it than last time. It's growing!
There weren't that many of them the last time I looked.
You've been busy. There are at least {n} new ones on there.
Every time you come back there are more of them. Do they breed?
It's filling up. It's like watching a street get its lights.

# same again
It's exactly how you left it. You've found it, haven't you? Your one.
You didn't change a thing since last time. That takes nerve.
Same again! Good. I came back for it.
I like seeing the same one twice. You notice what you missed.
Everybody else moves things about. Yours just turned up as itself.

# record
That's the best I've ever seen it look. I've seen it a few times.
You've never had it like this before. I've been paying attention.
It gets better every time, and I'm a bit cross about it.
Remember when it was three caps and a dream?
That's your best one yet. Take a photo. I'll hold the lamp.

# back again
Back for another season! I hoped you would be.
I remember this one from last season. You'd hardly started.
You've been at this for seasons. It shows. In a good way.
I told somebody about your keyboard in the break. Here it is!

# last night
Last one of the season, and you've brought that. Good. That's how to do it.
I'll be thinking about that until the next season starts.
That's a good last thing to see before the lights go up.
You've saved it for the end. Or it took that long. It doesn't matter which.

# quiet place, loud keys
You've brought clicky keys {at}. I admire you. I'm going to stand over there.
Press it once. Once! We're {at}.
Somebody {at} just said "shh", and I think it was the building.
Every key you press, somebody {at} looks up. They look pleased, mostly.

# loud place, silent keys
Silent switches, {at}. Nobody'll ever know.
I can't hear it over everything. I couldn't have heard it anyway. It's perfect.
It's the only quiet thing {at}.

# place
Of everything {at}, that's what I'll remember.
I nearly didn't come out tonight. Imagine if I'd missed that {at}.
There's a lot to look at {at}, and here we all are.
I've dropped a crisp on your side of the table, {at}. I'm so sorry. Carry on.
Who'd have thought that you'd see one of these {at}?
If the lights go out {at}, I'll still know where it is.
I'll be telling people that I saw it {at}.
They should put up a little sign {at}. "Here, on this table."
Best thing {at} tonight. I've been round twice.
I didn't expect to see one of these {at}.
It looks good {at}. It'd look good in a bin, but it looks very good here.
Nice bit of light on it, {at}. You couldn't have planned that.

# listening
Shut your eyes. Now press it again.
They've got the microphone near it. Nobody breathe.
I came to listen, and now I can't stop looking. This always happens.
It sounds like it looks. That hardly ever happens.
Do the Enter. Do the Enter again.
`;

/** By what somebody can tell from a sculpt's name. {cap} is the colorway and {sculpt} the sculpt. */
export const THEMES = `
# cat
There's a cat on it! There's a cat, look! | They've seen it. | It's a cat!
That cat's sitting on the {key} key. Of course it is.
It's not looking at me. That's how you know it's a good cat.
I've got a cat at home that does that. Sits on the keyboard. Same face.
Does the cat ever fall off? | A cat lets go.
If I had a cat on my keyboard, I'd never finish a word. I do. I don't.
A cat. Now I'm not looking at anything else.

# dog
There's a dog on there. Hello. Hello, you.
Who's a good key? You're a good key.
I'm not a cap person, but I'm a dog person, so here we are.
That dog's been good all evening. Not a sound.
I'd call him Return. | Why? | Because he comes back.
I looked at the dog for a full minute. I regret nothing.

# bear
There's a bear on it. It looks like it's got a pension.
I'd press the bear. Gently. With permission.
That bear's seen some things, and it's not going to tell us.
Is the bear all right up there? He looks thoughtful.
You never have a bad evening with a bear in it. Depends on the bear.
A bear on {key}. That's what {key} was missing.

# panda
There's a panda on there! In black and white, like they come!
That panda's doing nothing at all. It's what they're best at.
I'd give that panda a bit of bamboo. Somebody will, one day.
A panda! I've gone soft in the knees.

# rabbit
There's a rabbit. I nearly missed it. They're quick.
That rabbit's going to be off that key the second you look away.
It's a rabbit! You start with one. You know what happens then.
Two ears and a good seat. That's all a rabbit wants.

# fox
There's a fox on it. It's planning something, and I'd like to be in on it.
That fox knows where the bins are.
A fox on {key}. Clever place for it. They would.
I always trust a fox to look good and nothing else.

# frog
Is that a frog? It is. I'll be over here for a while.
That frog looks like it's just remembered something.
A frog. Good. I'd started to worry that there wasn't one.
He's got the face of somebody who's paid his bills.
Do you press the frog? | You ask the frog.
There's a frog at every good meetup. That's not a rule, but look.

# duck
There's a duck on your keyboard. I thought you should know.
Good duck. Calm on top, and typing like mad underneath.
A duck! I've got half a sandwich, if it's allowed.
I'd put a duck on every key. That's why I'm not in charge.

# bird
There's a bird on it. It's come a long way to sit on {key}.
Don't make any sudden moves. There's a bird on it.
That bird's got the best view in the building.
A bird on the keys. I hope it doesn't type anything.

# fish
There's something from the sea on there. It looks very dry.
That one wants to be near water, and you've given it a desk. It looks fine.
I like the one with fins. It's holding its breath for you.
It's swum all that way to be a key.

# snake
There's a snake on it. I'm fine. I'm just going to stand on this chair.
No feet, and it still got onto your keyboard.
I'd not press that one first thing in the morning.

# monkey
That monkey's going to write a play on that, given time.
A monkey on a keyboard. It's only a matter of time, isn't it?
The monkey's got the look of a manager.
He'll have the other caps off by midnight, that monkey.

# dragon
There's a dragon on it. Does the rest of the board know?
Keep that dragon away from the PBT. | It's ABS that melts. | Keep it away from both.
That's a dragon on {key}, and it's guarding the rest of them.
I've read all the books, and that's how I pictured it. Smaller.
A dragon! I said I'd grown out of dragons. I was wrong.
What does it eat? | Shift keys.

# dinosaur
There's a dinosaur on there. I'm eight again.
That's sixty-five million years old, and it's on your {key}.
Do you know which one it is? I know which one it is. Ask me.

# skull
There's a skull on there, and it looks happier than I do.
Good skull. You can never have enough of them. Well, you can. Two each, normally.
That skull's got lovely teeth.
It's a cheerful sort of skull. You'd have it round for dinner.
A skull on {key}. It keeps you honest.
Alas. I knew him. | You didn't. | No.
He's lost a lot of weight.

# ghost
There's a ghost on it. That's why the {key} key is always cold.
That ghost has got better manners than most of the living.
Did it move? | It's resin. | Did it, though?
I'd be haunted by that one. I'd make it tea.
I like a ghost that's just doing its job.

# devil
There's a little devil on there. Right where your finger goes.
Evil, all right. It looks like it does the accounts.
That one's trouble. I'd sit it next to somebody sensible.
I made a deal with one of those. I got a keyset.
It's a very polite sort of evil. Good shine on it, too.

# monster
What is it? | I don't know. I'd do anything for it.
There's a monster on {key}. It looks like it's had a long day too.
It's horrible! Can I see it again?
You wouldn't want to meet that in a corridor. On a keyboard, it's lovely.
It's got a face only a maker could love. And me.
That one lives under a very small bed.

# robot
There's a robot on it, waiting for orders. Type something nice.
That robot's going to outlive all of us. And it'll still be shiny.
A machine on a machine. That's very neat.
I bet it hums when nobody's here.
Beep. | What? | I was talking to the cap.
I'd let that robot do my taxes.

# knight
There's somebody in armour on there. I feel safer.
He's guarding the {key} key. Nobody's taken it yet, so it works.
All that armour, and he still gets pressed.
He's sworn an oath to that keyboard. You can see it in the shoulders.
I'd follow that one into battle. A short battle. Near a café.

# wizard
There's magic in that corner. Or a very good hat.
That one's cast something on me. I'm holding my wallet and I don't know why.
You shall not press. | You've been waiting all night to say that. | All year.
It's got the look of somebody who knows what's in the potion.

# king
That one's got a crown, or it ought to have.
Royalty on {key}. I feel I should have worn a better jumper.
That one's in charge. The other keys know it.
Look at that. It's sitting on that switch like it's a throne.

# space
There's a bit of outer space on there. I looked in and lost a minute.
That one's come a long way, and it still landed on {key}.
I'd like to go there. I'd like to go to {key}.
It's got stars in it! | It's glitter. | Let me have this.
Space, on a keyboard. Not the bar. The other one.

# eye
It's looking at me. | It's looking at all of us. | It looked at me first.
There's an eye on it. I've tidied my hair.
I walked from one side to the other, and it came with me.
I'd never get anything done with that watching. Or I'd get everything done.

# flower
There's something growing on there. You've got better luck than me. Mine die.
That's the only plant I couldn't kill.
A bit of garden on the {key} key. I can nearly smell it.
You don't have to water it? I'm getting one.

# mushroom
There's a mushroom on it. Don't lick it. | Who'd lick it? | You're new here.
It's come up overnight, that one. They do.
A mushroom on {key}. It must be the damp.
You find one, and then you see them everywhere. It's the same with caps.

# food
There's food on your keyboard. For once, that's a good thing.
I'm looking at that one and I'm hungry. I've had dinner.
Don't eat that. | I wasn't going to. | You leaned.
You could charge for that one by the slice.
That's the only snack that's allowed near it.
I skipped lunch, and that one's not helping.

# egg
Is it going to hatch? I'll wait. I've got no plans.
There's an egg on it. Go carefully on the {key} key.
I'd like to know what's in there. I'd also like not to know.

# blank
A blank. No face, no teeth, just the resin. You've got to be sure of yourself.
I like the plain ones. All that work, and it's just being a colour.
It doesn't do anything. It's only beautiful. That's plenty.
It's a blank, and I've been staring into it for a minute. There's a lot in there.

# doll
That one's got better make-up than I've ever managed.
Look at her. She knows exactly how good that keyboard is.
Somebody painted that face with a brush that had one hair in it.

# mask
What's behind the mask? | A stem.
I like the ones with masks. You can't tell if they're impressed.
That one's not taking it off for anybody.

# logo
I know that sign! I'd follow that sign anywhere.
You're flying the flag, then. Good. Somebody should.
It's like a badge, only you can press it.

# cat and dog
You've got a cat and a dog on the same keyboard. And it's peaceful!
The cat's ignoring the dog. The dog hasn't noticed. That's a happy home.

# cat and fish
There's a cat on there, and there's something with fins. I'd keep them apart.
Somebody's put a cat and a fish on one board. That's how a story starts.

# cat and bird
That cat's seen that bird. I'm not leaving until I know how this ends.
A cat and a bird. Who's sitting between them? Good. Keep it that way.

# skull and food
There's a skull, and there's food. That's what happens if you don't have any.
One of them's a snack and one of them's a warning.

# dragon and knight
There's a dragon and there's a knight. Do they take turns?
The knight's not noticed the dragon. Nobody tell him.

# robot and flower
The robot and the plant. I'd watch that film. I'd cry at that film.
There's a robot on there, and there's something growing. That's the future sorted.

# ghost and skull
A ghost and a skull. I think that's the same person, twice.
One of those used to be inside the other. I don't want to know which.

# devil and wizard
Somebody on there's wicked and somebody else has got spells. Good evening ahead.
I wouldn't leave those two on the same keyboard. You're braver than me.

# frog and wizard
There's a wizard, and there's a frog. I think I know what happened there.
Was the frog always a frog? Ask the one with the spells.

# dog and bear
A dog and a bear, on one board. They'd be friends, in the right sort of book.
The dog thinks the bear's a big dog. The bear's letting him.

# space and food
There's food on there, and there's space. That's my two favourite things.
One small snack for man.

# duck and frog
A duck and a frog. All you need is a pond. | It's got a space bar.
That's a whole pond's worth of friends, right there.

# eye and robot
One of them watches and one of them's a machine. I'll be careful what I type.
It's got eyes and it's got robots. That's my office.
`;

/** Once it is over. */
export const AFTERWARDS = `
# passed
I've stopped being cool about it. I'm not cool about it.
That's the one people will be talking about on the train.
Everybody's come over. Even the raffle's come over.
I'd like to shake somebody's hand. Yours, ideally.
Did you see their faces? | I was one of the faces.
You've ruined my evening. I had a favourite, and now it's yours.
I'm going to be boring about this for a month.
You can put your feet up now. Not on the table.
It's the first time all night that nobody's mentioned group buys.
I've heard four people say "wow", and two of them were me.
That's it! That's the one! I'm telling everybody!
I'd clap, but I'm holding a drink. | I'll hold it. | Thank you.
You won! I knew it. I said so. I said it quietly.
That's the best of the night, and I've seen all of the night.
I'm so pleased for you that I'm nearly not jealous.
Nobody's looking at their phone. Look. Nobody.
They're four deep over here! I can only see the back of a hat!
What are you doing next week? | They're doing that again.
I need to go home and start over.
Somebody get a photo before it goes back in the bag.
It's not often a room agrees about something.
Can it stay out a bit longer? I've only just got to the front.

# failed
Nobody gave me a second look my first year. I gave them a second look.
I'd take that home tonight, just as it is.
The room was busy. I wasn't. I saw all of it.
You brought it out and put it on a table. Most people never do.
I think you're one cap away. I don't know which one. You'll know.
It's got more character than some that got a crowd.
There's a good keyboard in there, and it's nearly all the way out.
Same time next week? | They'd better.
I've taken a photo of that corner. I'm going to think about that corner.
Don't change it too much. I'd like to recognise it.
I don't care what the number says. I liked it.
I've been over here the longest, and I'm in no hurry.
You'd be amazed what one more cap does. You're nearly there.
I'd rather look at this than most of what won.
People come round to things. I came round to olives.
It's a good one. It's just early.
I've written down two things to copy. Don't tell the others.
Some of my favourite boards never won a thing.
Bring it back when it's grown a bit. I'll be here.
I had a lovely time looking at that. That's the point, isn't it?
The ones in a hurry have gone. Now we can talk about it properly.
Do you want half a biscuit? | Give them a whole one.

# close
You were this close! I'm holding up two fingers. Look how close they are!
One more good cap and they'd have been on the tables.
That was nearly it. I held my breath. I'm still a bit dizzy.

# huge
They didn't just like it. Somebody's had to sit down.
That's twice what they hoped for! I didn't know it went up that far!
I've been coming for years, and I've not heard a room go like that.
I think you've broken the evening. In a good way.

# friend
I've told everybody here that I know you.
That's my friend's keyboard. I've said that eleven times tonight.
I came over for you. The keyboard's a bonus. It's a big bonus.
I knew you'd bring something good. I saved myself a spot.
You looked nervous. You needn't have been.
I'd say it was good even if it wasn't. But it is, so that's easy.
`;

/** People you know from the forum, in their own words. A list after a name needs what it says to be so, by the names above. */
export const REGULARS = `
# clackmaster9k
I like it. I'd like it louder.
Hit it like you're angry at it. Now you've got a sound.
I'm trying to clap in time with it.
# clackmaster9k: clicky
FINALLY. Somebody who wants to be heard.
That's music. That's my kind of music. Again!
You can hear that from the street. I've been out to check.
# clackmaster9k: silent
Is it broken? Is it asleep? Should I shout at it?
It's beautiful, and I'll never know what it's saying.
# clackmaster9k: linear
It's very smooth. You could at least hum while you type.

# tactile_tina
I shut my eyes for that. You should all shut your eyes.
I look with my fingers. It's a good-looking keyboard.
# tactile_tina: tactile
There it is. There's the bump. Hello.
That's a lovely bump. Early, round, and it lets go when it should.
You chose that with your hands. I can tell.
# tactile_tina: linear
It's a slide. I like slides. I like stairs more.
# tactile_tina: clicky
There's a bump under all that shouting. It's a nice bump.

# sixtypercent
Everything you don't need is money you could have spent on Esc.
I'd saw a bit off. With love.
# sixtypercent: sixty
Sixty. You see? You see how nothing's missing?
That's the right size. Don't let them talk you into arrows.
# sixtypercent: tkl
What's that block on the right for? | Delete. | I haven't deleted anything since 2016.
It's very wide. Do you need a permit?
# sixtypercent: small board
Even smaller! I've met my match.

# moundsofcaps
I'm looking for one that I haven't got. I'm still looking. No. There! That one.
How many are at home? Go on. I'll tell you mine if you tell me yours.
# moundsofcaps: few
Don't worry. It passes. One day you'll look down, and there'll be sixty.
# moundsofcaps: many
Now that's a start.
I've not felt this at home since I left home.
# moundsofcaps: triplets
Three of one sculpt. You've got it too, then. Welcome.

# budgetkeeb
What did it all cost? No. Don't. I've just eaten.
I could do that for nine pounds and a cereal box. It wouldn't be as good.
# budgetkeeb: basic board
That's the best keyboard here. It's got a receipt you can say out loud.
# budgetkeeb: plain set
Free keycaps! Best sort. I've got four sets of free ones.
# budgetkeeb: dear board
I've priced it up in noodles. It's nine years of noodles.
# budgetkeeb: dear
There's a holiday sitting on that board. It's got a face.

# onemorecap
You've got room for one more. There. And there. And if you move that one, there.
I said I'd just look. I've got my card in my hand.
# onemorecap: few
You could stop now. You'd be the first.
# onemorecap: full
It's full. That's what I tell my husband before I get another keyboard.
# onemorecap: wanted
{cap}. I'd have sold the kettle. I've got two kettles. For this reason.

# linear_larry
Very nice. Very even. I've nothing to add.
I'd like it a bit quieter, but I'd like most things a bit quieter.
# linear_larry: linear
Straight down. Straight up. That's all anybody needs.
That's smooth. I'd nod, but I'm already nodding.
# linear_larry: silent
I heard nothing. It was wonderful.
# linear_larry: clicky
I'm sure it's a very good keyboard. I'll look at it from the corridor.

# switchtester
I'd like to hear every key. In order. I've got all evening.
Which one's Enter? Good. Stand back.
# switchtester: switch sound
I've got {switch} at home, in a bag, with a label. Yours sound happier.
# switchtester: lubed
Lubed. Thinly, I'd say. Somebody's been patient.

# ortho_otto
Lovely. The rows are all over the place, but lovely.
Do you know why the keys are staggered? Typewriters. I'll say no more. I'll say a bit more.
# ortho_otto: small board
Now we're talking. Is it a grid? In its heart, it's a grid.

# spacebarbara
Everybody's looking at the Esc. I'm down here, with the space bar.
May I? | She only wants the space bar. | Thank you.
# spacebarbara: space bar
Oh, look at you. Look at you! Somebody's dressed the space bar!
I'll be honest. I've not looked at anything else.

# numlock_ness
It's very calm, that. I like a keyboard with its lights in order.
# numlock_ness: tkl
There's a space on the right where the numbers would go. I'm at peace with it.

# wristrest_wren
How do you sit at it? No, show me. Shoulders down.
Beautiful. Take a break every half hour.
# wristrest_wren: tall
Those are tall. I'm looking at your wrists and I'm worried about your wrists.
# wristrest_wren: alice
That's kind to your hands. Somebody's finally been kind to their hands.

# barebones_bo
I'd take the foam out. I'd take most of it out.
# barebones_bo: bare
Nothing on it. It's perfect. Leave it. Walk away.
# barebones_bo: many
There's a lot going on. I'll look at one corner at a time.

# capslock_carl
That's a good keyboard. I'm not shouting. This is my voice.
I'd like to thank you for bringing it out.
Which one's Caps Lock? Good. It's still there. I always check.
# capslock_carl: wide
Is that on a big key? Finally! Somebody remembered the big keys!

# fkey_faye
I'll look at the top row first. I always do. Somebody has to.
# fkey_faye: tkl
Twelve F keys, in three groups of four, with a gap. That's how it should be.
# fkey_faye: sixty
It's lovely. I'm just going to have a quiet moment for the top row.

# homerow_hana
I'd put my fingers on it and just leave them there.
What's under your left little finger? That's the most important one.
# homerow_hana: elsewhere
There's one on the letters. Does it slow you down? It'd slow me down. I'd let it.

# gasket_gus
Push down on the middle. Gently. See if it gives.
# gasket_gus: board
What's holding the plate in? No, don't tell me. I'll press it and guess.
# gasket_gus: heavy board
All that weight, and I bet that it's soft in the middle. Like me.

# pcb_priya
Beautiful. What's it like on the inside?
I'd turn it over. That's where the good part is.
# pcb_priya: old board
Can I see the solder? I bet it's gorgeous. They did it by hand.

# lube_station_lou
Did you do the stabilisers? You did the stabilisers. Thank you.
# lube_station_lou: lubed
Thin coat, both rails, none on the legs. That's how I'd have done it.
# lube_station_lou: linear
That'd take a bit of 205. Everything would take a bit of 205.

# stab_rattle_ray
Press the Enter. Hm. Press it again. No. That's all right, that is.
I'm only here to listen to the big keys. Carry on.

# tilde_tomas
Everybody looks at Esc. What's under it? That's the one I look at.
# tilde_tomas: sixty
The tilde's had to move in with somebody. It happens. I don't blame you.

# numpad_nadia
It's lovely. How do you add up?
# numpad_nadia: tkl
You've stopped just before the best part.
# numpad_nadia: dear
I've done the sum on {cap}. Per gram. Do you want to know? You don't want to know.

# backlit_bea
Imagine it with a light under it. Just imagine. Purple.
# backlit_bea: rainbow
It doesn't even need lights. It's doing it by itself!
# backlit_bea: greys
It's very serious. I'd put one pink light under it. Just one.

# hhkb_henrik
Good. Is Control in the right place? I'll look. I won't say anything.
# hhkb_henrik: topre
Ah. You're one of us. We don't wave. We nod.
# hhkb_henrik: sixty
It's the right number of keys. I don't say that to everybody.

# shift_shirley
You hold Shift with which hand? The other one's just as good, you know.
# shift_shirley: wide
You've put something nice on a wide key. Somebody's thinking about the Shifts.

# plateless_petra
It'd be bouncier without the plate. Everything would.
# plateless_petra: light board
Light as anything. Now take the plate out.

# keywell_kofi
Lovely. It's very flat. Don't your fingers get homesick?
# keywell_kofi: dished
There's a dip in each one! Little bowls! Now imagine all of it in one big bowl.
# keywell_kofi: alice
It's bending. It's on its way to being a bowl. Give it time.
`;

/** People who walk round, by what sort of person they are. */
export const VISITORS = `
# newcomer
Is it all right to look? I'm looking. Is this the right amount?
Which part of it's the part that everybody likes? All of it?
I didn't know you could do that to a keyboard. Is it allowed at work?
# newcomer: plain set
That's like mine! Mine looks like that! I'm so relieved.
# newcomer: dear
How much? | You get used to it. | Do you?

# plusone
I was told there'd be one that I'd like. It's this one.
I don't know what any of it is, but that's nice, isn't it? That bit.
Is this the one you've been on about? Then I see what you mean.

# oldhand
In my day they were beige, and there was one of them. This is better.
I typed on a machine you had to plug into the wall and apologise to.
# oldhand: old board
I had that at work! For eleven years! I know where that Enter sticks.
# oldhand: clicky
That's what an office used to sound like. All of us, at once, until five.

# flipper
I'm not here on business. But if I were.
What'd you want for it? All of it. As it stands. | No. | Worth asking.
# flipper: wanted
{cap}. I sold one of those. I think about it when it rains.
# flipper: unloved
Hang on to {cap}. I'm serious. Give it a year.

# student
I could live for a term on that board. Not on it. You know what I mean.
I've got a loan, and it's for books. That's what I keep telling myself.
# student: basic board
I've got the same keyboard! I've got the same keyboard as the person everybody's looking at!

# writer
I'd write such good things on that. I'd write one sentence. It'd be about the keyboard.
What a lovely thing to not write a novel on.
# writer: clicky
It sounds like somebody getting on with it. I need that. I need to hear that.

# kid
Which one's worth the most? Is it that one? I knew it.
I've got four at home, and one's a T. rex. Yours are all right.
Can I press it? I washed my hands. I washed one.
# kid: many
You've got {n}. I counted while you were all talking.
# kid: one
That's a one of one. You shouldn't let kids near it. I'm being careful, though.

# photographer
Nobody move. The light's just come round. There.
I've taken forty. I've got one. It's the Esc.
Tilt it a hair. No. Back. You had it right.

# musician
What note's that? I think it's an A. Press the one next to it.
I could sample that. I'd put a bit of rain behind it.
# musician: clicky
That's percussion. Somebody ought to be paying you.
# musician: silent
It's all rests. I love it.

# lost
I'm looking for the pottery class, but I'm in no rush now.
Excuse me, is this the queue for the... Oh. Oh, that's lovely. What is it?

# skeptic
It's a keyboard. | Look at it, though. | I'm looking at it. It's a nice keyboard.
I still don't see the point. Can I see it from that side?
I came over to say that it's a waste of money, and I've been here ten minutes.

# maker
I know how that one was made, and I still don't know how that one was made.
Look at that edge. Somebody sanded that at two in the morning.
# maker: cast
You poured that yourself? Did you hold your breath? You have to hold your breath.
# maker: one
Making one of something is harder than making twenty. You can't hide the bad one.

# nightnurse
I've been up since yesterday, and that's the nicest thing I've seen in both days.
I'd put that on the ward. It'd cheer up the ward.
# nightnurse: silent
I could use that at four in the morning and nobody'd wake up. Where do I sign?

# courier
I think I delivered that. Small box? Very light? "Fragile" on five sides?
So that's what's in them. Nine months I've been carrying those.
# courier: heavy board
I remember that one. I remember it in my back.

# quitter
I'm selling all mine. I'm just looking. I'm allowed to look.
See, that's why I can't get out. People keep doing that.

# retired
I had thirty-eight years of other people's keyboards. I'd have liked that one.
I've got the time now, and I'm going to spend some of it right here.

# gamer
What's the latency? | They've got a ghost on it. | What's the latency on the ghost?
I'd win with that. I'd win about four percent more.
# gamer: light switch
Those are quick. I pressed it before I pressed it.

# collector
I do teapots. It's the same illness. That's a lovely one.
Do you rotate them? I rotate mine. By month, and then by lid.
# collector: case
You've got a cabinet for the best ones. So have I. Mine's got a lock, and a light, and a chair.

# romantic
Two people are going to meet in front of that keyboard. Look at them. They haven't noticed yet.
Somebody ought to write a song about it. A short one.
# romantic: twins
Those two match. I'm not crying. It's the solder.

# tired
I've sat down where I can still see it. That's the highest praise I've got.
Could you hold it a bit lower? No? That's all right. I'll look up.

# superstitious
Did you put the Esc on first or last? First? Good. Oh, good.
There's luck in that one. I'm standing on the left of it, to be safe.
# superstitious: won
You won that? What were you wearing? What colour were your socks?

# reviewer
I'd give that a strong eight. I've never given a nine. I'm looking for a pen.
Can you say what it is, but slower, and into this?
"I wasn't ready." That's my title. That's what I'm calling the video.

# gifter
Would a sister like that? She types. I think she types.
I want to give somebody that. Not one like it. That feeling.

# regularfan
{friend} would like that. I'd better go and tell {friend}. In my own words.
I saw {friend} look at it. For a long time. I timed it.
`;
