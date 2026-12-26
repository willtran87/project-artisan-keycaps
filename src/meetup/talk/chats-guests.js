// The people who walk round a meetup without a table of their own: who they are, and what only they
// would tell you. chats.js explains how a conversation is written down. chatting.js gives everybody
// in the hall a name and one of these, and it stays that way all evening.
//
// `likes` and `cool` are as in chats-folk.js, and `is` is what you can tell by looking at them or
// find out by asking, for under their name. Somebody with an `age` looks it.

export const NAMES = `Abel Ada Agnes Aldo Amara Anouk Arlo Asha Benji Bess Bianca Bram Bruno Cato Celeste Chidi Cleo Colm Cosmo Dagny Dara Delia Desmond Dilys Dot Edda Elio Elke Emeka Enzo Esme Fabian Farah Fern Fitz Flo Freya Gethin Gita Greta Hal Hattie Hiro Ida Idris Iker Imani Ines Ivo Jaya Jools Juno Kenji Keir Lars Leila Lior Lotte Lucho Mabel Malik Marta Mei Milo Mina Moss Nell Niko Noor Odette Olu Oona Orla Otis Pascal Pearl Petros Pia Quinn Rafi Remy Rhona Rosa Rufus Saanvi Sefa Selma Sven Tamsin Tariq Tess Theo Tova Uma Vera Viggo Wanda Wilf Xanthe Yara Yusuf Zadie Zeno`.split(' ');

