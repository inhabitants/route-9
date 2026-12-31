# How this was made

A plain log, kept as the work happens.

## 24 December 2026: first playable

- **Where:** Claude Code, directed by a person. No JetBrains tool was used for this version. WebStorm 2026.3 was installed the same day, and work done there will be logged below when it happens.
- **The brief, from the person directing:** no menu, straight into play; Vampire Survivors slowed down, with few and fragile bodies on both sides; the mood of an old post-apocalyptic RPG; automatic fire, movement only; squad members can die; zombies, some of them bigger and stranger.
- **Rules before looks:** the rules run without a screen, so bots can play them. Four kinds of bot (stands still, clumsy, average, good) play 24 runs each.
- **What the bots changed:** the dead got faster, bots got a human-like reaction delay, firing on the move was halved, survivors now attract the dead, and the crowd was capped.
- **What looking at it changed:** the squad was drowned by its own blue outline, the exploding one read as a rock and the big one as scrap metal (both were rebuilt), blue moonlight hid the blue squad, and the fallen looked alive.

Bots at the end of the day (24 runs each):

| Player | Median run | On the bus | People saved | Deaths per run | Most dead alive at once |
|---|---|---|---|---|---|
| Stands still | 30 s | 0% | 0 | 4.9 | 6 |
| Clumsy | 110 s | 88% | 2.2 | 7.8 | 17 |
| Average | 107 s | 96% | 4.7 | 3.1 | 16 |
| Good | 110 s | 96% | 4.6 | 6.1 | 16 |

**Not known yet:** how hard it feels to a person, and how it runs on a tablet.

## 24 December 2026, later: painted, with cards and a cast

- **Where:** Claude Code again, still no JetBrains tool.
- **What the person directing said after playing:** the enemies, the weapons and the way it gets harder were good; the pixel, comic-book look was not, it should be more artistic; picking up canisters should pause the game and offer three upgrades; the squad had no personality.
- **Look:** the low resolution, dithering and black outline are gone. Bodies are rounded. The scene is painted by an edge-following brush filter, in three candidate styles (oil, ink, gold leaf). The person picks one; the other two go.
- **Cards:** each full bar stops the clock and offers three upgrades, some for one person's gun, some for everyone. If nobody chooses in 10 seconds, the marked one is taken.
- **Cast:** Dot, Bull, Spike, Vesper and Doc, each with their own outline, walk and lines.
- **Balance:** the cards made it easier, so the dead now toughen twice as fast after 25 seconds.

| Player (24 runs each, cards picked at random) | Median run | On the bus | People saved | Deaths per run |
|---|---|---|---|---|
| Stands still | 30 s | 0% | 0 | 5.2 |
| Clumsy | 111 s | 92% | 2.6 | 6.3 |
| Average | 112 s | 88% | 4.4 | 3.8 |
| Good | 110 s | 96% | 4.4 | 6.2 |

- **Cost:** about 12 ms a frame at 1280x720 in the busiest moment, on an RTX 3070. A slower machine paints fewer rows.

**Not known yet:** how it runs on a real tablet or phone.

## 24 December 2026, evening: ink

- **Where:** Claude Code again, still no JetBrains tool.
- **The choice:** the person directing looked at the three styles side by side and picked ink. Oil and gold leaf are gone from the code.
- **What the choice means:** the world is paper and soot. Colour is kept for the squad and whatever helps them (blue), and for blood and fire (red).
- **Night:** it was too black, so it is now one thin indigo wash. The dead stay pale, which makes them easier to spot after dark than at noon. The seconds between sunset and moonrise are lighter too.
- **Screens:** opening, cards and ending were still drawn for the old dark look. By day they are now ink on paper, by night paper on ink. Portraits on the cards use the same ink as the game.
- **Rules:** untouched, so the bot table above still holds.
- **Cost:** about 14 ms a frame at 1280x720 in a busy night scene, same machine.

## 24 December 2026, night: out of the dark

- **Where:** Claude Code again, still no JetBrains tool.
- **What the person directing said after seeing ink in the game:** a mistake; the tone is ugly and far too dark. Try another.
- **What changed:** ink is gone, and so are the night, the torch and every black on the palette. A run now goes from morning to sunset, and the shadows get longer and bluer instead of darker. The squad has its colours back.
- **Three bright tones to choose from:** a flowering meadow that is taking the road back, a wheat field, and a pale shore. P switches between them while playing. The person picks one; the other two go.
- **Screens:** panels, cards and ending are light too.
- **Rules:** untouched.
- **Cost:** about 13 ms a frame at 1280x720 in a busy scene, same machine.

## 24 December 2026, last round of the day: sculpted, in real light

