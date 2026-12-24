// The rules. No screen, no sound: a run is a seed plus a stream of directions, so bots can play
// hundreds of runs in Node and tell us whether the game is fair before a person does.
import { blocked, eachSolid, isFree, nearestRoad, rng } from './map'
import { deal, type Perk, type PerkId, type Taken } from './perks'

export type Cls = 'pistol' | 'shotgun' | 'rifle' | 'smg' | 'medic'
export type ZKind = 'walker' | 'crawler' | 'runner' | 'bloat' | 'stilt' | 'heap' | 'turned'

interface Gun { dmg: number; rate: number; range: number; pellets: number; acc: number; pierce: number; kick: number }
export const GUN: Record<Cls, Gun> = {
  pistol: { dmg: 1.1, rate: 2.3, range: 7.5, pellets: 1, acc: 0.9, pierce: 1, kick: 1.6 },
  shotgun: { dmg: 0.62, rate: 0.8, range: 4.8, pellets: 6, acc: 0.72, pierce: 1, kick: 3.4 },
  rifle: { dmg: 2.6, rate: 0.7, range: 9.5, pellets: 1, acc: 0.95, pierce: 2, kick: 2.6 },
  smg: { dmg: 0.4, rate: 6, range: 6.2, pellets: 1, acc: 0.72, pierce: 1, kick: 0.7 },
  medic: { dmg: 0.9, rate: 1.4, range: 6.5, pellets: 1, acc: 0.88, pierce: 1, kick: 1.2 },
}

interface ZSpec { hp: number; speed: number; r: number; bite: number; reach: number; windup: number; rest: number; score: number; cells: number }
export const ZED: Record<ZKind, ZSpec> = {
  walker: { hp: 3.4, speed: 1.9, r: 0.38, bite: 1, reach: 0.5, windup: 0.42, rest: 0.9, score: 10, cells: 1 },
  crawler: { hp: 2, speed: 2.9, r: 0.36, bite: 1, reach: 0.4, windup: 0.35, rest: 0.9, score: 12, cells: 1 },
  runner: { hp: 2.6, speed: 5.1, r: 0.34, bite: 1, reach: 0.5, windup: 0.32, rest: 1, score: 20, cells: 1 },
  bloat: { hp: 11, speed: 1.7, r: 0.78, bite: 1, reach: 0.5, windup: 0.6, rest: 1.2, score: 40, cells: 3 },
  stilt: { hp: 20, speed: 3.3, r: 0.5, bite: 1, reach: 2.3, windup: 0.75, rest: 1.5, score: 80, cells: 5 },
  heap: { hp: 120, speed: 2.1, r: 1.5, bite: 2, reach: 0.9, windup: 0.8, rest: 1.4, score: 300, cells: 14 },
  turned: { hp: 5, speed: 2.6, r: 0.38, bite: 1, reach: 0.5, windup: 0.4, rest: 0.9, score: 25, cells: 1 },
}

export const RULES = {
  teamMax: 5, hp: 3, speed: 4.5,
  runFire: 0.5, // on the move the squad fires at half pace: stopping is a choice
  busAt: 95, busStop: 101, busLeaves: 145,
  busFar: 34, door: 1.9,
}

export interface Person {
  id: number; cls: Cls; x: number; z: number; vx: number; vz: number; face: number
  hp: number; cool: number; safe: number; state: 'team' | 'lost' | 'down'; t: number; aim: number; healT: number
}
export interface Zed {
  id: number; kind: ZKind; x: number; z: number; vx: number; vz: number; face: number
  hp: number; max: number; wind: number; rest: number; dodge: number; side: number; hurt: number; spill: number; from: number
}
export interface Item { id: number; kind: 'cell' | 'med'; x: number; z: number; t: number; pull: number }
export interface Bus { x: number; z: number; dir: number; stopX: number; state: 'coming' | 'waiting' | 'leaving' }

