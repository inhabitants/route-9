# Two players, step 2: hands, camera and screen

Step 1 is closed: `3288671` was checked from outside and passes. Alone, 23 of 23 groups are identical. With two, on seeds you did not use, the bus rate is within 1.7 points and the median score within 12.9%.

Now do step 2 of [two-players.md](two-players.md). "What it looks like" there is the list of what the player sees. This page only adds what came up since, and wins where the two disagree.

## Where

`src/input.ts`, `src/main.ts`, `src/stage.ts`, `src/style.css`, `index.html`, and `src/board.ts` for the small "2" next to a name. In `src/sim.ts`, only make things readable from outside (the middle, for example): no rule, number or draw of chance changes there. No new dependency, no push.

## Hands

- `Hands` adds every source into one `x, y` today. Keep the sources apart: WASD, arrows, each gamepad, each finger, and the mouse.
- The first source to move has seat one, the first different one after it has seat two, and any others are ignored until a seat is free. `Sim` decides who drives whom: give it the first hand as `input` and the second as `second`, always the same source in the same argument.
- `Sim` swaps the hands by itself when seat one goes quiet, so do not swap them here too.
- Alone, WASD and arrows together must not become two people by accident: a source counts as a second one only when it moves after the first.
- A second finger counts only past the dead zone. Each finger has its own stick on the screen, in the colour of its seat.
- Every run starts with both seats free, and so does the opening screen. The next stop is a new `Sim`: there, a source that has been quiet for 6 seconds loses its place, so whoever is still playing is the first hand.
- On the cards and on the pause that passes the wheel, either hand works. A stick still held from play must not pick a card.

## Screen

- `src/main.ts` reads `sim.leader` in many places. Each needs a decision: the camera, the sound and the distance to a survivor use the middle; a ring, a spark or a name uses the person it is about.
- Alone, keep the ring that is on the ground today, exactly as it is. With two, one ring per driver: blue `0x4fb2ff` for seat one, pink `0xff7ac6` for seat two.
- The ring, the small discs under the followers (`discs`) and the row of portraits (`slots`) take `team[0]` as the driver. With two, use `seats`. The disc of a follower takes the colour of the driver it follows, so each person sees their own group.
- When a driver falls with two playing, the game does not stop. A short note says who took over, in the colour of the seat.
- With two, `sim.leader` can be somebody from either seat. Do not write "you" or a name from it without checking the seat.
- `pilot` also plays the opening screen. It stays with one driver.

## Done means

1. `npm run check -- 60 player place lead trip booth` prints exactly what is in `.shots/before.txt`, and `npm run check -- 60 duo` still passes.
2. `npm run build` passes.
3. One commit, not pushed. Then stop, and list what you could not test without a browser. The game is played in a real browser after that, by somebody else.

Use only `npm run ...` and `git` to work. Do not set `$env:` variables, delete files or close processes from the terminal: each of those stops to ask a person.

If something here cannot be done without changing a rule in `src/sim.ts`, stop and say so.
