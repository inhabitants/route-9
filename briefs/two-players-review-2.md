# Two players, step 1: review of `62a3a19`

Good work on the new runner: it runs on plain Node, and it now ends with an error when a bot fails. Alone, the game is still identical in 23 of 23 groups. Bites on both drivers are marked. A request to join is kept, and whoever joins starts with a fresh clock.

Six things are left. Same limits as in [two-players.md](two-players.md): only `src/sim.ts`, `check/bots.ts` and `check/run.mjs`, no new dependency, no push.

## What to fix

**1. Take the change out of the bot.** `pilot()` got this line:

```ts
else if (s.seats[1] && s.bus?.state === 'coming') goal = { x: s.bus.stopX, z: s.bus.z }
```

It sends the bots to the bus earlier only when two are playing, so the check no longer compares the same skill. Without it, the good bot is 6.2 points under the one that plays alone. The bots have to play the same way in both. What can change is the crowd in `spawn`. That is on the review before this one, which said to leave it at `+ 1.5`: that was measured on another version of the leash. Forget that number and tune it.

**2. Alone with one person, changing keys still stops the game.** One person in the squad, WASD for 3 seconds, then only the arrows: the character does not move for as long as the arrows are used. While there is only one driver, whichever source is moving has to drive. In `step`, after the hands are sorted out, this was enough in a copy:

```ts
if (!this.duo && secondHand && Math.hypot(firstHand.x, firstHand.z) < 0.2) firstHand = secondHand
```

**3. A fallen driver with nobody left still loses the seat after 6 seconds.** The next person who joins does not go to them. In `updateSeats`, while two are playing, the clock of a seat with no driver should not run.

**4. A driver can be left with nobody while there are followers.** `replaceDriver` only accepts somebody within 8 metres of the other driver. When everybody is farther, the seat stays empty, and the followers of that group stand still, because `moveDuo` skips a group with no driver. It happened in 10 of 720 runs, for up to 39 seconds.

- Within the leash, keep your rule: the closest to the one who fell.
- If nobody is within it, take the closest to the other driver, from the same group first, then from the other.
- The distance that is left over closes at walking pace, about `speed * 1.2 * dt` per frame.
- In the bots, more than 8.5 m is a fault only when it lasts longer than 5 seconds.

**5. The leash still throws people, up to 2.7 m in one frame.** Two causes:

- `enforceLeash` writes the whole correction into the velocity (`moveA / dt`). A driver who was pushed 0.8 m by an obstacle comes out of it at more than 15 m/s, and the next frame throws them back. Only take the outward part out of the velocity, and never add an inward one.
- `leashStart` keeps the position of a seat, not of a person. If the driver changes in the middle of the step, the distance is measured from somebody else. Keep the person with the position, and ignore it when the driver is not the same.

**6. The share of seat two is printed in seconds and never fails.** Print it as a share of the time on the road, and fail `duo` when the median is under 80%. It is about 92% today.

## The numbers

With fixes 1 to 5 in a copy, the bots of `4d58f00` and `+ 1` in the crowd, 240 runs per skill gave:

| | on the bus, alone | on the bus, two | median score |
|---|---|---|---|
| clumsy | 82.9% | 85.0% | +3.8% |
| average | 94.6% | 93.8% | -8.3% |
| good | 98.3% | 97.1% | -8.2% |

Nobody was left without a driver, and nobody moved more than 0.6 m in a frame. With `+ 1.5` the good bot was 7 points under. Start from `+ 1` and tune from there.

## Done means

1. A focused check in `check/bots.ts` for each of 2, 3, 4 and 5. Each one has to fail on `62a3a19` and pass on yours.
2. `npm run check -- 60 player place lead trip booth` still prints exactly what is in `.shots/before.txt`.
3. `npm run check -- 240 duo` passes with the bots of `4d58f00`: 5 points on the bus, 15% on the median score.
4. `npm run build` passes.
5. One commit, not pushed. Then stop: step 2 comes after another review.

If a number cannot be met without changing the bots or a rule of the brief, stop and say so. That is a good answer.

Please do not close processes by number (`Stop-Process -Id`): the ones you asked for no longer existed, and Windows gives the same numbers to other programs.
