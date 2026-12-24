# Route 9

A two-minute zombie survivor for people standing in a queue. You only move: the squad aims and shoots on its own. Pick up whoever is still alive on the road, and get as many as you can onto the team bus before it leaves.

First playable, 24 December 2026. The name is provisional.

## Play

- **Move:** WASD or arrows, a drag anywhere on the screen, or a gamepad stick. There is no other control and no menu. Moving starts the run.
- **Stand still and the squad fires at full speed.** On the move it fires at half.
- **Blue smoke** is somebody alive. Reach them and they join, up to five, each with their own gun.
- **People die for good.** If you go down, somebody else leads. The bitten get back up on the other side.
- **The bus** stops at 1:41 and leaves at 2:25. Every person aboard is worth 250 points.
- **M** mutes.

A run lasts two and a half minutes at most, unless you miss the bus.

## At an event

- Left alone, the game plays itself as an attract screen. After a run it goes back there in 14 seconds.
- Open the same page with `?board` on a second monitor of the same machine for the live top nine. It works offline.
- Nobody types a name: each run gets a licence plate. Scores stay in that browser's local storage.

## Run it

```sh
npm install
npm run dev      # http://localhost:5308
npm run build    # one self-contained dist/index.html
npm run check    # four kinds of bot play the game and print how hard it is
```

Built with three.js, TypeScript and Vite. Every model, texture and sound is made in code; the only outside asset is the Barlow Condensed typeface (SIL Open Font License).

## Where things are

| File | What it holds |
|---|---|
| `src/sim.ts` | All the rules, no drawing. Same seed, same run. |
| `src/map.ts` | The endless world as data |
| `src/bodies.ts`, `src/props.ts` | People, the dead, cars, signs, the bus |
| `src/stage.ts` | Camera, dusk light, the ground |
| `src/post.ts`, `src/tones.ts` | The painting itself, in oil, and three bright tones for it (`?tone=`, or P while playing) |
| `src/cast.ts` | The five people: body, clothes, walk, voice |
| `src/perks.ts`, `src/cards.ts` | The pause with three upgrades: rules, then screen |
| `src/sound.ts` | Every sound, synthesised |
| `check/bots.ts` | The difficulty check |

MIT licence. Not affiliated with any team or company.
