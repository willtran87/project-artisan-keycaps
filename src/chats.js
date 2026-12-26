// Things to talk about with anybody at a meetup. Only the words are in here: chatting.js picks who
// brings up what, and chats-folk.js and chats-guests.js have what only one person or one kind of
// person would say. This is how a conversation is written down:
//
//   # id [tags]              one thing to talk about. Tags say when it can come up: see `tagsOf` in chatting.js.
//                            All of them have to be true, and ! turns one round
//   ? What you ask           how you bring it up. Without it, they do
//   What they say.
//   - j: Your answer > Theirs            what you can answer: j joking, k kind, s straight, n wanting to know more
//     - k: Your next one > Theirs        and what you can say to that, as deep as you like
//   - s #pet=cat: I've got a cat. > …    an answer that they will remember about you, and pass on
//
// {words} in curly brackets are filled in, and a conversation is left out if there is nothing to fill in.
// Keep it dry, short and true of whoever may say it. test/chatting.test.mjs checks what can be checked.

const block = (text) => text.trim();

/** They bring it up, whoever they are. */
export const ANYBODY = block(`
  # team
  Quick one. Clicky, tactile or linear? Don't think.
  - j #team=clicky: Clicky. Obviously. > I knew it. You've got a loud coat.
    - j: The coat's off tonight. > It's still going. I can hear it from here.
  - n #team=tactile: Tactile. What's yours? > I change my mind every spring. Tactile's a grown-up answer, though.
  - s #team=linear: Linear. > Straight down, straight up. You'd make a good lift.
  - k: Whatever makes people happy. > That's very nice, and it isn't a switch.
  # why-here [!told:why]
  So what got you into this?
  - s #why=caps: The little sculptures. > It's always the little sculptures. They look at you first.
    - k: Mine did, I swear. > Then you hadn't got a choice. I'd tell the bank that.
  - n #why=sound: The sound. You? > Boredom, then a video, then a parcel. It was all over by Thursday.
  - j #why=accident: I got lost on the way to the gym. > It's next door. Nobody's ever made it.
  - k #why=people: The people, mostly. > Oh. That's nice. I was ready for you to say "brass".
  # name-it [!told:named]
  Does yours have a name? Your keyboard. Mine's called Susan.
  - j #named=Gerald: Gerald. > Of course it is. Give Gerald my best.
  - k #named=Duchess: Duchess. > Oh, she sounds lovely. Does she let anybody else type?
    - j: Only on Sundays. > Quite right.
  - s #named=Toast: Toast. It was dark, there was a smell. > Say no more. Is Toast all right now?
  - n: It hasn't. Why Susan? > She's reliable, and a bit loud after nine.
  # home [!told:home]
  Does anybody at home know what this costs?
  - s #home=knows: They know. We've talked. > Talked! I've heard of that. How was it?
    - j: It was a short talk. And a long walk. > The walk's where it's decided.
  - j #home=secret: They think it's a phase. > Mine too. It's a nine-year phase. It's got its own room.
  - k #home=alone: It's only me at home. > Then you've got it easy. You only have to lie to yourself.
  - n: Do they know at yours? > They know the first number. They don't know there's a second number.
  # pets [!told:pet]
  Have you got a cat? You look like somebody with fur on them.
  - s #pet=cat: One cat. She sits on the space bar. > They all do. It's warm and it's yours. That's two reasons.
    - j: She's written three emails. > I bet they were good. Cats get to the point.
  - k #pet=dog: A dog. He's very proud of me. > Dogs are. Cats would want to see the invoice.
  - j #pet=none: It's not fur. It's foam. > Oh, you're one of those. Sorry. Carry on.
  - n #pet=fish: A fish. Do you like fish? > I like how quiet they are. They'd be good with linears.
  # drink [!told:drink]
  I'm getting drinks. What are you?
  - s #drink=tea: Tea, please. > Good. Coffee people talk faster and I can't keep up.
  - n #drink=coffee: Coffee. What are you having? > Water. I've got a keyboard with me. I've learned.
    - j: How many keyboards did it take? > Two. And a laptop that wasn't mine.
  - j #drink=neither: Resin. > Two resins. They'll take three days to set, do you mind?
  - k: Let me get them. > I've never been so well treated. I'll come here more.
  # owl [!told:time]
  Are you a morning person? I need to know who to message at six.
  - s #time=lark: Six is fine. I'm up. > You're a marvel. I'll be asleep. I only wanted to know.
  - j #time=owl: Six is when I go to bed. > Then we'd overlap. We could wave.
    - n: What's so urgent at six? > Raffles. In other countries. They get up so early in other countries.
  - k: Message me whenever. > You'll regret that. I've got a lot to say about foam at three.
  # luck
  Do you do anything for luck? Before a raffle?
  - j #luck=socks: I've got special socks. > Which foot first? No, don't tell me. It wears off.
  - s #luck=none: It's just numbers. > That's what the numbers want you to think.
    - s: Numbers don't want things. > Then why's it always number four?
  - n #luck=tap: I tap the Esc key. What about you? > I look away. If I look, they know I want it.
  - k: I hope somebody nice wins. > Does that work? You've won something, then. You must have.
  # shelf
  I had to buy a second shelf. For the overflow. Is that bad?
  - k: It's a very normal thing to do. > Thank you. That's the third person I've asked. You're the first who said it.
  - s: How full's the first one? > It's fallen down.
    - j: So it's one shelf again. > I hadn't thought of it like that. I've saved a shelf!
  - j: It's bad when you name the shelf. > Good. Then Martin and I have nothing to worry about.
  # photo
  Would you take a photo of me? Not my face. Just my hands and a keyboard.
  - k: Of course. Left a bit. > Everybody says that. Is my left bad? It's perfect, thank you.
  - j: Say cheese. With your thumbs. > I've never known what to do with my thumbs.
    - k: They look natural. > Nobody's ever said that. I'll print it.
  - n: What's it for? > A dating profile. I want to be honest from the start.
  # biscuit
  Somebody's left biscuits by the door. Is it rude to take three?
  - s: Two's the limit. > I've had four. I was asking about somebody else.
  - j: One for each switch type. > That's the first system that's made sense to me all night.
  - k: Take one for me as well. > Now it's a favour. Now I'm helping. You're clever.
    - j: It's how I got into group buys. > Oh, that's how they get you.
  # spelling
  Is it "artisan" or "artizan"? I've had it printed on a mug.
  - s: Artisan. With an S. > Right. It's a very nice mug. It's for tea I don't let people see.
  - j: Depends how sharp the cap is. > I'll use that. I'll use it every time somebody sees the mug.
  - k: Either's lovely. > You've seen my face, haven't you? You're being kind to the mug.
  # train
  I missed two trains to get here because I was packing. It's one keyboard.
  - n: What takes so long? > You wrap it. Then you want to check it. Then you've unwrapped it.
    - j: You need a window in the wrapping. > That's called a display case. That's how it starts.
  - k: You made it, though. > I did. It's here, I'm here. One of us is still a bit wound up.
  - s: Pack the night before. > I did pack the night before. I packed it at seven, at nine and at eleven.
  # smell
  Is it me, or do new keycaps smell like the inside of a shoe shop?
  - j: I'm wearing it as a perfume. > I thought so! I thought, who's that, they smell of Tuesday's post.
  - s: It's the plastic. It goes. > I don't want it to go. I open the box a crack and then shut it.
  - n: Which kind? > The thick ones. The thin ones smell like nothing. That's how you know.
  # boss
  My boss saw my desk on a call. She said, "Is that a toy?"
  - j: "Is that a boss?" > I thought of that on Thursday. It was a Monday call.
    - s: It's always Thursday. > I've got a list of things I should have said. It's sorted by Thursday.
  - n: What did you say? > I said it's for productivity. She's asked for one. I've made it worse.
  - k: It's a beautiful toy. > That's what I should have said. "Yes. Look at it."
  # sorry
  Sorry, were you looking at that? I've been standing in front of it for ages.
  - k: No, stay. We can both look. > This is my favourite sort of conversation. We don't have to say anything.
    - k: Agreed. > Shh. You're doing it so well.
  - j: I was looking at you looking. > How did I do? I was going for thoughtful.
  - s: I was, a bit. > It's yours. I've memorised it. I can see it with my eyes shut. Look.
  # names
  I'm terrible with names. I know everybody here by their Esc key.
  - j: So who am I? > You're "Oh, that one". It's a compliment. There's a face I do with it.
  - n: Who's that over there, then? > That's "Purple, small horns". Lovely person. Two kids.
    - j: Do the kids have horns? > Only the eldest.
  - k: That's a good way to do it. > Until somebody changes it. Then I've lost a friend.
  # late
  What time's your last train? Mine was an hour ago.
  - k: Do you need a lift? > That's kind. No. I missed it on purpose. There's always one more lap.
  - s: Then you've missed it. > I've looked at it from every side, and yes.
  - j: You live here now. > I've picked a corner. It's near a socket. I've met the spider.
    - n: What's the spider called? > Homerow. It's all legs and it never leaves.
  # gift
  I'm giving a keycap to somebody who doesn't own a keyboard. Is that mad?
  - k: It's a lovely present. > I thought so. I'll have to explain where it goes. It goes nowhere. It's perfect.
  - j: That's how it starts. > You're right. By spring they'll need a keyboard to put it on.
    - j: By summer, a desk. > By autumn they'll be standing here, asking you this.
  - s: Give them a card as well. > A card! That says what it is! You've saved Christmas.
  # quiet
  I like the bit at the end, when they've all stopped typing and it goes quiet.
  - k: Me too. > You can hear people being pleased. It's a bit like snow.
  - j: I'll miss that. I'll be on the bus. > Then I'll listen to it for you. I'll tell you if anything happens.
  - n: Does it ever go quiet? > Once. For four seconds. Somebody had dropped a one of one.
    - n: Was it all right? > It bounced twice. We all bounced twice.
  # advice
  Can I ask you something? Would you sell a cap you love to buy one you want?
  - s: No. > That was fast. You've been asked before. Or you've done it.
    - s: I've done it. > What was it? No. Don't. You've gone a funny colour.
  - n: How much do you love it? > I said goodnight to it. That's not a yes, is it? That's a no.
  - k: You'll know when you hold it. > I'm holding it. I've been holding it since the door.
  - j: Sell the desk. > And put them on what? Oh, I see. The floor's free.
  # dream
  I dreamt all my keycaps were teeth. What do you think it means?
  - j: Brush your keyboard. > I did! I woke up and did it! It didn't help, but it's very clean.
  - n: Whose teeth? > You know, I never looked in the mirror. That's going to bother me.
  - s: It means you ate late. > It was cheese. It's always cheese. I wanted it to be about me.
  # stranger
  You don't know me, but I've been behind you in the queue at four of these.
  - k: Then we're old friends. > I know the back of your head very well. It's nice to see the front.
  - j: So you're why I feel watched. > No, that's the caps. I'm why you feel hummed at.
    - n: What were you humming? > Whatever you were humming. You start it.
  - s: Say hello next time. > I'm saying it now. I've been building up to it since spring.
  # shoes
  These shoes were a mistake. Four hours on this floor and I can feel every tile.
  - s: Sit down for a bit. > If I sit down I'll be near somebody's trade box. I can't be near a trade box.
  - j: You want gasket-mounted shoes. > You joke. I'd pay for that. I'd join that group buy tonight.
    - j: Two-year wait. > I'd wait. I wouldn't be able to walk anywhere anyway.
  - k: They look great, though. > That's what they're for. They don't do anything else.
  # wrong
  I waved at somebody for a whole minute. It was a coat on a stand.
  - j: Did it wave back? > A sleeve moved. I'm counting it.
  - k: It's an easy mistake. > It was a very friendly coat. Good shoulders.
  - s: You need glasses. > These are glasses. That's what's so worrying.
  # borrowed
  Somebody lent me a keycap puller in March. I don't know who. I've brought it every time since.
  - k: That's very honest. > It's heavy, carrying it about. It weighs nothing, and it's so heavy.
  - j: It was me. > Was it? No. You smiled. Whoever it was, they were in pain.
  - s: Leave it by the door. > With a note? "Sorry about March." That's quite good. I'd read that book.
    - k: So would I. > It'd be very short. It's mostly March.
  # maths
  If I sell two and buy one, I'm up, aren't I?
  - s: Depends what the one costs. > You had to bring that into it.
  - j: You're up one empty space. > Two empty spaces! Oh. I see what happens next.
    - k: We all do. > Hold my wallet. No. Not like that. Give it back.
  - k: Let's say yes. > Lovely. I'll tell people I took advice.
  # rain
  Is it still raining out there? I've wrapped the box in my coat, so I need to know about me.
  - k: Take my umbrella. > You're the sort of person this place needs. Is it a big one? For the box.
  - j: It's raining keycaps. > I'd be out there with a bucket. You'd have to come and get me.
  - s: It was when I came in. > Then I'll wait. There's worse places to be stuck. There's outside.
  # first
  Do you remember your first one? Your first proper keycap?
  - k: Like it was yesterday. > Where is it now? No, sorry. That's a personal question.
    - k: It's on my Esc. > Good. That's the right ending. So many of these end badly.
  - j: It remembers me. > They do hold on to things. It's the stem.
  - s: I sold it. > Oh. Have you looked for it since? You have. It's all right. We've all typed the name in.
  # hands
  Hold out your hands. Yes. Those are Alice hands. You should try a bent one.
  - n: How can you tell? > It's the thumbs. They look like they're about to leave.
  - j: Are you going to read my palm? > It says "wash me", and it says "sixty-five per cent".
    - s: That's from a trade box. > I thought it felt like a bargain.
  - s: They're just hands. > That's what everybody says about their hands. Nobody's ever right.
  # tape
  I've been told tape makes it sound better. So I taped it. All of it. Now I can't find the keys.
  - j: How does it sound? > Very quiet. Beautiful, really. Like a parcel.
  - s: Only on the back. Of the board. > The BACK. That would explain the letter from my sister.
    - n: What did it say? > "What did you mean by rrrrr?"
  - k: You'll get there. > I like you. You've got no idea what I've done, and you like me.
  # eyes
  Don't turn round. That cap's been staring at you since you came in.
  - j: I owe it money. > They never forget. It's the no eyelids.
  - n: Which one? > You turned round! Now it knows we were talking.
    - j: Act natural. Type something. > "Help". Good. Nobody'll suspect a thing.
  - k: It's probably just shy. > Nothing with that many teeth is shy.
  # old
  How old do you reckon the average keyboard person is? I say it's either nineteen or sixty.
  - n: What happens in the middle? > Children. Mortgages. Then one day you hear a click and it all comes back.
  - s: I'm in the middle. > Then you're a miracle. Does anybody at home need money for shoes?
  - j: I'm both. > You've got the knees of one and the wallet of the other. I know the feeling.
  # plan [before]
  Have you got a plan for tonight? I always make a plan. Then I see the first table.
  - s #plan=win: Clear the target. Go home. > Very sensible. I'd be scared of you in a raffle.
  - k #plan=fun: Meet people, look at things. > That's the right one. You'll end up with more than anybody.
  - j #plan=snacks: Snacks, then panic. > In that order? You've done this before.
  - n: What's your first table? > Whichever's nearest. That's what's wrong with the plan.
  # nerves [before]
  Are you nervous? About showing it? I threw up my first time. It was a very small keyboard.
  - s #nerves=yes: A bit. > Good. It means you like it. I'd worry if you weren't.
    - k: Thank you. That helps. > Look at the space bar when you put it down. Not at them. At the space bar.
  - j #nerves=no: I can't feel my legs. > You don't need them. It's all fingers from here.
  - n: What happened after that? > They clapped. I think it was for the cleaning.
  # clear [before clear]
  I had a look at yours from here. You're going to be fine tonight.
  - k: That means a lot. > I'm only saying what I see. I see a good Esc and somebody sweating.
  - j: Say it louder. By the judges. > There aren't any judges. There's just all of us. That's worse.
  - s: Would you change anything? > I'd stop touching it. That's all. Put your hands in your pockets.
    - j: They're full of caps. > Then you've got other problems. Lovely ones.
  # short [before !clear]
  Is that yours, in the cloth? Don't tell me anything. I like to be told by the keyboard.
  - s: It isn't finished. > Nothing here's finished. If it were, we'd all be at home.
  - k: I hope you'll like it. > I like it already. It's got a good shape under there. It's got corners.
  - j: It's a cake. > Then I like it very much! Is it, though? No. Don't tell me.
  # crowded [passed]
  I couldn't get near your table! I had to look at it through somebody's arm.
  - k: Come round now, I'll show you. > Really? Now? I've got crumbs on my hands. Hang on. Don't go anywhere.
  - j: How was the arm? > Strong. Hairy. It clapped a lot.
  - n: What could you see? > The Esc and a bit of a coat. It was a good Esc. It was quite a good coat.
    - j: I'll keep that in mind. > Bring the coat next time as well.
  # signed [passed]
  Would you sign my deskmat? I get one name each time. It has to be whoever's got the crowd.
  - k: I'd be honoured. > Right there. Next to the coffee. The coffee was a big name last year.
  - j: Which name do you want? > Yours. Unless you've got a better one. Some of them have.
  - s: You don't want mine. > I've got forty-one people on here who said that. They're all sitting next to each other.
  # rough [failed]
  I came to yours for a quick look, and I was there for twenty minutes. My tea's gone cold. It was worth it.
  - n: What did you look at for so long? > The legends, mostly. Then you said something funny, and I'd have had to leave in the middle.
  - j: It's iced tea now. > It's got a biscuit in it. It's more of a soup. I'm not sorry.
  - k: Come back any time. > I will. I'll bring a flask. I've got a very serious flask.
    - n: How serious? > It's got a handle.
  # rough2 [failed]
  Yours was the only table where somebody asked me my name. I've been coming for two years.
  - n: What is your name? > You see? You did it again! It's on the badge, but it's nicer out loud.
  - k: I'm glad you came over. > So am I. I was only on my way to the coats.
  - j: I'd run out of other questions. > It's a good one to end on. Most people start with "How much?"
  # came-back [again]
  You came back! Some people do one season and then take up bread.
  - j: I tried bread. It rose against me. > It does that. A keyboard only sits there and costs you money.
  - k: I came back for the people. > Don't. I'll go. I've only just got these glasses clean.
  - n: Do you miss them? > They send photos. It's always the same loaf. I always say it's lovely.
    - s: Is it lovely? > It's a brick. But somebody made it, so yes.
  # same-again [again]
  Last season I said I'd buy less this time. I'd like to report back.
  - n: How's it going? > Worse. But I've written it all down now, so it's a worse with columns.
  - j: Please sit down first. > I can't. The chair's got a parcel on it. That's part of the report.
  - k: You look happy, though. > I am, a bit. That's in the last column. It's the only one that adds up.
  # weekone [week:1]
  First one of the season! Everybody's so clean. Come back in week six. You won't know us.
  - n: What happens in week six? > We stop saying "only looking". It just falls away.
  - j: I'll bring a towel. > Bring sandwiches. People forget to eat. I found Dave behind a curtain once.
    - n: Was Dave all right? > He'd made three trades from behind there.
  - k: It's good to be back. > It is, isn't it? I sat on my hands all winter. They're flat.
  # late-season [late]
  I've been to every one of these. I haven't seen my kitchen in daylight since week two.
  - k: You must be worn out. > I'm held up by raffle tickets. If I win something, I'll fall over.
  - j: Is it still there? > The light's on. Somebody's in there. I hope it's family.
  - n: Is it worth it? > Ask me on the last night. No. Ask me the morning after. No. Don't ask.
  # last-week [last]
  This is it, then. The big one. I ironed my lanyard.
  - j: On what setting? > Wool. It's a rental lanyard. I've lost the deposit.
  - k: You look the part. > So do you. We all look like we slept in a cupboard, but a good cupboard.
  - n: What will you do next week? > Sleep. Then sit up and say, "What day is it?" and wait for spring.
  # known-face [known]
  Somebody said you're good to deal with. I didn't know people said things like that.
  - k: I try to be fair. > That's what they said. "Tries to be fair." It sounded like a review of a hotel.
  - j: I pay them. > In caps? No. Don't answer that. I might want some.
  - s: Who said that? > I promised not to say. They're looking at us, and they've gone red.
  # yourcase [yourcase]
  Is that your case over there? I'm not saying I touched it. I'm saying it's a nice one.
  - k: Have a proper look. > I've had a proper look. I've had two. I left a smudge. I've wiped the smudge.
  - j: I count the smudges. > How many's normal? No reason. Is five normal?
  - n: Have you got one? > I've got a drawer. It's a case with no confidence.
  # broke [poor]
  You've got the look of somebody who's spent it already. It's all right. So have I.
  - j: It's a season of soup. > What's your soup? Mine's water that's seen a carrot.
    - k: I'll bring you a second carrot. > You can't say things like that to people. I'll cry in the soup.
  - s: It went on the right things. > It always did. That's what's so annoying about it.
  - k: At least we're here. > And looking's free. They haven't found a way to charge for looking.
  # flush [rich]
  You've got cash on you. I can tell. You're walking like somebody with a full pocket.
  - s: I'm saving it. > What for? No, don't say it. Say it and it'll sell out.
  - j: It's all in coins. > That's the jingle! I thought it was a very slow tambourine.
  - k: Do you need some? > No! No. It's just nice to be near it.
`);

