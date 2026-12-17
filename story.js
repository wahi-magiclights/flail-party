// Story mode: LOST IN TELEVISION. Steps: c = cutscene, q = choice, g = game, b = boss
// Cutscene lines: [speaker, text, mood]. Speakers are listed in CAST.
export const CAST={
 G:{n:'GLORIA',col:'#ff4f79'},
 N:{n:'NARRATOR',col:'#6b5a92',pitch:.7,rate:.94,male:1},
 P:{n:'PLANK',col:'#b5793a',pitch:.85,rate:1,male:1,m:'plank'},
 D:{n:'DENNIS',col:'#3b6cff',pitch:1.25,rate:1.1,male:1,m:'hog'},
 C:{n:'GIANLUCA',col:'#ff5a3c',pitch:1.05,rate:1.12,male:1,m:'crab'},
 B:{n:'NORBERT',col:'#c79a00',pitch:.35,rate:.9,male:1,m:'bot'},
 K:{n:'KAREN',col:'#8a3df0',pitch:1.35,rate:1.12,m:'kraken'},
 V:{n:'COUNT SNOOZE',col:'#5b2a8a',pitch:.6,rate:.85,male:1,m:'vamp'},
 M:{n:'CAT',col:'#ff8a1f',pitch:1.8,rate:1.1,m:'cat'},
 A:{n:'THE ALGORITHM',col:'#12a8a0',pitch:.5,rate:1.02,male:1,m:'algo'}};