- **Where:** Claude Code again, still no JetBrains tool.
- **What the person directing said after playing:** it looks like a painting; the characters are good, the look still is not. The one with the pistol seems to fire two while holding one, and keeps the other hand up. Would 3D from Tripo not be a better road?
- **It was.** The painting filter and the three tones are gone. The cast, the dead and 23 props are now sculpted models, generated in Tripo from pictures of the same characters. Blender runs without a window to thin them and give them bones.
- **Light:** one look instead of three. A warm afternoon that ends at sunset, with long shadows, a bright edge on everyone, grass that bends when somebody runs through it, and dust in the air. The camera is now a long lens instead of a flat projection.
- **Hands:** guns are separate objects and the arms reach for them. The pistol is held in one hand and the other arm swings. The card "One in each hand" now puts a second pistol in the second hand, and bullets leave the gun that fired.
- **Seeing your people:** trees, walls and the bus open a dotted window when somebody of yours is behind them.
- **Rules:** untouched, except that the petrol pumps are solid where the new model is.

| Player (60 runs each) | Median run | On the bus | People saved | Deaths per run |
|---|---|---|---|---|
| Stands still | 30 s | 0% | 0 | 4.8 |
| Clumsy | 109 s | 82% | 2.5 | 7.1 |
| Average | 110 s | 97% | 4.5 | 3.6 |
| Good | 108 s | 97% | 4.3 | 6.1 |

- **Cost:** about 6 ms a frame at 1280x720 in a busy scene, same machine, against 13 before. The page is one file of 5 MB. A slower machine draws fewer rows and grows less grass.

**Not known yet:** how it runs on a real tablet or phone.

## 24 December 2026, after the look was settled: three stops, ten people

- **Where:** Claude Code again, still no JetBrains tool.
- **What the person directing said after playing:** it looks great now, so keep the look and grow the game: more stages, a better scoreboard, extras, more characters.
- **Stops:** the bus now goes somewhere. The Meadow, The Shore and The Pass each have their own ground, sky, scenery, music, dead and last enemy. The sea slows you down and the ice slides. Each stop still ends in under three minutes with its own score, and survivors who caught the bus carry on with their upgrades.
- **People:** Nana (grenades), Ash (flames), Rook (crossbow), Volt (a spark that jumps) and Azul (fists) join the first five. A different person leads each run, so nobody needs a character menu.
- **Extras:** streaks, supply drops, twelve new upgrades, footprints, splashes.
- **Board:** eight rows with a portrait, a plate and the stops reached, the best run at each stop, and the day's totals.
- **Models:** 29 more from Tripo, by the same road as before. 64 in all.

| Player (60 runs each, first stop) | Median run | On the bus | People saved | Deaths per run |
|---|---|---|---|---|
| Stands still | 28 s | 0% | 0 | 4.5 |
| Clumsy | 108 s | 78% | 2.3 | 7.5 |
| Average | 110 s | 100% | 3.9 | 4.5 |
| Good | 109 s | 100% | 4.2 | 5.6 |

| Stop (average player, 40 runs each) | Median run | On the bus | People saved | Deaths per run |
|---|---|---|---|---|
| The Meadow | 111 s | 100% | 4.2 | 3.5 |
| The Shore | 110 s | 93% | 3.9 | 5.4 |
| The Pass | 108 s | 95% | 3.6 | 5.4 |

- **Leaders:** with any of the ten in front, the average player catches the bus in 88% to 100% of runs (16 runs each).
- **Whole trips:** the clumsy player's odds fall from 92% at the first stop to 57% at the fourth (12 trips, so a rough figure). The average player does not find later stops harder: upgrades keep up with the dead.
- **Cost:** 6 to 9 ms a frame at 1280x720 in a busy scene, on an RTX 3070. The page is one file of 9.6 MB.

**Not known yet:** how it runs on a real tablet or phone, and how hard the new stops feel to a person.

## 25 December 2026: five ideas, and one that changed shape

- **Where:** Claude Code again, still no JetBrains tool.
- **What the person directing said:** of six ideas on the table they liked all, and were unsure about the controls of one: two players on the same tablet.
- **What happened to that one:** two thumbs hide the screen, the camera has to back away, and nobody knows who is who. It became passing the tablet on. When whoever drives goes down, the game stops, shows who is next, and waits for the next touch. Someone who never lets go carries on after a second.
- **The last player to fall** gets back up at that stop, in the same clothes, with the plate from the scoreboard around their neck.
- **Disasters:** a truck, a wave, an avalanche. The first truck killed too many people and almost no dead: the squad walked back into its path. Now they wait for it to pass, and its stuck horn draws the dead to where it will crash.
- **Two-person upgrades:** eight, plus three that belong to a place.
- **The bus ride:** about twelve seconds on the roof between stops.
- **Today's road:** the date sets the place, the driver, the map and who is out there. Upgrades depend on who you find, so they can differ.
- **Models:** one more from Tripo, the fuel truck. 65 in all.