/** What you can ask anybody who isn't in a hurry. A few have more than one answer, from different people. */
export const ASKABLE = block(`
  # into-1
  ? What got you into keyboards?
  I spilled soup on the old one. I went to buy the same again. That was the last simple day I had.
  - n: What soup? > Leek. I still can't look at a leek without thinking "group buy".
  - k: Good soup. > It changed my life. I've never made it again. You don't push your luck.
  - j: It was a soup-erb decision. > I'm going to stand over there for a minute.
  # into-2
  ? What got you into keyboards?
  A man on a train was typing. It sounded like rain on a caravan. I followed him to Crewe.
  - n: Did you ask him about it? > At Crewe. He said, "They're blues." I thought he meant the music.
    - j: Did you buy a harmonica? > I did, actually. I got there in the end.
  - s: That's a bit odd. > It's a bit odd to live in Crewe. I met some lovely people.
  - k: I love that. > So do I. I've still never been anywhere else on that line.
  # into-3
  ? What got you into keyboards?
  My dad had a big beige one. He'd let me press it when it was off. It's still my favourite sound.
  - k: Have you still got it? > It's in the loft. I go up there sometimes. I press it when it's off.
    - k: That's the best answer I've had. > Don't tell the others. I tell most people it was a video.
  - n: What was it? > Heavy. That's all I know. You could have stopped a door with it. We did.
  - j: So you've always been switched on. > He'd have liked you. He'd have groaned, and then he'd have rung his brother.
  # into-4
  ? What got you into keyboards?
  I broke my wrist. Somebody lent me a nice keyboard. I got better. I didn't give it back.
  - s: You should give it back. > I've been meaning to. It's been six years. He's got married since. I went.
    - j: Did you type the speech? > On his keyboard. He said it sounded familiar.
  - j: So it was a clean break. > I walked into that. I walked into the last one as well. It was a door.
  - k: I hope the wrist's all right now. > It can tell when it's going to rain. And when a raffle's closing.
  # most
  ? What's the most you've ever spent on one?
  I can only say it in another currency. It's a currency they don't use any more.
  - j: Did it take a wheelbarrow? > It took a phone call to my mother. The wheelbarrow would have been easier.
  - n: Was it worth it? > For about an hour, more than anything. Then it was a keyboard. It's a very good keyboard.
  - k: I won't ask again. > Bless you. My shoulders have only just come down.
  # most-2
  ? What's the most you've ever spent on one?
  Less than a car. More than I told the person who sold me the car.
  - n: What car? > A small one. It's got a crack in the window. I look through the crack and think about brass.
  - s: You could have had a better car. > I'd have had to drive it somewhere. This I can just sit with.
  - j: Does the keyboard do sixty? > It does sixty-five per cent.
  # regret
  ? Is there one you wish you'd kept?
  A green one. It had a sad little face. I swapped it for something louder. I think about it on buses.
  - k: It's out there somewhere. > On somebody's Tab, I bet. Nobody looks at a Tab. I'd look.
  - n: What did you get for it? > I don't remember. That's what makes it so bad.
  - s: You can look for another. > I've found two. They're both smiling. It's not the same.
  # regret-2
  ? Is there one you wish you'd kept?
  I sold my first keyboard to a man in a car park. He said, "It's for my mum." I hope she's looking after it.
  - k: I'm sure she is. > She'd be about eighty. She'd be very fast by now.
  - j: Was it a good car park? > Three storeys. We did it on the second. It seemed right.
    - n: Why the second? > The first's for shopping. The third's for goodbyes.
  - s: You could have asked. > You don't ask in a car park. You nod.
  # onekey
  ? If you could only keep one key, which would it be?
  Enter. You can say nothing at all, but you can really mean it.
  - j: I'd have Esc. > That's you, that is. Out the window before the bill comes.
  - s: You'd need a letter. > What for? I've been here all night and I've not needed one yet.
  - n: Not the space bar? > It's a big commitment, a space bar. You'd need the room.
  # onekey-2
  ? If you could only keep one key, which would it be?
  Backspace. It's the only one that's ever helped me.
  - k: We all need one of those. > I use it more than all the others put together. I counted. Then I deleted it.
  - j: I'd say more, but you'd undo it. > Say it again. Slower. I'll get it halfway through.
  - n: What was the last thing it saved you from? > "Dear all". Trust me. It was a lot of all.
  # worst
  ? What's the worst thing that's ever happened here?
  Somebody plugged in a fan to dry a deskmat. The fan was next to the raffle tickets.
  - n: Who won? > The car park. We drew it by hand off a hedge.
    - j: Did the hedge get anything? > A cable. It's still got it. Nobody liked to ask.
  - j: So it was a breeze. > I'd like you to go and look at that wall for a while.
  - k: Oh no. > It was the best meetup we've ever had. People ran. Outside! Together!
  # worst-2
  ? What's the worst thing that's ever happened here?
  Two people brought the same one of one. Both had papers.
  - n: Which one was real? > We don't know! They don't know! They're married now. We think it's so neither has to ask.
  - s: One of them was lying. > Or the maker can't count. It's art. They don't always count.
  - j: So there were two of one. > It was the quietest room I've ever been in.
  # night
  ? What do you do when you can't sleep?
  I count switches. I start with the ones I own. I'm usually asleep by the ones I don't admit to.
  - j: Do they jump over a fence? > One at a time. The tactile ones trip.
  - k: I might try that. > Start with the quiet ones. It took me a week to learn that.
  - n: How many's that? > I've never got to the end. That's either very good or very bad.
  # taste
  ? What do you look for in a cap?
  I have to laugh or feel sorry for it. If it does both I'm in trouble.
  - k: Same here. > You've got a kind face. I bet yours are all lonely ones.
  - n: What makes one sad? > It's the eyebrows. If there's an eyebrow, I'm gone. I've bought nine eyebrows.
    - j: That's four and a half faces. > One of them's a cyclops. It works out.
  - s: I look at the price. > You'll live longer than me. You'll have less to look at, but longer.
  # taste-2
  ? What do you look for in a cap?
  Whether the back's any good. Anybody can do a front.
  - n: Nobody sees the back. > I do. When I'm behind it. Where do you think I sit?
  - s: That's a fair test. > It works on people as well. And cakes. And houses, if you can get round there.
  - j: You should see mine from behind. > I have. You walked past earlier. Very well finished.
  # keyboardbad
  ? Have you ever really hated one?
  I had one that squeaked on E. Do you know how often you need an E?
  - j: Constantly. Endlessly. Every evening. > Stop it. I can hear it. Stop.
  - s: You could have oiled it. > I learned to write without it. I sent a lot of short, odd birthday cards.
    - n: What did they say? > "Happy birthday Dad." Look at that. Not an E in it. I was so proud.
  - k: That sounds awful. > I sold it to a man called Bob. He'll be fine.
  # neighbours
  ? Do you know everybody here?
  I know what they've all got. I couldn't tell you one surname. That's enough for a village.
  - k: It's a good village. > There's always somebody up. You can ask about a spring at three in the morning.
  - j: Who's the mayor? > Whoever brought the extension lead.
  - n: Who should I talk to? > Whoever's on their own by a table. They've always got the best one.
  # worth
  ? Is it worth it, all this?
  I've got a box of small plastic faces and forty people I can ring. I think I got the forty people cheap.
  - k: That's a lovely way to see it. > I've had to find a lovely way to see it. There's a loan.
  - s: You could've just joined a choir. > You can't trade a choir. Well, I've never tried.
    - j: Two altos for a tenor. > See, now I want to know what an alto's worth.
  - n: Which would you give up? > The box. Don't make me say it twice, it can hear.
  # tip-solder
  ? Got any advice for me?
  Never build anything after ten at night. Everything I've ever burnt, I burnt at ten past.
  - s: Noted. > No you haven't. You'll do it on Thursday. You'll look at the clock and think of me.
  - j: What about ten past nine? > That's the warning. That's when you should put it down.
  - n: What have you burnt? > A thumb, a curtain, and a friendship. We've made up. The curtain hasn't.
  # tip-wait
  ? Got any advice for me?
  If you want it badly, wait a day. If it's gone by then, you've saved money. You'll be miserable, but richer.
  - s: Does it work? > I'm miserable. So, yes.
  - k: That's wise. > I got it off a fortune cookie. I bought the cookie at a meetup. It was eleven pounds.
  - j: I waited a minute once. > And? How was it? I've heard it's awful.
  # tip-people
  ? Got any advice for me?
  Talk to whoever's packing up. They're tired, and they don't want to carry it home.
  - s: That's a bit sneaky. > It's kind! It's heavy! Everybody's happy, and one of us has got a bag.
  - n: Does that work for you? > I've furnished a whole room like that. It doesn't match. It's got stories, though.
  - k: I'll carry it for them. > That works too. I'd never thought of just being nice. How long does that take?
  # tomorrow
  ? What are you doing tomorrow?
  Lying down. Then I'll get everything out, put it on the bed and look at it. Then lie down next to it.
  - k: That sounds perfect. > You should try it. Put a towel down first. Some of them are pointy.
  - j: I'll be at work. > Oh, that. I've got that as well. I'd forgotten. Why did you say it?
    - k: Sorry. Think of the bed. > The bed. Yes. It's all right. It's gone.
  - s: And the housework? > That's what's under it all. I'm sure it's still there.
  # hobby
  ? Have you got any other hobbies?
  I had a bike. I took it apart to make it lighter. Now it's very light. It's in a drawer.
  - n: Can you put it back together? > I've got a video saved. I've had it saved since 2019.
  - j: A folding bike. > A sorting bike. By size. It looks fantastic.
  - k: At least you tried. > It's what they'll put on the stone. "At Least. In A Drawer."
  # hobby-2
  ? Have you got any other hobbies?
  Bread. It's the same as this. You wait, you worry, and then you take a photo.
  - k: And then you eat it. > Eat it? I've got a shelf for it.
  - n: What's your best one? > A rye. It came out so dense they let me use it as a wrist rest.
  - j: Do you proof your switches? > Overnight. In a warm place. They've never risen.
  # partnerask
  ? What do your family make of all this?
  My sister said, "But you've got a keyboard." I've been trying to answer that for five years.
  - n: What have you got so far? > "Yes, but." It's a good start. I'm pleased with the "but".
  - s: She's got a point. > I know she has. That's why it's taking five years.
  - k: They'll come round. > She came once. She bought a cap. She says it's a paperweight. She's bought two more paperweights.
  # sound-ask
  ? What's the best sound in the world?
  A parcel hitting the mat. Not that mat. The other mat. The one at the door.
  - j: And then the other mat. > Yes! Then that mat! It's mats all the way in.
  - s: Mine's the kettle. > That's what I do while I look for the scissors. So it's really a duet.
  - k: That's mine as well. > My dog knows the van. He knows the driver. They've had Christmas together.
`);

