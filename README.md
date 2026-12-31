# Route 9

A two-minute zombie survivor for people standing in a queue. You build your squad on the road: choose who to save, pick an upgrade at every level, and decide when to run for the team bus before it leaves. The squad aims and shoots on its own. The bus then drops everyone who made it at the next stop, and it starts again somewhere harder. Three stops, and the road ends.

**Play it in the browser:** https://patch.gg/games/borderless/route-9

Fourth version, 29 December 2026: the road has an end, there is one scoreboard for everybody, and badges add up from trip to trip.

## Play

- **Move:** WASD or arrows, a drag anywhere on the screen, or a gamepad stick. That is the only control, and moving starts the run.
- **Stand still and the squad fires at full speed.** On the move it fires at half.
- **Blue smoke** is somebody alive. Reach them and they join, up to five. With five, whoever you find goes on ahead and waits for you on the bus. There are eleven people, each with their own weapon, and a different one leads each run.
- **A streak** grows with every kill and pays up to four times the points. A bite ends it and pays it flat.
- **Somebody whistles** when they are lost nearby. The closer you are, the louder it gets.
- **Orange** marks a supply drop: reach the crate for an extra upgrade.
- **When whoever drives goes down, the wheel changes hands.** The game stops and shows who is next. Give the screen to the person beside you, or keep driving.
- **Whoever fell last at this stop is still out here,** back on their feet, with that player's name on their chest. Lay them to rest for 250 points.
- **Once a stop, something big comes through,** and the ground turns red where it will pass. A fuel truck with no driver, a wave, an avalanche. It takes the dead too, so lead them into it.
- **Some upgrades belong to two people** and work while both are standing. Some only work at one stop.
- **The bus** stops at 1:41 and leaves at 2:25. They get on one by one, 250 points each, and 500 more if all five of you make it.
- **Whoever gets on the bus stays on it.** The same five go out at the next stop, and if somebody falls, whoever is waiting inside takes the empty place at the stop after. With all eleven on board, there is nobody left to find.
- **Miss it and another one comes** 18 seconds later, as many times as it takes. Each one waits less than the last, down to 11 seconds, and every bus you miss makes the dead stronger and cuts what everything is worth in half. At an event (`?booth`) the second bus is the last.
- **At the end of a stop** the screen says where every point came from.
- **Esc** pauses, and so do P, the round button in the corner and Start on a gamepad. The menu has the scoreboard, how two people play, the language, the picture, three volumes (everything, music, effects) and the way out. M mutes without opening it.
- **The picture fits the machine.** The game opens light, times itself, and adds what your machine can draw. The menu has Auto, Low, Medium and High, for whoever wants to choose.
- **The film** of the game plays from the menu, straight from YouTube, when the game is online. English and Portuguese have a film each. Not on Patch, which lets nothing in from other sites, and not at an event.

A stop lasts two and a half minutes if you catch the first bus, and has its own score. The points add up over three stops, a different place each. Between two stops the squad rides on the roof for about twelve seconds, and you steer.

**The end of the line** comes after the third stop. The screen shows how far everybody got, the badges you earned, another game of ours, and a place to say what you want next: more stops, new enemies, new cards, or a line of your own for somebody to say.

**Twelve badges** add up over all your trips. Some take one good run, some take a hundred people on the bus. On Patch, signing in keeps them in your account. Without an account they stay in that browser.

**The scoreboard** on Patch is the same for everybody. One line per person, with their best trip and the stops they reached: red is where they fell, or where they left. Whoever closes the game half way is on it too, as far as they got, and coming back to do better moves their line up. Everybody is on it under two words the game picked, like Lucky Coyote. An account keeps the same two; the name somebody signed in with is never shown. Everywhere else the scoreboard is that browser's.

**Today's road** (the blue sign on the opening screen, or T) starts at the same stop, with the same driver and the same people out there, for everyone until midnight. Its trips go on the same scoreboard as all the others.

| Stop | The ground | Who walks there | What comes through | Who comes last |
|---|---|---|---|---|
| The Meadow | Tall grass | Walkers, crawlers, runners, the bloated, the tall ones | A fuel truck | The Heap |
| The Shore | The sea slows you down | Surfers and divers | A wave | A fishing boat with legs. It charges |
| The Pass | Ice slides under you | Skiers and climbers | An avalanche in three lanes | A snowball full of people |

## Two players, one screen

Press **Two players** on the opening screen and the run begins with both of you in it. Each one has their keys at their feet until they move: WASD in blue, the arrows in pink. A gamepad each works too, and so does a finger each on the same glass.

Or step in later: when the second pair of hands moves, that person is in.