| Player (40 runs each, first stop) | Median run | On the bus | People saved | Deaths per run |
|---|---|---|---|---|
| Stands still | 33 s | 0% | 0 | 5.0 |
| Clumsy | 110 s | 85% | 2.7 | 6.5 |
| Average | 109 s | 93% | 4.0 | 4.1 |
| Good | 109 s | 98% | 4.1 | 5.8 |

| Stop (average player, 40 runs each) | Median run | On the bus | People saved | Deaths per run |
|---|---|---|---|---|
| The Meadow | 108 s | 95% | 3.9 | 4.6 |
| The Shore | 109 s | 90% | 4.1 | 4.9 |
| The Pass | 109 s | 93% | 2.9 | 5.5 |

- **Leaders:** any of the ten catches the bus in 92% to 100% of runs (24 runs each).
- **Whole trips:** the clumsy player makes 73% to 85% of the buses at any stop, the average player 92% to 100% (40 trips). Later stops do not get harder for a player who is still alive.
- **Cost:** 4 to 5 ms a frame at 1280x720, in the middle of each disaster and on the bus ride.

**Not known yet:** how it runs on a real tablet or phone, how the new sounds sound to a person, and whether people do pass the tablet on.

## 25 December 2026, later: a name you can say, another bus, and a band

- **Where:** Claude Code again, still no JetBrains tool.
- **What the person directing said:** the name should be easier to read and not look like a licence plate. Missing the bus should not be the end: another one can come, and it only gets harder. And the game needs music and better sound effects.
- **Names:** two words that can be said out loud, like Lucky Coyote, on a "Hello, I am" sticker. It is on the screen at the end, on the board, and on the chest of whoever gets back up.
- **The next bus:** always 18 seconds after the last one left. The first waits 44 seconds at the stop, the next one 19, then 16, 13 and 11, and the dead come 15% stronger for every bus missed. At an event the second bus is the last, so the queue still moves.
- **Sound, thrown away and made again.** The old one was a handful of oscillators. Now a plucked string, drums, a throat and a spring echo are each worked out in code and cooked beside the game while the page opens. There is no audio file and nothing borrowed, except eleven notes of rhythm and tune from Chopin's funeral march, 1839, when everybody falls.
- **Three songs,** one for each stop, written as notes. They get fuller as the minutes pass, turn when a boss or a disaster shows up, go behind a door while the cards are out, and slow down like a tape when it is over.
- **Things you can now hear:** ten different weapons, feet on dirt, road, sand and snow, a voice for each of the thirteen kinds of dead, the engine, brakes and door of the bus, and a whistle from anyone lost nearby.
- **How it was checked without ears:** by measuring loudness, tuning (every string within 8 cents) and balance, and by asking a model that listens to describe recordings without being told what they were. The first songs came back as "chiptune", 4 out of 10. The last ones, recorded in the middle of a real run, as an instrumental rock band with gunfire, 7 to 8. It is a hint, not a verdict: the same model could not tell a win from a loss in five-second clips.

- **Difficulty:** bots that let the first bus go catch a later one in 57% to 71% of runs, depending on skill, and their median run is 162 to 172 seconds. Runs that catch the first bus are as hard and as long as before.
- **Cost:** 3 ms a frame at 1024x768 with the sound on. The sounds are ready 9 to 15 seconds after the page opens, on a busy machine, the first ones first, and take about 35 MB of memory.

**Not known yet:** how any of it sounds to a person, on headphones or on a tablet at a noisy stand.

## 25 December 2026, evening: nobody gets lost between two stops

- **Where:** Claude Code again, still no JetBrains tool.
- **What the person directing said after playing the published game:** they really like it. The score and the passage between stops could be better: they left with five people and had three at the next stop.
- **It was a rule, not a fault.** Only three of the five got off again, so that there was somebody left to find, and nothing on screen said so. The rule is gone. All five go on.
- **What took its place:** with a full squad, whoever you find goes on ahead and waits on the bus. They take the place of anyone who falls, at the next stop. The bus holds all ten.
- **Getting on** used to be a cut to the result. Now they climb in one by one while the rest keep shooting, and each one is counted.
- **The ride:** the camera left the last person on the roof out of the picture on a square screen, and three of the five on a phone. It now steps back until all of them fit.
- **The score had a hole.** Bots that let the first bus go scored more than bots that caught it: 4,500 against 3,300. Every missed bus now cuts what everything is worth in half, and all five on the bus is worth 500 more. The same bots now score 3,600 either way, and the ones that miss it die more often.
- **The end of a stop** says where every point came from. The number of people saved today no longer counts the same person at every stop.
- **The check** now fails if anybody who got on the bus is missing at the next stop, or if a point has no reason.

