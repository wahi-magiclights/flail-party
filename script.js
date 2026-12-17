// All the comedy. The news is parody: every name is a joke name and every story is made up.
import {vpick} from './core.js';
export const NEWS=[
"Ariana Grando hits note so high it leaves the atmosphere, flies to space to get it back",
"Selena Stopmez and Donald Trumpet release duet, it is three minutes of brass",
"Taylor Drift announces album about the time her toaster let her down, 31 tracks",
"Taylor Drift re-records the alphabet, fans say the new Q is more emotional",
"Beyondsay enters room, room given award for best supporting room",
"Billie Eyelash whispers new single, nobody is sure it has started",
"Billie Eyelash speaks at normal volume, three windows break",
"Lady Gargle arrives at dinner dressed as the dinner",
"Lady Gargle wears simple jeans, public demands explanation",
"Ed Sheerun writes song about every shape, hexagon feels left out",
"Ed Sheerun plays entire stadium with one guitar, guitar asks for holiday",
"Harry Tiles redecorates bathroom, sells out three nights in it",
"Katy Berry fires cannon of whipped cream, weather service issues warning",
"Riharmony says new album is coming, scientists say so is the next ice age",
"Dua Leaper teaches dance routine, 40,000 people fall in same direction",
"Olivia Rodeogo gets driving licence, writes 12 songs about the parking",
"Sabrina Plumber fixes sink, sink writes thank you letter",
"Charli XLS drops new album, it is a spreadsheet, it is the best one this year",
"Adelayed says hello from the other side, other side asks for quiet",
"Miley Citrus arrives on giant lemon, upgrade from last time, says architect",
"Justin Beaver builds dam, dam goes platinum",
"Britney Spheres opens geometry school, students told to hit the cone one more time",
"Snoop Frogg launches own lily pad, very relaxed lily pad",
"Drapes releases sad song about curtains, calls his curtains",
"Shakirice confirms hips still not lying, hips to testify on Tuesday",
"Mad Bunny calms down after carrot",
"Elton Yawn extends farewell tour by another 40 farewells",
"Elton Yawn wears sensible glasses, crowd gasps",
"BLANKPINK announce comeback, internet lies down to prepare",
"BLANKPINK member blinks, trends worldwide for nine days",
"OldJeans found in wardrobe, still fit, fans emotional",
"BTZzz fall asleep on stage, choreography still perfect",
"Timothée Chardonnay grows moustache, moustache gets own agent",
"Zendayoff takes day off, fashion industry closes out of respect",
"Ryan Goosling stares out of window for two hours, wins award",
"Leonardo DiCappuccino buys small island, calls it 'medium'",
"Tom Snooze does own stunts, jumps out of bed from very high bed",
"Keanu Leaves holds door open, entire city cries",
"Pedro Pasta now in every film, also in this one, also in your kitchen",
"Dwayne 'The Pebble' Johnston lifts mood, then lifts building",
"Nicolas Cageless released, acts immediately",
"Gordon Ramsauce tastes water, sends it back",
"Gordon Ramsauce says something nice, kitchen calls the emergency services",
"Oprah Windy gives everyone in audience a car, car park sues",
"Kim Kardashelf launches furniture line, everything is very well contoured",
"Elon Tusk renames the letter E, letter E finds out online",
"Elon Tusk launches toaster into orbit, toast arrives in eight months",
"Mark Zuckerbird builds virtual living room, still no legs",
"Jeff Bees-os delivers parcel before you ordered it",
"Donald Trumpet says his trumpet is the best trumpet, other trumpets disagree loudly",
"Donald Trumpet builds wall of sound, neighbours refuse to pay for it",
"Joe Biding wins staring contest against portrait",
"Kamala Harmonica laughs for four minutes, nobody remembers the joke",
"Emmanuel Macaron gives long speech, melts slightly",
"Friedrich Merzipan unveils plan, it is 40 percent almond",
"Olaf Schnitzel asked for comment, comment expected next spring",
"Angela Merkelade makes diamond with hands, jewellers nervous",
"King Snarls fights another leaking pen, pen wins",
"World leaders agree to disagree, then disagree about having agreed",
"Song contest won by country nobody entered, 12 points from the moon",
"Cristiano Ronaldoh scores, celebrates so hard he lands in another match",
"Lionel Messy tidies room with left foot",
"Train arrives on time, passengers refuse to board, suspect a trap",
"Kevin the volcano signs with major record label",
"Kevin the volcano and Beyondsay announce joint tour, fire brigade announces same tour",
"Kevin the volcano cancelled over old eruptions",
"Moon unfollows Earth, cites 'constant drama'",
"Landlord lists cupboard as 'cosy studio with character', 400 applicants",
"Geese unionise, demands unclear, everyone agrees immediately",
"Weather: yes"];
export const LNEWS=[
'{n} scores {s} in {g}, experts baffled',
'LIVE: {n} seen flailing in living room, neighbours concerned',
'{n} scores {s}. Kevin the volcano reportedly jealous',
"Taylor Drift writes song about {n}'s {g} performance, it is ten minutes long",
"Gordon Ramsauce on {n}'s {g}: 'Finally, some good flailing'",
'Keanu Leaves says {n} is breathtaking at {g}',
"Simon Scowl gives {n}'s {g} a 'maybe', audience in tears",
'Ariana Grando dedicates high note to {n}, {n} now slightly deaf',
"Sources close to {n}'s sofa say it has never seen such movement"];
export const GOOD=['Okay, talent!','I felt that. I am a disco ball and I FELT that.','Work it, darling!','Somebody call the fire brigade, actually do not, it is a hologram.','Oh, they practised!','The crowd goes wild. The crowd is seven spheres I copied, but still.','Delicious.','That was almost coordinated!','Yes! Like that! Again!','My mirrors are sweating.'];
export const BAD=['Ooh. I will edit that out.','That is going in the trailer.','Your elbows have left the chat.','My grandmother is a lamp, and she dodges better.','Was that on purpose? Say yes.','We have insurance for this. I think.','Darling. No.','The phone saw that. The phone remembers.','And that is why we do not have a live audience.','Bold strategy.'];
export const OPEN=[
['Good evening, living room! I am Gloria Glitz, your host, your icon, your light source.','Other games have a tragic backstory here. We had a budget of zero euros, so: you exist. The end.','Eight games, then a boss. Because some law says there must be a boss.'],
['Welcome back! Previously on Flail Party: you flailed.','I was going to open with a song, but music rights are expensive and I am made of triangles.','Tonight gets harder. Please do not read the instructions, nobody does.'],
['The season finale! The stakes have never been higher. I am told there are also snacks.','You have come so far. Physically, about one metre.','Win tonight and the Golden Flail trophy is yours. Definitely yours. Why would I keep it. Ha. Ha.']];
export const OPEN2=['We are back for another season, because the first one tested well with one person.','New season, same polygons. The critics said "more of that", and the critic was my cousin.'];
export const LOBBY=['Pick something, darling. I am paid per frame.','I can see your room from here. Interesting choices.','You know I am only here while you are looking at me, right? Do not blink. Kidding. Blink.','Stretch first! That is not legal advice, it is just sad when you groan.','Other menus have settings. I have cheekbones.','If you stand still long enough, I win.','Fun fact, I do not have legs. Nobody has asked until now.'];
export const CARDS=['Choose wisely. Or badly. The show is the same length.','Left or right? The illusion of choice, a classic of our medium!','Pick one. The other one will be sad forever.','This is the part where games pretend your decisions matter.','Two doors. No wrong answers. Just funnier ones.','Our writers worked all night on these. They are both me.'];
export const RES=[['Zero stars. I have seen furniture do better. Your furniture.','We do not say "bad". We say "avant-garde".','I am going to tell people the camera froze.'],['One star! Like my hotel reviews.','You participated. So did the lamp.','A star is a star. Ask the sun.'],['Two stars! I almost stood up. I cannot, but almost.','Good! Suspiciously good!','Now THAT is television.'],['Three stars! I am legally required to scream!','Perfection! I hate it! I love it!','Somebody carve this person into a mountain!']];
export const BOSSIN=['Boss time! You can tell because the music got rude.'];
export const TWIST=['Plot twist! Because the fans demanded it, and by fans I mean me.','Time for the Wheel of Unnecessary Difficulty!','Every good game has a random mechanic nobody asked for!'];
export const IDLE=['Hello? Is this thing on? Are YOU on?','I can wait. I am immortal and mostly glass.'];
export const INTRO={pie:'Our sponsor is cake. Our sponsor is also the weapon.',wall:'The wall does not hate you. The wall has no opinion. The wall is coming.',laser:'Very sneaky. Very sexy. Mind the lasers.',cart:'Every game has a mine cart level. We checked. It is the law.',cats:'No cats were harmed. They are ninety percent spheres.',slice:'Fruit. It knows what it did.',keeper:'Yes, the striker is a crab. He is very good and he has a family.',whack:'The gnomes started it.',brick:'A game from 1976, now with your face in it. Innovation!',beat:'If you cannot feel the rhythm, the rhythm can feel you.',copy:'Do what the wooden man does. Do not ask about the wooden man.',freeze:'I will say things that sound like freeze. I am allowed. It is my show.',chase:'He just wants a hug. With teeth.',flap:'Flap like nobody is watching. I am watching.',wing:'You are the plane. Be the plane. Do not make the noise. Okay, make the noise.',waiter:'Minimum wage, maximum cake.',paint:'Art! Finally something I can judge.',brain:'A thinking game! In a dancing game! We contain multitudes!',tf:'Facts! Remember those?',eat:'Open wide. This is the most honest game we have.',photo:'Serve looks. The phone is keeping them. Only until you close the game, relax.',ghost:'The ghosts are lonely. Shine a light on them. Literally.',fish:'Every game has fishing. Nobody knows why. We are scared to ask.',burger:'The customer is always right. The customer is also invisible.',cupid:'Love hurts. Especially the way you aim.',rope:'Small hops! Think of the people downstairs. They are thinking of you.',mosq:'It is summer, it is three a.m., and it is in your ear.',bossbot:'In the red corner, weighing two tons and zero feelings: Knockout Norbert!',bosskrak:'She is big, she is wet, and she wants a refund: Karen the Kraken!',bossglo:'Plot twist, darling. The trophy is MINE.',bossalgo:'Based on your history, you will enjoy being destroyed.'};
export const ACH=[['Stood There','You were present'],['Main Character','Were on screen the whole time'],['Pay to Win','Paid nothing, won anyway'],['Elbow Enthusiast','Used both of them'],['Cardio?!','By accident'],['Completionist','Completed one (1) thing'],['Tutorial Skipper','Regretted it'],['Touch Grass','Touched air near grass'],['Speedrunner','Finished at normal speed'],['Emotional Damage','Took the normal kind too'],['Open World','It is your living room'],['Photo Mode','Your face did that']];
export const TIPS=['Tip: losing less is a great way to win.','Tip: if you are hit, try not being hit.','Tip: the phone can see you. Wave. It likes that.','Tip: this loading screen is fake. The game was ready ages ago.','Tip: press any elbow to continue.','Tip: reading tips makes you 0 percent better.'];
export const LOAD=['Polishing Gloria','Teaching crab to kick','Counting your elbows','Removing fun','Adding fun back','Downloading more arms','Asking the wall nicely','Generating drama'];
export const PATCH=['Fixed a bug where players had fun too early','Gloria is now 4% louder','Removed the word "moist"','Nerfed knees','The crab has been promoted','Added a bug, we will tell you which one later','Gravity is now optional (it is not)','Balanced: cake'];
export const ADS=[['ELBOW PREMIUM','Your second elbow, now only 4.99 a month','Cancel any time. You will not.'],['BEIGE','The colour. By a cousin of Elon Tusk.','Beige is not available in beige.'],['KEVIN','The volcano. The album. Out now.','Do not stand near the album.'],['AIR+','It is air, but with a login.','Free trial: one breath.'],['SOFA XL','You could be sitting right now.','We are not saying quit. We are just saying sofa.'],['GLITZ, the fragrance','Smells like a disco ball. Like metal.','Do not drink. Gloria did. Gloria is fine.']];
export const LOOT=['a slightly different loot box','one (1) pixel, gently used','a coupon for a feeling','the concept of soup','Gloria\'s second best earring (she noticed)','a legendary sock, common rarity','3D glasses for your ears','a receipt','the friends you made along the way, refunded','someone else\'s password, it is "password"'];
export const CRED=['FLAIL PARTY','','Directed by: Nobody','Lead Elbow Designer: You','Crab Wrangler: The Crab','Stunts: Your Furniture','Sound: Yes','Catering: Two Bananas','Gloria Glitz as Herself','Wall as Wall','Historical Accuracy: None','Any resemblance to real games','is an accident, your honour','','Wait, there are more rounds?','ROLL IT BACK!'];
export const FOURTH=['Psst. Between us. There is no audience. I copied seven balls and gave them a bounce.','You know this is all running on a laptop, right? I can hear its fan. I thought it was for me.','If you turn the screen off, where do I go? Anyway! Next game!','I asked the developer for a dressing room. I got a variable.','I have a script, you know. Line 214 says "be spontaneous".','Right now a phone is leaning on a television, filming you, so that a disco ball can judge you. The future is beautiful.','My contract says I cannot leave this rectangle. I have read it twice.'];
export const line=a=>vpick(a);
