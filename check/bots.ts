// Bots of four skills play a few hundred runs. What we want to see:
//   - someone who stands still loses quickly, but not before understanding the game;
//   - a clumsy player reaches the second or third companion;
//   - a good player gets on the bus, and not always with everyone.
import { pilot, RULES, Sim, type ZKind } from '../src/sim'

declare const process: { argv: string[] }
const RUNS = Number(process.argv[2] ?? 60)
const ONLY = process.argv[3] // one player type, so the four can run side by side
const DT = 1 / 30

interface Row { t: number; out: boolean; saved: number; rescued: number; kills: number; deaths: number; score: number; peak: number; first: number; picks: number }
const mid = (a: number[], q = 0.5) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor((s.length - 1) * q)] ?? 0 }
const f = (n: number, w = 6, d = 0) => n.toFixed(d).padStart(w)

function run(seed: number, skill: number | null, camp: number): Row {
  const s = new Sim(seed, camp)
  let deaths = 0, peak = 0, first = 0, picks = 0
  const seen = new Set<ZKind>()
  // People do not steer thirty times a second: a bot only changes its mind every so often.
  let hand = { x: 0, z: 0 }, think = 0
  while (s.over === 'no' && s.t < 240) {
    if (s.offer) { s.pick(Math.floor((s.t * 997 + seed) % 3)); picks++; continue }
    think -= DT
    if (skill !== null && think <= 0) { think = 0.5 - skill * 0.36; hand = pilot(s, skill, s.t + seed) }
    s.step(DT, hand)
    for (const e of s.events) {
      if (e.type === 'down') deaths++
      if (e.type === 'spawn') seen.add(e.kind)
      if (e.type === 'rescue' && !first) first = s.t
      if (Number.isNaN(s.leader.x)) throw new Error('NaN at ' + s.t)
    }
    s.events.length = 0
    peak = Math.max(peak, s.zeds.length)
  }
  return { t: s.t, out: s.over === 'out', saved: s.over === 'out' ? s.team.length : 0, rescued: s.rescued, kills: s.kills, deaths, score: s.score, peak, first, picks }
}

if (!ONLY) console.log(`${RUNS} runs each. Bus stops at ${RULES.busStop}s, leaves at ${RULES.busLeaves}s.\n`)
if (!ONLY) console.log('player        length p10/p50/p90    on bus  saved  rescued  deaths  kills  peak  score  cards')
const t0 = Date.now()
for (const [name, skill] of [['stands still', null], ['clumsy', 0.15], ['average', 0.5], ['good', 0.9]] as const) {
  if (ONLY && !name.startsWith(ONLY)) continue
  const rows = Array.from({ length: RUNS }, (_, i) => run(1000 + i * 77, skill, i % 3))
  const T = rows.map(r => r.t), won = rows.filter(r => r.out)
  console.log(
    name.padEnd(12), f(mid(T, 0.1)), f(mid(T)), f(mid(T, 0.9)), '  ', f(100 * won.length / RUNS, 6) + '%',
    f(won.length ? won.reduce((a, r) => a + r.saved, 0) / won.length : 0, 6, 1), f(mid(rows.map(r => r.rescued)), 7),
    f(rows.reduce((a, r) => a + r.deaths, 0) / RUNS, 8, 1), f(mid(rows.map(r => r.kills)), 6), f(mid(rows.map(r => r.peak)), 5), f(mid(rows.map(r => r.score)), 6), f(mid(rows.map(r => r.picks)), 6),
  )
}
if (!ONLY) console.log(`\n${((Date.now() - t0) / 1000).toFixed(1)}s`)