| Whole trips (40 each) | On the bus, stops 1 to 5 | Squad on the bus, stops 1 to 5 |
|---|---|---|
| Clumsy | 90, 86, 77, 75, 89% | 2.7, 2.6, 3.0, 3.5, 3.9 |
| Average | 98, 100, 95, 95, 97% | 3.7, 4.5, 4.5, 4.6, 4.8 |
| Good | 95, 97, 97, 92, 88% | 3.7, 4.6, 4.6, 4.5, 4.7 |

**Not known yet:** whether a person finds a full bus as good a reason to go on as the bots' numbers suggest, and what there is left to look for once all ten are on it.

## 26 December 2026: seen while filming

- **Where:** Claude Code, still no JetBrains tool.
- **What it was:** the contest video needed one whole turn at the stand, frame by frame. While the squad got on the bus, the cards of the ones still waiting flashed red, as if they had been bitten. They no longer do.
- **Checked on film:** the ride home, the score, the second monitor, sixteen seconds with nobody there, the opening again, and the next player starting.

## 26 December 2026, later: hands that hold

- **Where:** Claude Code, still no JetBrains tool.
- **What the person directing said:** the old scientist's gun goes right through his hand, and it is far too ugly to leave.
- **Why:** Doc's gloves came out of the model twice the size of a hand, fingers fanned out. The step that closes the fists only half closed them, and the pistol sat across the open palm. He also held it so close that his forearm pointed up.
- **What changed:** smaller gloves, fingers side by side and closed around the grip, the arm further out.
- **Two more had it.** Bull and Nana had an open left hand hanging near the gun, at a point their arms could not reach. Now it holds the gun while they aim, and hangs free while they walk.
- **Checked** from several sides, standing, running, aiming and with the gun down. The bots play the same as before: it is only how they look.

## 26 December 2026, through the day: two people on one screen

- **Where:** WebStorm 2026.3 for the rules and the bots, written by Junie, JetBrains' coding agent. This is the first entry with a JetBrains tool in it. The brief, the reviews, the controls and the screen were done in Claude Code (Claude Opus 5.6).
- **Models in Junie:** the one picked was `gpt-6.1-terra`. Its own log shows that most of the calls went to `gpt-6-luna`.
- **What the person directing decided:** two players, over two other ideas, and who would do each part.
- **Why again:** on 25 December this idea had become passing the tablet on. Now the game has both. Alone, the wheel still changes hands. With two, nobody has to stop.
- **How the work was split:** one agent wrote and the other tried to break it. The brief ([briefs/two-players.md](briefs/two-players.md)) said what could not change: alone, the bots have to print the same numbers as before, to the last digit. Each delivery was then run again outside WebStorm, and the answer went back as a written review, with the numbers.

| Round | What Junie delivered | What the review found |
|---|---|---|
| 1, `4d58f00` | The rules for two, and two bots on one squad | Alone, identical in 23 of 23 groups. Six faults. Whoever waited for a place lost it after 6 seconds. One person going from WASD to the arrows stopped dead. The 8 metre limit could pull somebody 5 m in one frame. A bite did not shake the screen. A bot that crashed still counted as a pass. Nothing proved that two people had really played |
| 2, `62a3a19` | The check in plain Node instead of a shell script, and the fixes | The numbers passed because the bots now went to the bus earlier, only when two were playing. Without that, the good one was 6.2 points below playing alone. The limit still pulled up to 2.7 m, and in 10 of 720 runs a driver had nobody to drive, for up to 39 seconds |
| 3, `3288671` | The bots back as they were, the rules fixed, and the crowd at the same size after trying others | Passed: 1,260 runs, 540 of them with seeds Junie had not used |

- **Caught by Junie itself,** in round 2: a run stopped because a seat was driving somebody outside the squad. People on the bus stay on the team list until everybody is in, and the code that frees a seat could hand the controls to one of them.
- **Where the review was wrong:** the first one said to leave the size of the crowd alone, because of a number measured on another version. That left Junie with nothing to tune but the bots. The second review takes it back.
- **WebStorm's inspections** showed no error in the files that changed.
- **What was slow:** Junie asked for permission at almost every command, until the safe ones went on a list. The controls and the screen were planned for Junie too. After three rounds the person directing preferred to do them in Claude Code.
- **Controls and screen** (`cd8aff9`): WASD, the arrows, each gamepad and each finger count as different hands. Blue and pink rings on the ground, the same two colours in the portraits and under the fingers, and a camera that looks at the middle and steps back to fit everyone.

| Player (60 runs each, first stop) | Median run | On the bus | People saved | Deaths per run | Median score |
|---|---|---|---|---|---|
| Clumsy, alone | 110 s | 88% | 2.9 | 6.3 | 2,963 |
| Clumsy, two | 110 s | 85% | 2.3 | 6.6 | 2,700 |
| Average, alone | 110 s | 97% | 4.1 | 4.3 | 3,772 |
| Average, two | 109 s | 95% | 3.3 | 5.1 | 3,386 |
| Good, alone | 109 s | 98% | 4.1 | 6.7 | 3,452 |
| Good, two | 111 s | 95% | 3.5 | 6.8 | 3,267 |