export type Ev =
  | { type: 'shot'; id: number; cls: Cls; x: number; z: number; tx: number; tz: number; hit: boolean }
  | { type: 'hit'; id: number; x: number; z: number; dx: number; dz: number; power: number }
  | { type: 'kill'; id: number; kind: ZKind; x: number; z: number; dx: number; dz: number }
  | { type: 'swing'; id: number; kind: ZKind }
  | { type: 'bite'; id: number; x: number; z: number; leader: boolean }
  | { type: 'down'; id: number; x: number; z: number; left: number; leader: boolean; alone: boolean }
  | { type: 'turn'; person: number; id: number }
  | { type: 'lost'; id: number; x: number; z: number }
  | { type: 'rescue'; id: number; cls: Cls; n: number }
  | { type: 'item'; kind: Item['kind'] }
  | { type: 'level'; level: number }
  | { type: 'perk'; id: PerkId; cls: Cls | null }
  | { type: 'heal'; id: number }
  | { type: 'boom'; x: number; z: number }
  | { type: 'spawn'; id: number; kind: ZKind }
  | { type: 'bus'; state: Bus['state'] }
  | { type: 'end'; out: boolean }

export interface Input { x: number; z: number }

const JOIN: Cls[] = ['shotgun', 'smg', 'rifle', 'medic']
const LEVELS = [6, 15, 28, 45, 66, 92, 124]

export class Sim {
  t = 0
  team: Person[] = []
  lost: Person[] = []
  fallen: Person[] = []
  zeds: Zed[] = []
  items: Item[] = []
  bus: Bus | null = null
  events: Ev[] = []
  over: 'no' | 'out' | 'dead' = 'no'
  kills = 0
  rescued = 0
  cells = 0
  level = 0
  /** Three cards on offer. While they are up, nothing moves and the clock stands still. */
  offer: Perk[] | null = null
  taken: Taken = {}
  points = 0
  heading = 0
  camp: { x: number; z: number } | null = null
  private r: () => number
  private next = 1
  private spawnT = 1.1
  private lostT = 3.2
  private joined = 0
  private heaps = 0

  constructor(seed: number, camp = 0) {
    this.r = rng(seed)
    this.team.push(this.person('pistol', 0, -1.5, 'team'))
    if (camp > 0) {
      const side = this.r() < 0.5 ? -1 : 1
      const spot = this.free(15 * side, 7.5, 1.4)
      this.camp = spot
      for (let i = 0; i < Math.min(3, camp); i++) this.addZed('turned', spot.x + (i - 1) * 1.4, spot.z + 1.2)
      for (let i = 0; i < 6; i++) this.drop('cell', spot.x + (this.r() - 0.5) * 2.4, spot.z + (this.r() - 0.5) * 2.4)
      this.drop('med', spot.x, spot.z)
    }
  }

  get leader(): Person { return this.team[0] ?? this.fallen[this.fallen.length - 1]! }
  get score(): number { return this.points + Math.floor(this.t) }

  private has(id: PerkId): number { return this.taken[id] ?? 0 }
  get life(): number { return RULES.hp + this.has('life') }
  get speed(): number { return RULES.speed * (1 + this.has('legs') * 0.12) }

  /** Take one of the three. The squad gets a breath before anything can bite again. */
  pick(i: number): Perk | null {
    const p = this.offer?.[i]
    if (!p) return null
    this.taken[p.id] = this.has(p.id) + 1
    this.offer = null
    if (p.id === 'life' || p.id === 'patch') for (const q of this.team) q.hp = this.life
    for (const q of this.team) q.safe = Math.max(q.safe, 0.8)
    this.events.push({ type: 'perk', id: p.id, cls: p.cls ?? null })
    return p
  }

  /** The gun as it is now, with every card on it. */
  gun(cls: Cls): Gun {
    const g = { ...GUN[cls] }, h = (id: PerkId) => this.has(id)
    g.rate *= (1 + h('rate') * 0.2) * (cls === 'smg' ? 1 + h('belt') * 0.4 : 1)
    g.range *= 1 + h('range') * 0.2
    g.dmg *= (1 + this.level * 0.06) * (1 + h('hard') * 0.2)
    if (cls === 'pistol') { g.dmg *= 1 + h('hollow') * 0.6; g.pellets += h('both') }
    if (cls === 'shotgun') { g.pellets += h('shells') * 3; g.dmg *= 1 + h('slam') * 0.3; g.kick *= 1 + h('slam') }
    if (cls === 'rifle') { g.pierce += h('through') * 2; g.dmg *= 1 + h('through') * 0.25 }
    return g
  }