- **The squad splits in two.** Blue ring for one, pink ring for the other. The others are shared out between you, and each group walks, stands and fires with its own driver: one can hold still at full fire while the other goes for somebody alive.
- **With one person in the squad,** move at the same time and somebody walks in for the second player. It happens once a trip. After that, the second player gets the next one you rescue.
- **You stay within 11 metres** of each other, so nobody leaves the picture.
- **If you fall,** you take over somebody else at once and the game goes on. With nobody left to take, you come back at the next rescue.
- **Hands off for 6 seconds** while the other one plays, and one person drives them all again.
- **The bus** opens for either of you, both of you steer it, and either of you picks the upgrade.
- **The road is the same** for one and for two: the same dead, the same upgrades, the same bus. A run that two people started, or played for 30 seconds, has a small 2 beside its name on the scoreboard.
- **After a run with two,** moving starts the next one with two.

## At an event

- Left alone, the game plays itself as an attract screen. After a run it goes back there in 16 seconds.
- Whoever is next in the queue can join in the middle of a run: they only have to move the other controls.
- `?booth` keeps it to one stop per person, so the queue moves.
- `?today` plays nothing but today's road, for a one-day contest.
- With either of those two, a menu that nobody touches for 45 seconds closes, and the attract screen comes back.
- `?lang=pt` or `?lang=en` sets the language. Without it the game uses the one picked in the menu, or else the browser's.
- `?quality=low`, `medium` or `high` fixes the picture for that page, without changing what the menu remembers.
- `?stop=meadow`, `shore` or `snow` and `?lead=pistol` (or any other weapon) fix the place and the leader.
- Open the same page with `?board` on a second monitor of the same machine for the live top eight, the best run at each stop and the day's totals. It works offline.
- Nobody types a name: each run gets one that is easy to read out loud, like Lucky Coyote, on a "Hello, I am" sticker. At an event, scores stay in that browser's local storage, and there are no accounts, no badges and no questions at the end.

## Run it

```sh
npm install
npm run dev      # http://localhost:5308
npm run build    # one self-contained dist/index.html
npm run check    # bots play every stop, every leader and whole trips, and print how hard it is
npm run check -- 60 duo          # two bots on one squad against one bot alone, 60 runs each. Fails if two people have it much harder
npm run check -- 60 pair         # the same, with the two of them in it from the first step
node check/everyone.mjs          # what the shared scoreboard takes in and what it turns away
sh check/listen.sh band shore    # writes a song to .shots/sound as a wav, with its loudness and tuning
```

Built with three.js, TypeScript and Vite. The people, the dead and the heavy props are 3D models generated in Tripo from our own pictures (see `models/README.md`). Signs, grass, effects, the three songs and every sound are made in code: there is no audio file in this project. The typeface is Barlow Condensed (SIL Open Font License).

## Where things are

| File | What it holds |
|---|---|
| `src/sim.ts` | All the rules, no drawing. Same seed, same run. |
| `src/places.ts` | The three stops: who walks there, the last one, where the ground is wet |
| `src/peril.ts`, `src/storm.ts` | The truck, the wave and the avalanche: rules, then drawing |
| `src/map.ts` | The endless world as data |
| `src/bodies.ts`, `src/props.ts` | People, the dead, cars, signs, the bus |
| `src/stage.ts` | Camera, sun, who the grass bends for |
| `src/look.ts`, `src/grass.ts` | The colours of the afternoon, every surface, the ground and what grows on it |
| `src/glass.ts` | The last touch: glow and film |
| `src/quality.ts` | How much gets drawn: the steps from low to high, and who decides |
| `src/ranks.ts` | Everybody with the same body, drawn in one go |
| `src/models.ts`, `src/pack/` | The 3D models, packed small: a light body first, the full one while you play |
| `src/faces.ts`, `src/darkroom.ts` | The portraits, and where they are taken |
| `src/cast.ts` | The eleven people: walk, voice, how they hold a weapon |
| `src/perks.ts`, `src/cards.ts` | The pause with three upgrades: rules, then screen |
| `src/board.ts` | Scores, names, the board on the second monitor |
| `src/finale.ts` | The end of the line, and what people ask for |
| `src/book.ts` | The twelve badges |
| `src/account.ts` | What needs Patch: the account, the shared scoreboard |
| `src/everyone.ts`, `server/room.ts` | The shared scoreboard: its rules, and the server that keeps it. The server only runs on Patch |
| `src/others.ts` | The other game at the end |
| `src/input.ts` | The hands: keys, gamepads, fingers, and which of them is player two |
| `src/menu.ts` | The pause, its menu and how two people play |
| `src/words.ts` | Every word on the screen, in English and Portuguese |
| `src/keep.ts` | What the browser remembers |
| `src/fx.ts` | Blood, fire, sparks, splashes, footprints |
| `src/marks.ts` | What people left written on things |
| `src/sound.ts` | Plays everything: distance, side, what goes first, how the music follows the trouble |
| `src/audio/` | Where the sound is made: the strings and drums (`band.ts`), the songs as notes (`score.ts`), guns, feet and the dead (`sfx.ts`). It is cooked beside the game while the page opens |
| `check/bots.ts`, `check/run.mjs` | The difficulty check, and what runs it |
| `check/everyone.ts` | The check of the shared scoreboard |
| `check/listen.ts` | The sound check |

MIT licence. Not affiliated with any team or company.