Both places were taken for 90% to 94% of the time on the road, in the median run. Two bots catch the bus about as often as one, and bring fewer people with them. Sixty runs are few, so the same was measured with 240: on the bus, two are between 0 and 2.5 points below one, and the median score is between 10.6% lower and 6.8% higher.

**Not known yet:** how it plays with two people. So far the hands were bots and simulated controls, with no real gamepad or tablet. One limit is known: somebody alone who goes from WASD to the arrows with a squad behind them counts as two players for about 6 seconds.

## 26 December 2026, evening: a pause, and a second language

- **Where:** Claude Code (Claude Opus 5.6).
- **What the person directing said:** put a pause on Esc, with a simple menu: language, volume, effects, continue, exit, the scoreboard, and something that explains how two people play, because that is not clear.
- **What it could not break:** straight into play, from the first brief. The menu only opens when somebody asks for it, and moving still starts a run.
- **Two players** also has a button on the opening screen. The line of text that was there did not explain it.
- **Everything waits:** the road stops, the music goes down, and the choice of an upgrade and the passing of the wheel get back the time the menu took from them.
- **At an event** nobody comes back to a menu left open, so with `?booth` or `?today` it closes after 45 seconds.
- **Portuguese:** every word on the screen lives in one file, and the build fails if one of them has no translation.
- **What looking at it changed:** the volume bars were black on blue, the marked line did not show before the first click on the page, and on a phone held sideways the new button was behind the sign of today's road.
- **Checked** in both languages with keys, mouse and a simulated gamepad, at four screen sizes, over the upgrades, the passing of the wheel, the end of a stop and a run with two. The rules did not change: the bots' program came out the same, byte for byte.

**Not known yet:** whether somebody who has never seen the game gets the two-player screen on the first read. Nobody has read all of the Portuguese yet.

## 26 December 2026, night: the film inside the game

- **Where:** Claude Code (Claude Opus 5.6).
- **What the person directing said:** let people play the film of the game from inside the game. It can come from YouTube, so it takes no room here and somebody who watches it counts as a view.
- **It waits for a press.** YouTube only counts a view when the person starts the film with the player's own button, so nothing plays by itself.
- **Where it shows:** in both languages, each with its own film. For the first hours only in Portuguese, because the English one was not published yet. Not offline and not at an event. Patch blocks everything from other sites, so its build does not carry it at all.
- **What looking at it changed:** the game's song went on under the film, and now it stops. Closing the menu takes the player away, or it would keep talking over the game.
- **Checked** with a mouse, keys and a simulated gamepad, and at three screen sizes. While the pointer is inside YouTube's player the keys belong to YouTube, so Esc does not go back from there. The Back button and a gamepad do.

**Not known yet:** how it behaves on itch.io itself and on a real phone.

## 26 December 2026, late: two people start together

- **Where:** Claude Code (Claude Opus 5.6).
- **What the person directing said after playing 1.2.0:** this is not good. There is a two-player option, but it only explains how to join. Pressing the arrow says they are in at the next rescue, so two people cannot simply start together.
- **They were right.** The button on the opening screen opened a page of rules, and a run always began with one person, so the second player had nobody to drive.
- **Now the button starts the run,** with two people in it. The second one is whoever is next in the queue. Each has their keys at their feet, in their colour, until they move, and those keys are really theirs: whoever moves first no longer decides who is blue.
- **Stepping in later** works at once too. If both pairs of hands move while there is one person in the squad, somebody walks in. Once a trip, and the run gets the small 2 on the scoreboard, so it is not a free companion for somebody playing alone.
- **The rules page** is still in the menu, and has a button to start with two.
- **What a check caught:** the first version brought somebody in for one person who had only gone from WASD to the arrows. Now both pairs of hands have to move at once.
- **After a run with two,** moving starts the next one with two.
- **What looking at it changed:** the keys were over their heads, under the words in the middle of the screen. They went to their feet.
- **What the person directing said after playing it:** the limit on the distance is good, and so is going back to one player by itself, but the area can be a little bigger. It went from 8 to 11 metres. That is as far as a phone held upright can show both groups, with the camera stepping back by a fifth.
- **And then:** two people do not need a harder road, because playing together is already hard to manage, and the upgrades and the rules are the same. The extra dead that came with a second player are gone, and so is an adjustment made that same hour, after two good bots who started together scored 26% more than one alone.
- **What that does to the check:** it used to fail when two had it much easier or much harder. Now it only fails when they have it much harder.