export const KINDS = {
  newcomer: {
    is: 'First time at one of these', likes: 'kn', cool: 'j',
    talk: `
      # new-1
      Hi. Is there somewhere you're meant to stand? Everybody seems to know where to stand.
      - k: Anywhere. You're doing it right. > Oh, thank God. I've been moving a foot to the left every ten minutes.
        - k: Come round with me if you like. > Really? I'll be very quiet. I've got a list of words I don't know.
      - s: Not in front of the lights. > Is that why they were all waving? I waved back.
      - n: How did you hear about it? > I typed "keyboard" and "friends" into the same box. This came up.
      # new-2
      I touched one! Somebody said, "Go on," and I pressed it, and we both just nodded.
      - n: Which key? > The big one in the corner with the arrow. I didn't know what it did. It didn't do anything.
        - k: That's the best one to start on. > That's what they said! They said I was a natural.
      - k: That's how it starts. > What does? No, really. What's starting? My hands are tingling.
      - j: You're one of us now. It's in the blood. > Is there a form? Did I sign something?
      # new-3
      I brought mine. It's in my bag. I don't think I'll get it out. It lights up on its own.
      - k: Get it out. Nobody minds. > It says GAMER on it. In letters. On the front.
        - k: We all had one of those. > Did you? What did yours say? Oh. Oh, that's worse. Thank you.
      - s: What sort is it? > It was in a box with a mouse and a headset and a small flag. Eighteen pounds.
      - j: Can it do purple? > It can only do purple. Something broke. I quite like it.
      # new-4
      Can I check something? A raffle's not where you win it. It's where you win being allowed to pay for it?
      - s: Yes. That's it. > And people are happy when they do? I saw a man cry.
        - s: He'd have been waiting a year. > I'd like to want something that much. I think I might, by the end of tonight.
      - j: Say it quietly. > It's like finding out about the tooth fairy. But you still leave the tooth.
      - k: It sounds worse than it is. > It sounds wonderful. That's what's worrying me.
    `,
  },
  plusone: {
    is: 'Came along with somebody', likes: 'js', cool: 'n',
    talk: `
      # plus-1
      I'm not with this. I'm with him. No, the other one. The one lying on the floor to take a photo.
      - j: He'll get up when he's ready. > We've been married for eleven years. He's never lain down like that for me.
        - k: Have you told him? > I'll tell him in the car. He'll say, "But the light, Ruth."
      - s: Are you bored? > I was. Then I found a chair. Now I'm rating the coats.
      - k: It's nice of you to come. > I get to pick the film. For a month. I've got a list. There's a lot of horses.
      # plus-2
      Explain it to me. One sentence. I've asked six people, and they all started with "So, basically".
      - s: They're tiny sculptures you can press. > Oh. Well, why didn't anybody say that? That's nice. I'd have come without the bribe.
      - j: It's stamps, but you can hit them. > That's the first one I've understood. I'm using that at dinner.
      - k: What do you collect? > Nothing. Well. Jugs. Oh, don't look at me like that. They're JUGS.
        - j: How many jugs? > I can see what you're doing. Sixty.
      # plus-3
      She said ten minutes. That was at six. I've read everything on this wall. Twice. I know where all the fire doors are.
      - j: That's a rare skill here. > If it goes up, follow me. Leave the brass.
      - k: Can I get you anything? > You're the first person who's asked me a question I can answer. Tea. Please. Tea.
      - s: It's never ten minutes. > I know. I've brought a book. I only say it so she feels bad later. It gets me a takeaway.
      # plus-4
      Don't tell her I said so, but I like the little ghost one. Don't sell it to me. I'm only saying I like it.
      - j: Your secret's safe. For a price. > How much is the price? No. NO. That's how you do it. You're all so good at it.
      - k: You should tell her. > She'd be unbearable. She'd cry. She'd make a spreadsheet for the two of us.
        - k: That sounds nice, though. > It does. That's what's so awful. All right. After the film with the horses.
      - s: That's how it gets you. > It looked at me! What was I meant to do? Look away?
    `,
  },
  oldhand: {
    is: 'Has been typing since it was hard work', age: 'old', likes: 'nk', cool: 'j',
    talk: `
      # old-1
      I learned on a typewriter. If you made a mistake, you made it for good. It made you think.
      - n: Do you still have it? > On top of the wardrobe. It weighs more than the wardrobe. They hold each other up.
      - k: I'd be terrified. > You get used to it. I typed my own wedding invitations. I married a Tcm. We laughed.
        - k: Was his name Tom? > It is now. He changed it. No, he didn't. But I thought about it.
      - s: I'd miss Backspace. > We had it. It just took you back so you could look at what you'd done.
      # old-2
      There was a room with forty of us. All typing. You could feel it in the stairs. They call that ASMR now.
      - n: What were you typing? > Invoices for gravel. Nobody's ever put more feeling into gravel.
        - n: Did you all keep time? > By four o'clock, yes. You couldn't help it. The gravel went out in waltz time.
      - k: I'd have loved to hear that. > You can. I've got a tape. It's got Maureen sneezing on it. She'd be ninety.
      - j: You must have been a hit. > We hit everything, dear. That was the job.
      # old-3
      These youngsters talk about "bottoming out". We bottomed out in 1974 and we stayed there.
      - s: Were they better, the old ones? > They were heavier. People mix that up. It works for furniture, too.
      - k: What do you think of these? > They're beautiful. We had grey. You could have it in grey. I'd have given a week's pay for a frog.
        - k: You could have a frog now. > I've got one, dear. He's on the Return. I say good morning to him.
      - n: What would you have changed? > The chairs. Everybody asks about the keys. It was always the chairs.
    `,
  },
  flipper: {
    is: 'Buys low, sells high, says so', likes: 'sj', cool: 'k',
    talk: `
      # flip-1
      I'm not a flipper. I just buy them, and then I'm surprised by what happens to the price.
      - s: You're a flipper. > I'm a very fast collector. I collect them, and then I've finished.
        - s: Don't you ever keep one? > I kept one. It lost eleven dollars. I look at it when I get cocky.
      - j: Surprised every time? > It's a gift. I gasp and everything. I practise in the car.
      - k: I'm sure you love them really. > Don't. I've got a reputation. It took me years to get it this bad.
      # flip-2
      What would you pay for a small ghost, no box, one careful owner, slight smell of toast?
      - s: What's it worth? > Ah. No. That's my question. You've done this before.
      - j: More with the smell. > See, that's marketing. I'd put you on a stall.
        - s: What's my cut? > And there it goes. I like you. I'd never do business with you. You'd win.
      - n: Whose toast? > It's a private sale. They were going through something.
      # flip-3
      People boo me, you know. At the bigger ones. Then they come round the back and ask what I've got.
      - s: That's not very fair of them. > It's fine. The boo's free. I'd charge for it if I could work out how.
      - j: Boo. > Thank you. That's four tonight. Come round the back in ten minutes.
      - n: What HAVE you got? > There you go. It's never longer than a minute. Nothing for you tonight. You've got honest shoes.
    `,
  },
  student: {
    is: 'A student with no money', likes: 'jk', cool: 's',
    talk: `
      # stud-1
      I've got nine pounds. I've worked out I can have a keycap or eat till Friday.
      - k: I'll get you something to eat. > No, no. I couldn't. What sort of something? Is it the noodles?
      - j: Get an edible one. > Somebody made one out of sugar once. I bought it. I kept it. I've got ants with taste.
      - s: Eat. > You sound like my mum. She'd like you. She also doesn't know where I am.
      # stud-2
      I'm writing my dissertation on this. "Click: Sound and Belonging". It was that or seaweed.
      - n: What have you found out? > That if you say "I'm writing about this", nobody ever stops talking again.
        - n: How long is it? > Eighty hours of tape. One man just typed at me and said, "You see?" I do. I do see.
      - j: Seaweed's got no Enter key. > That's in my introduction! Nearly word for word!
      - k: I'd read that. > My tutor said that. Then she put it down and picked up the seaweed one.
      # stud-3
      My flatmates say they can hear my switches through two walls. They're linear. I think it's my sighing.
      - k: Is it the dissertation? > It's always the dissertation. The keyboard's the only nice thing in that room. And the mould's got a face.
      - j: Lube your sighs. > I've put it on the list. Under "chair" and "future".
      - s: Get a rug. > I've got a rug. It's a deskmat. It's a very small room.
    `,
  },
  writer: {
    is: 'Is writing a novel. Still', likes: 'nk', cool: 's',
    talk: `
      # writ-1
      I bought this keyboard to finish my novel. It's my ninth. Keyboard. It's my first novel.
      - n: What's it about? > A person who can't finish a novel. They keep buying keyboards. It's very sad. It's funny in the middle.
        - n: How does it end? > If I knew that I wouldn't need the tenth.
      - k: You'll get there. > That's what the last eight said. They were very encouraging. They had lovely bumps.
      - s: It isn't the keyboard. > I'll have to ask you to leave my table. I haven't got a table. I'll go.
      # writ-2
      I've come to listen to how people talk. For the book. Say something. Anything. Be yourself.
      - j: To be, or not to be. > That's been done. Very well, too. But I liked how you leaned.
      - n: What have you got so far? > "Is it meant to be warm?" "That's cream." And a man just saying "brass" for a bit.
        - k: That's a good opening. > It is, isn't it? "Brass," he said, to nobody. I've gone cold. I've got to write that down.
      - s: I don't know what to say. > "I don't know what to say." Oh, that's good. That's chapter four.
      # writ-3
      I killed somebody with a keyboard today. In the book. It was a full-size. I wanted it to be quick.
      - s: You'd want brass. > I've changed it to brass! You're the third person who said it. You all said it so fast.
      - n: Who was it? > A landlord. No reason. No reason at all. Mine's lovely. He's here somewhere.
        - j: What does he type on? > Very soon, nothing.
      - k: How do you feel? > I had a biscuit after. You've got to be kind to yourself when you've done a thing like that.
    `,
  },
  kid: {
    is: 'Eleven, and knows more than you', age: 'young', likes: 'jn', cool: 'k',
    talk: `
      # kid-1
      I'm eleven. I built mine myself. My dad held the torch. He was OK.
      - n: What did you put in it? > Sixty-two gram long-pole linears, and a dinosaur. The dinosaur's for the sound.
        - n: Does it work? > It's a dinosaur. Obviously.
      - j: Is your dad for hire? > He's got a bad knee. I wouldn't.
      - k: That's very clever of you. > I know. Don't do the voice. You were doing so well.
      # kid-2
      You're holding it wrong. The bag. You've got keycaps in there and you're swinging it.
      - s: You're right. Sorry. > It's all right. You're quite old. You weren't to know.
      - j: It's how I shuffle them. > That's the worst thing I've ever heard. Do it again.
        - j: Like this? > My dad's going to have to sit down when I tell him.
      - n: How do you carry yours? > In a sock. In a tin. In my coat. In my other coat. My dad's cold.
      # kid-3
      I've traded four times tonight. I came with a rubber duck. Look.
      - n: What have you got now? > A duck with a hat. It's resin. The man cried a bit. I think he needed the first duck.
      - s: That's worth a lot more. > I know what it's worth. I asked three people, and then I asked the one who was sad.
        - j: Do you want a job? > I've got school.
      - k: Well done, you! > You're doing the voice again.
    `,
  },
  photographer: {
    is: 'Takes the photos', likes: 'kj', cool: 's',
    talk: `
      # phot-1
      Don't move. You've got the most beautiful bit of light on your ear. And, it's gone. It was lovely.
      - j: Was it my good ear? > You've got a good ear and an interesting ear. That was the interesting one.
      - k: Did you get it? > I got half of it. Half an ear and somebody's Backspace. It might be my best one.
      - s: Take the keyboards. > I've got four hundred of the keyboards. I've got no ears.
      # phot-2
      Everybody wants theirs from the front, a bit above. I say, get low. Look up at it. Be a crumb.
      - j: I've got crumbs for you. > Real ones? For scale? Oh, you're very good. Put it by the Shift.
      - n: Why low? > From above it's a thing you own. From down here it's a city, and it's just got dark.
        - k: I'll never look at mine the same way. > That's my whole job. Nobody's ever put it on an invoice.
      - s: They want to see the caps. > They think they do. They want to see it at two in the morning, when it was good.
      # phot-3
      I photographed the same keycap for nine hours once. In the end I only used the shadow.
      - k: I bet it was beautiful. > You couldn't tell what it was. The maker wrote and said, "Is that Kevin?" It was. He knew.
      - n: What happened in hour eight? > I started talking to it. In hour nine it was talking to me. That's when you get the shadow.
      - s: Nine hours is too long. > Most things are too long. That was just right. It was the hour after that was too long.
    `,
  },
  musician: {
    is: 'Listens more than looks', likes: 'nj', cool: 's',
    talk: `
      # musi-1
      Listen to the room. Shut your eyes. There. That one's flat. That one's always flat.
      - n: Which one? > Third table. The Enter key. It wants to be a G. It's never going to be a G.
      - j: What key is it in? > You couldn't help yourself. Neither could I, the first year. It's in the key of E, Esc and Tab.
        - k: I'd buy that record. > It's out! It's called "Forty Strangers Typing". My mum's got four copies.
      - s: I can't hear it. > Lucky you. I've got to live on this planet with that Enter key.
      # musi-2
      I sampled a space bar for a song. It's the drum. It's been on the radio. The space bar gets nothing.
      - s: That doesn't seem fair. > I bought it a cap. It's a good one. We don't discuss it.
      - n: What's the song? > It's about a boat. Everybody thinks the drum's a door. Now you'll hear it. Sorry.
      - j: It needed more space. > My bass player said that. He's not my bass player now.
    `,
  },
  lost: {
    is: 'Looking for something else entirely', likes: 'ks', cool: 'j',
    talk: `
      # lost-1
      Is this the pottery class?
      - s: No. It's keyboards. > Oh. I did think, that's a lot of small, square pots.
        - k: You're welcome to stay. > I've been here an hour. I've got a favourite. It's the green one with the lid.
      - k: It could be, if you squint. > I have been squinting. I've had a very nice time.
      - j: You'll be fired. > I beg your pardon? Oh. OH. I'll tell that to the others. If I ever find them.
      # lost-2
      Everybody keeps asking me what I've brought. I've brought a casserole. It's still quite hot.
      - k: You might be the best person here. > It's leek. It's for a Margaret. Do you know a Margaret?
        - s: I don't, sorry. > Then she's not coming. Have you got a spoon? Has anybody got a spoon?
      - s: You could trade it. > A young man offered me a goblin for it. I said I'd think. It's a very good goblin.
      - n: Where should you be? > It says "Hall B". This says "Hall", and then there's a coat over the rest.
      # lost-3
      I only came in for the toilet. That was four o'clock. Somebody put a keyboard in my hands. I live on the coast.
      - k: How are you getting home? > I don't know that I am. I've got a ticket for the raffle. It's number nineteen.
      - s: The door's over there. > I've seen the door. It's a good door. I just want to see who gets the lamp.
      - j: They never leave, you know. > That's what the man by the toilets said. He came in 2017.
    `,
  },
  skeptic: {
    is: 'Doesn\'t see the point. Is still here', likes: 'sn', cool: 'j',
    talk: `
      # skep-1
      It's a button. I'm just going to say it. They're all buttons.
      - s: Yes. > Oh. I had a whole speech. People usually argue.
        - n: Let's hear the speech. > No, no. You've said yes. It's all fallen over. Can I sit with you?
      - n: Have you got a favourite button? > The lift in my old building. It stuck a bit, then it gave. Oh no. Oh, I see.
      - j: You're pushing it. > I'll be over there. By the wall. The wall's not a button.
      # skep-2
      What can this do that mine at work can't? Mine at work's free.
      - s: Nothing. It feels nicer. > "It feels nicer." Everybody else said "thock" and shut their eyes. Thank you for using words.
      - n: What's yours at work like? > It's grey. It's got soup under the seven. When I press seven it says seven and then it thinks.
        - s: Wouldn't you like a seven that didn't think? > You've got a very quiet way of ruining somebody's evening.
      - k: Try this one. Just press it. > I'm not going to. Fine. There. It's a. Hm. Do that again. No, I'll do it.
      # skep-3
      I said I'd give it one hour. It's been three. I'm gathering evidence.
      - n: What have you got? > They're friendly. It's warm. A woman gave me a frog. None of it's helping my case.
      - s: Whose case are you making? > My brother's here. He says it's changed his life. I said, "It's a button." He's lost two stone. He whistles.
        - k: Maybe it's the people. > Maybe it's the people. I'll put that down. It's not what I came for.
      - j: The jury's still typing. > Don't.
    `,
  },
  maker: {
    is: 'Casts caps in a shed', likes: 'nk', cool: 's',
    talk: `
      # make-1
      I make them too. In my shed. This is my ninth try. It's meant to be a bear.
      - k: I can see the bear. > Can you? Really? You're looking at the bottom. But thank you.
      - n: What went wrong with the others? > One's all bubble. One's stuck to the shed. One came out perfect, and I sneezed.
        - n: And the bear? > The bear's got something. I don't know what. I think it's my uncle.
      - s: It looks like a potato. > It's a potato that's seen things. I'll put that on the card.
      # make-2
      I sold my first one last week! Eleven pounds! The postage was twelve.
      - k: That's a proper maker. > That's what I told my wife. She said, "How many can we afford to sell?"
      - j: You'll make it up in volume. > I've done the numbers. If I sell a hundred, I'll be living in the shed.
        - k: It sounds like a nice shed. > It's got a heater. And a bear. I've had worse flats.
      - n: Who bought it? > Somebody in Norway. They sent a photo. It's on a real keyboard. It's snowing behind it. It's just standing there.
      # make-3
      What do you do with your mistakes? I've got a bucket. I can't throw them out. They've all got eyes.
      - k: Sell the bucket. > "Bucket of regret. Forty pieces. No two alike. All looking at you." I'd buy that. I'd buy two.
      - s: You learn from them. > I've learned a whole bucket. I should be a genius by now.
      - n: Can I see the bucket? > It's in the van. Bring a torch. Don't let them all see you at once.
    `,
  },
  nightnurse: {
    is: 'Works nights, came straight here', likes: 'kj', cool: 'n',
    talk: `
      # nurs-1
      I've been up for nineteen hours. If I start talking about springs, just turn me round and point me at the door.
      - k: Have you eaten? > I had a mint. It was round. I looked at it for a while. It was a very good mint.
        - k: Sit. I'll get you something. > You'd make a good nurse. You'd be terrible at the pay.
      - j: How do you feel about springs? > Sixty-two grams. Slow curve. See? Turn me round. Turn me round!
      - s: Go home to bed. > I tried that. I lay there and I could hear a raffle.
      # nurs-2
      There's a keyboard on the ward that sticks. Everybody hates it. I took it home and did the switches. Nobody knows.
      - k: You're a hero. > They think it's a new one. Dr Patel said it's "improved morale". It's just lube.
      - j: The patient made a full recovery. > I said that! To the keyboard! At four in the morning! Don't tell anybody I talk to it.
        - k: I talk to mine. > Then we'll both be all right.
      - s: You should tell them. > And have eleven of them on my kitchen table by Monday? I've thought about it. It'd be Monday.
      # nurs-3
      You know what I like about these? Nobody here's in any danger. The worst thing tonight's a scratch.
      - k: I hadn't thought of it like that. > I do. I look round and think, everybody's going home. And with a frog.
      - j: Have you seen the prices? > Ha! All right. One or two of them might need to lie down.
      - s: Somebody dropped a tray earlier. > I know. I got there first. I had my hand on its pulse. It was a tray.
    `,
  },
  courier: {
    is: 'Delivers the parcels', likes: 'js', cool: 'n',
    talk: `
      # cour-1
      I'm your courier. All of yours. I wanted to see what's in the boxes. I thought it was teeth.
      - j: Some of it is teeth. > I KNEW it. I said so to Brian. Brian said soap.
      - s: You've been very careful with them. > You write "FRAGILE" and you draw a little face. What am I meant to do? Throw the face?
        - k: Thank you for that. > It's the ones that say "please" that get me.
      - k: You make a lot of people happy. > You open the door before I've knocked. All of you. It's a bit much, before nine.
      # cour-2
      There's a man on my route who meets me at the corner. So his wife doesn't see. I've been to their wedding.
      - j: You're in too deep. > I've got a code. Two knocks, it's a cap. Three knocks, she's in.
      - s: She knows. > Of course she knows. She meets me at the other corner. Hers are bigger.
        - j: Have you told him? > I'm a courier. I carry things. I'm carrying that.
      - n: What does he order? > I couldn't say. Small. Rattles. Comes from Vietnam. I've said too much.
      # cour-3
      "Out for delivery." I press that at six in the morning. I had no idea what it did to people.
      - s: We watch the map. > You can see me on a MAP? I stopped for a wee behind a bus shelter on Tuesday.
        - j: We know. We all know. > That's why it was so quiet at number forty.
      - k: It's the best part of my week. > Is it? That's nice. I'll press it a bit more gently.
      - j: You hold our hearts. > I hold about ninety boxes and a sausage roll. But I'll take it.
    `,
  },
  quitter: {
    is: 'Selling up. Probably', likes: 'ks', cool: 'j',
    talk: `
      # quit-1
      This is my last one. I'm selling the lot. I'm going to take up walking.
      - k: We'll miss you. > You don't know me. That's so nice. That's exactly why I can't leave.
      - s: What made you decide? > I moved house. The movers asked, "What's in these?" I said "keycaps", nineteen times.
        - s: That's fair. > On the twentieth I said "books". I'm not proud of it.
      - j: See you next month. > Don't. My wife said the same. She's kept my chair.
      # quit-2
      I sold the first one tonight. It took four minutes. He's over there, holding it up to the light. Look at him.
      - k: He looks happy. > He does. I looked like that. I'd forgotten I could look like that.
        - k: You could keep one. > One. To remember. That's what they all say, isn't it? Which one, though? Oh, here we go.
      - s: It gets easier. > It got easier for about a minute. Then it got four times harder. I think that's him leaving.
      - n: Which one was it? > The little owl. It was my first. I don't know why I started with the first.
      # quit-3
      I went on that walk. It was fine. It was a hill. I got to the top and thought, that'd make a nice deskmat.
      - j: You took the hill home. > It's at the printers. Nine hundred by four hundred.
      - k: Maybe you're not done. > Maybe I'm not. Maybe I'm just somebody who has a hill as well now.
      - s: So are you out or not? > I'm out. I've brought two to swap. I'm out from tomorrow.
    `,
  },
  retired: {
    is: 'Retired, and making up for lost time', age: 'old', likes: 'ns', cool: 'j',
    talk: `
      # reti-1
      Forty years I was a judge. I've had enough of people. I want to look at something small that can't lie.
      - s: That one's a replica. > I sentenced myself to three hours in here, and I'm not done being shocked.
      - n: What's your verdict so far? > It's a room full of guilty people having a wonderful time.
        - s: Guilty of what? > "I'm only looking." I've heard it nine times tonight. Under oath, that's a year.
      - k: You've earned it. > I had a wig, you know. I used to keep a spare switch in it. For the long ones.
      # reti-2
      My grandson set it up for me. He said, "Now you can type." I said, "Who to?" He went a bit quiet.
      - k: You could type to me. > That's a kind thing to say to a stranger. What would we talk about? Foam?
        - s: There's a lot to say about foam. > There is! That's what I've found! There's an enormous amount to say about foam.
      - n: So who do you write to? > The council. They know me. They've started writing back in a nicer font.
      - s: Now he'll get letters. > Every day. He says they're too long. He's kept them all. I looked in his drawer.
      # reti-3
      I buy the ones nobody bids on. I thought, I know that feeling.
      - k: That's a good reason. > There's an orange one with one eye. Fourteen years nobody wanted him. He's on my Esc. He's a delight.
      - s: They're cheaper, too. > That's the other reason. I didn't want to say. I've still got the pension to think of.
      - n: How many have you got? > Thirty-one. And do you know, now people ask to buy them? I say, "Where were you?"
    `,
  },
  gamer: {
    is: 'Here for the milliseconds', likes: 'sj', cool: 'k',
    talk: `
      # game-1
      What's the actuation on that? I play at a high level. I'm in the top forty per cent of my street.
      - j: Is it a fast street? > There's a nine-year-old at number twelve. He's not human.
        - s: Have you beaten him? > On a school night. He had a cold. I've got the screenshot.
      - s: Two millimetres, I'd think. > Two! I'd be dead. I'd be dead before I'd finished being surprised.
      - k: I'm sure you're very good. > You sound like his mum. She brings us squash.
      # game-2
      I've turned everything on mine down. Travel, weight, everything. It types when I think about it.
      - s: That sounds awful to use. > I've sent my boss some things. Mostly vowels.
      - j: What are you thinking now? > "wwwwwwwww". It's always that. It's all I've got in there.
      - n: Does it help? > I lose much faster now. There's hardly any waiting.
      # game-3
      Somebody here told me to slow down and enjoy it. I've never been so insulted. I've been thinking about it all night.
      - s: They've got a point. > I tried it. I pressed one key, very slowly. It went "mm". I had to sit down.
        - j: How was your score? > There wasn't a score. I didn't know where to look.
      - j: What's your record for enjoying it? > Four seconds. I'm going to beat it on the way home.
      - k: Take your time. > That's what they said! What does it MEAN?
    `,
  },
  collector: {
    is: 'Collects something else as well', likes: 'nk', cool: 's',
    talk: `
      # coll-1
      I did stamps first. Then spoons. This is the first one where people call me back.
      - n: What was wrong with spoons? > Nothing's wrong with spoons. There's nobody your own age, that's all. And there's a man called Clive.
        - n: What did Clive do? > He knows what he did. It was my best ladle.
      - k: You've found your people. > They touch things! In stamps you'd go to prison.
      - s: They're all the same hobby. > I think they are. It's standing in a room and saying "ooh" in the right place.
      # coll-2
      I collect the boxes. Not the caps. I sell the caps to pay for the boxes.
      - n: What's your best box? > It's a small tin. It had a one of one in it. Lovely hinge. I don't know what became of what was in it.
      - s: You had a one of one? > For about a day. It was rattling in my tin.
      - k: Somebody has to. > That's what I say! In fifty years everybody'll have the caps. And where will they put them?
        - j: In your boxes. > In MY boxes. And I'll say, "Oh, NOW you want a box."
      # coll-3
      There's one I need to finish the set. I've needed it for nine years. I'm a bit worried somebody's got it.
      - n: Why worried? > Then I'd have finished. And what does a person do on the Monday?
      - k: I hope you find it. > Do you? I saw something like it on the way in. I looked at the floor all the way past.
      - s: Start another set. > I've started four. Just in case. I'm nearly done with one of those too. I've slowed right down.
    `,
  },
  romantic: {
    is: 'Met somebody at one of these', likes: 'kj', cool: 's',
    talk: `
      # roma-1
      We met at one of these. Two years ago. We both reached for the same switch tester.
      - k: That's how it should be. > Our hands touched. It was a tactile. We still say it was the switch.
      - j: Was it love at first click? > It's on the cake! It's going to be on the cake! Can I use that?
        - k: Please do. > We'll save you a corner piece. With a little Enter on it.
      - n: Who got the tester? > Neither of us. We were looking at each other. A man called Dave took it. He's best man.
      # roma-2
      I'm going to propose tonight. It's in a ring box. It isn't a ring. It's an artisan. Is that all right?
      - k: It's perfect. > I've been saying that to the mirror. It sounds much better from you.
      - s: Get a ring as well. > I've got a ring. It's round the keycap. I'm not an idiot.
      - j: It's a big key moment. > I'm so nervous that I laughed at that. Thank you. That actually helped.
        - n: Where are they now? > By the raffle. Holding my coat. The box was in the coat. Oh. OH NO.
      # roma-3
      There's somebody by the far table. I've been trying to say hello since the spring. What do I say?
      - s: "Hello." > Just that? On its own? With nothing after it? You've got nerves of brass.
      - j: "Is that a tenkeyless, or are you pleased to see me?" > I'm going to forget you said that, and I'd like you to help.
      - k: Ask about their Esc. > That's good. That's really good. Then they talk, and I just stand there and look like I've got ears.
        - k: You've got great ears. > I'm going over. I'm not. I am. Hold this. I am. Next month.
    `,
  },
  tired: {
    is: 'Sitting down whenever possible', likes: 'js', cool: 'n',
    talk: `
      # tire-1
      Have you found the chair? There's one chair. It's a legend. People have written about it.
      - j: I heard it moves. > It does. Every time I see it there's a man in it. It's always the same man.
      - s: It's behind the raffle. > You're not joking. Don't point. Walk away slowly. Meet me there in a minute.
      - k: Lean on me. > You're softer than you look. You should be mounted on something.
      # tire-2
      I've had one coffee, two teas and a thing that was orange. I can hear the lights.
      - j: What are they saying? > "Mmmmm." They're linears.
      - s: Drink some water. > What's it do?
        - s: Nothing. That's the point. > You people and your "nothing". Next you'll tell me to take the foam out.
      - n: What was the orange thing? > Everybody asks that. We'll know by morning.
      # tire-3
      I used to stay till the end. Now I pick one table, stand by it and let the evening come to me.
      - s: That's the way to do it. > You see more. That Esc over there's been shown to nine people. It's told it differently each time.
      - k: Mind if I join you? > Stand there. No, there. That's it. Now look as if you're about to say something, and then don't.
        - j: Like this? > You're a natural. We could do this for a living.
      - j: You're a fixed plate. > I'll have you know I flex. A bit. In the mornings.
    `,
  },
  superstitious: {
    is: 'Believes in the raffle', likes: 'nk', cool: 's',
    talk: `
      # supe-1
      Which pocket's your ticket in? If it's the left, move it. I'm not saying why. Just move it.
      - k: Done. Thank you. > You'll see. You'll come and find me. You'll say, "How did you know?" I'll shrug. Like this.
      - n: What happened to the left one? > Glasgow, 2021. Three of us. All lefts. We don't talk about the lamp.
      - s: It doesn't matter. > That's what the third one said.
      # supe-2
      I never look at the prizes. If you look, they know. I walk past like this. With my hand up.
      - j: You walked into a table. > It was worth it. I felt it soften towards me.
      - n: Have you ever won? > Twice! One was a mug. The other was somebody else's, but they'd gone home. It counts.
        - k: That's a good record. > It's two more than the people who look.
      - s: They're just things on a table. > So are you, if you lie down.
      # supe-3
      I've worked it out. It's never the number you want. So I want the wrong one. As hard as I can.
      - n: How's that going? > It's hard to want a thing you don't want on purpose. I've pulled something.
      - j: Now you want the right one. > Oh, no. Oh, you've turned it round. Quick, tell me something about foam.
      - s: That's not how it works. > And how many have you won?
        - s: A few. > Well, then you did it by accident. That's the best way. Don't let anybody teach you.
    `,
  },
  reviewer: {
    is: 'Has a channel. Nobody asked', likes: 'jn', cool: 's',
    talk: `
      # revi-1
      Hey guys. Sorry. I can't turn it off. I said that to my gran this morning. "Hey guys." She looked behind her.
      - j: Smash that like button, Gran. > She did! She's my only comment! "Well done dear, your collar's up."
        - k: She sounds great. > She does the lighting. She's on two hundred thousand. I'm on ninety.
      - n: What's your channel about? > It's one hour of a keyboard, and me breathing. People skip the keyboard.
      - s: You can just talk normally. > I don't think I can. What's this? What's my hand doing? It's pointing at a link.
      # revi-2
      I've reviewed two hundred and six keyboards. They're all "surprisingly good". I've run out of surprise.
      - n: Were any of them bad? > One caught fire. I gave it a seven. It was a very consistent fire.
      - j: That's surprisingly honest. > Can I use that? For two hundred and seven?
      - k: Have a night off. > I don't know how. I looked at a sandwich earlier and thought, "The build quality."
        - j: And how was it? > It had some flex. I won't lie.
    `,
  },
  gifter: {
    is: 'Shopping for somebody else', likes: 'ks', cool: 'j',
    talk: `
      # gift-1
      It's my son's birthday. He wants "a keycap". I said, "Which one?" He said, "You'll know." I don't know!
      - k: What's he like? > Quiet. Funny when you don't expect it. He's always got one sock on. Is there one like that?
        - k: There's always one like that. > Will you help me look? I'll know it if it's got one sock on.
      - s: Get one with a face. > They've ALL got faces. It's like picking somebody up from the station.
      - n: How old is he? > He's going to be thirty. He'll always be the one with the sock, though.
      # gift-2
      I've got a photo of my wife's keyboard. I took it while she slept. I felt like a spy. What fits on that?
      - s: Let me see. Those are standard. > "Standard." Right. So any of them? Oh. That's not easier at all.
      - k: That's really thoughtful. > It's been eleven years. I've done scarves. There's only so much neck.
        - j: She's got a lot of keys, though. > Eighty-four! I counted! That's me done till I'm ninety!
      - j: Did you wear a black jumper? > I did, actually. It was dark. I stubbed my toe on the evidence.
      # gift-3
      The lady said this one's "blushing". Is that good? Is it ill? It's sixty pounds.
      - s: It's a kind of colouring. > So it's meant to be like that. Good. I'd started to worry about it.
      - k: It's very pretty. > It is. I've been holding it for a while now. I think it knows it's a present.
      - n: Who's it for? > My sister. She goes that colour when anybody's nice to her. So. That's sorted, then. Look at that.
    `,
  },
  regularfan: {
    is: 'Follows one regular everywhere', likes: 'nj', cool: 's',
    talk: `
      # fan-1
      Is that THE {host}? From the chat? I've read everything they've ever written about springs.
      - k: Go and say hello. > I couldn't. What would I say? "I agree with you"? They KNOW I agree with them. I press the heart.
        - k: They'd love it. > You go. Say there's somebody who agrees. Don't say who. Say they've got nice shoes.
      - j: They're shorter online. > Everybody is! It's the box! They come in a little box!
      - n: What did they write? > "Meh." Under a photo of a spring. It changed how I think.
      # fan-2
      I've got a joke for {host}. I've had it since week one. I've been waiting for them to look up.
      - j: Try it on me. > What do you call a keyboard with no Enter? Unreturnable. No, don't laugh. You weren't meant to laugh yet.
        - k: That's good. Tell them. > It got a laugh in my kitchen. That was me. I was in the kitchen.
      - k: You're ready. > I'm not. I've got the end, and I've got the start. There's a gap in the middle where I run away.
      - s: They've just looked up. > THEY HAVE? What do I do? They've looked down. It's all right. It's gone. Next month.
    `,
  },
};