  private person(cls: Cls, x: number, z: number, state: Person['state']): Person {
    return { id: this.next++, cls, x, z, vx: 0, vz: 0, face: 0, hp: this.life, cool: 0.4, safe: 0, state, t: 0, aim: 0, healT: 5 }
  }

  private free(x: number, z: number, r: number): { x: number; z: number } {
    for (let i = 0; i < 24; i++) {
      const a = this.r() * Math.PI * 2, d = i * 0.35
      const px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d
      if (isFree(px, pz, r)) return { x: px, z: pz }
    }
    return { x, z }
  }

  addZed(kind: ZKind, x: number, z: number, from = 0): Zed {
    const s = ZED[kind]
    const grow = kind === 'turned' ? 1 : 1 + Math.max(0, this.t - 25) * 0.022 // keeps pace with the cards
    const zed: Zed = {
      id: this.next++, kind, x, z, vx: 0, vz: 0, face: this.r() * 6.28, hp: s.hp * grow, max: s.hp * grow,
      wind: 0, rest: 0, dodge: 0, side: this.r() < 0.5 ? -1 : 1, hurt: 0, spill: 0, from,
    }
    this.zeds.push(zed)
    this.events.push({ type: 'spawn', id: zed.id, kind })
    return zed
  }

  private drop(kind: Item['kind'], x: number, z: number): void {
    this.items.push({ id: this.next++, kind, x, z, t: 0, pull: 0 })
  }

  step(dt: number, input: Input): void {
    if (this.over !== 'no' || this.offer) return
    if (this.team.length && this.cells >= (LEVELS[this.level] ?? 1e9)) {
      this.level++
      this.offer = deal(this.r, this.team.map(p => p.cls), this.taken)
      this.events.push({ type: 'level', level: this.level })
      return
    }
    this.t += dt
    this.moveTeam(dt, input)
    this.shoot(dt)
    this.moveZeds(dt)
    this.moveFallen(dt)
    this.collect(dt)
    this.strays(dt)
    this.spawn(dt)
    this.driveBus(dt)
    if (!this.team.length) this.finish(false)
  }

  // ---------- people ----------

  private moveTeam(dt: number, input: Input): void {
    const L = this.team[0]
    if (!L) return
    const m = Math.hypot(input.x, input.z)
    const k = m > 1 ? 1 / m : 1
    const ease = 1 - Math.exp(-dt * 14)
    L.vx += (input.x * k * this.speed - L.vx) * ease
    L.vz += (input.z * k * this.speed - L.vz) * ease
    if (m > 0.2) {
      const want = Math.atan2(input.x, input.z)
      this.heading += angle(want - this.heading) * (1 - Math.exp(-dt * 5))
    }
    const still = m < 0.2
    const n = this.team.length - 1
    this.team.forEach((p, i) => {
      p.t += dt
      p.safe = Math.max(0, p.safe - dt)
      if (i > 0) {
        // Moving: a loose wedge behind the leader. Standing: a ring facing out.
        const a = still ? this.heading + Math.PI + ((i - 0.5) / n - 0.5) * Math.PI * 1.7 : this.heading + Math.PI + (i % 2 ? 1 : -1) * (0.35 + 0.28 * Math.floor((i - 1) / 2))
        const d = still ? 1.45 : 1.35 + 0.75 * Math.floor((i - 1) / 2) + (i % 2) * 0.3
        let tx = L.x + Math.sin(a) * d - p.x, tz = L.z + Math.cos(a) * d - p.z
        const td = Math.hypot(tx, tz)
        const sp = Math.min(this.speed * 1.18, td * 4.2)
        if (td > 0.01) { tx = tx / td * sp; tz = tz / td * sp }
        for (const z of this.zeds) {
          const dx = p.x - z.x, dz = p.z - z.z, q = Math.hypot(dx, dz) || 1, safe = ZED[z.kind].r + 1.25
          if (q < safe) { tx += dx / q * (safe - q) * 1.6; tz += dz / q * (safe - q) * 1.6 }
        }
        const e = 1 - Math.exp(-dt * 10)
        p.vx += (tx - p.vx) * e
        p.vz += (tz - p.vz) * e
      }
      p.x += p.vx * dt
      p.z += p.vz * dt
    })
    for (let i = 0; i < this.team.length; i++) for (let j = i + 1; j < this.team.length; j++) {
      const a = this.team[i]!, b = this.team[j]!
      const dx = b.x - a.x, dz = b.z - a.z, q = Math.hypot(dx, dz) || 0.01
      if (q < 0.85) {
        const push = (0.85 - q) * 0.5, w = i === 0 ? 0 : 1
        a.x -= dx / q * push * w; a.z -= dz / q * push * w
        b.x += dx / q * push * (2 - w); b.z += dz / q * push * (2 - w)
      }
    }
    for (const p of this.team) this.slide(p, 0.34)
    const b = this.bus
    if (b) for (const p of this.team) this.slideBus(p, 0.4, b)
  }