/** What people have heard about you from somebody else you told. {teller} is who it was. */
export const ECHOES = block(`
  # e-clicky [told:team=clicky]
  {teller} says you're a clicky one. You don't look it.
  - j: What do they look like? > Louder shoes. A bit of a twitch. You've hidden it well.
  - s: Click and proud. > Fair enough. I'll stand on your other side.
  - k: I'm quiet about it. > That's the funniest thing I've heard all evening. I'm telling {teller}.
  # e-tactile [told:team=tactile]
  You're the tactile one, aren't you? {teller} mentioned it. Twice.
  - s: I like to know where I am. > That's what's so good about a bump. It says, "You are here."
  - j: I'm just feeling my way. > {teller} said you'd say something like that.
  - n: Why, what are you? > I'm whatever's in it when I buy it. Don't tell anybody.
  # e-linear [told:team=linear]
  {teller} told me you're a linear person. So we don't have to argue. That's a relief.
  - k: I like it calm. > You can tell. You stand very evenly.
  - j: We could argue about springs. > Oh, go on then. Sixty-two grams. Your move.
    - s: Too heavy. > And there it is. I knew you weren't perfect.
  - s: Good. I'm tired of arguing. > So's everybody. They don't know it yet.
  # e-gerald [told:named=Gerald]
  How's Gerald? {teller} told me about Gerald.
  - k: He's having a good night. > Lovely. Tell him somebody asked. They like that.
  - j: He's a bit keyed up. > {teller} warned me about you.
  - s: It's a keyboard. > Don't let him hear you say that.
  # e-duchess [told:named=Duchess]
  Is Duchess here tonight? I was told to stand up straight.
  - k: She'll be along shortly. > I've combed my hair. Do I look at her, or slightly past her?
    - j: Past her. Always. > {teller} said the same thing. I'm so glad I asked.
  - j: She doesn't do crowds. > No. I shouldn't think she does.
  - s: That's her on my table. > Oh. She's smaller than I'd heard. Don't tell her.
  # e-toast [told:named=Toast]
  Somebody said your keyboard's called Toast. Is it all right? It's not, is it?
  - k: Toast has never been better. > Good. I'd been picturing butter.
  - j: A bit brown at the edges. > That's the best bit. Everybody knows that.
  - n: Who told you? > {teller}. They did the smell and everything.
  # e-cat [told:pet=cat]
  How's the cat? {teller} says yours can type.
  - j: She's asked for a raise. > Give it to her. You don't want her going to another desk.
  - k: Asleep on something warm. > The space bar. It's in the blood.
  - s: She's a cat. > That's what she wants you to think. It's in one of the emails.
  # e-dog [told:pet=dog]
  You've got a dog! {teller} told me. Is there a photo? There's always a photo.
  - k: There are eleven photos. > Show me them all. Slowly. Oh, look at him. Oh, he knows he's in a photo.
  - s: He's just a dog. > There's no such thing. Look at that ear. That's an ear with plans.
  - j: He's more of a tactile. > You can tell. He's got a bump. It's the right spot, too.
  # e-foam [told:pet=none]
  You're the one covered in foam. {teller} told me to look out for the foam.
  - j: It's a lifestyle. > Does it make you quieter? You sound about the same.
  - s: It's just one bit. > It's four bits. There's one on your back. I'll get it. No. It suits you.
  - k: Thanks for the warning. > That's what they said you'd say. "Very polite. Covered in foam."
  # e-fish [told:pet=fish]
  Is it true you've got a fish? {teller} couldn't remember its name.
  - j: Neither can the fish. > That must be peaceful. For both of you.
  - k: It's very calm company. > I could do with a fish. I've got a parrot. It does Clack impressions.
  - n: Does everybody talk about my fish? > It was that or somebody's knee. We were glad of the fish.
  # e-secret [told:home=secret]
  {teller} told me they think it's a phase. At your place. I didn't laugh. I went quite pale.
  - j: It's a long phase. > The Moon's got phases. It's been doing it for ages. Say that.
  - s: I'll tell them in the end. > Do it on a Sunday. After food. Start with the small ones.
  - k: Please don't tell anybody. > I've told four people. But they were all very worried for you.
  # e-knows [told:home=knows]
  You're the one who told them what it costs! {teller} said. People are talking about it.
  - k: It went fine. > "It went fine." I'm going to have that put on a cap.
  - j: I used a chart. > A chart! Which way did it go? Up. It'd have to go up.
  - s: It's better if they know. > That's what people say. They say it from the sofa.
  # e-accident [told:why=accident]
  Did you ever make it to that gym? {teller} was asking.
  - j: I lift keyboards now. > Two sets of ten. Then you put the good one back in its box.
  - s: It's shut. > Then you came to the right place. It's never shut. That's what's wrong with it.
  - k: I found something better. > You'll never get a stomach like that. You'll get a lovely Esc, though.
  # e-caps [told:why=caps]
  {teller} says you're here for the sculpts. Same. I've never typed anything I'm proud of.
  - k: They make me smile. > That's it. That's the whole speech. We should have badges.
  - n: Which was your first? > A small ghost. It looked at me as if I'd left the oven on.
  - j: Mine type for me. > I'd read that. All those teeth. Such sad letters.
  # e-owl [told:time=owl]
  I'm told you go to bed at six. In the morning. Are you all right?
  - j: I'm nocturnal. Like a badger. > {teller} said "badger" too! You've got a reputation. It's a good one.
  - s: It's when the raffles are. > Then you're the one I keep seeing. "One other person online."
    - k: That was you? > Every night! We've never said a word! It was nice, though. Wasn't it?
  - k: I'm fine. Thank you for asking. > Somebody has to. The badgers won't.
  # e-lark [told:time=lark]
  {teller} says you're up at six. By choice. I had to come and see.
  - k: It's lovely and quiet. > I believe you. I'm not going to check.
  - j: I've been awake since Tuesday. > That's how you do it. You never stop. That's cheating.
  - s: Somebody has to be. > I feel better knowing it. Like a lighthouse.
  # e-resin [told:drink=neither]
  You're the resin drinker. {teller} told me. How are the insides?
  - j: Glossy. > You'll buff up nicely. That's what I'd want, at the end.
  - s: That was a joke. > I know. I told it to six people. I did your voice.
  - k: Would you like one? > I'll have what's in the kettle. But it was sweet of you to ask.
  # e-socks [told:luck=socks]
  Are those the lucky socks? {teller} told me about the socks.
  - j: I can't confirm that. > It's all right. I looked. They're odd. That must be the lucky bit.
  - k: Do you want to borrow them? > After you've worn them? No. Yes. What do they win?
  - s: They're just socks. > That's exactly what I'd say, if I had them.
  # e-plan [told:plan=win]
  You're the one with a plan. {teller} said you had cold eyes.
  - j: It's the lighting. > That's a relief. I'd given you my place in the queue. Can I have it back?
  - s: I like to win. > Good. So do I. I've never tried it, but I like the sound of it.
  - k: I'm nice, really. > That's in the plan as well, isn't it? You're good.
  # e-fun [told:plan=fun]
  {teller} says you only came to have a nice time. Is that allowed?
  - k: I checked. It is. > Then I'm switching. I've been here a year with my jaw like this.
  - j: Don't tell the target. > I won't say a word. It's looking the other way.
  - s: It still counts, though. > It does. But you smiled when you said it. You're one of us.
  # e-people [told:why=people]
  {teller} told me you came for the people. I said, which people? They said, us.
  - k: You're not so bad. > I'm writing that down. Nobody else has to know it's not on a card.
  - j: I thought there'd be cake. > There's both, some weeks. That's when it's dangerous.
  - s: It's true. > Well. I've gone all warm. I'm going to go and look at some brass.
`);

