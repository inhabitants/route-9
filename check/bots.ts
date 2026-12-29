// Bots of four skills play a few hundred runs. What we want to see:
//   - someone who stands still loses quickly, but not before understanding the game;
//   - a clumsy player reaches the second or third companion;
//   - a good player gets on the bus, and not always with everyone;
//   - no place, and nobody at the wheel, is much easier or harder than the others.
// node bots.mjs <runs> player <skill> | place <name> | lead <name> | trip <skill>
import { type Place, PLACES } from '../src/places'
import { type Cls, LEADS, pair, pilot, RULES, Sim, trip, type Person, type Trip, type ZKind } from '../src/sim'

declare const process: { argv: string[] }
const RUNS = Number(process.argv[2] ?? 60), WHAT = process.argv[3] ?? 'player', WHICH = process.argv[4] ?? 'average'
const DT = 1 / 30

interface Row { t: number; out: boolean; saved: number; inside: number; rescued: number; kills: number; deaths: number; score: number; peak: number; picks: number; best: number; missed: number; twoSeat: number; next: Trip | null; met: Set<ZKind> }
const mid = (a: number[], q = 0.5) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor((s.length - 1) * q)] ?? 0 }
const f = (n: number, w = 6, d = 0) => n.toFixed(d).padStart(w)
const SKILL: Record<string, number | null> = { stands: null, clumsy: 0.15, average: 0.5, good: 0.9 }
/** `late`: how many buses this one lets go by, to see what waits for whoever misses them. */
const LATE = Number(process.argv[5] ?? 0)