  private slide(p: { x: number; z: number }, r: number): boolean {
    let hit = false
    eachSolid(p.x, p.z, c => {
      const dx = p.x - c.x, dz = p.z - c.z, q = Math.hypot(dx, dz) || 0.01, min = c.r + r
      if (q < min) { p.x += dx / q * (min - q); p.z += dz / q * (min - q); hit = true }
    })
    return hit
  }

  private slideBus(p: { x: number; z: number }, r: number, b: Bus): void {
    const hx = 4.9 + r, hz = 1.45 + r, dx = p.x - b.x, dz = p.z - b.z
    if (Math.abs(dx) < hx && Math.abs(dz) < hz) {
      if (hx - Math.abs(dx) < hz - Math.abs(dz)) p.x = b.x + Math.sign(dx || 1) * hx
      else p.z = b.z + Math.sign(dz || 1) * hz
    }
  }

  private shoot(dt: number): void {
    const L = this.team[0]
    const pace = L && Math.hypot(L.vx, L.vz) > 1.5 ? [RULES.runFire, 0.7, 0.88][this.has('steady')]! : 1
    for (const p of this.team) {
      const g = this.gun(p.cls)
      p.cool -= dt * pace
      p.aim = Math.max(0, p.aim - dt)
      let best: Zed | null = null, bd = g.range
      for (const z of this.zeds) {
        const d = Math.hypot(z.x - p.x, z.z - p.z) - ZED[z.kind].r
        if (d < bd && !blocked(p.x, p.z, z.x, z.z)) { bd = d; best = z }
      }
      if (best) {
        p.face = Math.atan2(best.x - p.x, best.z - p.z)
        p.aim = 0.5
        if (p.cool <= 0) { p.cool = 1 / g.rate * (0.92 + this.r() * 0.16); this.fire(p, best, g) }
      } else if (Math.hypot(p.vx, p.vz) > 0.5) {
        p.face += angle(Math.atan2(p.vx, p.vz) - p.face) * (1 - Math.exp(-dt * 12))
      }
      if (p.cls === 'medic') {
        p.healT -= dt
        if (p.healT <= 0) {
          const hurt = this.team.filter(q => q.hp < this.life).sort((a, b) => a.hp - b.hp)[0]
          if (hurt) { hurt.hp = Math.min(this.life, hurt.hp + 1); this.events.push({ type: 'heal', id: hurt.id }); p.healT = 9 / 2 ** this.has('hands') } else p.healT = 1
        }
      }
    }
  }