/** About this week's news, by its id in market.js. */
export const NEWS_CHATS = block(`
  # n-customs [news:customs]
  They've started charging duty on the small parcels. I sat with the form. It had a box for "purpose".
  - n: What did you put? > "Joy." They've written back. They want a receipt for it.
  - j: "It's a door for a very small hand." > They'd have more forms for that. They'd be better forms.
  - s: It all adds up. > It does. I've added it up. I had to take my coat off.
  # n-blackout [news:blackout]
  With Reddit gone dark I've had to form my own opinions. I don't like them.
  - j: I'll upvote one. > Thank you. That's more than they've got at home.
  - k: Tell me one. > I think beige was fine. There. I've said it. Is anybody coming?
  - s: It'll be back. > That's what I said about the big shops. And hats.
  # n-closing [news:closing]
  That shop's closing. I had an account there. I had a wish list. What happens to the wishes?
  - k: Somebody should read them out. > That's beautiful. "One coiled cable, teal." There wouldn't be a dry eye.
  - j: They get posted. In twelve weeks. > That's exactly how long they always took. You've cheered me up.
  - s: Buy something before it goes. > I bought everything I'd wished for. It came to a lot of wishing.
  # n-brand [news:brand]
  A gaming brand's doing resin caps now. It's got a logo on the logo.
  - s: More people will find out. > That's what I'm afraid of. I like being odd. It's all I've got.
    - k: You'll always be odd. > Do you promise?
  - j: Does it light up? > There's an app. For the cap. It wants to know where I am.
  - k: Somebody's going to love it. > You're right. Somebody's nine, and it's the best thing they've ever seen.
  # n-halloween [news:halloween]
  Everything's got fangs this week. I've bought four pumpkins and I live in a flat.
  - j: Trick or trade? > You should have that on a bag. People would open the door.
  - n: What are you dressed as? > This is just my cardigan. Two people have screamed.
  - k: It's my favourite week. > Mine too. Everybody finally looks how they feel.
  # n-birthday [news:birthday]
  There's a sculpt having a birthday. There's a cake. The cake's the sculpt. It's got candles in its eyes.
  - j: Did it make a wish? > It's been staring ever since. I think it's still wishing.
  - k: Happy birthday to it. > Say it to its face. It's by the door. Go on. It won't blink.
  - n: How old is it? > Seven. That's old for resin. It's started going yellow. It doesn't like to talk about it.
  # n-charity [news:charity]
  I put ten in for the charity one. Then I put in ten more, because I'd hoped to win, and I felt bad.
  - k: That's still twenty for charity. > It is, isn't it? My guilt's done more good than I ever have.
  - j: And did you feel better? > I felt poorer. It's in the same place, but it's a bit warmer.
  - s: You're allowed to want it. > I'll need that in writing. For the next ten.
  # n-resin [news:resin]
  They can't get resin. Somebody's going to start carving them out of soap.
  - j: Clean lines. > You'd have to bring that up. It'd be a good Backspace, though. It gets rid of things.
  - s: The prices are up already. > Ten per cent. I went up ten per cent as well. Nobody's noticed.
  - n: Where does it all go? > Tables. Huge tables with rivers in. There's a river out there that could've been nine hundred frogs.
  # n-boom [news:boom]
  So many new faces! One of them asked me what "thock" means. I've been thinking about it since.
  - n: What did you say? > I hit the table. She nodded. I think we both learned something.
  - k: We were all new once. > I wasn't. I arrived tired.
  - j: It's the sound of money leaving. > That's "thud". It's a common mistake.
  # n-rerun [news:rerun]
  They're making it again. I paid three times the price for that cap, and now everybody's having one.
  - k: Yours is from the first run. > It is. I tell it that. It's got a card. It knows.
  - j: You had it when it was cool. > It was cool on Monday. I had one whole Monday.
  - s: More people get to have it. > Don't be right at me. I'm not ready. Give me till the weekend.
`);

