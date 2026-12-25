// Bots of four skills play a few hundred runs. What we want to see:
//   - someone who stands still loses quickly, but not before understanding the game;
//   - a clumsy player reaches the second or third companion;
//   - a good player gets on the bus, and not always with everyone;
//   - no place, and nobody at the wheel, is much easier or harder than the others.
// node bots.mjs <runs> player <skill> | place <name> | lead <name> | trip <skill>
import { type Place, PLACES } from '../src/places'
import { type Cls, LEADS, pilot, Sim, trip, type Trip, type ZKind } from '../src/sim'

declare const process: { argv: string[] }
const RUNS = Number(process.argv[2] ?? 60), WHAT = process.argv[3] ?? 'player', WHICH = process.argv[4] ?? 'average'
const DT = 1 / 30

interface Row { t: number; out: boolean; saved: number; inside: number; rescued: number; kills: number; deaths: number; score: number; peak: number; picks: number; best: number; missed: number; next: Trip | null; met: Set<ZKind> }
const mid = (a: number[], q = 0.5) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor((s.length - 1) * q)] ?? 0 }
const f = (n: number, w = 6, d = 0) => n.toFixed(d).padStart(w)
const SKILL: Record<string, number | null> = { stands: null, clumsy: 0.15, average: 0.5, good: 0.9 }
/** `late`: how many buses this one lets go by, to see what waits for whoever misses them. */
const LATE = Number(process.argv[5] ?? 0)

function run(seed: number, skill: number | null, how: Trip): Row {
  const s = new Sim(seed, how), met = new Set<ZKind>()
  let deaths = 0, peak = 0, picks = 0
  // People do not steer thirty times a second: a bot only changes its mind every so often.
  let hand = { x: 0, z: 0 }, think = 0
  while (s.over === 'no' && s.t < 420) {
    if (s.offer) { s.pick(Math.floor((s.t * 997 + seed) % 3)); picks++; continue }
    think -= DT
    if (skill !== null && think <= 0) { think = 0.5 - skill * 0.36; hand = s.missed < LATE && s.bus?.state === 'waiting' ? away(s) : pilot(s, skill, s.t + seed) }
    s.step(DT, hand)
    for (const e of s.events) {
      if (e.type === 'down') deaths++
      if (e.type === 'spawn') met.add(e.kind)
      if (Number.isNaN(s.leader.x) || s.zeds.some(z => Number.isNaN(z.x))) throw new Error('NaN at ' + s.t)
    }
    s.events.length = 0
    peak = Math.max(peak, s.zeds.length)
  }
  if (s.over === 'out') {
    // Whoever got on the bus is on it at the next stop, once, and every point has a reason.
    const on = [...s.team.map(p => p.cls), ...s.inside, ...s.ahead].sort().join(), next = s.onward('meadow'), then = [...next.squad, ...next.inside].sort().join()
    if (on !== then || new Set(on.split(',')).size !== on.split(',').length) throw new Error(`Somebody got lost between two stops: ${on} became ${then}`)
    if (next.squad.length < Math.min(5, on.split(',').length)) throw new Error('An empty place in the squad with somebody still inside')
  }
  if (s.over !== 'no' && Object.values(s.tally).reduce((a, n) => a + n, 0) + Math.floor(s.t) + s.before !== s.score) throw new Error(`Points without a reason: ${JSON.stringify(s.tally)} at ${s.t}, ${s.score}`)
  return { t: s.t, out: s.over === 'out', saved: s.over === 'out' ? s.team.length : 0, inside: s.over === 'out' ? s.inside.length + s.ahead.length : 0, rescued: s.rescued, kills: s.kills, deaths, score: s.score - s.before, peak, picks, best: s.best, missed: s.missed, met, next: s.over === 'out' ? s.onward(PLACES[(PLACES.indexOf(how.place) + 1) % 3]!) : null }
}
/** Plays on as if there was no bus there. */
function away(s: Sim): { x: number; z: number } { const b = s.bus; s.bus = null; const h = pilot(s, 0.5, s.t); s.bus = b; const L = s.leader, dx = L.x - b!.x, dz = L.z - b!.z, d = Math.hypot(dx, dz) || 1, k = d < 8 ? 1 : 0; return { x: h.x + dx / d * k, z: h.z + dz / d * k } }
function line(name: string, rows: Row[]): void {
  const T = rows.map(r => r.t), won = rows.filter(r => r.out)
  console.log(
    name.padEnd(16), f(mid(T, 0.1)), f(mid(T)), f(mid(T, 0.9)), '  ', f(100 * won.length / rows.length, 6) + '%',
    f(won.length ? won.reduce((a, r) => a + r.saved, 0) / won.length : 0, 6, 1), f(won.length ? won.reduce((a, r) => a + r.inside, 0) / won.length : 0, 6, 1), f(mid(rows.map(r => r.rescued)), 7),
    f(rows.reduce((a, r) => a + r.deaths, 0) / rows.length, 8, 1), f(mid(rows.map(r => r.kills)), 6), f(mid(rows.map(r => r.peak)), 5), f(mid(rows.map(r => r.score)), 6), f(mid(rows.map(r => r.picks)), 6), f(mid(rows.map(r => r.best)), 6),
    f(100 * rows.filter(r => r.missed).length / rows.length, 6) + '%', f(100 * rows.filter(r => r.missed && r.out).length / Math.max(1, rows.filter(r => r.missed).length), 6) + '%', f(Math.max(...rows.map(r => r.missed)), 5),
  )
}
const N = Array.from({ length: RUNS }, (_, i) => i)
if (WHAT === 'player') line(WHICH, N.map(i => run(1000 + i * 77, SKILL[WHICH]!, trip(PLACES[i % 3], LEADS[i % LEADS.length], i % 3 ? { n: 1 + i % 3, lead: LEADS[(i * 3) % LEADS.length]! } : null))))
if (WHAT === 'booth') line(WHICH, N.map(i => run(1000 + i * 77, SKILL[WHICH]!, { ...trip(PLACES[i % 3], LEADS[i % LEADS.length]), booth: true })))
if (WHAT === 'place') line(WHICH, N.map(i => run(1000 + i * 77, 0.5, trip(WHICH as Place, LEADS[i % LEADS.length]))))
if (WHAT === 'lead') line(WHICH, N.map(i => run(1000 + i * 77, 0.5, trip(PLACES[i % 3], WHICH as Cls))))
if (WHAT === 'trip') { // how far one squad gets, stop after stop
  let now = N.map(i => trip(PLACES[i % 3], LEADS[i % LEADS.length]))
  for (let stop = 1; stop <= 5 && now.length; stop++) {
    const rows = now.map((h, i) => run(5000 + stop * 991 + i * 77, SKILL[WHICH]!, h))
    line(`${WHICH}, stop ${stop}`, rows)
    now = rows.flatMap(r => r.next ? [r.next] : [])
  }
}