function run(seed: number, skill: number | null, how: Trip, duo = false): Row {
  const s = new Sim(seed, how), met = new Set<ZKind>()
  let deaths = 0, peak = 0, picks = 0, twoSeat = 0, beyondLeash = 0
  // People do not steer thirty times a second: a bot only changes its mind every so often.
  let hand = { x: 0, z: 0 }, other = { x: 0, z: 0 }, think = 0
  while (s.over === 'no' && s.t < 420) {
    if (s.offer) { s.pick(Math.floor((s.t * 997 + seed) % 3)); picks++; continue }
    think -= DT
    if (skill !== null && think <= 0) {
      think = 0.5 - skill * 0.36
      hand = s.missed < LATE && s.bus?.state === 'waiting' ? away(s) : pilot(s, skill, s.t + seed)
      if (duo) other = s.missed < LATE && s.bus?.state === 'waiting' ? away(s, 1) : pilot(s, skill, s.t + seed + 37, 1)
    }
    const beforeTime = s.t
    s.step(DT, hand, duo ? other : undefined)
    if (s.seats[0] && s.seats[1]) twoSeat += s.t - beforeTime
    if (duo) {
      const [one, two] = s.seats
      if (one && (!s.team.includes(one) || one.state !== 'team')) throw new Error(`Seat one driver ${one.id} is ${one.state}, in team: ${s.team.includes(one)}, at ${s.t}`)
      if (two && (!s.team.includes(two) || two.state !== 'team')) throw new Error(`Seat two driver ${two.id} is ${two.state}, in team: ${s.team.includes(two)}, at ${s.t}`)
      if (one && two) {
        if (one === two) throw new Error('Both seats drive the same person')
        beyondLeash = Math.hypot(one.x - two.x, one.z - two.z) > RULES.leash + 0.5 ? beyondLeash + DT : 0
        if (beyondLeash > 5) throw new Error(`Drivers stayed beyond ${RULES.leash + 0.5} m for over five seconds at ${s.t}`)
      } else beyondLeash = 0
    }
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
  return { t: s.t, out: s.over === 'out', saved: s.over === 'out' ? s.team.length : 0, inside: s.over === 'out' ? s.inside.length + s.ahead.length : 0, rescued: s.rescued, kills: s.kills, deaths, score: s.score - s.before, peak, picks, best: s.best, missed: s.missed, twoSeat, met, next: s.over === 'out' ? s.onward(PLACES[(PLACES.indexOf(how.place) + 1) % 3]!) : null }
}
/** Plays on as if there was no bus there. */
function away(s: Sim, seat: 0 | 1 = 0): { x: number; z: number } { const b = s.bus; s.bus = null; const h = pilot(s, 0.5, s.t, seat); s.bus = b; const L = s.driver(seat) ?? s.leader, dx = L.x - b!.x, dz = L.z - b!.z, d = Math.hypot(dx, dz) || 1, k = d < 8 ? 1 : 0; return { x: h.x + dx / d * k, z: h.z + dz / d * k } }

function expect(ok: boolean, message: string): void { if (!ok) throw new Error(message) }
function squad(n: number, seed = 9077): Sim {
  const how = trip('meadow', 'pistol')
  how.squad = LEADS.slice(0, n)
  return new Sim(seed, how)
}
function down(s: Sim, p: Person): void {
  p.safe = 0
  ;(s as unknown as { bite: (person: Person, dmg: number) => void }).bite(p, p.hp)
}
function reviewRules(): void {
  const zero = { x: 0, z: 0 }, move = { x: 0, z: 1 }, failures: string[] = []
  const check = (name: string, test: () => void) => {
    try { test() } catch (error) { failures.push(`${name}: ${String(error)}`) }
  }
  check('single driver switches sources', () => {
    const s = squad(1), p = s.team[0]!
    for (let i = 0; i < 90; i++) s.step(DT, move, zero)
    p.vx = p.vz = 0
    s.step(DT, zero, move)
    expect(p.vz > 0.5, 'The second source did not drive the lone person')
  })
  for (const seat of [0, 1] as const) check(`vacant seat ${seat + 1} waits`, () => {
    const s = squad(2)
    s.step(DT, move, move)
    down(s, s.seats[seat]!)
    const update = (s as unknown as { updateSeats: (dt: number, a: typeof zero, b: typeof zero) => void }).updateSeats.bind(s)
    for (let i = 0; i < 240; i++) update(DT, seat === 0 ? zero : move, seat === 0 ? move : zero)
    const survivor = s.seats[seat === 0 ? 1 : 0]
    expect(!!survivor && !s.seats[seat], 'The empty seat was released while waiting')
    const found: Person = { ...survivor!, id: survivor!.id + 1000, state: 'lost', x: survivor!.x + 0.5, safe: 0, t: 0 }
    s.lost.push(found)
    s.step(DT, seat === 0 ? zero : move, seat === 0 ? move : zero)
    expect(s.seats[seat] === found, 'The next rescue did not fill the waiting seat')
    update(DT, seat === 0 ? zero : move, seat === 0 ? move : zero)
    expect(s.seats[seat] === found, 'A rescued driver inherited an expired idle clock')
  })
  check('distant replacement', () => {
    const s = squad(5)
    s.step(DT, zero, move)
    const [fallen, other] = s.seats
    const groups = (s as unknown as { groups: [Person[], Person[]] }).groups
    const own = groups[0].filter(p => p !== fallen)
    other!.x = 0; other!.z = 0
    fallen!.x = 1; fallen!.z = 0
    own[0]!.x = RULES.leash + 4; own[0]!.z = 0
    own[1]!.x = RULES.leash + 2; own[1]!.z = 0
    for (const p of groups[1].filter(p => p !== other)) { p.x = RULES.leash + 1; p.z = 0 }
    down(s, fallen!)
    expect(s.seats[0] === own[1], 'A distant same-group follower was not selected by distance to the other driver')
    const before = Math.hypot(s.seats[0]!.x - other!.x, s.seats[0]!.z - other!.z)
    const enforce = (s as unknown as { enforceLeash: (dt: number) => void }).enforceLeash.bind(s)
    enforce(DT)
    const after = Math.hypot(s.seats[0]!.x - other!.x, s.seats[0]!.z - other!.z)
    expect(after < before && before - after <= RULES.speed * 1.2 * DT + 0.001, 'The excess leash distance did not close at walking pace')
  })
  check('leash correction velocity', () => {
    const s = squad(2)
    s.step(DT, zero, move)
    const [a, b] = s.seats
    a!.x = a!.z = b!.z = 0; b!.x = RULES.leash + 0.8
    a!.vx = a!.vz = b!.vx = b!.vz = 0
    const enforce = (s as unknown as { enforceLeash: (dt: number, before: unknown) => void }).enforceLeash.bind(s)
    enforce(DT, { a: { p: a, x: 0, z: 0 }, b: { p: b, x: RULES.leash, z: 0 } })
    expect(Math.abs(b!.vx) < 0.001, 'A position correction imparted an inward velocity')
  })
  check('leash snapshot identity', () => {
    const s = squad(3)
    s.step(DT, zero, move)
    const [a, old] = s.seats
    const replacement = s.team.find(p => p !== a && p !== old)!
    a!.x = a!.z = replacement.z = 0; replacement.x = RULES.leash + 2
    replacement.vx = replacement.vz = a!.vx = a!.vz = 0
    ;(s as unknown as { drivers: [Person | null, Person | null] }).drivers[1] = replacement
    const enforce = (s as unknown as { enforceLeash: (dt: number, before: unknown) => void }).enforceLeash.bind(s)
    enforce(DT, { a: { p: a, x: 0, z: 0 }, b: { p: old, x: RULES.leash, z: 0 } })
    expect(RULES.leash + 2 - replacement.x <= RULES.speed * 1.2 * DT + 0.001, 'A replacement used the previous driver’s position')
  })
  if (failures.length) throw new Error(failures.join('\n'))
}
/** Two people who start together, and a second one who steps in beside somebody alone. */
function startRules(): void {
  const move = { x: 0, z: 1 }
  for (const lead of LEADS) for (const place of PLACES) {
    const s = new Sim(9077, pair(trip(place, lead))), [one, two] = s.seats
    expect(s.duo && !!one && !!two && one !== two && one.cls === lead && s.team.length === 2 && !s.pendingSecond, `Two people did not start together as ${lead} at ${place}`)
    const a = one!.z, b = two!.z
    for (let i = 0; i < 6; i++) s.step(DT, move, move)
    expect(one!.z > a && two!.z > b, `Two people could not both move from the first step as ${lead} at ${place}`)
  }
  const late = new Sim(9077, pair(trip()))
  for (let i = 0; i < 14.5 / DT; i++) { late.step(DT, move, undefined); for (const p of late.team) p.hp = 3; if (late.offer) late.pick(0) }
  expect(!!late.seats[1], 'Somebody still reading their keys lost the seat in the first fourteen seconds')
  for (let i = 0; i < 3 / DT; i++) { late.step(DT, move, undefined); for (const p of late.team) p.hp = 3; if (late.offer) late.pick(0) }
  expect(!late.seats[1], 'A seat nobody ever took was never given back')
  const s = squad(1), first = s.team[0]!
  s.step(DT, move, move)
  expect(s.duo && s.guest && s.team.length === 2 && s.seats[0] === first && s.seats[1]!.cls !== first.cls, 'Nobody walked in when two people moved at once')
  down(s, s.seats[1]!)
  for (let i = 0; i < 30; i++) s.step(DT, move, move)
  expect(s.team.length === 1, 'Somebody walked in twice in one trip')
  const next = s.onward('meadow')
  expect(!!next.guest && !next.two, 'The next stop forgot that somebody had already walked in')
}
function checkDuoRules(): void {
  reviewRules()
  startRules()
  const zero = { x: 0, z: 0 }
  const joining = squad(4), first = joining.team[0]!
  const farthest = joining.team.slice(1).sort((a, b) => Math.hypot(b.x - first.x, b.z - first.z) - Math.hypot(a.x - first.x, a.z - first.z))[0]
  joining.step(DT, zero, { x: 0, z: 1 })
  expect(joining.seats[0] === first && joining.seats[1] === farthest, 'Seat two did not take the farthest squad member')

  const leash = squad(2)
  leash.step(DT, zero, { x: 0, z: 1 })
  const [anchor, runner] = leash.seats, start = { x: anchor!.x, z: anchor!.z }
  for (let i = 0; i < 120; i++) {
    leash.step(DT, zero, { x: 0, z: 1 })
    expect(leash.seats[0] === anchor && leash.seats[1] === runner, 'A moving seat was released during the leash check')
    expect(Math.hypot(anchor!.x - runner!.x, anchor!.z - runner!.z) <= RULES.leash + 0.001, 'Leash exceeded its limit')
  }
  expect(Math.hypot(anchor!.x - start.x, anchor!.z - start.z) < 0.001, 'The leash dragged a stationary driver')

  const bounded = squad(2)
  bounded.step(DT, zero, { x: 0, z: 1 })
  const [fixed, displaced] = bounded.seats
  displaced!.x = fixed!.x + RULES.leash
  displaced!.z = fixed!.z
  fixed!.vx = fixed!.vz = displaced!.vz = 0
  displaced!.vx = RULES.speed
  const fixedAt = { x: fixed!.x, z: fixed!.z }, displacedAt = { x: displaced!.x, z: displaced!.z }
  const gapBefore = Math.hypot(fixed!.x - displaced!.x, fixed!.z - displaced!.z)
  bounded.step(DT, zero, zero)
  expect(Math.hypot(fixed!.x - fixedAt.x, fixed!.z - fixedAt.z) < 0.001, 'A leash correction dragged a stationary driver')
  expect(Math.hypot(displaced!.x - displacedAt.x, displaced!.z - displacedAt.z) <= RULES.speed * DT + 0.001, 'A leash correction teleported a driver')
  expect(Math.hypot(fixed!.x - displaced!.x, fixed!.z - displaced!.z) <= gapBefore + 0.001, 'A bounded leash correction increased the gap')

  const idle = squad(2)
  idle.step(DT, { x: 0, z: 1 }, { x: 0, z: 1 })
  expect(!!idle.seats[1], 'A moving second source did not take a seat')
  for (let i = 0; i < 190; i++) idle.step(DT, { x: 0, z: 1 }, zero)
  expect(idle.seats[1] === null && !!idle.seats[0], 'An idle second seat was not released after six seconds')
  idle.step(DT, { x: 0, z: 1 }, { x: 0, z: 1 })
  expect(!!idle.seats[1], 'An idle source could not rejoin without becoming absent first')

  const handoff = squad(2)
  handoff.step(DT, zero, { x: 0, z: 1 })
  const formerOne = handoff.seats[0]!, newOne = handoff.seats[1]!
  for (let i = 0; i < 190; i++) handoff.step(DT, zero, { x: 0, z: 1 })
  expect(handoff.seats[0] === newOne && handoff.seats[1] === null, 'Seat two did not become seat one when seat one left')
  const z = newOne.z
  handoff.step(DT, zero, { x: 0, z: 1 })
  expect(newOne.z > z && handoff.seats[0] !== formerOne, 'The remaining source did not keep control after taking seat one')

  const waiting = squad(1)
  waiting.step(DT, zero, { x: 0, z: 1 })
  for (let i = 0; i < 200; i++) waiting.step(DT, zero, zero)
  expect(waiting.seats[1] === null, 'A waiting second seat was assigned without a rescue')
  const waitingDriver = waiting.seats[0]!
  const rescued: Person = { ...waitingDriver, id: waitingDriver.id + 1000, state: 'lost', x: waitingDriver.x + 0.5, safe: 0, t: 0 }
  waiting.lost.push(rescued)
  waiting.step(DT, zero, zero)
  expect(waiting.seats[1] === rescued && rescued.state === 'team', 'A waiting seat did not take the rescued person')
  waiting.step(DT, { x: 0, z: 1 }, zero)
  expect(waiting.seats[1] === rescued, 'A newly assigned seat inherited an expired idle timer')

  const idleBoarding = squad(2)
  idleBoarding.step(DT, zero, { x: 0, z: 1 })
  const [aboard, remaining] = idleBoarding.seats
  aboard!.state = 'aboard'
  ;(idleBoarding as unknown as { drivers: [Person | null, Person | null] }).drivers[0] = null
  ;(idleBoarding as unknown as { freeSeat: (seat: 0 | 1) => void }).freeSeat(1)
  expect(idleBoarding.seats[0] === remaining && idleBoarding.seats[0]?.state === 'team', 'An aboard passenger was reassigned as the solo driver')

  const replacement = squad(5)
  replacement.step(DT, zero, { x: 0, z: 1 })
  const [oldOne, oldTwo] = replacement.seats
  const own = (replacement as unknown as { groups: [Person[], Person[]] }).groups[0].filter(p => p !== oldOne)
  const nearest = own[1]!
  const farther = own[0]!
  nearest.x = oldOne!.x + 1
  nearest.z = oldOne!.z
  farther.x = oldOne!.x + 5
  farther.z = oldOne!.z
  down(replacement, oldOne!)
  expect(replacement.seats[0] === nearest && replacement.seats[0].state === 'team', 'A fallen driver was not replaced by the nearest follower in the same group')
  expect(replacement.seats[1] === oldTwo, 'The other seat changed when a driver fell')
  expect(!replacement.events.some(e => e.type === 'down' && e.leader), 'A two-player driver fall requested the solo handover pause')

  const safeReplacement = squad(5)
  safeReplacement.step(DT, zero, { x: 0, z: 1 })
  const [fallen, surviving] = safeReplacement.seats
  const followers = (safeReplacement as unknown as { groups: [Person[], Person[]] }).groups[0].filter(p => p !== fallen)
  const tooFar = followers[0]!, within = followers[1]!
  fallen!.x = fallen!.z = 0
  surviving!.x = RULES.leash - 0.5; surviving!.z = 0
  tooFar.x = -1; tooFar.z = 0
  within.x = 2; within.z = 0
  down(safeReplacement, fallen!)
  expect(safeReplacement.seats[0] === within && Math.hypot(within.x - surviving!.x, within.z - surviving!.z) <= RULES.leash, 'A replacement outside the leash was assigned over an eligible follower')

  const crossGroup = squad(3)
  crossGroup.step(DT, zero, { x: 0, z: 1 })
  const [left, right] = crossGroup.seats
  down(crossGroup, right!)
  expect(!!crossGroup.seats[1] && crossGroup.seats[1] !== right && crossGroup.seats[1] !== left, 'An empty group did not borrow a follower from the other group')

  const rescue = squad(2)
  rescue.step(DT, zero, { x: 0, z: 1 })
  const fallenDriver = rescue.seats[0]!, remainingDriver = rescue.seats[1]!
  down(rescue, fallenDriver)
  expect(rescue.seats[0] === null, 'A driverless group did not wait for a rescue')
  const found: Person = { ...remainingDriver, id: remainingDriver.id + 1000, state: 'lost', x: remainingDriver.x + 0.5, safe: 0, t: 0 }
  rescue.lost.push(found)
  rescue.step(DT, zero, zero)
  expect(rescue.seats[0] === found && found.state === 'team', 'The next rescued person did not take the empty seat')

  const bitten = squad(2)
  bitten.step(DT, zero, { x: 0, z: 1 })
  bitten.events.length = 0
  for (const driver of bitten.seats) {
    driver!.safe = 0
    ;(bitten as unknown as { bite: (person: Person, dmg: number) => void }).bite(driver!, 1)
  }
  expect(bitten.events.filter(e => e.type === 'bite').length === 2 && bitten.events.filter(e => e.type === 'bite').every(e => e.leader), 'Bites on both drivers were not marked as driver bites')

  const boarding = squad(2)
  boarding.step(DT, zero, { x: 0, z: 1 })
  const door = boarding.seats[0]!
  boarding.bus = { x: door.x, z: door.z, dir: 1, stopX: door.x, state: 'waiting' }
  for (let i = 0; i < 600 && boarding.over === 'no'; i++) {
    boarding.step(DT, zero, zero)
    expect(boarding.seats.every(p => !p || p.state === 'team'), 'A seat kept control of somebody after boarding')
  }
  expect(boarding.over === 'out' && boarding.seats.every(p => !p), 'The bus did not board the whole squad and clear its drivers')
}

function duoRuns(skillName: string, start = false): void {
  checkDuoRules()
  const skill = SKILL[skillName]!
  const how = (i: number) => trip(PLACES[i % 3], LEADS[i % LEADS.length], i % 3 ? { n: 1 + i % 3, lead: LEADS[(i * 3) % LEADS.length]! } : null)
  const solo = N.map(i => run(1000 + i * 77, skill, how(i)))
  const together = N.map(i => run(1000 + i * 77, skill, start ? pair(how(i)) : how(i), true))
  line(`${skillName} solo`, solo)
  line(`${skillName} duo`, together)
  const soloBus = 100 * solo.filter(r => r.out).length / solo.length, duoBus = 100 * together.filter(r => r.out).length / together.length
  const soloScore = mid(solo.map(r => r.score)), duoScore = mid(together.map(r => r.score)), busDelta = soloBus - duoBus, scoreDelta = (soloScore - duoScore) / Math.max(1, soloScore)
  console.log(`  ${skillName}: on bus ${f(soloBus, 5, 1)}% solo vs ${f(duoBus, 5, 1)}% duo (${(duoBus - soloBus >= 0 ? '+' : '') + (duoBus - soloBus).toFixed(1)} pp); median score ${soloScore} solo vs ${duoScore} duo (${((duoScore - soloScore) / Math.max(1, soloScore) * 100).toFixed(1)}%)`)
  const seatShare = mid(together.map(r => r.t > 0 ? r.twoSeat / r.t : 0))
  console.log(`  ${skillName}: median two-seat road time ${(seatShare * 100).toFixed(1)}%`)
  if (seatShare < 0.8) throw new Error(`${skillName} median two-seat road time is ${(seatShare * 100).toFixed(1)}% (minimum 80%)`)
  // The road is the same for one and for two. Two may have it easier, never much harder.
  if (busDelta > 5) throw new Error(`${skillName} duo bus rate is ${busDelta.toFixed(1)} points below solo (limit 5)`)
  if (scoreDelta > 0.15) throw new Error(`${skillName} duo median score is ${(scoreDelta * 100).toFixed(1)}% below solo (limit 15%)`)
}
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
if (WHAT === 'duo') duoRuns(WHICH)
if (WHAT === 'pair') duoRuns(WHICH, true) // the two of them from the first step
if (WHAT === 'trip') { // how far one squad gets, stop after stop
  let now = N.map(i => trip(PLACES[i % 3], LEADS[i % LEADS.length]))
  for (let stop = 1; stop <= PLACES.length && now.length; stop++) {
    const rows = now.map((h, i) => run(5000 + stop * 991 + i * 77, SKILL[WHICH]!, h))
    line(`${WHICH}, stop ${stop}`, rows)
    now = rows.flatMap(r => r.next ? [r.next] : [])
  }
}