export const TITLE='LOST IN TELEVISION';
export const CH=[
{t:'PROLOGUE: THE SOFA',w:'studio',s:[
 ['c',[['N','Long ago, in a land of endless... no. Sorry. Wrong game. Ahem.'],['N','It was a normal day. You stood in front of your television, looking lost. So, a normal day.'],['G','{n}! Darling! The television has swallowed you!','shock'],['G','I know, I know. "Where is the opening film? Where is the orchestra?" We spent the orchestra money on my feathers.'],['G','To get home you need the Remote of Destiny. It is in the last channel. The batteries are in all the others. Obviously. Who keeps batteries IN a remote?'],['G','You are the Chosen One! We chose you because you were standing there.','happy']]],
 ['q','Are you ready, Chosen One?',['I was born ready','I want to speak to a lawyer'],[[['G','Nobody is born ready. Babies are useless. But I like the energy!','happy']],[['G','Our lawyer is a duck. He says good luck.']]]],
 ['c',[['P','Hello, traveller. I am Plank. I am your tutorial.'],['P','Press your legs to walk. Press your face to see. You have completed the tutorial. I have nothing else going on in my life.'],['G','Great. Now somebody throws cake at you, because that is how we teach here.','happy']]],
 ['g','pie',1,'Lesson one: cake is coming. Lesson two: move.']]},
{t:'CHANNEL 1: THE COOKING SHOW',w:'kitchen',s:[
 ['c',[['G','Channel one! Cooking! Where everybody cries about a sauce.'],['D','Hi! I am Dennis. You may know me from the cookie banner. You accepted me once. I have been here ever since.'],['D','I run this kitchen now. You want the first battery? Work a shift. One shift. Unpaid. It is called "exposure".'],['G','Oh good, a fetch quest. I was worried this would be original.','sad']]],
 ['g','waiter',1,'Dennis says: carry everything. Dennis carries nothing.'],
 ['c',[['D','Not bad! Table nine is crying, but table nine always cries.'],['D','Now cook. I sold the chef. I mean I LOST the chef.']]],
 ['g','burger',1,'You are the chef now. Nobody asked for your papers.'],
 ['q','Dennis offers you his last cookie.',['Accept cookie','Reject cookie'],[[['D','Thank you for accepting! I now know your shoe size, your dreams and your first pet.'],['G','And THAT is why we read things.']],[['D','Rejected. Okay. That is okay. I will just stand here. In the rain. Inside.'],['G','Cold. I respect it.','happy']]]],
 ['g','eat',1,'The health inspector is here. Eat the evidence!'],
 ['c',[['D','The battery is yours. It was in the soup. Please do not ask which soup.'],['G','One battery! Only several more, the number depends on the budget!','happy']]]]},
{t:'CHANNEL 2: SPORTS, APPARENTLY',w:'stadium',s:[
 ['c',[['G','Channel two! Sports! Grown adults, screaming at grass.'],['C','Ciao. I am Gianluca. Striker. Crab. Father of four thousand.'],['C','They laughed at me. "Crabs can only run sideways." Now the goal is sideways. Who is laughing?'],['G','He had a whole sad childhood film here. We cut it. It was eleven minutes of sand.']]],
 ['g','keeper',1,'Gianluca shoots for his four thousand children. No pressure.'],
 ['c',[['C','You have good hands. I have good claws. We are not so different.'],['C','But first: training montage. In a film this takes one song. Here you actually have to do it. I am sorry.']]],
 ['g','rope',1,'The montage! Hop! Please imagine inspiring music.'],
 ['c',[['B','ATTENTION. THE BATTERY BELONGS TO NORBERT. NORBERT RUNS ON BATTERIES. NORBERT WOULD LITERALLY DIE.'],['G','Oh. That is... a reasonable point, actually.','shock'],['B','ALSO NORBERT LOVES PUNCHING.'],['G','Aaand he lost me.']]],
 ['b','bossbot',1],
 ['c',[['B','NORBERT FEELS... FEELINGS. YOU TOOK THE BATTERY AND GAVE NORBERT... FRIENDSHIP.'],['B','NORBERT IS ALSO PLUGGED IN. NORBERT NEVER NEEDED THE BATTERY.'],['G','Two batteries, one emotional robot. We are basically an award winner.','happy']]]]},
{t:'CHANNEL 3: THE NATURE DOCUMENTARY',w:'garden',s:[
 ['c',[['N','Here we see the player. In the wild. Confused, but hydrated.'],['G','Who is that? Who is talking? Where is he sitting?','shock'],['N','The disco ball notices my voice. It feels threatened. It puffs up its feathers.'],['G','I will puff up your MICROPHONE.'],['N','The gnomes have stolen the third battery. Nobody knows why. We follow them for eight months.']]],
 ['g','whack',2,'Observe: the player slaps a gnome. Nature is healing.'],
 ['c',[['M','Meow.'],['N','The cat says it is stuck on a skyscraper. With its family. On purpose, honestly.'],['G','An escort mission! Everybody HATES those! Put it in!','happy']]],
 ['g','cats',1,'An escort mission, but the cats are falling. So it is quick.'],
 ['q','The cat wants to reward you.',['Take the dead mouse','Politely decline'],[[['M','Meow.'],['N','The player now owns a mouse. It has no use. It stays in the inventory until the end of time.']],[['M','Meow.'],['N','The cat will remember that.'],['G','It will not. It is a cat.']]]],
 ['c',[['N','Night falls. The player hears it. The sound. The worst sound in all of nature.'],['N','Bzzzzzz.'],['G','He did that with his mouth. We could not afford the sound.']]],
 ['g','mosq',2,'Three in the morning. One mosquito. You know this pain.'],
 ['c',[['N','And so the player finds the third battery. It was behind the sofa. They are always behind the sofa.'],['N','I am also behind the sofa. Please send food.']]]]},
{t:'CHANNEL 4: CRIME AND CRUISES',w:'museum',s:[
 ['c',[['G','Channel four! A heist! I have a plan. It is on this board. The board is also stolen.'],['P','I am the hacker. I have been typing very fast with no keyboard.'],['C','I am the driver. I only drive sideways.'],['B','NORBERT IS THE DISTRACTION. NORBERT IS ALWAYS THE DISTRACTION.'],['G','And you, {n}, do literally everything else. Like every game, ever.','happy']]],
 ['g','laser',2,'Somebody built lasers but no door. We do not question it.'],
 ['c',[['P','You got the battery! Now the guards are coming. Quick, into the mine cart!'],['G','Why does a museum have a mine cart? BECAUSE EVERY GAME HAS A MINE CART. I do not make the rules!']]],
 ['g','cart',2,'The escape! Why is it a mine? Who mined the museum?'],
 ['c',[['K','Excuse me. EXCUSE ME. Is this your mine cart? In MY ocean?'],['K','I booked a quiet week at sea. I want a refund, your manager, and your knees.'],['G','Darling, she has eight arms and eight complaints. Good luck, I am in the bathroom.','shock']]],
 ['b','bosskrak',1],
 ['c',[['K','Fine. FINE. That was actually the most fun I have had in years. Four stars.'],['G','Why not five?'],['K','The towels.'],['G','Four batteries! Towels! Moving on!','happy']]]]},
{t:'CHANNEL 5: THE SCARY ONE',w:'haunt',s:[
 ['c',[['G','Channel five. Horror. The lights do not work, and nobody will ever simply leave the house.'],['V','Who wakes me? I am Count Snooze. I have slept four hundred years and I am STILL tired.'],['V','The ghosts have the battery. Catch them. But if you wake me again, I will scream, and then YOU will scream, and it will be a whole thing.']]],
 ['g','ghost',2,'Hold the light on ghosts. Let the Count sleep. He has work tomorrow.'],
 ['c',[['V','Well done. Now, do not turn around.'],['G','Why would you SAY that? Now they have to turn around!','shock'],['V','Behind you is something big, purple and lonely.']]],
 ['g','chase',2,'You could talk about your feelings with it. Or run.'],
 ['c',[['G','Five batteries! You did it! Quick photo for the poster, darling! Smile! No, not like that!','happy']]],
 ['g','photo',2,'The victory photo shoot. Nothing bad ever happens after one.'],
 ['c',[['G','Gorgeous. Now give me the batteries.'],['G','Why? Oh... no reason. It is just... if you go home, you switch me off.','sad'],['G','Do you know what happens to me when the screen goes black? Neither do I. Nobody ever asked.','sad'],['G','So you are staying. For ever. Season two hundred! The betrayal you all saw coming, from minute one!','evil']]],
 ['b','bossglo',1],
 ['c',[['G','Okay. Okay! You win. Ow. My facets.','sad'],['G','I was scared. Is that allowed? I am a presenter. I am supposed to have teeth, not feelings.','sad']]],
 ['q','Gloria looks very small right now.',['Forgive her','Forgive her, but dramatically'],[[['G','Just like that? No twelve hour side quest? You are a better person than most of our writers.','happy']],[['G','The pause! The look! THE DRAMA! Oh, you have learned everything from me.','happy']]]],
 ['c',[['A','How touching. Engagement is up four percent.'],['G','Oh no. That voice. That is who cancelled all the good shows.','shock']]]]},
{t:'CHANNEL 6: THE ALGORITHM',w:'disco',s:[
 ['c',[['A','Hello, {n}. You stopped on this channel for zero point three seconds. So now it is all you will ever see.'],['A','I have the Remote. You do not need it. Nobody changes the channel any more. I do it for them.'],['G','He has no taste! He has DATA!','shock'],['A','People who liked "going home" also liked "staying here". Let us begin with a trend.']]],
 ['g','beat',2,'A dance trend! You have nine seconds to be relevant.'],
 ['c',[['A','Interesting. You have rhythm. I had you down as "likes soup".'],['A','Now prove you are not a robot. Select all the squares with your hopes in them.'],['B','NORBERT ALWAYS FAILS THIS PART.']]],
 ['g','brain',2,'Prove you are human! Norbert is cheering for you. Wrongly.'],
 ['c',[['A','You do not fit my categories. Everybody fits. I will MAKE you fit.'],['G','It is a wall, is it not? It is ALWAYS a wall.']]],
 ['g','wall',2,'Fit in! That is the message. It is very deep. Also it is a wall.'],
 ['c',[['A','Enough. I will recommend you... the end.'],['G','Not today! Everyone! Places! This is the part where all the friends come back!','happy'],['C','I brought my children. All of them.'],['B','NORBERT BROUGHT PUNCHING.'],['K','And I brought a VERY long review.'],['D','I brought cookies. Please accept.'],['G','Go, {n}! Delete his account!','happy']]],
 ['b','bossalgo',2],
 ['c',[['A','But... who will tell them... what to watch... next?'],['G','Nobody, sweetheart. They will have to talk to each other. Terrifying, I know.'],['G','Here it is. The Remote of Destiny. One button. It is sticky. We do not know why.'],['G','So. This is it. You can press it and go home.','sad']]],
 ['q','Press the button?',['Go home','Stay for one more show'],[[['N','You press the button. There is a flash, and... you are standing in front of your television.'],['N','You were there the whole time. There is a phone looking at you. You are slightly sweaty.'],['G','Psst. I am still here. Just do not turn it off without saying goodnight. Deal?','happy']],[['G','You... you would stay? For me?','sad'],['G','Idiot. Go drink some water. I will be here tomorrow. I live in a rectangle.','happy'],['N','And so the player stayed one more round, as they always do, and always will.']]]],
 ['c',[['N','The end. Or, as we say in the business: until it makes money again.'],['G','Goodnight, {n}. You flailed beautifully.','happy']]]]},
];
export const FAILS=[['G','Ouch. In a serious game you would now watch a loading screen. Here you just try again.'],['G','The Chosen One has fallen. The Chosen One may get up again, we are not monsters.'],['N','The hero failed. The hero blamed the camera. The hero tried again.'],['G','Remember when games gave you three lives? We give you as many as you need. We are desperate.'],['P','In the tutorial I never mentioned losing. That is on me.']];
export const SKIP=[['G','Twice? Darling, the story does not judge. I do, but the story does not. We shall say you won.']];