/** About the place, by its id in venues.js. */
export const PLACE_CHATS = Object.fromEntries(Object.entries({
  catcafe: `
    That cat's been sitting on my hand for twenty minutes. I've stopped needing the hand.
    - k: Do you want me to get help? > No! She's asleep. I'll learn to type with the other one.
    - j: You work for her now. > I know. I've had a review. It wasn't very good.
    - s: It's only a cat. > Shh! That's what the last person said. You don't see them here, do you?`,
  sorting: `
    I've posted myself a keyboard from that counter. It's going forty miles and then coming back here.
    - n: Why didn't you carry it? > I wanted the knock on the door. Nobody ever knocks.
    - j: First class, I hope. > Second. I don't want to seem keen.
    - k: I hope it arrives soon. > You're kind. I've put a card in with it. It says well done.`,
  funfair: `
    I've been on the carousel nine times. There's a knack to it. You sit down.
    - j: Did you win? > I came fourth. I had the pink one. She doesn't like the corners.
    - k: You look happy. > I am! I'm a bit sick, too. It's hard to tell them apart from in here.
    - n: What's the rest of it like? > There's a claw machine. I've seen grown men wave at it.
      - s: Does waving help? > It helped him. He'd been bottling it up.`,
  coffee: `
    Try the coffee. No, wait. Don't try it near anything you love.
    - s: I'll have it over here. > Good. Two steps back. That's the coffee line. We lost a good keyset finding it.
    - n: What happened? > A cappuccino happened. It got as far as the home row. We don't use that table now.
    - j: Does it come in cream? > It's coffee, it comes in beige. We had a two-hour argument about it.`,
  store: `
    They let me touch the stock here. I've got a stool. It's got my shape in it.
    - j: Do they pay you? > I'm in the window on Saturdays. They think I'm a display.
    - k: You must feel at home. > I got a birthday card. It was a receipt with a heart on it.
    - s: You could buy something. > I could. But then I'd have to go home and use it.`,
  workshop: `
    Don't lean on that. It's setting. It's been setting since I leaned on it.
    - j: You left an impression. > It's the best elbow they've ever sold.
    - n: How long does it take? > A day. Three if you keep asking it. They can tell.
    - k: It smells wonderful in here. > It does! You're not meant to say that. There's a poster.`,
  library: `
    We've got to whisper. It's lovely. Nobody's ever listened to me this hard.
    - k: Go on. I'm listening. > That's all I had. I didn't think I'd get this far.
    - j: What? > I said nobody's ever. Oh. You're doing it on purpose. Shh.
    - s: Silent switches, I hope. > I brought silents. She still looked at me. I think it's my coat.`,
  arcade: `
    I put a pound in that machine, and it gave me a tiny, tiny keyboard. It's the best thing I own.
    - n: Does it work? > It's a rubber. It works on pencil.
    - j: High score! > I've got the initials to prove it. I can't change them. I'm "AAA" now.
    - k: Show me! > There. Look at the little Enter. I'd die for that little Enter.`,
  campus: `
    I'm not a student. I'm forty. I've been given three leaflets and a sandwich.
    - j: What are you studying? > The sandwich. It's a two-year course.
    - k: You could pass for thirty-nine. > You're very kind. I've joined the rowing club.
      - s: Can you row? > I can sit down and go backwards. I've had a whole career of that.
    - n: What were the leaflets? > "Know your rights." "Free pizza." "Is it a mole?" It's been quite an afternoon.`,
  studio: `
    That light means they're recording. I've had a cough in me for eleven minutes.
    - k: Let it out behind the curtain. > That's what the curtain's for! I thought it was for the drums.
    - j: Cough in time. > I've tried. I'm on track four. I'm credited as "room".
    - n: What are they making? > Somebody's typing a letter. It's in stereo. The left hand's having an affair.`,
  hall: `
    There's a brown stain on that ceiling. It's been there since I was in the Scouts. We used to salute it.
    - j: At ease. > I still can't walk under it with a hat on.
    - n: What did it start as? > A roof. Then weather. My mum says it was smaller when they were married.
    - k: I like it here. > It's got everything. A stage, an urn, a piano with one note. It's a good note.`,
  ballroom: `
    A man took my coat and gave me a number. I don't know if I'm getting it back or if I've sold it.
    - s: You'll get it back. > I'd better. There are four caps in the lining. That coat's worth more than I am.
    - j: Did you haggle? > I said "thank you". It's the worst deal I've ever done.
    - k: You look very smart. > It's a rented tie. It's got somebody else's soup on it. We've got close.`,
  convention: `
    Four halls! I've done one. I had to be led out. I kept saying, "But the end's got a door in it."
    - k: Take it slowly. > That's what the medic said. He had a lovely little fox on his pen.
    - s: You need a map. > I've got a map. I've drawn on the map. The map's all circles now.
    - j: The door has a hall in it. > Don't. I'd just got my breath back.`,
  laundromat: `
    Machine nine shakes the whole row. If you put a keyboard on it, it types on its own.
    - n: What does it type? > "jjjjjjjjj". Then at the end of the spin, "help". I took it off.
    - j: It's a rinse and repeat. > It says that on the wall! That's where you got it.
    - k: It's warm in here, at least. > It's the nicest place in town in winter. I've got one sock. I just bring it.`,
  records: `
    I asked for something quiet to go with my switches. They gave me a record of whales.
    - k: How is it? > I cried in the shop. The whale's got a very soft bottom-out.
    - n: How much was it? > Eleven pounds. Sixty minutes. That's the cheapest thing I've ever bought at one of these.
    - j: Is it a deep cut? > The deepest. You can hear a submarine being polite.`,
  noodles: `
    Whatever you do, don't slurp near the brass. It leaves a mark. The brass, not the slurp.
    - j: I'll slurp the other way. > That's a wall. That's how the wall got like that.
    - k: What's good here? > Number six. It's got an egg. The egg looks at you. You'll feel right at home.
    - n: Whose brass? > We don't say. He's behind you. He's eating dry crackers.`,
  makerspace: `
    I came to borrow a screwdriver. I've been here since March. I run the laser on Wednesdays now.
    - n: What do you cut? > Coasters. It's always coasters. A laser that could write my name on the Moon, and it's coasters.
    - k: They're lucky to have you. > I've never found out who "they" are. I think it might be me.
    - s: Did you get the screwdriver? > No! That's why I'm still here! Have you got one?`,
  bowling: `
    They've put the bumpers up for us. All of us. Nobody asked for it. They'd just seen us walk in.
    - j: I like a bump. > You would. That's the first time those have been called tactile.
    - s: I can bowl. > So could the last one. He's still got two fingers in the ball.
    - k: That was thoughtful. > It was, actually. I got a nine. I cried. I'd like it kept off the record.`,
  rooftop: `
    Don't put anything light near the edge. A novelty Enter went over at eight. It's somebody's now.
    - n: Did it hit anybody? > It landed in a pram. They looked up. We all looked up as well.
    - j: Enter from above. > That'd be a good name for a church.
    - k: What a view, though. > Isn't it? You can see six bus routes and a man having a bath.`,
  glasshouse: `
    Something in here's just opened. I don't know what, but it smells like a very expensive soap.
    - k: It's this one. Look. > Oh, it's the size of a plate. It's only open for one night. Same as me.
    - j: That's me. New hoodie. > It's got a hint of cardboard. And jasmine. You're a complicated person.
    - n: Is it dangerous? > Only to the finish. There's a frog on somebody's Tab. A real one. Leave it.`,
  pier: `
    I dropped a cap through the boards. I can see it. It's on a beam. A crab's looking at it.
    - s: Leave it. > I think I have to. He's got it now. He's holding it up to the light. He's one of us.
    - j: He's pinched it. > You've been waiting all evening for that. I hope it was worth it.
    - k: I'll hold your legs. > You're either the best person here or the worst. Let me take my glasses off.`,
  aquarium: `
    That one's a hundred and four. The turtle. It's lived through every keyboard there's ever been.
    - n: Which does it like? > It's seen them come and go. It likes lettuce.
    - k: It looks very wise. > It's got the face of somebody who never joined a group buy.
    - j: What's its layout? > It's all one key. It's very well rounded. I'd call it shell-mounted.`,
  museum: `
    I asked if they had keyboards. She said, "Second floor. Behind the Vikings." I nearly fell over.
    - n: What have they got? > One. With a sign that says "Please touch". It's worn to nothing. It was the best bit.
    - j: Did the Vikings type? > Only in capitals. You can see how it got out of hand.
    - k: Shall we go and look? > I've been four times. Yes. Come on. I'll race you to the axes.`,
  nightmarket: `
    I bought a dumpling from that stall and there was a switch in it. I thought it was the filling.
    - s: Was it linear? > It was until I bit it.
    - n: Did you say something? > I said, "Excuse me." He said, "Oh, that's where it went." He wanted it back.
    - k: You poor thing. > It was a very good dumpling. I had to have four more, to be sure.`,
  station: `
    That clock's been wrong since the last train. So it's always ten to six in here. It's always nearly tea.
    - k: That's rather lovely. > I set my watch by it. I've not been on time for anything since. I've never been happier.
    - j: So we're never late. > And we've never eaten. That's the price.
    - s: They should mend it. > They came to mend it. They looked at it and they sat down. They're still here.`,
  train: `
    There's a man asleep in my seat, with a sixty-five on his chest. It goes up and down. It's very soothing.
    - j: He's a sleeper agent. > He's a dentist. I looked at the bag. That was a good one, though.
    - k: Let him sleep. > I put my coat over him. And one over the keyboard.
    - n: Where's he getting off? > We went through it ten minutes ago. Nobody could do it.`,
  garage: `
    Nina says I can sit in the car if I don't touch anything. I've touched everything.
    - n: Does it go? > It goes "nnnn". Nina says that's the stabilisers.
    - s: You'll have to tell her. > She knows. She's looking at me in the mirror. She moved the mirror.
    - j: Did you press the clutch? > It's a heavy tactile. Lovely bump. I didn't know cars had that.`,
  treehouse: `
    I'm not good with heights. I've got my foot round a branch. Talk to me about something flat.
    - s: Deskmats. > Oh, that's good. Nine hundred by four hundred. Four millimetres thick. Keep going.
    - k: You're doing really well. > Am I? I've been looking at that one leaf since seven. We've got close.
    - j: Low-profile keycaps. > Lower. I need lower. I need something under a carpet.`,
  observatory: `
    I looked through it. I thought I'd found a new planet. It was somebody's cap, on the end.
    - j: What did you call it? > Escaturn. It's got a little ring where they'd dropped it.
    - k: What did it look like? > Huge. Blue. A face the size of Wales. I've never felt so small, or so tempted.
    - n: Whose cap was it? > Nobody's said. So it's mine. That's how it works with planets.`,
  pool: `
    I came down the ladder. Properly, backwards, like you're meant to. There isn't any water. I still held my breath.
    - k: You can let it out now. > Can I? Oh. That's better. It smells of 1988 in here.
    - j: Did you shower first? > I walked through the foot bath. It was dry. I did both feet anyway.
    - s: It's a pool with no water. > It's a room with a deep end. How many rooms can say that?`,
  skilodge: `
    I've got one good hand. The other's still up on the red run, I think. It'll come down with the others.
    - k: Come nearer the fire. > I can't. My switches are lubed. They'll go runny. We're both staying cold.
    - n: How was it up there? > White. Then very white. Then I was lying down and somebody said, "Keyboard?" and I said yes.
    - j: You're going downhill. > That's what I paid for! They won't give me the money back, either.`,
  castle: `
    I asked where the toilets were. A man in armour pointed. It took him a while. I'd gone by then.
    - j: He should be better oiled. > Lou had a look at him. He glides now. It's worse. You can't hear him.
    - n: Is he real? > There's either a man in there or a very good draught.
    - k: I love it here. > So do I. I've asked how much. They said it's not for sale. I said, "Is it a swap?"`,
  theatre: `
    There's a trapdoor under the raffle. Nobody's told the raffle.
    - s: Somebody should tell them. > I'm waiting for the interval.
    - j: They'll be falling over themselves. > One at a time. In order of ticket.
    - n: Who's got the lever? > It's behind the curtain. There's a boy there. He's been told. He's got such a serious face.`,
  cruise: `
    I've been round the deck twice, and it's the same sea. I thought there'd be more of it by now.
    - j: It's a rerun. > I paid extra for the first one!
    - k: At least it's calm. > It's too calm. My keyboard slid off the table at breakfast and I felt nothing.
    - s: That's how decks work. > I know that now. I thought it was a very long balcony.`,
  hangar: `
    I found my seat on that plane. Row twelve. It's got no engine, and I still listened to the safety talk.
    - n: Who gave the talk? > A man with a clipboard. He's not staff. He just likes the arms.
    - k: Did you get the window? > I did. I could see the snack table. We were cleared to land for an hour.
    - j: How was the flight? > Very smooth. We didn't leave. I'd fly with them again.`,
  arena: `
    I can't feel my feet, and I've still got money. If it was warm I'd have nothing. It's saving me.
    - s: Go and buy a coffee. > I did. I put it down. Somebody skated off with it.
    - j: Cold cash. > I'm going to laugh at that when my face works.
    - k: Have my gloves. > You can't type in gloves. But I'm not typing. But I might. This is how I got like this.`,
}).map(([id, text]) => [id, `# at-${id} [at:${id}]\n${text.trim()}`]));