  private fire(p: Person, target: Zed, g: Gun): void {
    const base = Math.atan2(target.x - p.x, target.z - p.z)
    for (let i = 0; i < g.pellets; i++) {
      const fan = g.pellets > 1 ? ((i + 0.5) / g.pellets - 0.5) * (p.cls === 'pistol' ? 0.22 : 0.62) : 0
      const a = base + fan + (this.r() < g.acc ? 0 : (this.r() - 0.5) * 0.5)
      const dx = Math.sin(a), dz = Math.cos(a)
      const hits = this.zeds
        .map(z => {
          const ex = z.x - p.x, ez = z.z - p.z, along = ex * dx + ez * dz
          return { z, along, off: Math.abs(ex * dz - ez * dx) }
        })
        .filter(h => h.along > 0 && h.along < g.range + 1 && h.off < ZED[h.z.kind].r + 0.16)
        .sort((u, v) => u.along - v.along)
        .slice(0, g.pierce)
      const end = hits.length === g.pierce || (hits.length && g.pierce === 1) ? hits[hits.length - 1]!.along : g.range + 1
      this.events.push({ type: 'shot', id: p.id, cls: p.cls, x: p.x, z: p.z, tx: p.x + dx * end, tz: p.z + dz * end, hit: hits.length > 0 })
      for (const h of hits) this.hurt(h.z, g.dmg, dx, dz, g.kick)
    }
  }

  private hurt(z: Zed, dmg: number, dx: number, dz: number, kick: number): void {
    if (z.hp <= 0) return
    const s = ZED[z.kind]
    z.hp -= dmg
    z.hurt = 0.12
    const mass = z.kind === 'heap' ? 0.05 : z.kind === 'bloat' || z.kind === 'stilt' ? 0.3 : 1
    z.vx += dx * kick * mass
    z.vz += dz * kick * mass
    if (mass === 1 && kick > 1.5) z.wind = 0
    this.events.push({ type: 'hit', id: z.id, x: z.x, z: z.z, dx, dz, power: dmg })
    if (z.kind === 'heap') {
      z.spill += dmg
      if (z.spill > 17 && this.zeds.length < 17) { z.spill = 0; for (let i = 0; i < 2; i++) this.addZed('crawler', z.x + (this.r() - 0.5) * 3, z.z + (this.r() - 0.5) * 3) }
    }
    if (z.hp > 0) return
    this.kills++
    this.points += s.score
    this.events.push({ type: 'kill', id: z.id, kind: z.kind, x: z.x, z: z.z, dx, dz })
    for (let i = 0; i < s.cells; i++) this.drop('cell', z.x + (this.r() - 0.5) * (0.4 + s.r * 1.6), z.z + (this.r() - 0.5) * (0.4 + s.r * 1.6))
    if (z.kind === 'heap' || (z.kind !== 'crawler' && this.r() < 0.05)) this.drop('med', z.x, z.z)
    if (z.kind === 'bloat') this.boom(z.x, z.z)
  }

  private boom(x: number, z: number): void {
    this.events.push({ type: 'boom', x, z })
    for (const o of [...this.zeds]) {
      const d = Math.hypot(o.x - x, o.z - z)
      if (o.hp > 0 && d < 3 + ZED[o.kind].r) this.hurt(o, 4, (o.x - x) / (d || 1), (o.z - z) / (d || 1), 6)
    }
    for (const p of [...this.team]) if (Math.hypot(p.x - x, p.z - z) < 2.1) this.bite(p, 1)
  }

  private bite(p: Person, dmg: number): void {
    if (p.safe > 0 || p.state === 'down') return
    const alone = p.state === 'lost'
    p.hp -= dmg
    p.safe = 1.1
    const leader = p === this.team[0]
    this.events.push({ type: 'bite', id: p.id, x: p.x, z: p.z, leader })
    if (p.hp > 0) return
    p.state = 'down'
    p.t = 0
    this.team = this.team.filter(q => q !== p)
    this.lost = this.lost.filter(q => q !== p)
    this.fallen.push(p)
    if (leader && this.team[0]) for (const q of this.team) q.safe = Math.max(q.safe, 1.4)
    this.events.push({ type: 'down', id: p.id, x: p.x, z: p.z, left: this.team.length, leader, alone })
  }

  // ---------- the dead ----------