/** Before anybody has said anything else: to a stranger, to somebody they've talked to before, to a friend, and to somebody they don't much care for. */
export const HELLO = {
  new: `Hello! I don't think we've met.
    Hi. You look like you know where the good tables are.
    Oh, hello. I was just talking to myself. You're better.
    Hiya. Mind the cable.
    Hello there. Good evening, is it? It's a good evening.
    Hi. I like your, well. All of it.
    Oh! You made me jump. In a good way.
    Evening. Come in out of the noise.`,
  again: `You came back. I was nice, then.
    Oh, it's you. I've thought of something else.
    There you are. Where were we?
    Hello again. Same coat. Good.
    We've got to stop meeting like this. No, we haven't.
    You again! I'd just been telling somebody about you.
    Back already? Go on, then.
    I was hoping you'd come past.`,
  friend: `There's my favourite. Don't tell the others.
    At last. Somebody I actually want to talk to.
    I kept you a seat. It's more of a box. Sit on the box.
    You! Good. I've had nobody to tell this to.
    I said to myself, it's not a meetup till you're here.
    Come here. Closer. You'll like this one.`,
  cool: `Oh. Hello.
    You. All right. Go on.
    I've only got a minute.
    Is it quick?`,
};

/** When there's no more to say tonight, warm and less warm. */
export const GOODBYE = {
  warm: `Go on, have a look round. I'll be here. I've got nowhere to be.
    I've talked your ear off. It's a good ear. Come back for it.
    That's me out of words. I'll have more next time.
    Go and look at things. That's what it's all for.
    You're good to talk to. Now shoo.
    I'd better let you go. I'd keep you all night.
    Right. I need a drink. My voice has gone gravelly.
    See you on the next lap.`,
  cool: `Well. I should get on.
    Anyway. There's a thing I've got to look at. Over there.
    Right. Good. That was a talk.
    I think somebody's calling me. They're very quiet.`,
};

/** A few ways out for you. */
export const LEAVING = ['See you later', 'I\'ll have a look round', 'I\'d better get on', 'Right, back to it', 'Speak soon', 'Take care'];