/** The people who work there, when you ask them something. By the kind of place it is. */
export const STAFF_CHATS = block(`
  # staff-1
  I just work here. I was told "computer club". Nobody's opened a computer.
  - j: The computers are resting. > I saw a man kiss one. I didn't say anything. It was a nice kiss.
  - k: Thanks for having us. > You're no trouble. You're the quietest loud people we've ever had.
  - n: What do you usually get? > Weddings. Yoga. You're somewhere in the middle.
  # staff-2
  Somebody asked me if we've got "a flat surface with good acoustics". I showed them a table.
  - s: That's the right answer. > They knocked on it. Then they put an ear on it. Then they shook my hand.
  - j: Was it a tenkeyless table? > You see, you say things like that, and everybody laughs, and I go home and look it up.
  - k: You're doing really well. > Am I? I've never been so worried about crumbs in my life.
  # staff-3
  Is it all right to sweep there? I swept up last time and there was a scream.
  - k: I'll help you look first. > Would you? I found one in the bag last time. It was looking at me.
    - n: What did you do with it? > It's on my van keys. She let me keep it. She said it had chosen me.
  - s: Check for faces. > That's what they told me. "Check for faces." I've got it on a sticky note.
  - j: Sweep loudly. It gives them a chance. > I'll put a bell on it.
  # staff-4
  My daughter wants one of these. What do I ask for? She said, "something creamy". I got her a cake.
  - k: She'll have loved the cake. > She ate it and then she said it again.
  - s: Ask for quiet linears. > "Quiet linears." Right. It sounds like a band I'd have liked.
    - j: They only had the one hit. > And it bottomed out at forty. Somebody taught me that tonight. Was that right?
  - n: How old is she? > Fourteen. She's got a spreadsheet. She's got more columns than I've got socks.
  # staff-5
  I've seen six people photograph the same table leg. What's wrong with the leg?
  - j: It's a limited edition. > There's four of them! Oh. I see. That's quite limited, isn't it?
  - s: They're after the light. > Is it good light? I've worked here nine years. Nobody's ever said.
  - k: It's a very nice leg. > I put that leg on. I'm going to go and stand near it.
  # staff-6
  Do they always hold them up to their ear like that? Is it the sea?
  - k: It's a bit like the sea. > I tried it. She let me. I heard "tock". I've been thinking about it since the break.
  - s: They're checking for rattles. > My car does that. I'll never fit it up here.
  - j: They're waiting for a call. > I'd believe it. One of them said "yes" and hung up. I mean, put it down.
`);
