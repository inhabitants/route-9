# Brief: two people, one squad

A second person joins on the same machine, in the middle of a run, and drives part of the squad. No menu, no lobby, no new button. At an event, whoever is next in the queue puts a hand on the other controls and is in the game.

Read this whole file, then `README.md`, `src/input.ts`, `src/sim.ts`, `check/bots.ts` and the loop in `src/main.ts` (`advance`, `handOver`, `waiting`, `choosing`). Then do the three steps in order.

## What must not change

- **Alone, the game is exactly what it is today.** Same seed, same run, down to the last digit. The bots prove it (see "How we know").
- One thing to learn: move. The squad aims and shoots on its own.
- Straight into play. Nothing to confirm before a run, with one person or with two.
- `src/sim.ts` holds rules only and never learns about the screen, the keys or the camera.
- No new dependency.
- Do not touch `vite.film.config.ts`, `models/`, `patch.json` or anything that publishes the game.

## The rules

**Seats.** There are two. A source of control is one of: the WASD keys, the arrow keys, one gamepad, one finger or the mouse. The first source to move starts the run and has seat one. A different source that moves after that asks for seat two.

**Joining.** Seat two takes the person in the squad who stands farthest from the first driver. If the first driver is still alone, the request is kept, and seat two gets the first person who joins the squad.

**Two groups.** Everyone else follows one of the two drivers. On joining, the followers are shared out as evenly as they can be. Whoever is found on the road goes with the driver who reached them. Each group walks, stands in a ring, gets out of the way and fires according to its own driver: one group can stand still at full fire while the other runs at half.

**The leash.** The two drivers are never more than 8 metres apart. Past that, only the part of the movement that would take them farther is lost, for both of them, so nobody is dragged and nobody leaves the picture. Put it in `RULES` as `leash`.

**The middle.** Everything that used to happen around the driver happens around the point halfway between the two: where the dead come from, where survivors appear and are given up on, the crate, the disasters, where the bus stops. With one driver, the middle is that driver.

**When a driver falls.** With two people playing, the game does not stop, because the other one is still in it. The one who fell takes over the next person in their own group at once, with the ring on the ground. If their group is empty, they take a follower from the other group. If there is no follower at all, they wait, and get the next person who joins. With one person playing, the pause that passes the wheel on stays as it is.

**Leaving.** If one seat has not moved for 6 seconds while the other one has, that seat is free again, and the person goes back to following. This also covers somebody who plays alone and changes from WASD to the arrows. If the seat that is left is seat two, it becomes seat one.

**The bus.** It is enough for one driver to reach the door. Everyone gets on, as today. On the roof, both steer: the bus goes where the average of the two hands says.

**The cards.** One choice for both. Either of them moves the mark, either of them takes it.

**Difficulty.** Two groups are stronger than one, so more of the dead come while two are playing. Do not guess how many: add it to the size of the crowd in `spawn`, and tune it with the bots until the numbers below are met.

**The board.** Same board, same points. A run in which seat two was taken for at least 30 seconds carries a small "2" next to its name.

## What it looks like

- The ring on the ground under each driver, always there while two are playing: blue `0x4fb2ff` for seat one, and pink `0xff7ac6` for seat two. Check that nothing else on the ground uses that pink. With one person playing there is no ring, as today.
- In the row of portraits, the two drivers are marked with the same two colours.
- The camera looks at the middle, with the same easing as now, and steps back a little if the two are far apart and the screen is narrow. Everybody has to fit on a 1024x768 tablet and on a phone held upright.
- On the opening screen, one short line under "You move. They shoot.": `Two can play: WASD and arrows, two gamepads, or two fingers`. On a touch screen: `Two can play: two fingers`.
- The first time somebody joins the squad and seat two is empty, one note, once per run: `Somebody beside you? They can drive too`.
- When seat two is taken, a note with the name of the person: `Player two is Bull`.
- On touch, each finger has its own stick, in the colour of its seat. A second finger only counts once it has moved past the dead zone, so a resting palm does not join.

## Where it touches the code

- `Sim.step(dt, input, second?)`: the second input is optional. Left out or null, nothing changes.
- These places in `src/sim.ts` read `this.team[0]` as "the driver" today, and each needs a decision (its own driver, or the middle): `leader`, `moveTeam`, `shoot`, the crate and the disasters (`air`, `storm`), `bite`, `strays`, `spawn`, `driveBus`, `drive`, and `pilot`.
- When a driver falls, `team[0]` becomes whoever is next in the list, which can now be somebody from the other group. Do not rely on the order of `team` to know who drives.
- `onward` must keep everyone, as it does now. The check fails if somebody gets lost between two stops.
- `pilot` needs to be able to play either seat, for the bots.
- Chance comes in separate streams. While one person plays, do not draw a single extra number from any of them.

## The three steps

Finish one, run its check, commit, and go on to the next. Do not push.

1. **Rules and bots.** `src/sim.ts`, `check/bots.ts`, `check/run.sh`. A new group `duo` in the check: two bots of the same skill on the same squad, joining as soon as they can.
2. **Hands, camera and screen.** `src/input.ts`, `src/main.ts`, `src/stage.ts`, the styles and `index.html`.
3. **Words.** `README.md` (Play, At an event) and `PROCESS.md`.

For `PROCESS.md`, one entry in the same form as the others, and only what happened. Where: WebStorm 2026.3 with the agent and the model that did the work. This brief was written in Claude Code; the person directing chose two players over two other ideas. Say what was tried and thrown away, put the new table in, and end with what is not known yet.

## How we know

Before changing anything, keep the output of `npm run check -- 60 player place lead trip booth` in `.shots/before.txt`.

1. After every step, the same command prints exactly the same numbers. A single different digit is a fault, not noise.
2. `npm run check -- 60 duo`, for clumsy, average and good: on the bus within 5 points of the same skill playing alone, and a median score within 15% of it.
3. In `duo`, the bots also fail the run if the drivers are ever more than 8.5 metres apart, if a seat drives somebody who is down or on the bus, if both seats drive the same person, or if a point has no reason.
4. `npm run build` passes.
5. By hand, in `npm run dev`: join with the arrows in the middle of a run; let seat two go quiet for 6 seconds; let each driver fall; ride on to the next stop with two; play one whole run alone.

If a number cannot be met without breaking one of the rules above, stop and say so instead of bending the rule.
