# Two players, step 1: review of `4d58f00`

**This review is closed.** What is left of it is in [two-players-review-2.md](two-players-review-2.md). If you were sent here to work, do that one instead.

The rules and the bots are in, and most of it holds. Six things to fix before the screen and the controls (step 2). Same limits as in [two-players.md](two-players.md): only `src/sim.ts`, `check/bots.ts` and `check/run.sh`, no new dependency, no push.

## What was checked and is right

- Alone, the game is identical: 23 of 23 groups of 60 runs print the same numbers as before the change.
- `step(dt, input)`, `step(dt, input, null)` and a second hand that never moves give the same run.
- Seat two really plays: 93% of the time on the road, in the median run.
- On the roof of the bus, both hands steer.
- `npm run build` types are clean, and the WebStorm inspections show no error.

## What to fix

**1. Waiting is not idling.** The 6 second clock runs while a seat has nobody to drive, so the person waiting loses the seat.

- Squad of one, seat two asks, then waits 8 seconds: whoever joins next does not go to seat two. The brief says the request is kept.
- Seat two asks and somebody joins 5.5 seconds later: seat two gets them and loses them half a second after that.
- A driver falls, there is nobody left to take over, 8 seconds pass: the next person who joins does not go to that seat.

The clock of a seat should only run while that seat has somebody to drive, and start from zero when it gets them. A request that is waiting never expires.

**2. Alone with one person, changing keys stops the game.** One person in the squad, WASD for 3 seconds, then only the arrows: the character stands still for as long as the arrows are used. While there is only one driver, whichever source is moving has to drive.

**3. The leash throws people.** When a driver falls, the one who takes over can be far beyond 8 metres from the other driver, and `enforceLeash` closes the whole gap in one frame. In 720 runs, 26 had a jump of more than 0.6 m in a frame, and the largest was 5 m.

- Whoever takes over is the person in the group who stands closest to the other driver.
- The leash still takes away the movement that would increase the distance. What is left over is closed at walking pace (about `speed * 1.2 * dt` per frame), never at once.
- In the bots, more than 8.5 m is a fault only when it lasts longer than one second.

**4. A bite on a driver is not marked.** With two playing, `bite` always says `leader: false`, and `src/main.ts` uses that to shake the screen, flash and play the sound. A bite on either driver should say `leader: true`. The `down` event stays as you made it: `leader: false` with two playing, so the game does not pause.

**5. The check hides a failure.** With all three `duo` bots made to throw, `sh check/run.sh 1 duo` still ends with code 0. It has to end with an error when any bot fails, in every group, after printing what the others found.

**6. The check does not prove that two people played.** An earlier version passed while seat two was thrown out in the same frame. Print the share of the time on the road in which both seats are taken, and fail `duo` if the median is under 80%.

## The numbers

Leave the crowd as it is (`+ 1.5`). With fixes 1 to 4 tried in a copy, 240 runs per skill gave:

| | on the bus, alone | on the bus, two | median score |
|---|---|---|---|
| clumsy | 82.9% | 82.1% | +3.4% |
| average | 94.6% | 95.8% | -3.6% |
| good | 98.3% | 95.4% | -10.0% |

Sixty runs are too few to judge a limit of 5 points: the same code gave between -8.3 and +1.7 for clumsy, depending on the seeds. Use 60 while working and 240 for the final word.

## Done means

1. A focused check in `check/bots.ts` for each of 1, 2, 3 and 4, next to the ones already there.
2. `npm run check -- 60 player place lead trip booth` still prints exactly what is in `.shots/before.txt`.
3. `npm run check -- 240 duo` passes: 5 points on the bus, 15% on the median score.
4. `npm run build` passes.
5. One commit, not pushed. Then stop: step 2 comes after another review.

If something here cannot be met without breaking a rule of the brief, stop and say so.
