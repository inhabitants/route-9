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

Built with three.js, TypeScript and Vite. The people, the dead and the heavy props are 3D models generated in Tripo from our own pictures (see `models/README.md`). Signs, grass, effects and every sound are made in code. The typeface is Barlow Condensed (SIL Open Font License).

## Where things are

| File | What it holds |
|---|---|
| `src/sim.ts` | All the rules, no drawing. Same seed, same run. |
| `src/map.ts` | The endless world as data |
| `src/bodies.ts`, `src/props.ts` | People, the dead, cars, signs, the bus |
| `src/stage.ts` | Camera, sun, who the grass bends for |
| `src/look.ts`, `src/grass.ts` | The colours of the afternoon, every surface, the ground and what grows on it |
| `src/glass.ts` | The last touch: glow and film |
| `src/models.ts`, `src/pack/` | The 3D models, packed small |
| `src/cast.ts` | The five people: walk, voice, how they hold a gun |
| `src/perks.ts`, `src/cards.ts` | The pause with three upgrades: rules, then screen |
| `src/sound.ts` | Every sound, synthesised |
| `check/bots.ts` | The difficulty check |

MIT licence. Not affiliated with any team or company.