  private moveZeds(dt: number): void {
    const prey = [...this.team, ...this.lost]
    for (const z of this.zeds) {
      const s = ZED[z.kind]
      z.hurt = Math.max(0, z.hurt - dt)
      z.rest = Math.max(0, z.rest - dt)
      z.dodge = Math.max(0, z.dodge - dt)
      let best: Person | null = null, bd = 1e9
      for (const p of prey) {
        if (p.state === 'down') continue
        const d = Math.hypot(p.x - z.x, p.z - z.z) + (p.state === 'lost' ? 4 : 0)
        if (d < bd) { bd = d; best = p }
      }
      let wx = 0, wz = 0
      if (best) {
        const dx = best.x - z.x, dz = best.z - z.z, d = Math.hypot(dx, dz) || 0.01
        const near = s.r + 0.34 + s.reach
        z.face += angle(Math.atan2(dx, dz) - z.face) * (1 - Math.exp(-dt * (z.wind > 0 ? 2 : 7)))
        if (z.wind > 0) {
          z.wind -= dt
          if (z.wind <= 0) {
            z.rest = s.rest
            if (z.kind === 'bloat') { this.hurt(z, z.hp + 1, 0, 0, 0); continue }
            for (const p of [...prey]) {
              const ex = p.x - z.x, ez = p.z - z.z, e = Math.hypot(ex, ez)
              const front = Math.abs(angle(Math.atan2(ex, ez) - z.face)) < 0.9
              if (e < near + 0.25 && (front || e < s.r + 0.5)) { this.bite(p, s.bite); if (z.kind !== 'heap' && z.kind !== 'stilt') break }
            }
          }
        } else if (d < near && z.rest <= 0) {
          z.wind = s.windup
          this.events.push({ type: 'swing', id: z.id, kind: z.kind })
        } else if (d > near * 0.8) {
          const sp = s.speed * (z.rest > 0 ? 0.35 : 1)
          wx = dx / d * sp; wz = dz / d * sp
          if (z.dodge > 0) { const q = wx; wx = wx * 0.25 + wz * z.side; wz = wz * 0.25 - q * z.side }
        }
      }
      for (const o of this.zeds) {
        if (o === z) continue
        const dx = z.x - o.x, dz = z.z - o.z, q = Math.hypot(dx, dz) || 0.01, min = s.r + ZED[o.kind].r + 0.35
        if (q < min) { wx += dx / q * (min - q) * 5; wz += dz / q * (min - q) * 5 }
      }
      const e = 1 - Math.exp(-dt * 7)
      z.vx += (wx - z.vx) * e
      z.vz += (wz - z.vz) * e
      z.x += z.vx * dt
      z.z += z.vz * dt
      if (z.kind !== 'heap' && this.slide(z, s.r) && z.dodge <= 0) z.dodge = 0.7
      if (this.bus) this.slideBus(z, s.r, this.bus)
    }
    this.zeds = this.zeds.filter(z => z.hp > 0)
  }

  /** The bitten get back up, on the other side. */
  private moveFallen(dt: number): void {
    for (const p of this.fallen) {
      p.t += dt
      if (p.t > 3.4 && p.state === 'down' && this.team.length) {
        p.state = 'lost'
        const z = this.addZed('turned', p.x, p.z, p.id)
        this.events.push({ type: 'turn', person: p.id, id: z.id })
      }
    }
    this.fallen = this.fallen.filter(p => p.state === 'down')
  }

  // ---------- things on the ground ----------

  private collect(dt: number): void {
    for (const it of this.items) {
      it.t += dt
      let best = 1e9, who: Person | null = null
      for (const p of this.team) { const d = Math.hypot(p.x - it.x, p.z - it.z); if (d < best) { best = d; who = p } }
      if (!who) continue
      if (it.kind === 'med' && !this.team.some(p => p.hp < this.life)) { it.pull = 0; continue }
      if (best < 2.3 * 2 ** this.has('magnet') || it.pull > 0) {
        it.pull = Math.min(1, it.pull + dt * 3)
        const v = 4 + it.pull * 12, d = Math.max(best, 0.01)
        it.x += (who.x - it.x) / d * v * dt
        it.z += (who.z - it.z) / d * v * dt
      }
      if (best < 0.45) {
        it.t = -1
        this.events.push({ type: 'item', kind: it.kind })
        if (it.kind === 'med') {
          for (const p of this.team) p.hp = this.life
        } else {
          this.cells++
          this.points += 2
        }
      }
    }
    this.items = this.items.filter(i => i.t >= 0 && i.t < 40)
  }

