// The regulars, when you stop to talk to one of them: what each of them likes to hear, the story
// they tell a bit of every time you meet, and what they make of each other. How a conversation is
// written down is explained in chats.js, and chatting.js is what has it with you.
//
// `likes` are the two kinds of answer that go down well with them and `cool` is the one that doesn't:
// j a joke, k something kind, s something straight, n wanting to know more. What they have at home
// is up to the story, but never say what is on the table in front of them: they have the same keyboard
// all season, and another one in the next. What suits them is in regulars.js, and that you can count on.

export const FOLK = {
  clackmaster9k: {
    likes: 'js', cool: 'n', kind: 'clicky',
    of: {
      linear_larry: 'I typed next to Larry once. It was like sitting next to a ghost.',
      lube_station_lou: 'Lou offered to quieten mine. I said nothing. Loudly.',
      numlock_ness: 'Ness rang me once to ask if I was all right. It was only a report.',
    },
    story: `
      # letters
      ? Do the neighbours really mind the noise?
      They write to me. Proper letters, through the door. I've got eleven.
      - j: What does the best one say? > "Is somebody frying gravel?" I've had it framed.
        - s: You could always write back. > I did. On the keyboard. They heard every word.
        - k: They've got a way with words. > I'd read their book. They'd never let me hear the end of it.
      - s: You could use a quieter one. > I could also wear smaller shoes. I'm not going to.
      - n: What time of night is this? > What are you, the council? Ten. Fine, two.
      # drummer
      ? Any more letters?
      New person upstairs. No letters. I got worried. Then I heard it. Drums.
      - j: So now you write the letters. > I wrote one. It said "a bit faster". They went faster.
        - n: And then? > We've been going since Tuesday. I haven't seen a face yet.
        - j: Name the band. > Party Wall. It was right there.
      - k: Sounds like you've found a friend. > I've found a rhythm section. It's better.
      - s: How's everybody else in the building? > There isn't anybody else in the building now.
      # band
      ? How's the band?
      We had a rehearsal. In the same room this time. Drums, me, and a kettle.
      - n: Who plays the kettle? > Nobody. We just let it go. It's in tune by accident.
      - s: You can't play a keyboard in a band. > It's called a keyboard. I don't know what more you want.
        - j: Can't argue with that. > People have tried. They couldn't hear themselves.
      - k: I'd come and listen. > Front row's free. It's always going to be free.
      # gig
      ? Did you ever play a gig?
      One. A bakery. Somebody booked us by mistake. They wanted quiet music.
      - j: And you gave them loud bread. > They asked for a second song. We hadn't got one. We did the first one slower.
      - k: They must have liked you. > One man cried. He'd burnt his hand, but he stayed.
        - s: That still counts. > That's what the drummer said. In drums.
      - n: Did you get paid? > Forty buns. I've still got thirty-one. Do you want a bun?
    `,
  },
  tactile_tina: {
    likes: 'ns', cool: 'j', kind: 'tactile',
    of: {
      linear_larry: 'Larry and I share a lift home. We agree on the radio. That\'s all.',
      gasket_gus: 'Gus can feel a gasket. I can feel a bump. We\'ve got a lot in common.',
      budgetkeeb: 'Never ask Budget what something cost. You\'ll be there an hour.',
    },
    story: `
      # larry
      ? What happened with you and Larry?
      We were at a table like this. Larry said a bump's just a mistake that got a name.
      - n: What did you say? > Nothing. I took his Enter key home. I've still got it.
        - s: Give it back. > I will. When he can feel that it's missing.
        - k: That must have hurt. > It did. I'd introduced him to my mum.
      - s: He's got a point, a small one. > It's about half a millimetre. I'll allow you that much of a point.
      - j: So it was a bumpy evening. > Please don't.
      # blind
      ? Did you and Larry ever settle it?
      We did a test. Blindfolds. Ten switches each. Say if there's a bump.
      - n: How did you do? > Eight. Out of ten. I'd like you to forget that number.
        - s: Eight's good. > Larry got nine. Larry. He says he guessed. That's worse.
        - k: Everybody has an off day. > It was my birthday.
      - s: Who won? > There was a problem with the blindfolds. That's my position.
      - j: Did you feel your way through it? > You're not the first to say that. You're the fourth.
      # practice
      ? Are you still practising?
      Every morning. Ten switches in a sock. My record's ten. The sock's worn out.
      - n: Why a sock? > It stops you looking. It also stops you looking sensible.
      - k: You'll beat him next time. > It isn't about beating him. It's about him saying it out loud.
        - n: Saying what? > "There's a bump, Tina." Four words. I'd frame them.
      - s: It's only switches. > You say that. You've come to a building full of them.
      # truce
      ? Have you made up with Larry?
      He came round. He brought one switch. A tactile. He said, "I see what you mean."
      - k: That's lovely. > I had to go and stand in the kitchen.
        - n: Did you give him the Enter key back? > I did. He'd already bought another. He's kept them both.
      - s: And do you see what he means? > I've got one linear on my desk. It's a guest. It's been there a month.
      - n: Which switch was it? > I'm not saying. It was the right one, though. He'd done his homework.
    `,
  },
  sixtypercent: {
    likes: 'sj', cool: 'n', kind: 'linear',
    of: {
      numpad_nadia: 'Nadia told me I\'d thrown away a perfectly good number pad. I threw away the receipt too.',
      barebones_bo: 'Bo makes me look like a hoarder.',
      moundsofcaps: 'I went to Mounds\' house. I had to lie down after.',
    },
    story: `
      # less
      ? What have you got rid of lately?
      The sofa. Two of us never sat on the left. So I sold the left.
      - j: Who buys half a sofa? > Somebody with the other half. They'd been looking for years.
        - s: That can't be true. > It's sixty per cent true.
      - s: Do you miss it? > I missed it on Sunday. By Monday I was free.
      - n: What does the room look like now? > Like a room. You've got a lot of questions for somebody with a bag that big.
      # chair
      ? Did you get round to the chair?
      I took the arms off. Then the back. It's a stool now. We've both had to be honest.
      - s: You could have bought a stool. > And had a chair and a stool? Listen to yourself.
      - j: Next, the legs. > That's a cushion. I've thought about the cushion.
        - s: Stop at the stool. > You sound like my back.
      - k: As long as you're comfy. > I'm not. But there's so much room to be uncomfy in.
      # partner
      ? Is it still just you at home?
      Somebody moved in. With a wardrobe. And a second wardrobe, for the winter.
      - j: That's a hundred and sixty per cent. > I've done the sum. I've had to buy a calculator. It's got a number pad.
        - s: Hide it from Nadia. > She'd never let me forget it.
      - k: That's big news. Congratulations. > Thank you. I've given up a shelf. It's the most romantic thing I've done.
      - s: You'll have to share the space. > I had space. Now I've got company. It turns out they're not the same.
      # arrows
      ? How's life with more things in it?
      Don't tell anybody. I bought a keyboard with arrows. It's for the household.
      - j: Your name's a lie now. > It's a nickname. It's allowed to be sixty per cent right.
      - s: Do you use them? > I used Up. Once. I saw a whole line I'd written before.
        - j: What did it say? > "Nobody needs arrows."
      - k: Your secret's safe. > You're good company. You don't take up much room.
    `,
  },
  moundsofcaps: {
    likes: 'kn', cool: 's', kind: 'any',
    of: {
      onemorecap: 'One More rang me at midnight to say it was the last one. I put the kettle on. I know how it goes.',
      sixtypercent: 'Sixty came round and asked where the floor was. We found it together.',
      budgetkeeb: 'Budget finds them, I keep them. It\'s nature.',
    },
    story: `
      # jars
      ? What do you keep them all in?
      Jars. Forty-one of them. My gran made jam. I'd like to think she'd understand.
      - n: How do you sort them? > By colour, then by year. The clear ones are by mood.
        - n: Whose mood? > Theirs. You learn to tell.
      - k: I'd love to see that. > Come on a Thursday. The light comes through the reds.
      - s: That's a lot of money in jars. > It's a lot of jars. I don't look at it the other way.
      # missing
      ? Do you know if one goes missing?
      One did. Jar nine. I knew before I'd counted. It sounded different.
      - n: Did you find it? > In the dog. Then, next day, not in the dog.
        - k: Is the dog all right? > Very proud. Won't go near a keyset now.
      - s: Maybe have fewer. > Then I'd notice more when one went. No. More's safer.
      - k: That must have been awful. > I put a poster up. In my own house. For my own family.
      # van
      ? Is it true about the van?
      It's a real van. I had to move the jars. You can't take jars on a bus. I've tried.
      - n: What happened on the bus? > It braked. We were picking up caps till the terminus. Everybody helped.
        - k: People are nice. > The driver found the last one. He's got two now. He came to a meetup.
      - j: Mind the bumps. > I do four miles an hour. I've been overtaken by a horse.
      - k: You look after them so well. > Somebody has to. They're very small.
      # museum
      ? What are you going to do with all of them?
      I've cleared the garage. I'm putting them on shelves. With lights. And a little rope.
      - n: Is it a museum? > The council says it's a garage. I say it's a museum with a car door.
        - k: You should charge a cap to get in. > I've thought of that! That's how it all started, though.
      - k: I'll be your first visitor. > Second. The dog's been round twice.
      - s: Who's going to come? > You asked. That's one more than last year.
    `,
  },
  budgetkeeb: {
    likes: 'jn', cool: 's', kind: 'tactile',
    of: {
      clackmaster9k: 'Clack paid full price for noise. I get mine free. I live by a road.',
      spacebarbara: 'Barbara\'s got eleven space bars. I found nine of them for her.',
      wristrest_wren: 'Wren won\'t say what walnut costs. That\'s how I know.',
    },
    story: `
      # skip
      ? What's the best thing you've ever found?
      A keyboard in a skip. Under a sink. I had to buy the sink. One pound for both.
      - n: What was it? > Beige, heavy, and older than me. It had a tea stain shaped like Wales.
        - j: Did the Wales come out? > I left it. It's a feature.
      - j: What's the sink like? > Lovely. I'm looking for a kitchen to go round it.
      - s: That was rubbish, then. > Everything's rubbish until somebody bends down.
      # worth
      ? What became of the one from the skip?
      Somebody offered me four hundred for it. I had to hold on to the sink.
      - n: Did you take it? > I said I'd think. I've never had to think that much before. It was free, too.
        - j: What did the sink say? > It said, "Hold out for five."
      - s: I'd have sold it. > That's what everybody says. Everybody who's never been in a skip.
      - k: You've got a good eye. > I've got a good torch.
      # full
      ? Have you ever paid full price?
      Don't. It happened in March. I pressed the wrong button. There wasn't a coupon.
      - j: Are you all right? > I still wake up. I see the total.
        - k: It gets easier. > Does it? It was ninety-four pounds and some pence. I know the pence.
      - n: What did you buy? > A cable. A straight one. It does what my free one did.
      - s: You could have sent it back. > The postage was on me. I'd have lost on the postage.
      # sold
      ? Did you ever sell the skip keyboard?
      I gave it away. To a kid who asked what it was. Then asked four more things.
      - k: That was a good thing to do. > It cost me four hundred pounds and I'd do it again. Don't tell anybody.
      - n: What did the kid ask? > "Does it bend?" "Is it dead?" "Can I have it?" Best haggling I've ever seen.
        - j: You've met your match. > I've got a rival. She's nine.
      - s: That was worth money. > It was worth one pound. I've got the receipt. It says sink.
    `,
  },
  onemorecap: {
    likes: 'kj', cool: 's', kind: 'linear',
    of: {
      moundsofcaps: 'I look at Mounds and I feel fine about myself.',
      backlit_bea: 'Bea said buy the purple one. Bea always says buy the purple one.',
      numpad_nadia: 'Nadia offered to add it all up for me. I changed the subject.',
    },
    story: `
      # quit
      ? Are you really stopping?
      I've stopped. I stopped this morning. I'm only here to tell people I've stopped.
      - k: That's hard. Well done. > Thank you. It's been nine hours. I walked past two raffles.
        - j: How fast? > I ran.
      - j: What's in your pocket? > A receipt. From before. It's still warm.
      - s: You won't last the evening. > I'd like you to be wrong. So would my bank.
      # count
      ? How many days is it now?
      Four. Then none. Then six. It's a lovely graph. It looks like a zigzag.
      - k: Six is your best yet. > It is! I bought myself something to celebrate. You can see the problem.
      - j: Frame the graph. > I've framed it. In a frame with four spaces for caps.
        - s: Empty spaces? > They were empty when I hung it.
      - n: What sets you off? > The word "only". Only twelve left. Only this once. Only you.
      # sponsor
      ? Does anybody help you with it?
      I've got somebody to ring. Before I buy. It was a good plan. I rang Mounds.
      - j: Oh no. > He said, "Which colour?"
        - k: You need a stricter friend. > I tried ringing you in my head. You said, "Go on then."
      - k: At least you rang. > I ring every time. He's got my number by his jars.
      - s: That was never going to work. > It works for him. He gets first pick when I give up.
      # last
      ? Have you bought the last one yet?
      I have. It's a plain one. No face, no colour. I look at it and I don't want another.
      - k: You sound happy. > I am. It's quiet. I've started noticing birds.
        - j: How many birds? > One more than yesterday. Oh no.
      - n: Who made it? > It didn't say. That helped.
      - j: So you'll change your name. > To what? Nomorecap? Somebody's got it. I've met them. They've got thousands.
    `,
  },
  linear_larry: {
    likes: 'ks', cool: 'j', kind: 'linear',
    of: {
      tactile_tina: 'Tina\'s got the best hands in the room. Don\'t tell her. She\'ll want a test.',
      lube_station_lou: 'Lou and I don\'t talk when we work. It\'s the best conversation I have all month.',
      clackmaster9k: 'Clack\'s all right. I wave from over here.',
    },
    story: `
      # gate
      ? How's the garden gate?
      Silent. I stand there and open it when people come. They think it's a film.
      - k: I'd like to try it. > You'd have to come at dusk. It's better at dusk.
      - s: It's a gate, Larry. > It was a gate. Now it's a gesture.
        - k: That's a nice way to put it. > I've had time to think about it. It doesn't interrupt.
      - n: What did you use on it? > The thin stuff. Two coats, and a day to think about it.
      # street
      ? Has anybody noticed the gate?
      The whole street. I've done six hinges, a pram and a trombone.
      - n: A trombone? > It slides now. It slides a bit too much. She has to hold on to it.
      - k: You must be popular. > They leave things on the step. I wake up and there's a wheelbarrow.
        - s: You should charge. > It wouldn't feel smooth.
      - j: Smooth operator. > I knew somebody would. I'd hoped it wouldn't be you.
      # slide
      ? What's the biggest thing you've done?
      The slide. In the park. They asked me. I want that written down. They asked me.
      - s: What went wrong? > Nothing went wrong. It went very, very right.
        - n: How far did they go? > The first one reached the ducks.
        - k: Was everybody all right? > Everybody was delighted. The ducks have written in.
      - j: So it all went downhill. > I'd like to have a word with you about that.
      - n: What did you use on it? > The good one, thinly. It took me two nights and a ladder.
      # letter
      ? What did the council say about the slide?
      They sent a letter. Very formal. They'd like me to do the one in the other park.
      - k: That's a proud moment. > I've put it on the fridge. The fridge door's lovely as well.
      - s: Put more grass at the end. > That was the only condition. That, and no ducks.
        - n: Will you do it? > Thin coat. One. I've learned something.
      - n: Do they pay you? > In bark chippings. I didn't ask. A lorry came.
    `,
  },
  ortho_otto: {
    likes: 'ns', cool: 'j', kind: 'tactile',
    of: {
      keywell_kofi: 'Kofi\'s keys are in columns too. In a bowl, but in columns. I\'ve got a lot of respect for Kofi.',
      homerow_hana: 'Hana says her fingers never reach. On a grid they\'d never even wonder.',
      hhkb_henrik: 'Henrik threw out the arrows and kept the stagger. I think about that a lot.',
    },
    story: `
      # why
      ? What's so good about a grid?
      Your fingers go up and down. They've never gone diagonally in their lives.
      - n: Then why are keys staggered? > Typewriters. The arms had to miss each other. There are no arms now. I've looked.
        - s: People are used to it. > People were used to wigs.
      - s: Mine go wherever they like. > And how's that going?
      - j: I like to live on the edge. > There aren't any edges on yours. That's my whole point.
      # garden
      ? Is everything you own in rows?
      I planted carrots. Twelve by four. My neighbour does his in a curve. He knows what he's doing.
      - n: Did they come up straight? > Forty-seven did. I've had words with the other one.
        - k: Be nice to that carrot. > We ate that one first. It was the best one. I don't want to talk about it.
      - s: They're only carrots. > That's what he said, over the fence. Over his curved fence.
      - k: It must look wonderful. > From above. I've bought a ladder.
      # petition
      ? How's the petition going?
      For grid keyboards in schools. I've got forty-eight names. I stopped there.
      - n: Why forty-eight? > Twelve by four. I turned two people away. It hurt.
      - s: Will it work? > The school wrote back. In italics. It felt like an answer.
        - n: What did it say? > "We've got a lot on." So have I. Mine's in columns.
      - j: You drew a line somewhere. > Several. Parallel ones.
      # stagger
      ? Do you ever use a normal keyboard?
      At my sister's. I wrote her a card on it. My hands went diagonal and I let them.
      - k: How did it feel? > Like dancing at somebody else's wedding. I'd rather you didn't pass that on.
        - s: You could own one. > I do. It's in the shed. It's in a square box.
      - n: Did you make mistakes? > One. I wrote "live" for "love". She's kept it. She says it's better advice.
      - s: So the grid isn't everything. > It's forty-eight things. That was the forty-ninth.
    `,
  },
  spacebarbara: {
    likes: 'ks', cool: 'n', kind: 'any',
    of: {
      stab_rattle_ray: 'Ray and I listen to each other\'s space bars. It\'s not romantic. People ask.',
      homerow_hana: 'Hana\'s thumbs are wonderful. I told her so. She wasn\'t sure what to say.',
      fkey_faye: 'Faye\'s got twelve little ones to worry about. I\'ve got one. I sleep better.',
    },
    story: `
      # eleven
      ? Why eleven space bars?
      One for each day, and four for company. They each say something different.
      - k: Which one's your favourite? > You don't ask that. It's the walnut one. Don't tell the others.
      - s: They all say "space". > That's what people say who've never listened to Tuesday.
        - k: What does Tuesday say? > "Thup." Friday's more of a "thomp". You'd like Friday.
      - n: What did they cost you? > That's between me and eleven people.
      # judge
      ? Is it true that you judge competitions?
      Village hall. "Best Space Bar." There were four entries. Two of them were mine.
      - s: Did you win? > I came second. I was very fair about it. I shook my hand.
        - k: That's honest of you. > The first one had no rattle at all. I couldn't look at myself otherwise.
      - k: You must have a good ear. > It's the left one. I sleep on the other.
      - j: Was there a lot of space? > In a village hall? There's nothing but.
      # borrowed
      ? Have you ever lent one out?
      Once. The long blue one. To a friend. It's been two years. I see her every week.
      - s: Ask for it back. > You can't just ask. We talk about the weather. We both know.
        - k: Would it help if I asked? > You're sweet. No. I want to see how long a person can last.
      - k: She must know what it means to you. > She does. She types very gently when I'm there.
      - n: Who is it? > I'm not that kind of Barbara.
      # back
      ? Did you get the blue one back?
      It came in the post. With a note. "Sorry. I got used to the sound of you."
      - k: That's beautiful. > I've sent her Friday.
      - s: So now you've got eleven. > Ten. And a friend. I counted it twice.
        - k: That's better than eleven. > I know. It only took me two years and a blue one.
      - j: All's well that ends in a long key. > Go away. Come back in a minute, but go away.
    `,
  },
  numlock_ness: {
    likes: 'kn', cool: 'j', kind: 'linear',
    of: {
      numpad_nadia: 'Nadia brings her own number pad. I check its light for her. We\'ve never discussed it.',
      capslock_carl: 'Carl and I are both about one light. His is just on more.',
      clackmaster9k: 'I had three calls about Clack. They were from three different streets.',
    },
    story: `
      # helpline
      ? What do you do, when it isn't this?
      I answer the phones. Computer help. Nine out of ten, it's Num Lock.
      - n: What's the tenth? > It's not plugged in. Once it was a bread bin.
        - k: You must be very patient. > I say "Is there a light?" and I wait. People tell you all sorts while they look.
      - j: Have they tried turning it off? > Everybody says that to me. My own mother says that.
      - k: I bet you're good at it. > I've had two thank-you cards. One had a cheque in it. For a pound.
      # mrs
      ? Do you ever get the same person twice?
      Mrs Okafor. Every Tuesday, ten past two. There's nothing wrong with her Num Lock.
      - n: So why does she ring? > We don't say. I ask if there's a light. She says, "There is now."
        - k: You're a good egg. > I've started having my tea at ten past two.
      - s: You're not supposed to do that. > They timed it. It's our longest call. My boss listened, and said nothing.
      - k: That's really kind of you. > It's kind of her. Tuesdays used to be awful.
      # quiet
      ? How's Mrs Okafor?
      She didn't ring on Tuesday. Or the one after. I know her number. I'm not allowed to use it.
      - k: You must be worried. > I left my tea to go cold. I never do that.
      - n: What did you do? > I turned my Num Lock off and on. I don't know why. It felt like knocking.
        - k: I'd have done the same. > Would you? Thank you. That helps, for some reason.
      - s: Ring her. > I've picked it up three times. It's got a very loud dial tone.
      # met
      ? Any news of Mrs Okafor?
      She'd been at her son's. She rang to say sorry for the worry. Then she came in. To the office!
      - n: What's she like? > Small. Enormous hat. She'd brought a cake and her own keyboard.
        - n: Was the light on? > It was. She'd taped over the key so nobody could turn it off.
      - k: I'm so glad. > So was everybody. My boss cried into the cake.
      - j: So she found the any key. > You were doing so well.
    `,
  },
  wristrest_wren: {
    likes: 'ks', cool: 'j', kind: 'tactile',
    of: {
      keywell_kofi: 'Kofi\'s wrists are the best here. I\'ve said so in writing.',
      capslock_carl: 'Carl sits like a question mark. You\'d think it\'d be an exclamation mark.',
      sixtypercent: 'Sixty threw out his wrist rest to save room. I had to sit down. Properly.',
    },
    story: `
      # tree
      ? Where do you get your walnut?
      There's a tree at the end of our road. I don't cut it. I wait.
      - k: That's very patient. > It drops a branch every few years. I bring it a bucket of water. We're even.
      - s: You could buy a plank. > I could. I wouldn't know what it had seen.
        - k: What has yours seen? > Two weddings and a man asleep in a kilt.
      - n: How big's the tree? > Bigger than the bus shelter. They built the shelter round it. Twice.
      # carve
      ? Do you make them yourself?
      At the kitchen table. I've got a hollow for each hand. The table's got one too, by accident.
      - s: How long does one take? > Four evenings. Three of them are sanding. One's looking at it.
      - k: They must feel lovely. > Close your eyes and it's like somebody holding your hands and saying "there".
        - s: I'd buy one. > I don't sell them. I give them to people who sit up.
      - j: You must be good with your hands. > Somebody says it every month. Sit up.
      # order
      ? Did you ever make one for somebody special?
      A pianist wrote to me. One wrist rest, for a piano. Seven feet long.
      - s: You can't rest your wrists on a piano. > That's what I wrote back. She wrote, "I'm ninety-one. Watch me."
        - k: Did you make it? > It took the whole branch. I had to open the window to turn it round.
      - n: Seven feet? > And a quarter. I measured it with a scarf.
      - k: What a thing to be asked. > I walked round the block. Then I walked round it again, sitting up.
      # hall
      ? Did the pianist like it?
      I went to hear her play. She came on, put her wrists down, and just sat there.
      - k: I'd have cried. > I did. Upright.
      - n: And then? > Then she played for an hour. She rested on every rest. She said that's what they're for.
        - k: That's perfect. > She waved at row F. That was me. That was my branch.
      - s: Did she pay you? > In walnuts. She'd grown them. We didn't say anything. We both just nodded.
    `,
  },
  barebones_bo: {
    likes: 'sj', cool: 'k', kind: 'linear',
    of: {
      gasket_gus: 'Gus puts things in. I take things out. We passed the same strip of foam back and forth for a year.',
      backlit_bea: 'Bea\'s got sixteen million colours. I\'ve got a bulb.',
      plateless_petra: 'Petra took out the plate. I hadn\'t thought of the plate. I didn\'t sleep.',
    },
    story: `
      # out
      ? What did you take out this time?
      The doorbell. Nobody needs it. If they want me, they can stand there.
      - j: What if it's the post? > The post knows. The post coughs.
        - s: You could just answer the door. > I took the door off for a week. People came in. Never again.
      - s: That's not simple, that's rude. > It's both. Most honest things are.
      - k: It sounds very peaceful. > You don't have to be nice about it. It's a hole with a wire in it.
      # foam
      ? Is there really no foam in anything you own?
      I found some. In my own keyboard. Under the plate. It had been there a year.
      - s: So you couldn't hear it. > That's what I can't forgive. Not the foam. Me.
        - j: Did you confront it? > I put it on the table and we looked at each other.
      - j: Who put it there? > I've narrowed it down to Gus.
      - n: What did you do with it? > I posted it to Gus. It came back. With a bow on.
      # mug
      ? Have you still only got one mug?
      I had two for an afternoon. Somebody visited. We stood there, both with mugs, like a cafe.
      - s: And then? > Then they went home, and there was a mug. I couldn't look at it.
        - j: So you took it back. > I ran after them. In my socks. I've only got the one pair.
      - j: Business is booming. > I shut it down. It was getting out of hand.
      - k: You could have people round more. > Steady.
      # echo
      ? What's left to take out?
      Nothing. I sat in the empty room and said "Hello." It said "Hello." I said, "Who's that?"
      - j: Who was it? > It said, "Who's that?" We went on like that till tea.
      - s: Put something back. > I put Gus's foam up. On the wall. One piece. It's a picture now.
        - s: That's nearly decoration. > I know. I turn it to face the wall when Gus comes.
      - k: Weren't you lonely? > I had the echo. And then you ask me that, and now I don't know.
    `,
  },
  capslock_carl: {
    likes: 'jk', cool: 's', kind: 'clicky',
    of: {
      numlock_ness: 'NESS IS THE CALMEST PERSON I KNOW. IT\'S LIKE STANDING NEXT TO A LAKE.',
      shift_shirley: 'SHIRLEY THINKS YOU SHOULD HOLD IT DOWN. EVERY TIME. WHO HAS THE STRENGTH?',
      homerow_hana: 'HANA ASKED ME TO SAY IT AGAIN, QUIETER. NOBODY\'S EVER ASKED ME TO SAY IT AGAIN.',
    },
    story: `
      # birds
      ? What do you do at the weekend?
      BIRDWATCHING. I KNOW. I KNOW. I'VE SEEN A LOT OF THEM LEAVING.
      - j: Any that stayed? > A HERON. I THINK IT WAS DEAF. LOVELY BIRD. WE HAD A WHOLE MORNING.
        - k: That sounds special. > It was. I nearly whispered.
      - k: I think that's brilliant. > THANK YOU. MOST PEOPLE LAUGH. SO DO THE GULLS.
      - s: You'll scare them off. > THAT'S WHAT THE SIGN SAID. IT HAD MY NAME ON IT.
      # choir
      ? Have you tried singing?
      I JOINED A CHOIR. THEY PUT ME AT THE BACK. THEN THEY PUT ME IN THE CAR PARK.
      - j: How was the car park? > GREAT SOUND. A MAN ROLLED HIS WINDOW DOWN AND JOINED IN.
      - k: They're lucky to have you. > THEY COULD HEAR ME PERFECTLY. THEY SAID THAT'S THE BALANCE.
        - j: You were the balance. > I'VE GOT IT ON A BADGE.
      - s: Can you sing quietly? > I can do it for four notes. Then it gets out.
      # library
      ? Where do you work these days?
      AT THE LIBRARY. NO, REALLY. THEY NEEDED SOMEBODY TO TELL PEOPLE IT'S CLOSING.
      - j: Best man for the job. > ONE MINUTE TO EIGHT. EVERYBODY LEAVES. EVEN NEXT DOOR.
        - n: What do you do till then? > I sit very still. I've read four hundred books.
      - k: That's the perfect job for you. > IT IS! I WROTE THAT IN THE LETTER. THE WHOLE LETTER.
      - s: That can't be real. > YOU CAN COME AND SEE. YOU'LL HEAR IT FROM THE BUS.
      # quiet
      ? Do you ever switch it off?
      I did it for a whole day. My niece was asleep on me. Four hours. I didn't say a thing.
      - k: That's the nicest thing I've heard tonight. > Shh. I'm telling it the way it happened.
      - j: Did she wake up? > SHE DID. SHE SAID, "UNCLE CARL, WHY ARE YOU SO QUIET?" I'VE NEVER BEEN SO PROUD.
        - k: She sounds like you. > SHE'S TWO. YOU SHOULD HEAR HER. YOU WILL HEAR HER.
      - s: So you can do it. > I can. It's just that I'm usually so pleased to see everybody.
    `,
  },
  fkey_faye: {
    likes: 'nj', cool: 's', kind: 'tactile',
    of: {
      sixtypercent: 'Sixty got rid of all twelve. In one go. We\'ve never spoken of it.',
      tilde_tomas: 'Tomas and I sit together. Top left corner, both of us.',
      pcb_priya: 'Priya can put F13 on anything. I sent her flowers.',
    },
    story: `
      # f9
      ? What does F9 do, then?
      I'm not telling. But I'll say this. It isn't what F9 thinks it does.
      - n: Give me a clue. > It's between F8 and F10. You're not ready for more.
        - j: Is it a secret door? > It was, in one program, in 1994. That's the second clue.
      - j: It orders a pizza. > If only. That's F11. You just have to know where to live.
      - s: It doesn't do anything. > That's what it wants people like you to think.
      # campaign
      ? Are you still campaigning?
      I've got badges. "Press F9. Just once." I've given out six. I made two hundred.
      - n: Did anybody press it? > A man in Leeds. He wrote to me. It said, "Something went away and came back."
        - j: He found it! > He found something. We've been writing ever since.
      - j: Can I have a badge? > You can have thirty.
      - s: What's it for, though? > Attention. It's had none since 1987. Look at it.
      # twentyfour
      ? Were there really twenty-four F keys?
      Two whole rows of them. I saw one of those in a museum. I put my hand on the glass.
      - n: What were they all for? > Banks. Airlines. Somebody sat there and pressed F19 and a plane went to Oslo.
        - n: Every time? > I don't know what happened if they missed. I think that's how we got Bergen.
      - j: Did it put its hand on the glass? > I like you. Yes. It did.
      - s: Twelve's plenty. > You'd have said that about months.
      # pressed
      ? Did you ever hear from the man in Leeds?
      He's here most months. He does F1 to F6. I do F7 to F12. It's like having a dance partner.
      - k: That's a happy ending. > We don't call it an ending. There are twelve more.
      - j: Who gets the Esc? > We take turns. We've got a rota. It's laminated.
        - n: What happens on F9? > We press that one together.
      - n: Does he know what F9 does? > He's got a theory. It's wrong. It's so sweet that I haven't said.
    `,
  },
  homerow_hana: {
    likes: 'sn', cool: 'j', kind: 'linear',
    of: {
      clackmaster9k: 'I raced Clack once. I finished first. Clack finished loudest.',
      ortho_otto: 'Otto moved my chair so it lined up with the table. I was in it.',
      wristrest_wren: 'Wren looked at my hands and said nothing. From Wren that\'s a medal.',
    },
    story: `
      # race
      ? Do you race people?
      I used to. Typing contests. You sit in a row, somebody says go, and it rains for a minute.
      - s: Did you win? > A few. I lost one to a man who typed with his eyes closed and humming.
        - n: What was he humming? > The same line, over and over. I still type to it. Listen.
      - n: What do you have to type? > Something about a ferry. It's always a ferry. I know a lot about ferries.
      - j: Your fingers must be tired. > People say that. Then they look at my fingers. I'd like them to stop.
      # class
      ? What do you do with all that speed?
      I teach. Wednesdays. Eight pensioners and a boy who's meant to be at football.
      - n: Who's the fastest? > Doreen. She was a telegram girl. She does ninety and complains about it.
        - s: I'd like to race Doreen. > You wouldn't. She talks to you while she does it.
      - s: Does anybody still need that? > Doreen needs it. The boy needs somewhere that isn't football.
      - k: They're lucky to have you. > We have biscuits. I think it's mostly the biscuits.
      # looked
      ? Have you ever looked down?
      Last month. I spilled my tea. I looked, and there were all these letters. In that order!
      - n: What did you think? > I thought, who lives like this? A next to S? They've got nothing in common.
      - s: You knew where they were. > My hands did. I'd never been told.
        - n: Did it slow you down? > For a week I typed like a tourist.
      - j: Was it love at first sight? > It was tea on a Tuesday.
      # doreen
      ? How's the typing class?
      We went to a contest. All nine of us. In a minibus. Doreen drove.
      - n: How did it go? > The boy came fourth. He'd stopped looking down. I hadn't noticed when.
        - k: You taught him that. > I put a tea towel over his hands in October. That's all I did.
      - s: And Doreen? > First. She thanked nobody. Then she asked who'd park the bus.
      - k: I wish I'd seen it. > There's a photo. Nobody's looking at the camera. Nobody's looking down, either.
    `,
  },
  gasket_gus: {
    likes: 'nk', cool: 's', kind: 'tactile',
    of: {
      barebones_bo: 'I put one tiny gasket in Bo\'s doorframe. It\'s been a year. He hasn\'t said a word.',
      stab_rattle_ray: 'Ray hears it. I cushion it. We could have been doctors.',
      plateless_petra: 'Petra gets her bounce without gaskets. I don\'t know what to do with that information.',
    },
    story: `
      # door
      ? What else have you put gaskets on?
      The front door. The bread bin. The lid of the piano. I don't play the piano. It just closes.
      - n: How does the bread bin sound? > Like somebody being discreet about toast.
        - n: And the front door? > "Mff." The postman does it twice.
      - k: Your house must be lovely. > You can't slam anything. We've had to learn to talk.
      - s: That's too many gaskets. > You sound like my door used to.
      # poron
      ? All right. Tell me about poron.
      Nobody's ever asked. Hang on. I've got a speech. I've had it for six years. I've left it at home.
      - k: Do the short version. > It's foam that remembers. You press it and it comes back. Every time.
        - k: That's rather moving. > That's how the speech ends! You've ruined it. I don't mind.
      - n: What's it made of? > Mostly air. The rest is trying its best.
      - s: So it's foam. > It's foam the way a violin's a box.
      # bed
      ? Is there anything you wouldn't put a gasket on?
      I did the bed. All four legs. It was fine until I turned over. Then it was fine for a long time.
      - n: How long? > I turned over at two. I came to rest around breakfast.
        - k: Did you sleep? > I dreamt I was a yacht. It was the best night of my life.
      - s: Take them off. > I took off two. Now it only goes round in a circle.
      - k: You're an inventor. > My wife's got another word. She says it going past.
      # wedding
      ? Is your wife all right with the gaskets?
      She said, one room. One room in this house has to make a noise. I gave her the kitchen.
      - k: That sounds fair. > She slams the drawers. I sit in the hall and listen. It's lovely, actually.
        - n: Don't you want to fix it? > Every day. That's how she knows I love her.
      - n: What's in the kitchen? > Pans. A gong. She bought the gong after we talked.
      - s: She's right, you know. > She's always right. She lands on it hard and it doesn't move at all.
    `,
  },
  pcb_priya: {
    likes: 'nj', cool: 'k', kind: 'linear',
    of: {
      lube_station_lou: 'Lou left a fingerprint on one of my boards. It works better now. We don\'t know why.',
      fkey_faye: 'I gave Faye an F13. She held it like an egg.',
      budgetkeeb: 'Budget brings me dead ones out of skips. I bring them back. It\'s basically a horror film.',
    },
    story: `
      # cat
      ? Is there really a cat on your circuit board?
      Under the space bar. Four millimetres long. I do one on every board I draw.
      - n: Does it do anything? > It's connected to ground. So it's the only one of us that is.
        - j: What's it called? > Ohm. Say it twice. It's a purr.
      - j: Is it a live wire? > No. But it's got a pulse. Every eight milliseconds.
      - k: That's adorable. > It's a copper pour with ears. Don't make it weird.
      # order
      ? How did the big order go?
      Five hundred boards. All working. And on every single one of them the cat's upside down.
      - n: How did that happen? > I flipped the layer. I checked every trace. I didn't check the cat.
      - j: So it's a bat. > I've changed the file name to bat.
        - n: Did anybody notice? > Not one person. Five hundred bats, and nobody knows. It's killing me.
      - k: Nobody will mind. > I mind. The cat minds.
      # found
      ? Has anybody ever found the cat?
      An email came. No name. Just a photo of the bat, very close up, and a question mark.
      - n: What did you write back? > A question mark. Then they sent a drawing of a fish.
        - j: To feed it. > I had to go and walk round the building.
      - j: You've been discovered. > Six years. It feels like being found in a hide-and-seek you'd forgotten.
      - s: Who was it? > No idea. I've been looking at everybody's hands tonight. For solder.
      # fish
      ? Is there a new animal on the next board?
      There's a fish now. In the corner, a long way from the cat. The trace between them's very long.
      - n: How long? > If you unrolled it, it'd reach that table. It does nothing. It's just hope.
        - k: That's sweet. > It's an antenna. I'll have to put a shield on it. Don't tell anyone it's sweet.
      - j: Will the cat catch it? > Not before revision three.
      - s: Did the person write again? > A photo of the fish. And under it, "Thank you for dinner."
    `,
  },
  lube_station_lou: {
    likes: 'js', cool: 'n', kind: 'linear',
    of: {
      linear_larry: 'Larry did a playground slide with my brush. I want it back. I also want to shake his hand.',
      tactile_tina: 'Tina watches me so I don\'t take the bump off. I\'ve never felt so seen.',
      budgetkeeb: 'Budget asked if I do it cheaper with no lube. That\'s called doing nothing, Budget.',
    },
    story: `
      # record
      ? How many have you done, all told?
      I stopped counting at forty thousand. That was before the good chair.
      - j: Any left to do? > Somebody walks in with a bag of ninety and I hear music.
        - s: You could do something else. > I tried pottery. I kept putting a thin coat on it.
      - s: That can't be good for you. > My thumbs are strong enough to open any jar. That's how I pay the rent.
      - n: How much do you charge? > Depends who's asking. And you're asking a lot.
      # wedding
      ? You did a wedding?
      Two guests of honour, a hundred and four switches, and me in a corner, in a tie.
      - j: Something borrowed, something lubed. > That was the toast! Were you there?
      - s: Why would anybody want that? > So the first thing they typed together was quiet. I thought it was daft too. Then I cried on a stem.
        - k: What did they type? > "Who's paying for all this?" It didn't make a sound.
      - n: Whose wedding was it? > I don't talk about clients. It was very smooth.
      # apprentice
      ? Do you do it all on your own?
      I took on an apprentice. Good hands. Bad radio. They hum, and it gets into the switches.
      - s: That isn't possible. > Batch forty-one's in B flat. I'll play you it.
        - j: Is it a hit? > It's a bit scratchy in the middle. Then it's lovely.
      - j: Fire the radio. > I tried. The radio's got more experience.
      - n: What do you pay them? > In sandwiches. Dry ones. It's important that they're dry.
      # hands
      ? Do you ever take a day off?
      I went to the seaside. I shook hands with a man and he slid off the pier.
      - j: Smooth holiday. > He was fine. He said it was the best handshake he'd ever had.
      - s: Wash your hands, Lou. > With what? It just beads.
        - s: Gloves, then. > I'd never feel it. You've got to feel it. That's the whole job.
      - k: You deserve a rest. > My apprentice said that. I came back and everything was done. I didn't know where to stand.
    `,
  },
  stab_rattle_ray: {
    likes: 'sn', cool: 'j', kind: 'any',
    of: {
      spacebarbara: 'Barbara plays me her space bars down the phone. I tell her which day it is.',
      gasket_gus: 'Gus says if you can\'t fix it, cushion it. I say if you can\'t fix it, listen harder.',
      clackmaster9k: 'I can\'t hear a rattle on Clack\'s. I can\'t hear anything on Clack\'s. I can\'t hear.',
    },
    story: `
      # car
      ? Did you find the rattle in the car?
      I took out the seats, the radio and the glovebox. It was a mint. A single mint.
      - s: Did you eat it? > I drove around with it for a week first. It had earned that.
      - n: How long did it take you? > A weekend. I found eleven other rattles. I fixed those too. They were in other cars.
        - s: Whose? > I'd rather not say. The street's very quiet.
      - j: It was fresh, then. > It was from 2016.
      # house
      ? Is your own house quiet?
      There's one left. It's at ten past four, every night. I've had the floor up.
      - n: What does it sound like? > "Tk." Then nothing. The nothing's the worst bit.
        - s: It's the pipes. > It's not the pipes. The pipes and I have been through all that.
      - s: Get some sleep. > At ten past four?
      - k: That sounds exhausting. > I know every "tk" in that house. That one's not from round here.
      # organ
      ? What's the biggest rattle you've ever fixed?
      A church organ. Two thousand pipes. The vicar said, "It's one of these."
      - n: Which one was it? > None of them. It was the vicar. He'd got keys in his pocket.
        - n: What did you say? > I listened to a whole sermon first. I had to be sure.
      - s: How long were you up there? > Three days. I had my lunch in the B flat.
      - j: You pulled out all the stops. > The vicar said that. He gets one, because of the hat.
      # silence
      ? Did you ever find that "tk"?
      It stopped. Last Thursday. Ten past four, and nothing. I lay there. I missed it.
      - k: It was company. > It was, wasn't it? You don't know that until it's quiet.
        - s: Put a clock in. > I've put a loose screw in a tin. On the shelf. Just the one.
      - n: Do you know what it was? > The neighbour's space bar. She works nights. She's fixed it. I'd told her how.
      - s: So now you can sleep. > I can. I wake at quarter past, though, to check.
    `,
  },
  tilde_tomas: {
    likes: 'nk', cool: 's', kind: 'tactile',
    of: {
      fkey_faye: 'Faye\'s got a whole row. I\'ve got one key. We don\'t compare. She compares.',
      hhkb_henrik: 'Henrik keeps his in the top right. The top right! I had to have a glass of water.',
      ortho_otto: 'Otto put my key in a grid. It looked so happy.',
    },
    story: `
      # letter
      ? What's in the newsletter?
      "Roughly Speaking." It comes out about monthly. That's the joke. That's also the postage.
      - n: Who writes it? > I do. And a woman in Porto who sends one drawing of a wave. It's the same wave.
        - k: I'd like to read it. > You can't just say that. I'll have to print seven.
      - k: I bet it's good. > The crossword's very easy. It's one clue.
      - s: For five people? > Six, if you count my mother. She says she reads it.
      # dinner
      ? Do the five of you ever meet?
      Once a year. We have dinner. It's at about eight. Nobody knows which one of us booked it.
      - n: What do you talk about? > Accents, mostly. And who gets the corner seat.
        - n: Who gets it? > Nobody. We leave it empty. For Esc. It's a grudge, but a polite one.
      - k: That sounds like a good evening. > We were asked to leave by about ten. By then we were about ready.
      - s: That's a bit sad. > It's approximately sad. The pudding's wonderful.
      # sixth
      ? Is the club getting any bigger?
      Somebody wrote in. A sixth member! They'd pressed it by mistake and liked it.
      - k: That's great news! > I've sent a welcome pack. It's a pencil. The pencil's a bit wavy.
        - n: Is that on purpose? > The heating was on. But they weren't to know.
      - n: Who is it? > They signed it "~". So it's all of us.
      - s: One new member in a year. > That's twenty per cent. Name another club growing like that.
      # corner
      ? If you could change one thing, what would it be?
      I used to say, give me the corner. Then I sat in it, at the dinner. It's draughty.
      - k: So you're happy where you are. > Just under. It's got a view of everything, and nobody asks you to escape.
        - n: And the newsletter? > This month's cover says "Fine Here". Porto's sent a new wave. It's smaller.
      - n: Who let you sit there? > We voted. It was about four to two.
      - s: You could move it. In software. > You could move your nose. You've got used to where it is.
    `,
  },
  numpad_nadia: {
    likes: 'sn', cool: 'j', kind: 'linear',
    of: {
      onemorecap: 'I know what One More has spent. I\'ve never said it out loud. I wrote it down and turned the paper over.',
      numlock_ness: 'Ness is the only one who\'s ever asked how my number pad is. Not me. The pad.',
      sixtypercent: 'Sixty borrowed a calculator from me. I didn\'t say a word. I did smile.',
    },
    story: `
      # books
      ? Do you do the accounts for these evenings?
      Somebody has to. In: door money, raffle, cake. Out: hall, tape, tape, tape.
      - n: Why so much tape? > Nobody knows. I've asked. They look at the floor. The floor's covered in tape.
      - s: Does it add up? > It's four pounds out. It's been four pounds out since June.
        - n: Which way? > We've got four pounds too much. That's worse. Who does that?
      - k: Thank you for doing that. > You're the first to say so. I'll put it down under "other".
      # four
      ? Did you find the four pounds?
      No. I've started a spreadsheet for it. It's got its own tab. The tab's red.
      - n: Who are the suspects? > Everybody who's ever bought cake. So I've had to eat a lot of cake.
        - s: Any leads? > The lemon one's always short a slice, and the tin's never short a pound.
      - s: It's only four pounds. > It's not the four pounds. It's that it's happy with itself.
      - j: It doesn't count. > Don't say that to somebody holding a number pad.
      # tin
      ? Is the money still wrong?
      It's eight now. So I sat behind the tin. All evening. With a torch and a sandwich.
      - n: Who was it? > An old man. He took one slice of lemon. He put in five. He winked at the tin.
        - n: Did you talk to him? > I couldn't. I'd have had to put it in the book.
      - s: So it's just a tip. > There isn't a column for tips. I've never needed one.
      - k: That's a lovely thing to find. > It's a very untidy thing to find. I was up all night. Smiling.
      # column
      ? How are the books looking?
      They balance. I've made a new column. It's called "lemon". Nobody's asked.
      - k: That's perfect. > I've started putting a pound in it myself. On the bad months.
      - n: Does the old man still come? > Every time. I cut his slice a bit bigger. That's four per cent. I've entered it.
        - s: You've gone soft, Nadia. > To two decimal places.
      - s: Is that allowed? > I'm the accounts. I looked it up. I'm allowed.
    `,
  },
  backlit_bea: {
    likes: 'kj', cool: 's', kind: 'linear',
    of: {
      barebones_bo: 'I put one little light in Bo\'s hall. He\'s left it on. He thinks I don\'t know.',
      capslock_carl: 'Carl\'s got the best light on any keyboard. It\'s tiny and it means so much to him.',
      onemorecap: 'I tell One More to get the purple one, so that it\'s at least a nice one more.',
    },
    story: `
      # purple
      ? Why purple?
      I couldn't sleep as a kid. The shop sign over the road was purple. It buzzed. I slept.
      - k: That's really lovely. > The shop's gone. So I'm the sign now.
        - k: Somebody's sleeping because of you. > Don't. My mascara's waterproof, but not that waterproof.
      - j: What did the shop sell? > Mattresses. I only worked that out last year.
      - s: Purple keeps people awake, you know. > It's kept me awake for the right things.
      # bus
      ? Do people on the bus really wave?
      The night bus. The number nine. The driver flashes the lights. I flash the desk.
      - j: That's a relationship. > We've been together for two years. We've never met. He's very punctual.
        - n: Would you want to? > I'd have to get on the bus. Then who'd be at the window?
      - k: That's so nice. > On Sundays there's no bus. I leave it on anyway.
      - s: They can see into your flat. > They can see it's purple. That's all there is to know.
      # cut
      ? What do you do in a power cut?
      We had one. The whole street. I've never seen my room. It's beige. I'm still getting over it.
      - j: Was it always beige? > All along. Behind my back.
      - k: Were you all right? > I put my phone in a purple sock. Then somebody knocked.
        - n: Who was it? > Next door. With a candle. She said, "The bus went past slowly. He looked worried."
      - s: You could paint it. > I bought the paint. It's called "Mauve On". I bought it for the name.
      # nine
      ? How's the number nine?
      I got on. It was his last night before he retired. He looked at my jumper and said, "Oh. It's you."
      - k: I'm not crying, you are. > We're both purple. Nobody can tell.
      - n: What did you say? > "One to the end, please." He wouldn't let me pay.
        - j: And who was at the window? > Next door. I'd shown her how. When we went past, it flashed.
      - s: Who drives it now? > Somebody new. I gave it a week. Tuesday, half eleven. Flash flash.
    `,
  },
  hhkb_henrik: {
    likes: 'sk', cool: 'j', kind: 'tactile',
    of: {
      sixtypercent: 'Sixty has the right idea, and too many reasons for it.',
      keywell_kofi: 'Kofi and I sat together on the plane. We didn\'t speak. It was a very good flight.',
      ortho_otto: 'Otto showed me a grid. I looked at it for some time. Then I went home.',
    },
    story: `
      # one
      ? Twenty years with one keyboard?
      I washed it once. In 2011. I sat beside it until it was dry. We don't mention it.
      - s: Do you never want another? > I wanted one in 2014. I went for a walk. It passed.
        - k: Where did you walk? > To the sea. It's nine hours. It was a strong feeling.
      - k: That's a kind of love. > It's a kind of not shopping.
      - j: You must be in a committed relationship. > My wife has also said this.
      # key
      ? Has anything on it ever broken?
      The Escape key, last winter. I had a spare. I'd bought it on the same day, twenty years ago.
      - s: You planned that. > I hoped not to need it. It's a different thing.
      - k: How was it, putting it on? > It's very bright. The others are being polite about it.
        - k: They'll get used to it. > In twenty years. I've bought another.
      - n: What did you do with the old one? > It's in my pocket. You may look. Yes. That's enough.
    `,
  },
  shift_shirley: {
    likes: 'jk', cool: 's', kind: 'tactile',
    of: {
      capslock_carl: 'Carl and I had it out about capitals. I said hold it. He said, WHY?',
      homerow_hana: 'Hana uses both Shifts. Both! I asked for a photo with her.',
      hhkb_henrik: 'Henrik nodded at me in the lift. I\'ve told everybody.',
    },
    story: `
      # left
      ? What does it say if I use left Shift?
      Left's a romantic. Right's a planner. Both means you've got nobody to talk to. Sorry, love.
      - j: What about Caps Lock? > That's a cry for help. I've got a leaflet.
      - k: That's spot on. > It's a gift. I do christenings. "She'll be a lefty, that one."
        - j: And are you ever wrong? > Once. He used his nose. There wasn't a category.
      - s: That's nonsense. > That's exactly what a right Shift would say.
      # travel
      ? How far did you come for this?
      Two trains, a coach and a man called Derek. I've been up since there was a different moon.
      - j: Who's Derek? > He had a van and a flask. I've got his number. I haven't got his surname.
        - k: You should ring him. > I'll hold it down for a bit first. That's what Shift's for.
      - k: I'm glad you made it. > So am I. I've got to be back by Monday. I'm a school crossing.
      - s: That's a long way for keycaps. > It's a long way for anything. You may as well pick something daft.
    `,
  },
  plateless_petra: {
    likes: 'nj', cool: 'k', kind: 'linear',
    of: {
      barebones_bo: 'Bo asked me what\'s left when you take everything out. I said, "The bill."',
      gasket_gus: 'Gus wants to know where my bounce comes from. I told him, childhood.',
      pcb_priya: 'Priya says a circuit board isn\'t a trampoline. She hasn\'t seen mine.',
    },
    story: `
      # plate
      ? What do you do with all the plates?
      I hang them up. Brass, steel, one carbon. When the wind's right it's a sort of tune.
      - n: What tune? > The start of something. It's never got to the chorus.
        - j: It needs a bigger wind. > I live by the sea. We've got the wind. We lack the talent.
      - j: So you do have plates. > On the wall. Not on the table. I've got principles.
      - k: That sounds beautiful. > It sounds like cutlery falling down stairs. Let's be honest.
      # ferry
      ? How was the ferry?
      It flexed. I stood in the middle of the deck and bounced a bit. An officer came. He bounced too.
      - n: How much did it flex? > About a hand. He said that's normal. He didn't look normal.
      - j: Was it gasket mounted? > It was rust mounted. Lovely sound, though. Deep.
        - n: Would you go back? > I have to. It's an island.
      - s: You're not meant to do that. > On boats or on keyboards? I get told it about both.
    `,
  },
  keywell_kofi: {
    likes: 'sn', cool: 'j', kind: 'tactile',
    of: {
      wristrest_wren: 'Wren cried when I sat down. I hadn\'t even touched a key.',
      ortho_otto: 'Otto keeps asking if the bowl could be square. I keep saying it could be a box, Otto.',
      hhkb_henrik: 'Henrik and I don\'t agree on anything about keyboards. We go fishing.',
    },
    story: `
      # bowl
      ? What's it like, typing in a bowl?
      Your fingers fall and there's a key there. Like stairs in your own house, in the dark.
      - n: How long did it take to learn? > Two weeks. I couldn't write my own name. I signed for a parcel as "Kpgo".
        - s: That's not worth it. > Kpgo thought the same. Then his wrists stopped hurting.
      - s: It looks odd. > So does a spoon, if you've only ever seen forks.
      - j: Do you add milk? > Every table. Every single table tonight.
      # halves
      ? Where do you keep the two halves?
      One each side of the desk. My daughter does her homework in the gap. We've never moved it.
      - k: That's a good use for a gap. > She's twelve. She's done fractions, volcanoes and France in there.
        - n: Does she type? > She asked for one with "a hole in it, like yours". I had to pretend to look for something.
      - n: How wide's the gap? > It was four inches. It's one child now.
      - s: You could put a mouse there. > That's what it's for. I've seen it. I use the arrow keys.
    `,
  },
};
