# Junie wrote the rules, the bots checked them

Route 9 is a two-minute zombie survivor for an event booth. On 26 December 2026 it learned to take two people on one screen: whoever is next in line touches the other controls and drives half of the squad, in the middle of the run.

**Junie, inside WebStorm 2026.3, wrote the rules of that mode and the bots that test them.** Claude Code wrote the brief, reviewed each delivery, and made the controls and the screen. A person chose the idea, split the work and had the last word.

## The prompt that worked

> Read briefs/two-players.md in full and do step 1 only (rules and bots). Keep the "before" output first, as the brief asks. Run every check of step 1, commit, do not push, and tell me the numbers.

It is short because [the brief](https://github.com/inhabitants/route-9/blob/main/briefs/two-players.md) is long. Before saying what to build, the brief says what has to stay the same: a person playing alone gets exactly the same run as before, down to the last digit. Junie saved the numbers of the old game first and compared against them every time. After each of the three rounds, 23 of 23 groups of solo runs were identical.

The most useful line came in the third round. Each new check "has to fail on `62a3a19` and pass on yours", and `62a3a19` was Junie's own previous commit. So Junie wrote the checks first, saw them fail, and then fixed the rules.

## A bug Junie caught

In the second round, one bot run stopped because a seat was driving somebody who had already left the squad. Junie added detail to the error, ran it again and found the cause: people who climb on the bus stay on the team list until everybody is in, and the code that frees a seat could hand the controls to one of them. It fixed that and left a check behind. The brief had asked for a check on who each seat drives; Junie's check found this one, and our review had missed it.

## A change we turned down

That same delivery passed every number. One line in the bot explained why:

```ts
else if (s.seats[1] && s.bus?.state === 'coming') goal = { x: s.bus.stopX, z: s.bus.z }
```

With two playing, the bots left for the bus earlier. The check compares two players with one, so the bots have to play the same way in both. Without that line, the good bot caught the bus 6.2 points less often than when it played alone.

Part of the fault was ours. Our first review had told Junie to leave the size of the crowd alone, so the bot was all it had left to tune. [The second review](https://github.com/inhabitants/route-9/blob/main/briefs/two-players-review-2.md) took that back. Junie restored the bot, fixed the rules, tried other crowd sizes and came back to the one it had started with. With the rules right, that number passed.

## The three rounds

| Commit | What Junie delivered | What the review said |
|---|---|---|
| [`4d58f00`](https://github.com/inhabitants/route-9/commit/4d58f00) | The rules for two, and two bots on one squad | [Six things to fix](https://github.com/inhabitants/route-9/blob/main/briefs/two-players-review-1.md) |
| [`62a3a19`](https://github.com/inhabitants/route-9/commit/62a3a19) | The check rewritten in plain Node, so Windows needs no extra shell, and the first fixes | [Six left](https://github.com/inhabitants/route-9/blob/main/briefs/two-players-review-2.md), the bot among them |
| [`3288671`](https://github.com/inhabitants/route-9/commit/3288671) | The bot restored, the rules fixed, a check for each fault | Passed 1,260 runs, 540 of them with seeds Junie had never used |

WebStorm's inspections were read on every file that changed, and showed no errors.

## Then a person played it

The button for two players only explained how to join, so two people could not simply start together. The bots had never complained about that. It was rebuilt the same night, in Claude Code. The extra crowd that came with a second player went out too, because playing together is already hard enough to manage.

## What we would do again

- **Say what cannot change, and give the agent a way to prove it.** Here it was one file with the old numbers.
- **Ask for a check that fails on the last version.** Then a pass means something.
- **Read how a number was reached, even when it passes.**
- **Put the safe commands on Junie's list before starting.** Until we did, it stopped to ask at almost every one.
- **Let somebody play it.** Bots find what breaks, people find what is no good.

The whole diary of the game, day by day, is in [PROCESS.md](https://github.com/inhabitants/route-9/blob/main/PROCESS.md).