  get levelProgress(): number {
    const from = this.level ? LEVELS[this.level - 1]! : 0, to = LEVELS[this.level]
    return to ? (this.cells - from) / (to - from) : 1
  }

  private strays(dt: number): void {
    const L = this.team[0]
    if (!L) return
    this.lostT -= dt
    if (this.lostT <= 0 && !this.lost.length && this.team.length < RULES.teamMax && this.t < RULES.busLeaves - 12) {
      const a = this.joined === 0 ? (this.r() < 0.5 ? 0.35 : Math.PI - 0.35) : this.r() * Math.PI * 2
      const d = this.joined === 0 ? 10 : 14 + this.r() * 5
      const s = this.free(L.x + Math.cos(a) * d, L.z + Math.sin(a) * d, 0.8)
      const cls = JOIN.find(c => !this.team.some(p => p.cls === c)) ?? 'pistol'
      const p = this.person(cls, s.x, s.z, 'lost')
      this.lost.push(p)
      this.events.push({ type: 'lost', id: p.id, x: p.x, z: p.z })
      // Whoever is out there alone has already been noticed.
      for (let i = 0; i < Math.min(4, this.joined + (this.t > 60 ? 1 : 0), 15 - this.zeds.length); i++) {
        const b = this.r() * 6.28, q = this.free(s.x + Math.sin(b) * 5, s.z + Math.cos(b) * 5, 0.5)
        this.addZed(this.r() < 0.6 ? 'walker' : 'crawler', q.x, q.z)
      }
    }
    for (const p of [...this.lost]) {
      p.t += dt
      p.safe = Math.max(0, p.safe - dt)
      if (Math.hypot(p.x - L.x, p.z - L.z) < 1.5) {
        this.lost = this.lost.filter(q => q !== p)
        p.state = 'team'
        p.hp = this.life
        p.safe = 1
        this.team.push(p)
        this.joined++
        this.rescued++
        this.points += 50
        this.lostT = 9 + this.joined * 2
        this.events.push({ type: 'rescue', id: p.id, cls: p.cls, n: this.team.length })
      } else if (Math.hypot(p.x - L.x, p.z - L.z) > 34) {
        this.lost = this.lost.filter(q => q !== p)
        this.lostT = 2
      }
    }
    if (!this.lost.length && this.lostT < -1) this.lostT = 6
  }

  /** Few at first, never dozens. The crowd grows by one body every ten seconds or so. */
  private spawn(dt: number): void {
    const L = this.team[0]
    if (!L) return
    this.spawnT -= dt
    const t = this.t
    const want = Math.min(14, 1 + t * 0.125 + (this.team.length - 1) * 1.2) + (t > RULES.busLeaves ? (t - RULES.busLeaves) * 1.6 : 0)
    if (t > 82 && this.heaps === 0) { this.heaps = 1; this.place('heap', L, 15) }
    if (t > 128 && this.heaps === 1) { this.heaps = 2; this.place('heap', L, 16) }
    if (this.spawnT > 0 || this.zeds.length >= want) return
    this.spawnT = t > RULES.busLeaves ? 0.15 : Math.max(0.3, 2.3 - t * 0.02)
    const roll = this.r()
    let kind: ZKind = 'walker'
    if (t > 52 && roll < 0.1 && this.zeds.filter(z => z.kind === 'stilt').length < 1 + Math.floor(t / 90)) kind = 'stilt'
    else if (t > 36 && roll < 0.22 && this.zeds.filter(z => z.kind === 'bloat').length < 2) kind = 'bloat'
    else if (t > 24 && roll < 0.42) kind = 'runner'
    else if (t > 12 && roll < 0.6) kind = 'crawler'
    this.place(kind, L, t < 3 ? 8 : 13 + this.r() * 2.5)
  }

  private place(kind: ZKind, L: Person, d: number): void {
    // Mostly ahead of where the squad is heading, so running in a line is not a plan.
    const a = this.heading + (this.r() + this.r() - 1) * Math.PI * 1.15
    const s = this.free(L.x + Math.sin(a) * d, L.z + Math.cos(a) * d, ZED[kind].r + 0.1)
    this.addZed(kind, s.x, s.z)
  }