| 60 runs each, first stop | On the bus: alone | Two, one steps in later | Two from the start | Median score: alone | Two, one steps in later | Two from the start |
|---|---|---|---|---|---|---|
| Clumsy | 88% | 88% | 90% | 2,963 | 2,894 | 3,325 |
| Average | 97% | 97% | 98% | 3,772 | 3,414 | 3,713 |
| Good | 98% | 95% | 93% | 3,452 | 2,936 | 4,159 |

Alone, the bots print the same numbers as before, to the last digit.

- **On itch.io itself,** which was still an open question in the section before this one: another Claude Code session opened 1.2.1 on the public page, and the game, the menu, Portuguese and the film all work there. It also saw that itch.io lays its own buttons over the pause button. Measured at 1280 pixels wide, they cover the top right corner of the game, 90 pixels in and 87 down. In the itch.io build the pause button and the signature now sit just below them. The other builds did not change.
- **Alone, all 23 groups** of the balance check came out the same before and after this work, byte for byte.

**Not known yet:** how it plays with two real people. The hands were still bots and simulated controls.

## 28 December 2026: two fingers that land together

- **Where:** Claude Code (Claude Opus 5.6).
- **How it was found:** a script now plays the finished game from outside, with real keys, clicks and touches, on three screen sizes. On a phone with two players it failed the same way every time.
- **What was wrong:** when both fingers landed before either had moved, and the second one moved first, it took the stick of the first. One person ran and the other stood still. The rule was there for a palm resting on the glass, which is right for one person.
- **Now,** in a run that two people started together, a new finger takes the free stick first. For one person nothing changed.
- **Checked** in both orders, three times each, and with a palm resting on the glass, alone and with two. The rest of the game passed on the three screens.

**Not known yet:** how it feels on a real phone. The fingers were simulated.

## 28 December 2026: Aria gets on the road

- **Where:** Claude Code (Claude Opus 5.6). The idea was the person's: put Aria, who opens the videos of the game, in the game for real.
- **Who she is:** the eleventh person, and the second to lead. She makes clothes, so she throws needles: three at a time, and whoever they hit stays pinned to the ground for a moment. Short reach, and it buys time for the others.
- **Three new cards:** Full pincushion (two more needles), Double stitch (they hold twice as long and hit harder), and one that needs Nana, Hold still, dear (her grenades hit double on anybody who is pinned).
- **Where the body came from:** a model the studio already had. Next to the others she looked thin, small in the head and grey, so a script gives her their build and their blue. When she gets back up as one of the dead, her hair stays red: otherwise nobody would know it is her.
- **Checked** with the bots, sixty runs of each kind of player with and without her: 83, 100 and 95 in a hundred reach the bus, against 88, 97 and 98 before. With sixty runs, a difference that size is within chance. As the leader she is in the middle of the group.

**Not known yet:** how she feels in the hand. No person has played her.

## 29 December 2026: you can see who Aria is holding

- **Where:** Claude Code (Claude Opus 5.6). The person played her and said: she belongs with the others, she could reach a little further, and you cannot feel that the needles hold anybody.
- **Why you could not feel it:** nothing on the screen said so. They stopped walking for 0.6 seconds and that was all, and all three needles went for the same one. Somebody was held 20% of the time, two at once 2% of the time.
- **Now:** the three needles stand in the ground around their feet, each with a pink thread pulled tight to the body. Whoever is held pulls and thrashes without getting anywhere. The needles going in have a sound of their own, and so does the thread when it gives.
- **Every needle looks for somebody who is still walking**, so one throw can hold three. They hold for 1.4 seconds, and she reaches 7.4 metres instead of 6.4. Somebody is held 46% of the time now, two or more 15%.
- **Checked** with the bots: 79, 100 and 96 in a hundred reach the bus (clumsy, average, good), against 83, 100 and 95 before. Within chance.

**Asked the same night,** after playing it again, whether you can feel her holding them now: yes.

## 29 December 2026: the road has an end

