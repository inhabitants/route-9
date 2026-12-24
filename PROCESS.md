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