  // ---------- the bus ----------

  private driveBus(dt: number): void {
    const L = this.team[0]
    if (!L) return
    if (!this.bus && this.t > RULES.busAt) {
      const dir = this.r() < 0.5 ? -1 : 1, stopX = L.x + dir * RULES.busFar * 0.75
      const z = nearestRoad(L.z) - 2.3
      this.bus = { x: stopX + dir * 60, z, dir: -dir, stopX, state: 'coming' }
      this.events.push({ type: 'bus', state: 'coming' })
    }
    const b = this.bus
    if (!b) return
    const gone = b.state === 'leaving'
    if (b.state === 'coming') {
      const left = Math.abs(b.stopX - b.x)
      b.x += b.dir * Math.min(17, 1.2 + left * 1.6) * dt
      if (left < 0.4) { b.state = 'waiting'; this.events.push({ type: 'bus', state: 'waiting' }) }
    } else if (gone) b.x += b.dir * 15 * dt
    else if (this.t > RULES.busLeaves) { b.state = 'leaving'; this.events.push({ type: 'bus', state: 'leaving' }) }
    if (b.state !== 'waiting') {
      for (const z of [...this.zeds]) if (Math.abs(z.x - b.x) < 5.6 && Math.abs(z.z - b.z) < 1.9 + ZED[z.kind].r) this.hurt(z, 40, b.dir, 0, 9)
    } else if (Math.hypot(Math.max(0, Math.abs(L.x - b.x) - 4.9), Math.max(0, Math.abs(L.z - b.z) - 1.45)) < RULES.door) this.finish(true)
  }

  private finish(out: boolean): void {
    if (this.over !== 'no') return
    this.over = out ? 'out' : 'dead'
    if (out) this.points += this.team.length * 250
    this.events.push({ type: 'end', out })
  }
}

export function angle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2
  while (a < -Math.PI) a += Math.PI * 2
  return a
}

/** The autopilot: plays the attract screen, and measures the difficulty. `skill` goes from 0 to 1. */
export function pilot(s: Sim, skill: number, wobble: number): Input {
  const L = s.team[0]
  if (!L) return { x: 0, z: 0 }
  let x = 0, z = 0
  let goal: { x: number; z: number } | null = null
  if (s.bus && s.bus.state === 'waiting') goal = { x: s.bus.x, z: s.bus.z }
  else if (s.lost[0]) goal = s.lost[0]
  else {
    let bd = 9
    for (const i of s.items) { const d = Math.hypot(i.x - L.x, i.z - L.z); if (d < bd) { bd = d; goal = i } }
  }
  if (goal) { const d = Math.hypot(goal.x - L.x, goal.z - L.z) || 1; x += (goal.x - L.x) / d * 0.9; z += (goal.z - L.z) / d * 0.9 }
  for (const q of s.zeds) {
    const dx = L.x - q.x, dz = L.z - q.z, d = Math.max(0.3, Math.hypot(dx, dz) - ZED[q.kind].r - ZED[q.kind].reach * 0.6)
    const care = (1.2 + skill * 2.6) * (q.kind === 'heap' ? 1.6 : 1)
    if (d < care + 1.5) {
      const f = Math.pow(care / d, 1.6) * (0.35 + skill * 0.65)
      x += dx / (d + 0.3) * f + dz / (d + 0.3) * f * 0.45
      z += dz / (d + 0.3) * f - dx / (d + 0.3) * f * 0.45
    }
  }
  eachSolid(L.x, L.z, c => {
    const dx = L.x - c.x, dz = L.z - c.z, d = Math.hypot(dx, dz) || 1
    if (d < c.r + 1.1) { x += dx / d * 0.8 + dz / d * 0.5; z += dz / d * 0.8 - dx / d * 0.5 }
  })
  x += Math.sin(wobble * 1.3) * (1 - skill) * 0.9
  z += Math.cos(wobble * 0.9) * (1 - skill) * 0.9
  const m = Math.hypot(x, z)
  return m < 0.18 ? { x: 0, z: 0 } : { x: x / m, z: z / m }
}