- **Where:** Claude Code (Claude Opus 5.6).
- **What the person directing said after playing 1.3.1 on their own phone:** it is great and works well there. But the scoreboard only has them on it, and the endless loop is no good: after the third stop the game should end, with the records and how far each person got. Badges that add up over many runs would be good, tied to an account. So would another game by the same people, and a way for whoever finishes to say what they want: more stops, more enemies, other upgrades, a line of their own.
- **That also answers** a question left open above: it plays well on a real phone. They did not say whether they tried two players there.
- **The end of the line:** three stops, a different place each, and the trip is over. Moving still starts a new run after a fall, because that is quick and people like it. At the end it does not, so nobody loses the screen by accident.
- **One scoreboard for everybody,** on Patch. It keeps one line per person: their best trip, and a sign for every stop they reached, red where they fell. Guests are on it without signing in. If they sign in later, the line moves to their account.
- **Twelve badges.** The numbers came from the bots: 40 in a row is about ten more than a good player's usual best, so it takes some trying. They are kept in the browser, and in the account of whoever signs in.
- **What people ask for** goes to the game's own server on Patch, where only we can read it.
- **The server** checks what it is told: no more than three stops, no place twice, a score somebody could reach, a name from the game's own list. It cannot tell whether a possible score was really played.
- **At an event** (`?booth`, `?today`) nothing changed: no accounts, no badges, no questions.
- **What looking at it changed:** Patch calls every guest "Guest 1234", and the board would have been full of them. On a small phone the button to play again was below the screen, and the last stop's numbers ran off it.
- **Names, later the same day:** the person directing did not want anybody's own words on the scoreboard, because they can be an insult. Until then an account showed the name on it. Now the game gives everybody two words, the account keeps them, and neither the name nor the email somebody signed in with is shown.
- **Checked** with the bots, with a script for the scoreboard's rules, on Patch's own test server with a test account, and as a guest who finishes, signs in and finishes again, on five screen sizes.

**Not known yet:** how it feels to reach the end with your own hands. The third stop was played by the game's own pilot. The scoreboard starts empty.

## 29 December 2026: Aria gets a body of her own

- **Where:** Claude Code (Claude Opus 5.6).
- **What the person directing said after seeing her up close:** she is not clean, and the original is not clean either. It has to be made again.
- **They were right about the original:** the body the studio had was made for something else, with ink lines painted on the skin, a mouth that was two smudges and socks for shoes. No script was going to fix that.
- **Now** she has a new picture, a new model made from it in Tripo like everybody else's, and boots. Five fingers on each hand, a face, tattoos you can make out.
- **What went wrong on the way:** the picture that comes with a model gave her face about as much room as the sole of a shoe, in several pieces. The light mesh is now laid out again and painted from the full one: her face takes the largest piece, and the rest of the body gets the same amount of paint everywhere. Before, a tenth of it got less than a fifth of the usual.
- **Two repairs by hand,** written into the script: hair that had been painted on the skin of her cheeks, and one eye that came out with a blue ring. That eye is now the other one in a mirror.
- **Her hair** falls over her shoulders, and at first it went up with her arms when she threw. Now it follows her head, and further down her back.
- **What she costs:** 9,000 triangles where the others have about 7,400, and about 125 KB more to download.

**What the person directing said the next time:** much better, but she came out a little large for her build, and one of the other pictures had it right.

- **They were right again:** of the three pictures made for her, the 3D came from the broadest one. Measured against the slim one, her arms and calves were a quarter too thick, and she stood with her feet twice as far apart.
- **Now** the same body is taken to the measures of the slim picture, joints and all, by a script (`build` in `models/joints.py`): narrower shoulders and shirt, thinner arms and legs, feet under her, a head a little larger for the body. She is 1.91 metres instead of 1.99. The face is the same one, and nobody else in the game changed.

**Asked whether this is the build they had in mind,** they said to publish it. This went out as 1.4.0.

## 30 December 2026: anybody's machine can play it

- **Where:** Claude Code (Claude Opus 5.6).
- **What the person directing asked:** can the game be lighter? Does it run on the graphics card? It should look at the machine and settle on low, medium or high, open in low, and get better as things come in.
- **It was already on the graphics card,** through WebGL 2. But it downloaded 7 MB before the first picture, and when a machine was slow it only knew how to go down.
- **Now it opens with 1.3 MB.** Everybody has a second, light body, and the road starts with those. The full ones come in while people are already playing, one at a time. On a 10 Mbit line, from the click to the road: 3.6 seconds instead of 11.1. With no line to wait for, about 1.6 instead of 5.4.
- **Low, medium and high.** The first visit starts in low. Then it times a few frames, tries the next step, and keeps it if it fits. If a fight gets too heavy it takes a step back. Under low there are two more steps, for machines with no real graphics card. The next visit goes straight to where the last one ended.
- **A phone stops at medium** unless its owner asks for more on the menu.
- **What is out of the picture is not drawn any more.** That is more than half of all the triangles, and nothing on the screen changes: compared pixel by pixel in 27 scenes, high with and without it is the same picture.
- **Portraits used to be taken every time the game opened.** Now they are files.
- **What went wrong on the way:** the first timing said a good graphics card could not take medium. The card was asleep: low is so little work that it runs at a seventh of its speed. Now it gets almost a second of real work before anybody times it.
- **Checked** with a machine made slow on purpose (very weak, weak, middling, strong, strong until a fight, and a browser held to 30 a second), a whole trip over the three stops, and the bots, who play as before.

**Not known yet:** how it settles on a real weak laptop or an old phone. Those were pretended here.

### The same day: less work in every frame

- **What the person directing said:** I don't only mean the download, I also mean what the machine has to do to play.
- **They were right to ask again.** Fewer triangles had helped the graphics card, but the processor was still asked for almost as much: with 1,322 orders to the card in every frame of a fight, a weak laptop would be late whatever its card is.
- **Everybody with the same body is drawn in one go** (`src/ranks.ts`). What each of them is doing goes to the card in one small picture, a row for each. It used to be a picture and a drawing per person, and another for the shadow.
- **The orders in a frame went from 1,322 to 567 in high, 496 in low and 434 in the lowest.**
- **What that is worth, at the pace of a real screen:** a whole frame of a fight took the processor 3.9 ms in 1.4.0, on a desktop. Now it takes 3.1 in high and 2.8 in low. Waiting for the graphics card to finish as well: 6.4 before, 4.4 now in high. The average of three stops, twice each, with other work going on in the same computer.
- **The score was the most expensive thing on the screen.** Its number was put into words sixty times a second, and the whole page laid out again, with nothing new to say. The page changed 57 times in a frame. Now it changes when something does.
- **Grass was drawn twice,** once for each side of a blade, and the renderer looked for the right shader again every time. Now both sides go at once.
- **On the low steps fewer of the dead stay on the ground:** 12, 8 or 5, instead of 22. Medium and high keep them all.
- **High is the same picture.** Up to 45 bodies in every pose, at three stops and two times of day, before and after: about 370 pixels in 1.4 million differ, by a hair.
- **What went wrong on the way:** the first comparison found the grass lighter. Drawn in one go, the back of a blade had lost its shade. It has it again. And the first timing promised four times less work. It drew as fast as it could, which no game does. Timed one frame at a time, like a screen asks for them, it is about a third less.

**Asked whether to publish it** before anybody had opened it on a weak laptop, the person directing said yes: that way the link can be opened on one. This went out as 1.5.0.

## 31 December 2026: the feet stay where they come down

- **Where:** Claude Code (Claude Opus 5.6).
- **What the person directing said:** there are proper words for how a body moves, and we get this wrong in almost all our games. Route 9 first.
- **They were right:** measured in a running game, the foot on the ground slid 1.6 to 2 metres for every metre a person moved forward, and 2.1 to 3 sideways or backwards. The legs only ever knew how to run ahead, and people here spend about half their time moving sideways or backwards, shooting at something else.
- **Now the foot decides** (`src/legs.ts`). It comes down, stays, and the hip, the knee and the ankle are worked out from there. The hips turn to where the feet are going while the shoulders stay with the gun. Backwards, the tip of the shoe comes first and the heel last.
- **Everybody got ankles.** The foot was stuck to the shin in every model. It is cut loose while the model is read, so no file changed.
- **Footprints** on sand and snow are left where a foot comes down, not every 62 centimetres.
- **In the same three matches:** a foot that is down is within 2 millimetres of its place in 92 to 96 of every 100 frames. By the first measure, which also counts feet about to land, people went from 164-198% to 8-16% ahead, 214-268% to 10-21% sideways and 270-298% to 10-22% backwards. The walking dead, from 69-91% to 1-3%.
- **What went wrong on the way:** the first version had no ankles, and people stopped with their knees bent, on the tips of their toes. The second had the leg arrive too early, snap straight in the air and fold when it touched the ground. Runners pull the foot back before it lands, and run a little lower than they stand. So do these now.
- **What it costs:** about 0.7 ms more in a frame for the processor, with forty bodies, on a desktop.
- **Checked** in three whole matches up to the bus, the ride on the roof, and falling, cowering and being sewn to the ground. The bots play as before.

**Not known yet:** what those 0.7 ms are on an old phone. When somebody turns right around at full speed, the knee still moves faster than it did.

### The same day: one scoreboard, and everybody on it

- **What the person directing asked, looking at the scoreboard:** don't split it by today, let one list grow, and put people on it who did not finish either, if they don't come back to the game.
- **One list.** Today's road is still there to play, and its trips go where all the others go. The menu shows everybody, up to a hundred, opens at your own line, and reads the board again each time.
- **Leaving counts.** Until now a trip only went in when somebody fell, finished, or left through the menu after a stop. Now the page tells the game server how far they are every five seconds. If the page closes, or goes a minute and a half without a point, the server puts the trip on the board. Whoever comes back and does better moves their line up. Without Patch, the browser keeps the same notes for itself.
- **What went wrong on the way:** the first version passed its check and did nothing on Patch. A room that closes with the last one out never tells anybody that they left. Now it waits three minutes.
- **Checked** against Patch's sandbox: closing the page, standing still and then coming back, and leaving through the menu. On a computer, and on a phone's screen upright and on its side.

**Asked whether to publish it,** together with the feet, the person directing said yes, everywhere. This went out as 1.6.0.
