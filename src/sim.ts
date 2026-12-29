// The rules. No screen, no sound: a run is a seed plus a stream of directions, so bots can play
// hundreds of runs in Node and tell us whether the game is fair before a person does.
import { blocked, depth, eachSolid, isFree, nearestRoad, rng, setPlace, solidsNear } from './map'
import { along, brew, front, inLane, type Peril, wayOut } from './peril'
import { deal, PERK, type Perk, type PerkId, type Taken } from './perks'
import { type Place, STOP } from './places'

export type Cls = 'pistol' | 'shotgun' | 'rifle' | 'smg' | 'medic' | 'launcher' | 'flamer' | 'crossbow' | 'coil' | 'fists' | 'needles'
export type ZKind = 'walker' | 'crawler' | 'runner' | 'bloat' | 'stilt' | 'heap' | 'turned' | 'surfer' | 'diver' | 'hull' | 'skier' | 'climber' | 'snowball'

/** `way` is what leaves the hand: a bullet unless it says otherwise. `pierce` counts bodies: for the coil, how many the spark visits. */
interface Gun { dmg: number; rate: number; range: number; pellets: number; acc: number; pierce: number; kick: number; way?: 'lob' | 'flame' | 'arc' | 'fist'; blast?: number; pin?: number; burn?: number; wide?: number }
export const GUN: Record<Cls, Gun> = {
  pistol: { dmg: 1.1, rate: 2.3, range: 7.5, pellets: 1, acc: 0.9, pierce: 1, kick: 1.6 },
  shotgun: { dmg: 0.62, rate: 0.8, range: 4.8, pellets: 6, acc: 0.72, pierce: 1, kick: 3.4 },
  rifle: { dmg: 2.6, rate: 0.7, range: 9.5, pellets: 1, acc: 0.95, pierce: 2, kick: 2.6 },
  smg: { dmg: 0.4, rate: 6, range: 6.2, pellets: 1, acc: 0.72, pierce: 1, kick: 0.7 },
  medic: { dmg: 0.9, rate: 1.4, range: 6.5, pellets: 1, acc: 0.88, pierce: 1, kick: 1.2 },
  launcher: { dmg: 2.7, rate: 0.55, range: 8.5, pellets: 1, acc: 1, pierce: 1, kick: 4, way: 'lob', blast: 1.8 },
  flamer: { dmg: 0.3, rate: 6, range: 3.7, pellets: 1, acc: 1, pierce: 9, kick: 0.25, way: 'flame', burn: 1.6, wide: 0.4 },
  crossbow: { dmg: 2.5, rate: 0.95, range: 8.6, pellets: 1, acc: 0.97, pierce: 1, kick: 1, pin: 0.9 },
  coil: { dmg: 1.05, rate: 1.25, range: 5.6, pellets: 1, acc: 1, pierce: 3, kick: 0.6, way: 'arc', pin: 0.25 },
  fists: { dmg: 2.5, rate: 2.1, range: 1.15, pellets: 1, acc: 1, pierce: 9, kick: 5.5, way: 'fist', wide: 0.95 },
  needles: { dmg: 0.85, rate: 1.15, range: 7.4, pellets: 3, acc: 0.92, pierce: 1, kick: 0.5, pin: 1.4 },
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
  surfer: { hp: 3, speed: 2.15, r: 0.38, bite: 1, reach: 0.5, windup: 0.4, rest: 0.9, score: 10, cells: 1 },
  diver: { hp: 15, speed: 1.6, r: 0.66, bite: 1, reach: 0.6, windup: 0.6, rest: 1.2, score: 60, cells: 4 },
  hull: { hp: 115, speed: 1.9, r: 1.5, bite: 1, reach: 0.8, windup: 0.8, rest: 1.3, score: 300, cells: 14 },
  skier: { hp: 2.6, speed: 6.6, r: 0.36, bite: 1, reach: 0.45, windup: 0.16, rest: 1.1, score: 25, cells: 1 },
  climber: { hp: 21, speed: 2.1, r: 0.6, bite: 1, reach: 1.1, windup: 0.7, rest: 1.3, score: 80, cells: 5 },
  snowball: { hp: 115, speed: 4.6, r: 1.5, bite: 1, reach: 0.4, windup: 0.8, rest: 1.4, score: 300, cells: 14 },
}
export const isBoss = (k: ZKind): boolean => k === 'heap' || k === 'hull' || k === 'snowball'
/** How much a hit moves them. */
const MASS: Partial<Record<ZKind, number>> = { heap: 0.05, hull: 0.05, snowball: 0.09, bloat: 0.3, stilt: 0.3, diver: 0.25, climber: 0.25 }

export const RULES = {
  teamMax: 5, hp: 3, speed: 4.5, /** How far apart two people can get. More, and a phone held upright could not show them both. */ leash: 11,
  runFire: 0.5, // on the move the squad fires at half pace: stopping is a choice
  busAt: 95, busStop: 101, busLeaves: 145,
  /** Miss it and there is another: `again` seconds later, and it waits less, and less, and less. */
  again: 12, waits: [19, 16, 13, 11], buses: 2, // `buses`: how many come by on an event floor, where a turn has to end
  busFar: 34, door: 1.9,
  chain: 2.6, // seconds without a kill before a streak ends
  supplyAt: 40,
  seat: 250, full: 500, // what each person on the bus is worth, and what it adds when nobody from the squad is missing
  late: 0.5, // every bus you let go by, everything is worth this much of what it was: missing it is never a plan
  perilAt: 60,
  rest: 250, // what it is worth to lay the last driver to rest
}
/** The stretch between two stops: the squad on the roof, and the bus is yours. */
export const RIDE = { len: 150, speed: 15.5, half: 1.45, nose: 4.9, side: 2.9 }
/** Where each of them stands on the roof: along the bus, then across it. */
export const ROOF: [number, number][] = [[2.9, 0], [1.55, 0.25], [0.1, -0.1], [-1.25, 0.25], [-2.7, -0.1]]
/** What a streak is worth: nothing extra for four, half as much again from five, four times at thirty. */
export const streak = (n: number): number => 1 + Math.min(3, Math.floor(n / 5) * 0.5)

export interface Person {
  id: number; cls: Cls; x: number; z: number; vx: number; vz: number; face: number
  hp: number; cool: number; safe: number; state: 'team' | 'lost' | 'down' | 'aboard'; t: number; aim: number; healT: number
}
export interface Zed {
  id: number; kind: ZKind; x: number; z: number; vx: number; vz: number; face: number
  hp: number; max: number; wind: number; rest: number; dodge: number; side: number; hurt: number; spill: number; from: number
  /** Whoever drove here last, with their name on: still waiting at the camp, or already up. */
  named: 'waits' | 'up' | null; cls: Cls | null
  /** Pointed out by Dot, until then; already caught fire from someone else once. */
  spot: number; lit: boolean
  /** Seconds left of: burning, being nailed to the ground, a charge (and until the next one). */
  burn: number; pin: number; dash: number; again: number; dx: number; dz: number
  /** Seconds since Aria's needles went in; 0 when nothing of hers holds them. */
  sewn: number
}
export interface Shell { x: number; z: number; t: number; dmg: number; blast: number; kick: number; burn: number; pin: number }
export interface Item { id: number; kind: 'cell' | 'med'; x: number; z: number; t: number; pull: number }
export interface Bus { x: number; z: number; dir: number; stopX: number; state: 'riding' | 'coming' | 'waiting' | 'leaving' }

export type Ev =
  | { type: 'shot'; id: number; cls: Cls; x: number; z: number; tx: number; tz: number; hit: boolean }
  | { type: 'hit'; id: number; x: number; z: number; dx: number; dz: number; power: number }
  | { type: 'kill'; id: number; kind: ZKind; x: number; z: number; dx: number; dz: number }
  | { type: 'swing'; id: number; kind: ZKind }
  | { type: 'bite'; id: number; x: number; z: number; leader: boolean }
  | { type: 'down'; id: number; x: number; z: number; left: number; leader: boolean; alone: boolean }
  | { type: 'turn'; person: number; id: number }
  | { type: 'lost'; id: number; x: number; z: number }
  /** `ahead`: the squad was full, so this one goes on to the stop alone. */
  | { type: 'rescue'; id: number; cls: Cls; n: number; ahead: boolean; gain: number }
  /** One more on the bus. Without an id: everyone who went on ahead, at once. */
  | { type: 'aboard'; id: number; n: number; gain: number }
  | { type: 'item'; kind: Item['kind']; x: number; z: number }
  | { type: 'level'; level: number }
  | { type: 'perk'; id: PerkId; cls: Cls | null }
  | { type: 'heal'; id: number }
  | { type: 'boom'; x: number; z: number }
  | { type: 'spawn'; id: number; kind: ZKind }
  | { type: 'lob'; id: number; tx: number; tz: number; dur: number }
  | { type: 'blast'; x: number; z: number; r: number }
  | { type: 'flame'; id: number; face: number; range: number }
  | { type: 'arc'; id: number; pts: [number, number][] }
  | { type: 'punch'; id: number; hits: number }
  | { type: 'sewn'; id: number; x: number; z: number }
  | { type: 'charge'; id: number; kind: ZKind }
  | { type: 'bank'; n: number; mult: number; gain: number; broken: boolean }
  | { type: 'supply'; x: number; z: number }
  | { type: 'opened' }
  | { type: 'saved'; id: number }
  | { type: 'bus'; state: Bus['state'] }
  | { type: 'peril'; peril: Peril }
  | { type: 'crash'; x: number; z: number; r: number }
  | { type: 'swept'; id: number; x: number; z: number }
  | { type: 'shove'; id: number; r: number }
  | { type: 'wake'; id: number }
  | { type: 'rest'; x: number; z: number; gain: number }
  | { type: 'bump'; x: number; z: number }
  | { type: 'arrive' }
  | { type: 'end'; out: boolean }

export interface Input { x: number; z: number }

/** Everyone who can be driving when a trip begins. The order is the order of the queue. */
export const LEADS: Cls[] = ['pistol', 'needles', 'crossbow', 'fists', 'smg', 'flamer', 'rifle', 'coil', 'shotgun', 'launcher', 'medic']
/** What a trip carries from one stop to the next. */
export interface Trip { /** Two people start it together: there are two to drive from the first step. */ two?: boolean; /** Somebody has already come for the second pair of hands. */ guest?: boolean; /** An event floor: the last bus is the last bus. */ booth?: boolean; stop: number; place: Place; squad: Cls[]; /** Everyone on the bus who has no place in the squad yet. */ inside: Cls[]; seen: Cls[]; taken: Taken; level: number; points: number; camp: Camp | null; seed: number | null }
/** What the last one to fall here left behind: how many they had found, and who they were. */
export interface Camp { n: number; lead: Cls }
/** `seed` fixes the whole trip, stop after stop: that is how everyone gets the same road on the same day. */
export const trip = (place: Place = 'meadow', lead: Cls = 'pistol', camp: Camp | null = null, seed: number | null = null): Trip => ({ stop: 0, place, squad: [lead], inside: [], seen: [lead], taken: {}, level: 0, points: 0, camp, seed })
/** The same trip for two people: whoever is next in the queue comes along. */
export const pair = (how: Trip): Trip => { const lead = how.squad[0]!, squad = [lead, LEADS[(LEADS.indexOf(lead) + 1) % LEADS.length]!]; return { ...how, squad, seen: [...squad], two: true, guest: true } }
/** Two people who start together have this long before anybody counts as gone, on top of the six seconds. */
const SIT = 9
const LEVELS = [6, 15, 28, 45, 66, 92, 124]

export class Sim {
  t = 0
  team: Person[] = []
  private drivers: [Person | null, Person | null] = [null, null]
  private groups: [Person[], Person[]] = [[], []]
  /** Two people are driving, or one is and another has asked to. For the screen to read, like `swapped`: seat one is in the second hand. */
  duo = false
  pendingSecond = false
  /** Somebody came for the second pair of hands, instead of being found on the road. Once a trip. */
  guest = false
  private secondPresent = false
  swapped = false
  private seatClock = 0
  private lastMove: [number, number] = [0, 0]
  private headingTwo = 0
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
  /** Kills in a row without a bite: they wait here, and are paid when the streak ends. */
  chain = { n: 0, pot: 0, t: 0 }
  best = 0
  supply: { x: number; z: number; t: number } | null = null
  shells: Shell[] = []
  heading = 0
  camp: { x: number; z: number } | null = null
  /** Was the last driver laid to rest? Null when there is nobody to lay. */
  rested: boolean | null = null
  peril: Peril | null = null
  /** Found while the squad was full: they go on to the stop alone, and `going` are the ones still in sight. */
  ahead: Cls[] = []
  going: Person[] = []
  /** On the bus since an earlier stop, waiting for a place in the squad. */
  readonly inside: Cls[]
  /** The door is open and everyone is getting on. The clock has stopped, and nothing can bite them any more. */
  climb: { t: number; wait: number; n: number } | null = null
  /** Where the points of this stop came from. */
  tally = { dead: 0, rest: 0, bus: 0, full: 0, found: 0, road: 0 }
  /** On the way in, before the clock starts. */
  ride: { t: number; v: number; bump: number; spawn: number } | null = null
  readonly place: Place
  readonly stop: number
  readonly before: number
  readonly seen: Cls[]
  /** Chance comes in separate streams: how well you shoot must not change who is out there, or what falls from the sky. */
  private r: () => number
  private who: () => number
  private deck: () => number
  private crowd: () => number
  private sky: () => number
  private daily: number | null
  private next = 1
  private spawnT = 1.1
  private lostT = 3.2
  private joined = 0
  /** Buses missed so far: how much worse it has got. */
  missed = 0
  /** When the next one comes, stops, and leaves without you. */
  bell = { at: RULES.busAt, stop: RULES.busStop, leaves: RULES.busLeaves }
  private booth: boolean
  private bosses = 0
  private bossAt: number
  private perilAt = RULES.perilAt
  private supplyAt = RULES.supplyAt
  private spared = false
  private queue: Cls[]
  private from: number
  /** Up to this id, they came on the bus. */
  private rode: number

  constructor(seed: number, how: Trip = trip()) {
    this.r = rng(seed)
    ;[this.who, this.deck, this.crowd, this.sky] = [11, 23, 37, 53].map(k => rng(seed ^ k * 0x9e3779b1)) as [() => number, () => number, () => number, () => number]
    this.daily = how.seed
    this.booth = !!how.booth
    this.bossAt = 82 - Math.min(20, how.stop * 6)
    this.place = how.place
    this.stop = how.stop
    this.points = this.before = how.points
    this.from = how.level
    this.taken = { ...how.taken }
    this.seen = [...how.seen]
    this.inside = [...how.inside]
    this.rode = how.stop ? how.squad.length : 0
    setPlace(how.place)
    how.squad.forEach((c, i) => this.team.push(this.person(c, how.two ? i * 4.4 - 2.2 : i ? (i % 2 ? 1.1 : -1.1) : 0, how.stop ? 1.4 + i * 0.4 : -1.5 + i * 0.4, 'team')))
    this.drivers[0] = this.team[0] ?? null
    this.groups[0] = [...this.team]
    this.guest = !!how.guest
    if (how.two) { this.startDuo(); this.lastMove = [SIT, SIT] }
    // Whoever has not been met yet comes first. Doc never comes first of all: nobody is hurt yet.
    const order = LEADS.map(c => [this.who() + (this.seen.includes(c) ? 10 : 0) + (c === 'medic' && !how.stop ? 0.5 : 0), c] as const).sort((a, b) => a[0] - b[0]).map(q => q[1])
    this.queue = order
    // Any stop but the first begins as the last one ended: with the bus.
    if (how.stop) {
      const dir = this.who() < 0.5 ? -1 : 1
      this.bus = { x: -dir * RIDE.len, z: -2.3, dir, stopX: 0, state: 'riding' }
      this.ride = { t: 0, v: RIDE.speed, bump: 0, spawn: 0.5 }
      this.load()
      this.seat()
    }
    const camp = how.camp
    if (camp) {
      const side = this.who() < 0.5 ? -1 : 1
      const spot = this.free(15 * side, 7.5, 1.4)
      this.camp = spot
      for (let i = 0; i < Math.min(2, camp.n - 1); i++) this.addZed('turned', spot.x + (i * 2 - 1) * 1.5, spot.z + 1.2)
      const last = this.addZed('turned', spot.x, spot.z + 1.9)
      last.named = 'waits'
      last.cls = camp.lead
      last.hp = last.max = 15 * 1.7 ** this.stop
      this.rested = false
      for (let i = 0; i < 6; i++) this.drop('cell', spot.x + (this.r() - 0.5) * 2.4, spot.z + (this.r() - 0.5) * 2.4)
      this.drop('med', spot.x, spot.z)
    }
  }

  get leader(): Person { return this.drivers[0] ?? this.drivers[1] ?? this.team[0] ?? this.fallen[this.fallen.length - 1]! }
  get seats(): [Person | null, Person | null] { return [this.drivers[0], this.drivers[1]] }
  driver(seat: 0 | 1 = 0): Person | null {
    if (seat === 0) return this.drivers[0] ?? this.drivers[1] ?? this.team[0] ?? null
    if (this.drivers[1]) return this.drivers[1]
    const first = this.drivers[0] ?? this.team[0]
    return first ? this.team.filter(p => p !== first).sort((a, b) => Math.hypot(b.x - first.x, b.z - first.z) - Math.hypot(a.x - first.x, a.z - first.z))[0] ?? null : null
  }
  private get middle(): { x: number; z: number } {
    const a = this.drivers[0] ?? this.drivers[1] ?? this.team[0] ?? this.fallen[this.fallen.length - 1]
    const b = this.duo && this.drivers[0] && this.drivers[1] ? this.drivers[1] : null
    return a ? { x: b ? (a.x + b.x) * 0.5 : a.x, z: b ? (a.z + b.z) * 0.5 : a.z } : { x: 0, z: 0 }
  }
  get score(): number { return this.points + this.chain.pot + Math.floor(this.t) }
  /** People on the bus who were not on it when it got here. */
  get fresh(): number { return this.team.filter(p => p.id > this.rode).length + this.ahead.length }
  /** Whoever got on the bus is still on it at the next stop. Five of them go out again, and whoever is inside takes the place of anyone who fell. */
  onward(place: Place, camp: Camp | null = null): Trip {
    const all = [...this.team.map(p => p.cls), ...this.inside, ...this.ahead]
    return { booth: this.booth, guest: this.guest, stop: this.stop + 1, place, squad: all.slice(0, RULES.teamMax), inside: all.slice(RULES.teamMax), seen: this.seen, taken: { ...this.taken }, level: this.from + this.level, points: this.score, camp, seed: this.daily === null ? null : (Math.imul(this.daily, 48271) + 9) >>> 0 }
  }
  private worth(n: number): number { return Math.ceil(n * RULES.late ** this.missed) }
  private pay(what: keyof Sim['tally'], n: number): number { this.tally[what] += n; this.points += n; return n }

  private has(id: PerkId): number { return this.taken[id] ?? 0 }
  /** A card for two, or for one place: taken, and everything it needs is here. */
  on(id: PerkId): boolean {
    const p = PERK[id], here = (c?: Cls) => !c || this.team.some(q => q.cls === c)
    return this.has(id) > 0 && here(p.cls) && here(p.mate) && (!p.place || p.place === this.place)
  }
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
    g.dmg *= (1 + (this.from + this.level) * 0.06) * (1 + h('hard') * 0.2)
    if ((cls === 'pistol' || cls === 'smg') && this.on('cross')) g.pierce++
    if ((cls === 'shotgun' || cls === 'smg') && this.on('cover')) g.rate *= 1.4
    if (cls === 'pistol') { g.dmg *= 1 + h('hollow') * 0.6; g.pellets += h('both') }
    if (cls === 'shotgun') { g.pellets += h('shells') * 3; g.dmg *= 1 + h('slam') * 0.3; g.kick *= 1 + h('slam') }
    if (cls === 'rifle') { g.pierce += h('through') * 2; g.dmg *= 1 + h('through') * 0.25; if (this.on('thinair')) { g.range *= 1.4; g.pierce++ } }
    if (cls === 'launcher') { g.blast! *= 1 + h('bang') * 0.3; g.dmg *= 1 + h('bang') * 0.15; g.pellets += h('tube') }
    if (cls === 'flamer') { g.range *= 1 + h('jet') * 0.3; g.burn! *= 1 + h('tar') }
    if (cls === 'crossbow') { g.pellets += h('bolts'); g.dmg *= 1 + h('barbs') * 0.4; g.pin! *= 1 + h('barbs') * 0.5; if (this.on('firebolt')) g.burn = 2.4 * (1 + h('tar')) }
    if (cls === 'needles') { g.pellets += h('cushion') * 2; g.pin! *= 1 + h('hem'); g.dmg *= 1 + h('hem') * 0.25 }
    if (cls === 'coil') { g.pierce += h('jump') * 2; g.dmg *= 1 + h('volts') * 0.4 }
    if (cls === 'fists') { g.dmg *= 1 + h('iron') * 0.5; g.range *= 1 + h('cape') * 0.35; g.kick *= 1 + h('cape') * 0.5; g.wide! += h('cape') * 0.6 }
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
    const grow = kind === 'turned' ? 1 : (1 + Math.max(0, this.t - 25) * 0.022) * 1.7 ** this.stop * 1.15 ** this.missed // keeps pace with the cards
    const zed: Zed = {
      id: this.next++, kind, x, z, vx: 0, vz: 0, face: this.r() * 6.28, hp: s.hp * grow, max: s.hp * grow,
      wind: 0, rest: 0, dodge: 0, side: this.r() < 0.5 ? -1 : 1, hurt: 0, spill: 0, from,
      burn: 0, pin: 0, sewn: 0, dash: 0, again: 3, dx: 0, dz: 0, named: null, cls: null, spot: 0, lit: false,
    }
    this.zeds.push(zed)
    this.events.push({ type: 'spawn', id: zed.id, kind })
    return zed
  }

  private drop(kind: Item['kind'], x: number, z: number): void {
    this.items.push({ id: this.next++, kind, x, z, t: 0, pull: 0 })
  }

  private startDuo(): void {
    const first = this.drivers[0] ?? this.team[0]
    if (!first) return
    const second = this.team.filter(p => p !== first && p.state === 'team').sort((a, b) => Math.hypot(b.x - first.x, b.z - first.z) - Math.hypot(a.x - first.x, a.z - first.z))[0]
    if (!second) return
    this.drivers = [first, second]
    this.groups = [[first], [second]]
    for (const p of this.team) {
      if (p === first || p === second) continue
      this.groups[this.groups[0].length <= this.groups[1].length ? 0 : 1].push(p)
    }
    this.duo = true
    this.pendingSecond = false
    this.lastMove = [this.seatClock, this.seatClock]
  }

  private requestSecond(): void {
    if (this.duo || this.pendingSecond) return
    this.pendingSecond = true
    this.startDuo()
  }

  /** Two pairs of hands at once and one person: somebody walks in, so that nobody has to wait. One hand after the other is one player changing keys. */
  private walkIn(): void {
    const L = this.team[0]!, at = this.queue.findIndex(c => ![...this.team, ...this.lost].some(p => p.cls === c) && !this.inside.includes(c) && !this.ahead.includes(c))
    if (at < 0) return
    const cls = this.queue.splice(at, 1)[0]!, s = this.free(L.x + 1.4, L.z + 1, 0.4), p = this.person(cls, s.x, s.z, 'team')
    this.queue.push(cls)
    if (!this.seen.includes(cls)) this.seen.push(cls)
    p.safe = 1.5
    this.team.push(p)
    this.groups[0].push(p)
    this.guest = true
  }

  private freeSeat(seat: 0 | 1): void {
    const replacement = seat === 0 ? this.drivers[1] : this.drivers[0]
    if (seat === 0 && replacement) {
      this.drivers[0] = replacement
      this.lastMove = [this.lastMove[1], this.lastMove[0]]
      this.swapped = !this.swapped
    }
    this.drivers[1] = null
    this.duo = false
    this.pendingSecond = false
    this.secondPresent = false
    const first = this.drivers[0] ?? this.team.find(p => p.state === 'team') ?? null
    this.drivers[0] = first
    this.team = first ? [first, ...this.team.filter(p => p !== first)] : this.team
    this.groups = [first ? [...this.team] : [], []]
    this.lastMove = [this.seatClock, this.seatClock]
  }

  private updateSeats(dt: number, input: Input, second?: Input | null): void {
    this.seatClock += dt
    const present = second !== undefined && second !== null
    const movedOne = Math.hypot(input.x, input.z) > 0.2
    const movedTwo = present && Math.hypot(second.x, second.z) > 0.2
    if (movedOne) this.lastMove[0] = Math.max(this.lastMove[0], this.seatClock)
    if (movedTwo) this.lastMove[1] = Math.max(this.lastMove[1], this.seatClock)
    if (present && movedTwo && !this.secondPresent) {
      this.secondPresent = true
      this.lastMove[1] = this.seatClock
      this.requestSecond()
    } else if (!present) this.secondPresent = false
    if (!this.duo && movedOne && movedTwo && this.team.length === 1 && !this.guest && !this.ride && !this.climb) { this.walkIn(); this.startDuo() }
    if (!this.duo) return
    if (this.drivers[1] && this.seatClock - this.lastMove[1] >= 6 && this.lastMove[0] > this.lastMove[1]) this.freeSeat(1)
    else if (this.drivers[0] && this.seatClock - this.lastMove[0] >= 6 && this.lastMove[1] > this.lastMove[0]) this.freeSeat(0)
  }

  groupOf(p: Person): 0 | 1 { return this.groups[1].includes(p) ? 1 : 0 }

  step(dt: number, input: Input, second?: Input | null): void {
    if (this.over !== 'no' || this.offer) return
    let firstHand = input, secondHand = second
    if (this.swapped) { firstHand = second ?? { x: 0, z: 0 }; secondHand = Math.hypot(input.x, input.z) > 0.2 ? input : null }
    if (second !== undefined || this.duo || this.pendingSecond || this.secondPresent || this.swapped) this.updateSeats(dt, firstHand, secondHand)
    if (this.swapped) { firstHand = second ?? { x: 0, z: 0 }; secondHand = Math.hypot(input.x, input.z) > 0.2 ? input : null }
    if (!this.duo && secondHand && Math.hypot(firstHand.x, firstHand.z) < 0.2) firstHand = secondHand
    const leashStart = this.duo && this.drivers[0] && this.drivers[1] ? { a: { p: this.drivers[0], x: this.drivers[0].x, z: this.drivers[0].z }, b: { p: this.drivers[1], x: this.drivers[1].x, z: this.drivers[1].z } } : undefined
    if (this.ride) { this.drive(dt, firstHand, secondHand); return }
    if (this.climb) { this.getOn(dt); this.enforceLeash(dt, leashStart); return }
    if (this.team.length && this.cells >= this.need(this.level)) {
      this.level++
      this.offer = deal(this.deck, this.team.map(p => p.cls), this.taken, this.place)
      this.events.push({ type: 'level', level: this.level })
      return
    }
    this.t += dt
    if (this.duo) this.moveDuo(dt, firstHand, secondHand ?? { x: 0, z: 0 })
    else this.moveTeam(dt, firstHand)
    this.shoot(dt)
    this.fly(dt)
    this.moveZeds(dt)
    this.moveFallen(dt)
    this.collect(dt)
    this.air(dt)
    this.storm(dt)
    if (this.chain.n && (this.chain.t -= dt) <= 0) this.bank(false)
    this.strays(dt)
    this.spawn(dt)
    this.driveBus(dt)
    this.enforceLeash(dt, leashStart)
    if (!this.team.length) this.finish(false)
  }

  // ---------- people ----------

  private moveTeam(dt: number, input: Input): void {
    const L = this.team[0]
    if (!L) return
    const m = Math.hypot(input.x, input.z)
    const k = m > 1 ? 1 / m : 1
    const wade = this.wade(L), slip = this.slip(L)
    const ease = 1 - Math.exp(-dt * 14 * slip)
    L.vx += (input.x * k * this.speed * wade - L.vx) * ease
    L.vz += (input.z * k * this.speed * wade - L.vz) * ease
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
        // Azul has no gun and no patience: whatever comes close to the squad, he goes to meet.
        const foe = p.cls === 'fists' ? this.near(p, 5, z => Math.hypot(z.x - L.x, z.z - L.z) < 5.5) : null
        if (foe) {
          const dx = foe.x - p.x, dz = foe.z - p.z, q = Math.hypot(dx, dz) || 1, go = Math.max(-1, Math.min(1, (q - ZED[foe.kind].r - 0.85) * 3)) * this.speed * 1.15
          tx = dx / q * go; tz = dz / q * go
        } else for (const z of this.zeds) {
          const dx = p.x - z.x, dz = p.z - z.z, q = Math.hypot(dx, dz) || 1, safe = ZED[z.kind].r + 1.25
          if (q < safe) { tx += dx / q * (safe - q) * 1.6; tz += dz / q * (safe - q) * 1.6 }
        }
        // They get out of the way by themselves, to the side their driver chose.
        const flee = this.peril && (this.peril.blast || !inLane(this.peril, L.x, L.z, 0.2)) ? wayOut(this.peril, p.x, p.z, 0.6) : null
        if (flee) { const [, s] = along(this.peril!, p.x, p.z), [, q] = along(this.peril!, L.x, L.z), to = this.peril!.blast ? 1 : Math.sign(q - s) * Math.sign(flee.x * this.peril!.dz - flee.z * this.peril!.dx) || 1; tx = flee.x * to * this.speed * 1.25; tz = flee.z * to * this.speed * 1.25 }
        const w = this.wade(p)
        tx *= w; tz *= w
        const e = 1 - Math.exp(-dt * 10 * this.slip(p))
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

  private moveDuo(dt: number, input: Input, second: Input): void {
    const hands = [input, second]
    for (const p of this.team) { p.t += dt; p.safe = Math.max(0, p.safe - dt) }
    for (const seat of [0, 1] as const) {
      const L = this.drivers[seat]
      if (!L) continue
      const hand = hands[seat]!, m = Math.hypot(hand.x, hand.z), k = m > 1 ? 1 / m : 1
      const ease = 1 - Math.exp(-dt * 14 * this.slip(L))
      L.vx += (hand.x * k * this.speed * this.wade(L) - L.vx) * ease
      L.vz += (hand.z * k * this.speed * this.wade(L) - L.vz) * ease
      if (m > 0.2) {
        const want = Math.atan2(hand.x, hand.z)
        if (seat === 0) this.heading += angle(want - this.heading) * (1 - Math.exp(-dt * 5))
        else this.headingTwo += angle(want - this.headingTwo) * (1 - Math.exp(-dt * 5))
      }
      L.x += L.vx * dt
      L.z += L.vz * dt
    }
    for (const seat of [0, 1] as const) {
      const L = this.drivers[seat]
      if (!L) continue
      const hand = hands[seat]!, still = Math.hypot(hand.x, hand.z) < 0.2
      const heading = seat === 0 ? this.heading : this.headingTwo
      const followers = this.groups[seat].filter(p => p !== L && this.team.includes(p) && p.state === 'team')
      const n = followers.length
      followers.forEach((p, i) => {
        const rank = i + 1
        const a = still ? heading + Math.PI + ((rank - 0.5) / n - 0.5) * Math.PI * 1.7 : heading + Math.PI + (rank % 2 ? 1 : -1) * (0.35 + 0.28 * Math.floor((rank - 1) / 2))
        const d = still ? 1.45 : 1.35 + 0.75 * Math.floor((rank - 1) / 2) + (rank % 2) * 0.3
        let tx = L.x + Math.sin(a) * d - p.x, tz = L.z + Math.cos(a) * d - p.z
        const td = Math.hypot(tx, tz), sp = Math.min(this.speed * 1.18, td * 4.2)
        if (td > 0.01) { tx = tx / td * sp; tz = tz / td * sp }
        const foe = p.cls === 'fists' ? this.near(p, 5, z => Math.hypot(z.x - L.x, z.z - L.z) < 5.5) : null
        if (foe) {
          const dx = foe.x - p.x, dz = foe.z - p.z, q = Math.hypot(dx, dz) || 1, go = Math.max(-1, Math.min(1, (q - ZED[foe.kind].r - 0.85) * 3)) * this.speed * 1.15
          tx = dx / q * go; tz = dz / q * go
        } else for (const z of this.zeds) {
          const dx = p.x - z.x, dz = p.z - z.z, q = Math.hypot(dx, dz) || 1, safe = ZED[z.kind].r + 1.25
          if (q < safe) { tx += dx / q * (safe - q) * 1.6; tz += dz / q * (safe - q) * 1.6 }
        }
        const flee = this.peril && (this.peril.blast || !inLane(this.peril, L.x, L.z, 0.2)) ? wayOut(this.peril, p.x, p.z, 0.6) : null
        if (flee) { const [, s] = along(this.peril!, p.x, p.z), [, q] = along(this.peril!, L.x, L.z), to = this.peril!.blast ? 1 : Math.sign(q - s) * Math.sign(flee.x * this.peril!.dz - flee.z * this.peril!.dx) || 1; tx = flee.x * to * this.speed * 1.25; tz = flee.z * to * this.speed * 1.25 }
        tx *= this.wade(p); tz *= this.wade(p)
        const e = 1 - Math.exp(-dt * 10 * this.slip(p))
        p.vx += (tx - p.vx) * e
        p.vz += (tz - p.vz) * e
        p.x += p.vx * dt
        p.z += p.vz * dt
      })
    }
    for (let i = 0; i < this.team.length; i++) for (let j = i + 1; j < this.team.length; j++) {
      const a = this.team[i]!, b = this.team[j]!
      const dx = b.x - a.x, dz = b.z - a.z, q = Math.hypot(dx, dz) || 0.01
      if (q < 0.85) {
        const push = (0.85 - q) * 0.5
        a.x -= dx / q * push; a.z -= dz / q * push
        b.x += dx / q * push; b.z += dz / q * push
      }
    }
    for (const p of this.team) this.slide(p, 0.34)
    const b = this.bus
    if (b) for (const p of this.team) this.slideBus(p, 0.4, b)
  }

  private enforceLeash(dt: number, before?: { a: { p: Person; x: number; z: number }; b: { p: Person; x: number; z: number } }): void {
    const a = this.drivers[0], b = this.drivers[1]
    if (!this.duo || !a || !b) return
    const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz)
    if (d <= RULES.leash) return
    const ux = dx / (d || 1), uz = dz / (d || 1), excess = d - RULES.leash
    const outA = before?.a.p === a ? Math.max(0, -((a.x - before.a.x) * ux + (a.z - before.a.z) * uz)) : 0
    const outB = before?.b.p === b ? Math.max(0, (b.x - before.b.x) * ux + (b.z - before.b.z) * uz) : 0
    const outward = outA + outB
    const correction = Math.min(excess, outward)
    const moveA = outward ? correction * outA / outward : 0
    const moveB = correction - moveA
    a.x += ux * moveA; a.z += uz * moveA
    b.x -= ux * moveB; b.z -= uz * moveB
    if (dt > 0) {
      const va = Math.min(moveA / dt, Math.max(0, -(a.vx * ux + a.vz * uz)))
      const vb = Math.min(moveB / dt, Math.max(0, b.vx * ux + b.vz * uz))
      a.vx += ux * va; a.vz += uz * va
      b.vx -= ux * vb; b.vz -= uz * vb
    }
    const recovery = Math.min(excess - correction, this.speed * 1.2 * dt)
    const shareA = before && before.a.p !== a && before.b.p === b ? 1 : before && before.b.p !== b && before.a.p === a ? 0 : 0.5
    a.x += ux * recovery * shareA; a.z += uz * recovery * shareA
    b.x -= ux * recovery * (1 - shareA); b.z -= uz * recovery * (1 - shareA)
  }

  /** Water is slow, ice is quick to start and slow to stop. */
  private wade(p: { x: number; z: number }): number { return this.place === 'shore' ? 1 - 0.36 * Math.min(1, depth(p.x, p.z) / 1.4) : 1 }
  private slip(p: { x: number; z: number }): number { return this.place === 'snow' && depth(p.x, p.z) > 0 ? 0.17 : 1 }
  private near(p: { x: number; z: number }, far: number, ok: (z: Zed) => boolean): Zed | null {
    let best: Zed | null = null, bd = far
    for (const z of this.zeds) { const d = Math.hypot(z.x - p.x, z.z - p.z) - ZED[z.kind].r; if (d < bd && z.hp > 0 && ok(z)) { bd = d; best = z } }
    return best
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
      if (p.state === 'aboard') continue
      const g = this.gun(p.cls)
      const driver = this.drivers[this.groupOf(p)]
      const groupPace = this.duo && driver && Math.hypot(driver.vx, driver.vz) > 1.5 ? [RULES.runFire, 0.7, 0.88][this.has('steady')]! : 1
      p.cool -= dt * (g.way === 'fist' ? 1 : this.duo ? groupPace : pace)
      p.aim = Math.max(0, p.aim - dt)
      const best = this.near(p, g.range, z => z.named !== 'waits' && (!!this.ride || !blocked(p.x, p.z, z.x, z.z)))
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
          if (hurt) { hurt.hp = Math.min(this.life, hurt.hp + 1); this.events.push({ type: 'heal', id: hurt.id }); p.healT = 9 / 2 ** this.has('hands'); if (this.on('asnew')) this.shove(hurt, 3.4) } else p.healT = 1
        }
      }
    }
  }

  private fire(p: Person, target: Zed, g: Gun): void {
    const base = Math.atan2(target.x - p.x, target.z - p.z)
    if (g.way === 'lob') {
      // Up, over, and down where they will be by then.
      for (let i = 0; i < g.pellets; i++) {
        const dur = 0.34 + Math.hypot(target.x - p.x, target.z - p.z) * 0.045 + i * 0.16, far = i * 1.3, a = this.r() * 6.28
        const tx = target.x + target.vx * dur * 0.8 + Math.cos(a) * far, tz = target.z + target.vz * dur * 0.8 + Math.sin(a) * far
        this.shells.push({ x: tx, z: tz, t: dur, dmg: g.dmg, blast: g.blast!, kick: g.kick, burn: this.on('oven') ? 2.2 * (1 + this.has('tar')) : 0, pin: this.on('shock') ? 1.4 : 0 })
        this.events.push({ type: 'lob', id: p.id, tx, tz, dur })
      }
      return
    }
    if (g.way === 'arc') {
      const pts: [number, number][] = [[p.x, p.z]], hit: Zed[] = []
      const sea = this.on('wetfeet')
      let z: Zed | null = target
      while (z && hit.length < g.pierce + (sea ? 4 : 0)) {
        const wet = sea && depth(z.x, z.z) > 0
        if (hit.length >= g.pierce && !wet) break
        pts.push([z.x, z.z])
        hit.push(z)
        z = this.near(z, wet ? 7 : 3.1, o => !hit.includes(o) && (hit.length < g.pierce || depth(o.x, o.z) > 0))
      }
      this.events.push({ type: 'arc', id: p.id, pts })
      hit.forEach((o, i) => { const [ax, az] = pts[i]!, d = Math.hypot(o.x - ax, o.z - az) || 1; if (!isBoss(o.kind)) { o.pin = Math.max(o.pin, g.pin!); o.wind = 0 } this.hurt(o, g.dmg * 0.88 ** i, (o.x - ax) / d, (o.z - az) / d, g.kick) })
      return
    }
    if (g.way === 'flame' || g.way === 'fist') {
      let hits = 0
      for (const z of [...this.zeds]) {
        const dx = z.x - p.x, dz = z.z - p.z, d = Math.hypot(dx, dz) || 0.01, gap = d - ZED[z.kind].r
        if (gap > g.range || (gap > 0.4 && Math.abs(angle(Math.atan2(dx, dz) - base)) > g.wide! + ZED[z.kind].r / d)) continue
        if (g.burn) z.burn = Math.max(z.burn, g.burn)
        hits++
        this.hurt(z, g.dmg, dx / d, dz / d, g.kick)
        if (hits === 1 && g.way === 'fist' && this.on('livewire')) {
          const pts: [number, number][] = [[z.x, z.z]], had = [z]
          for (let o = this.near(z, 4, q => !had.includes(q)); o && had.length < 3; o = this.near(o, 4, q => !had.includes(q))) { pts.push([o.x, o.z]); had.push(o); if (!isBoss(o.kind)) o.pin = Math.max(o.pin, 0.3); this.hurt(o, g.dmg * 0.5, 0, 0, 0) }
          if (pts.length > 1) this.events.push({ type: 'arc', id: p.id, pts })
        }
      }
      this.events.push(g.way === 'flame' ? { type: 'flame', id: p.id, face: base, range: g.range } : { type: 'punch', id: p.id, hits })
      return
    }
    // Every needle goes to somebody who is still walking, as long as there is one more of them in front of her.
    const each = p.cls === 'needles' ? this.loose(p, base, g) : []
    for (let i = 0; i < g.pellets; i++) {
      const to = each[i], fan = to ? angle(Math.atan2(to.x - p.x, to.z - p.z) - base) : g.pellets > 1 ? ((i + 0.5) / g.pellets - 0.5) * (p.cls === 'shotgun' ? 0.62 : p.cls === 'needles' ? 0.42 : 0.22) : 0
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
      for (const h of hits) { if (g.pin && !isBoss(h.z.kind)) h.z.pin = Math.max(h.z.pin, g.pin * (MASS[h.z.kind] ? 0.4 : 1)); if (p.cls === 'needles') this.sew(h.z); if (g.burn) h.z.burn = Math.max(h.z.burn, g.burn); const seen = p.cls === 'rifle' && h.z.spot > 0; if (p.cls === 'pistol' && this.on('spot')) h.z.spot = 3; this.hurt(h.z, g.dmg * (seen ? 2 : 1), dx, dz, g.kick) }
    }
  }

  /** Grenades on their way. Ours only hurt the dead. */
  private fly(dt: number): void {
    for (const s of this.shells) {
      s.t -= dt
      if (s.t > 0) continue
      this.events.push({ type: 'blast', x: s.x, z: s.z, r: s.blast })
      for (const o of [...this.zeds]) {
        const dx = o.x - s.x, dz = o.z - s.z, d = Math.hypot(dx, dz) || 0.01, gap = d - ZED[o.kind].r
        if (gap >= s.blast) continue
        const sewn = o.pin > 0 && this.on('seam') ? 2 : 1
        if (s.burn) o.burn = Math.max(o.burn, s.burn)
        if (s.pin && !isBoss(o.kind)) o.pin = Math.max(o.pin, s.pin)
        this.hurt(o, s.dmg * sewn * (gap < s.blast * 0.5 ? 1 : 0.6), dx / d, dz / d, s.kick)
      }
    }
    this.shells = this.shells.filter(s => s.t > 0)
  }

  /** The streak is over: its points, times what it was worth. A bite pays them flat. */
  private bank(broken: boolean): void {
    const { n, pot } = this.chain, mult = broken ? 1 : streak(n), gain = Math.round(pot * mult)
    this.pay('dead', gain)
    this.chain = { n: 0, pot: 0, t: 0 }
    if (n >= 5) this.events.push({ type: 'bank', n, mult, gain, broken })
  }

  /** Once a stop, a crate comes down somewhere awkward. Whoever reaches it picks another card. */
  private air(dt: number): void {
    const L = this.duo ? this.middle : this.team[0]
    if (!L) return
    if (this.t > this.supplyAt) {
      this.supplyAt = Infinity
      const a = this.sky() * Math.PI * 2, s = this.free(L.x + Math.cos(a) * 13, L.z + Math.sin(a) * 13, 1)
      this.supply = { ...s, t: 0 }
      this.events.push({ type: 'supply', ...s })
    }
    const s = this.supply
    if (!s) return
    s.t += dt
    if (s.t > 1 && !this.offer && this.team.some(p => Math.hypot(p.x - s.x, p.z - s.z) < 1.35)) {
      this.supply = null
      this.pay('road', this.worth(40))
      this.offer = deal(this.deck, this.team.map(p => p.cls), this.taken, this.place)
      this.events.push({ type: 'opened' })
    } else if (s.t > 45) this.supply = null
  }

  /** Once a stop, the place itself turns on everybody. The dead do not look where they are going, and that is worth points. */
  private storm(dt: number): void {
    const L = this.duo ? this.middle : this.team[0]
    if (!L) return
    if (this.t >= this.perilAt) {
      this.perilAt = Infinity
      this.peril = brew(this.place, L, this.sky)
      this.events.push({ type: 'peril', peril: this.peril })
    }
    const p = this.peril
    if (!p) return
    if (p.done && p.t > p.warn + 14) return
    p.t += dt
    if (p.done || p.t < p.warn) return
    const f = front(p), deep = p.kind === 'truck' ? 5.5 : 3
    const caught = (q: { id: number; x: number; z: number }, r: number) => { const [a, s] = along(p, q.x, q.z); return a < f + r && a > f - deep && p.lanes.some(l => Math.abs(s - l) < p.half + r * 0.6) }
    for (const z of [...this.zeds]) if (!p.hit.has(z.id) && z.named !== 'waits' && caught(z, ZED[z.kind].r)) { p.hit.add(z.id); this.events.push({ type: 'swept', id: z.id, x: z.x, z: z.z }); this.hurt(z, 45, p.dx, p.dz, 14) }
    for (const q of [...this.team]) if (caught(q, 0.3)) {
      if (!p.hit.has(q.id)) { p.hit.add(q.id); this.events.push({ type: 'swept', id: q.id, x: q.x, z: q.z }); this.bite(q, 1) }
      if (p.drag) { q.x += p.dx * p.speed * p.drag * dt; q.z += p.dz * p.speed * p.drag * dt }
    }
    if (f < p.to) return
    p.done = true
    if (!p.blast) return
    const x = p.x + p.dx * p.to, z = p.z + p.dz * p.to
    this.events.push({ type: 'crash', x, z, r: p.blast })
    for (const o of [...this.zeds]) { const dx = o.x - x, dz = o.z - z, d = Math.hypot(dx, dz) || 0.01; if (o.named !== 'waits' && d < p.blast + 3 + ZED[o.kind].r) { o.burn = Math.max(o.burn, 3); if (d < p.blast + 1.4 + ZED[o.kind].r) this.hurt(o, 45, dx / d, dz / d, 12) } }
    for (const q of [...this.team]) if (Math.hypot(q.x - x, q.z - z) < p.blast) this.bite(q, 1)
  }

  private shove(at: { x: number; z: number; id: number }, r: number): void {
    this.events.push({ type: 'shove', id: at.id, r })
    for (const o of this.zeds) {
      const dx = o.x - at.x, dz = o.z - at.z, d = Math.hypot(dx, dz) || 0.01
      if (d < r + ZED[o.kind].r) { const k = 11 * (MASS[o.kind] ?? 1); o.vx += dx / d * k; o.vz += dz / d * k; if (!isBoss(o.kind)) o.wind = 0 }
    }
  }

  private hurt(z: Zed, dmg: number, dx: number, dz: number, kick: number): void {
    if (z.hp <= 0) return
    const s = ZED[z.kind]
    z.hp -= dmg
    z.hurt = 0.12
    if (z.named === 'waits') z.named = 'up'
    const mass = MASS[z.kind] ?? 1
    z.vx += dx * kick * mass
    z.vz += dz * kick * mass
    if (mass === 1 && kick > 1.5) z.wind = 0
    this.events.push({ type: 'hit', id: z.id, x: z.x, z: z.z, dx, dz, power: dmg })
    if (isBoss(z.kind) && !this.ride) {
      z.spill += dmg
      if (z.spill > 17 && this.zeds.length < 17) { z.spill = 0; for (let i = 0; i < 2; i++) this.addZed('crawler', z.x + (this.r() - 0.5) * 3, z.z + (this.r() - 0.5) * 3) }
    }
    if (z.hp > 0) return
    this.kills++
    this.chain.n++
    this.chain.pot += this.worth(s.score)
    this.chain.t = RULES.chain * (1 + this.has('streak') * 0.4)
    this.best = Math.max(this.best, this.chain.n)
    this.events.push({ type: 'kill', id: z.id, kind: z.kind, x: z.x, z: z.z, dx, dz })
    if (this.ride) { this.cells += s.cells; this.pay('road', s.cells * 2); return } // nobody gets off to pick them up
    if (z.named) { this.rested = true; this.events.push({ type: 'rest', x: z.x, z: z.z, gain: this.pay('rest', this.worth(RULES.rest)) }) }
    for (let i = 0; i < s.cells + (z.named ? 5 : 0); i++) this.drop('cell', z.x + (this.r() - 0.5) * (0.4 + s.r * 1.6), z.z + (this.r() - 0.5) * (0.4 + s.r * 1.6))
    if (isBoss(z.kind) || (z.kind !== 'crawler' && this.r() < 0.05)) this.drop('med', z.x, z.z)
    if (z.kind === 'bloat' || z.kind === 'diver') this.boom(z.x, z.z) // gas, or the tank on his back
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
    if (p.safe > 0 || p.state === 'down' || p.state === 'aboard') return
    const alone = p.state === 'lost'
    p.hp -= dmg
    p.safe = 1.1
    const seat = this.drivers.indexOf(p) as -1 | 0 | 1
    const leader = !this.duo && p === this.leader
    this.events.push({ type: 'bite', id: p.id, x: p.x, z: p.z, leader: this.duo ? seat !== -1 : leader })
    if (!alone && this.chain.n) this.bank(true)
    if (p.hp > 0) return
    if (!alone && this.has('second') && !this.spared) {
      this.spared = true
      p.hp = 1
      p.safe = 2.2
      this.events.push({ type: 'saved', id: p.id })
      return
    }
    p.state = 'down'
    p.t = 0
    this.team = this.team.filter(q => q !== p)
    this.lost = this.lost.filter(q => q !== p)
    this.fallen.push(p)
    this.groups = [this.groups[0].filter(q => q !== p), this.groups[1].filter(q => q !== p)]
    if (seat === 0 || seat === 1) {
      if (this.duo) this.replaceDriver(seat)
      else this.drivers[0] = this.team[0] ?? null
    }
    if ((leader || this.duo && (seat === 0 || seat === 1)) && this.team[0]) {
      const protectedGroup = this.duo && (seat === 0 || seat === 1) ? this.groups[seat] : this.team
      for (const q of protectedGroup) q.safe = Math.max(q.safe, 1.4)
    }
    this.events.push({ type: 'down', id: p.id, x: p.x, z: p.z, left: this.team.length, leader, alone })
  }

  private replaceDriver(seat: 0 | 1): void {
    const own = this.groups[seat], other = this.groups[seat === 0 ? 1 : 0]
    const fallen = this.drivers[seat]
    const remaining = this.drivers[seat === 0 ? 1 : 0]
    const available = (group: Person[]) => group.filter(p => p.state === 'team' && !this.drivers.includes(p))
    const nearest = (people: Person[], target: Person) => people.sort((a, b) => Math.hypot(a.x - target.x, a.z - target.z) - Math.hypot(b.x - target.x, b.z - target.z))[0]
    const ownAvailable = available(own), otherAvailable = available(other)
    const within = (people: Person[]) => people.filter(p => !remaining || Math.hypot(p.x - remaining.x, p.z - remaining.z) <= RULES.leash)
    let next = nearest(within(ownAvailable), fallen!) ?? nearest(within(otherAvailable), fallen!)
    next ??= nearest(ownAvailable, remaining ?? fallen!) ?? nearest(otherAvailable, remaining ?? fallen!)
    if (!next) {
      this.drivers[seat] = null
      return
    }
    if (other.includes(next)) {
      this.groups[seat === 0 ? 1 : 0] = other.filter(p => p !== next)
      own.push(next)
    }
    this.drivers[seat] = next ?? null
    this.lastMove[seat] = this.seatClock
  }

  // ---------- the dead ----------

  private moveZeds(dt: number): void {
    const prey = [...this.team, ...this.lost]
    // The truck comes with its horn stuck, and they have always gone after noise.
    const q = this.peril, horn = q && q.blast && !q.done ? { x: q.x + q.dx * q.to, z: q.z + q.dz * q.to } : null
    for (const z of this.zeds) {
      const s = ZED[z.kind]
      z.hurt = Math.max(0, z.hurt - dt)
      z.rest = Math.max(0, z.rest - dt)
      z.dodge = Math.max(0, z.dodge - dt)
      this.hold(z, dt)
      z.spot = Math.max(0, z.spot - dt)
      if (this.scorch(z, dt)) continue
      if (z.named === 'waits') {
        // Still where they fell, back turned, until somebody comes close.
        if (this.t > 34 || prey.some(p => p.state === 'team' && Math.hypot(p.x - z.x, p.z - z.z) < 7)) { z.named = 'up'; this.events.push({ type: 'wake', id: z.id }) }
        continue
      }
      if (z.dash > 0) { this.charge(z, dt, prey); continue }
      let best: Person | null = null, bd = 1e9
      for (const p of prey) {
        if (p.state === 'down' || p.state === 'aboard') continue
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
          if (z.wind <= 0 && z.dash < 0) {
            // The boat comes down like a door.
            z.dash = 0.95
            z.dx = Math.sin(z.face); z.dz = Math.cos(z.face)
          } else if (z.wind <= 0) {
            z.rest = s.rest
            if (z.kind === 'bloat') { this.hurt(z, z.hp + 1, 0, 0, 0); continue }
            for (const p of [...prey]) {
              const ex = p.x - z.x, ez = p.z - z.z, e = Math.hypot(ex, ez)
              const front = Math.abs(angle(Math.atan2(ex, ez) - z.face)) < 0.9
              if (e < near + 0.25 && (front || e < s.r + 0.5)) { this.bite(p, s.bite); if (!isBoss(z.kind) && z.kind !== 'stilt') break }
            }
          }
        } else if (z.kind === 'hull' && (z.again -= dt) <= 0 && d > 4 && d < 11 && z.rest <= 0) {
          z.again = 6.5
          z.wind = 0.85
          z.dash = -1
          this.events.push({ type: 'charge', id: z.id, kind: z.kind })
        } else if (z.kind === 'snowball') {
          // Never stops to bite: it rolls over whoever is slow.
          wx = dx / d * s.speed; wz = dz / d * s.speed
          if (Math.hypot(z.vx, z.vz) > 1.2) for (const p of [...prey]) if (Math.hypot(p.x - z.x, p.z - z.z) < s.r + 0.5) this.bite(p, s.bite)
        } else if (d < near && z.rest <= 0) {
          z.wind = s.windup
          this.events.push({ type: 'swing', id: z.id, kind: z.kind })
        } else if (horn && !isBoss(z.kind) && !z.named && d > near + 0.6 && Math.hypot(horn.x - z.x, horn.z - z.z) < 20) {
          const hx = horn.x - z.x, hz = horn.z - z.z, h = Math.hypot(hx, hz) || 1, sp = h > 1.4 ? Math.max(3.4, s.speed * this.haste * 1.5) : 0
          wx = hx / h * sp; wz = hz / h * sp
          z.face += angle(Math.atan2(hx, hz) - z.face) * (1 - Math.exp(-dt * 9))
        } else if (d > near * 0.8) {
          const sp = s.speed * this.haste * (z.rest > 0 ? 0.35 : 1)
          wx = dx / d * sp; wz = dz / d * sp
          if (z.dodge > 0) { const q = wx; wx = wx * 0.25 + wz * z.side; wz = wz * 0.25 - q * z.side }
        }
      }
      for (const o of this.zeds) {
        if (o === z) continue
        const dx = z.x - o.x, dz = z.z - o.z, q = Math.hypot(dx, dz) || 0.01, min = s.r + ZED[o.kind].r + 0.35
        if (q < min) { wx += dx / q * (min - q) * 5; wz += dz / q * (min - q) * 5 }
      }
      if (z.pin > 0) wx = wz = 0
      const w = this.wade(z)
      wx *= w; wz *= w
      const e = 1 - Math.exp(-dt * (z.pin > 0 ? 16 : z.kind === 'skier' ? 1.7 : z.kind === 'snowball' ? 0.95 : 7 * Math.max(0.3, this.slip(z))))
      z.vx += (wx - z.vx) * e
      z.vz += (wz - z.vz) * e
      z.x += z.vx * dt
      z.z += z.vz * dt
      if (!isBoss(z.kind) && this.slide(z, s.r) && z.dodge <= 0) z.dodge = 0.7
      if (this.bus) this.slideBus(z, s.r, this.bus)
    }
    this.zeds = this.zeds.filter(z => z.hp > 0)
  }

  /** Nailed to the ground, for as long as it lasts. */
  private hold(z: Zed, dt: number): void {
    z.pin = Math.max(0, z.pin - dt)
    if (z.sewn) z.sewn = z.pin > 0 ? z.sewn + dt : 0
  }
  /** Whoever she can reach in front of her and nothing holds yet, the closest first. */
  private loose(p: Person, face: number, g: Gun): Zed[] {
    const far = (z: Zed) => Math.hypot(z.x - p.x, z.z - p.z)
    return this.zeds.filter(z => z.hp > 0 && z.named !== 'waits' && z.pin < 0.25 && far(z) - ZED[z.kind].r < g.range && Math.abs(angle(Math.atan2(z.x - p.x, z.z - p.z) - face)) < 1.1 && (!!this.ride || !blocked(p.x, p.z, z.x, z.z)))
      .sort((a, b) => far(a) - far(b)).slice(0, g.pellets)
  }
  /** The needles that nail them down are there to be seen. */
  private sew(z: Zed): void {
    if (isBoss(z.kind) || z.sewn) return
    z.sewn = 1e-3
    this.events.push({ type: 'sewn', id: z.id, x: z.x, z: z.z })
  }

  /** Fire, one bite of it at a time. True when it was the last one. */
  private scorch(z: Zed, dt: number): boolean {
    if (z.burn <= 0) return false
    const was = Math.ceil(z.burn * 3)
    z.burn = Math.max(0, z.burn - dt)
    if (Math.ceil(z.burn * 3) < was) {
      if (this.on('drygrass')) for (const o of this.zeds) if (!o.lit && o.burn <= 0 && Math.hypot(o.x - z.x, o.z - z.z) < 1.7 + ZED[o.kind].r) { o.lit = true; o.burn = 1.6 }
      this.hurt(z, 0.24 * (1 + this.has('hard') * 0.2) * (1 + (this.from + this.level) * 0.06), 0, 0, 0)
    }
    return z.hp <= 0
  }

  /** Further down the road they are quicker, too. */
  private get haste(): number { return 1 + Math.min(0.35, this.stop * 0.07) }

  private charge(z: Zed, dt: number, prey: Person[]): void {
    z.dash = Math.max(0, z.dash - dt)
    z.vx = z.dx * 9.5; z.vz = z.dz * 9.5
    z.x += z.vx * dt; z.z += z.vz * dt
    for (const p of [...prey]) if (p.state !== 'down' && Math.hypot(p.x - z.x, p.z - z.z) < ZED[z.kind].r + 0.45) this.bite(p, 1)
    if (z.dash <= 0) z.rest = 1.1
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
        this.events.push({ type: 'item', kind: it.kind, x: it.x, z: it.z })
        if (it.kind === 'med') {
          for (const p of this.team) p.hp = this.life
        } else {
          this.cells++
          this.pay('road', 2)
        }
      }
    }
    this.items = this.items.filter(i => i.t >= 0 && i.t < 40)
  }

  /** Canisters for card number `i` of this stop. Every later stop asks for a little more. */
  private need(i: number): number { const top = LEVELS.length - 1; return Math.round((i <= top ? LEVELS[i]! : LEVELS[top]! + (i - top) * 38) * (1 + this.stop * 0.3)) }
  get levelProgress(): number {
    const from = this.level ? this.need(this.level - 1) : 0
    return (this.cells - from) / (this.need(this.level) - from)
  }

  private strays(dt: number): void {
    const L = this.duo ? this.middle : this.team[0]
    if (!L) return
    this.lostT -= dt
    const at = this.queue.findIndex(c => !this.team.some(p => p.cls === c) && !this.inside.includes(c) && !this.ahead.includes(c)) // nobody, once all eleven are on the bus
    if (this.lostT <= 0 && !this.lost.length && at >= 0 && this.t < this.bell.leaves - 12) {
      const a = this.joined === 0 ? (this.who() < 0.5 ? 0.35 : Math.PI - 0.35) : this.who() * Math.PI * 2
      const d = this.joined === 0 ? 10 : 14 + this.who() * 5
      const s = this.free(L.x + Math.cos(a) * d, L.z + Math.sin(a) * d, 0.8)
      const cls = this.queue.splice(at, 1)[0]!
      this.queue.push(cls)
      if (!this.seen.includes(cls)) this.seen.push(cls)
      const p = this.person(cls, s.x, s.z, 'lost')
      this.lost.push(p)
      this.events.push({ type: 'lost', id: p.id, x: p.x, z: p.z })
      // Whoever is out there alone has already been noticed.
      for (let i = 0; i < Math.min(4, this.joined + (this.t > 60 ? 1 : 0), 15 - this.zeds.length); i++) {
        const b = this.r() * 6.28, q = this.free(s.x + Math.sin(b) * 5, s.z + Math.cos(b) * 5, 0.5)
        this.addZed(this.r() < 0.6 ? this.common() : 'crawler', q.x, q.z)
      }
    }
    for (const p of [...this.lost]) {
      p.t += dt
      p.safe = Math.max(0, p.safe - dt)
      const reachedBy = this.duo ? this.drivers.filter((q): q is Person => !!q).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0] ?? null : this.drivers[0]
      if (reachedBy && Math.hypot(p.x - reachedBy.x, p.z - reachedBy.z) < 1.5) {
        this.lost = this.lost.filter(q => q !== p)
        const ahead = this.team.length >= RULES.teamMax
        p.state = 'team'
        p.hp = this.life
        p.safe = 1
        p.t = 0
        if (ahead) { this.ahead.push(p.cls); this.going.push(p) }
        else {
          this.team.push(p)
          if (this.pendingSecond) { this.drivers[0] ??= this.team[0] ?? null; this.groups[0] = [...this.team]; this.startDuo() }
          else if (this.duo) {
            const seat = this.drivers[0] ? this.drivers[1] ? -1 : 1 : 0
            if (seat === 0) { this.drivers[0] = p; this.groups[0].push(p); this.lastMove[0] = this.seatClock }
            else if (seat === 1) { this.drivers[1] = p; this.groups[1].push(p); this.lastMove[1] = this.seatClock }
            else this.groups[Math.hypot(p.x - this.drivers[0]!.x, p.z - this.drivers[0]!.z) <= Math.hypot(p.x - this.drivers[1]!.x, p.z - this.drivers[1]!.z) ? 0 : 1].push(p)
          } else {
            this.drivers[0] ??= p
            this.groups[0].push(p)
          }
        }
        this.joined++
        this.rescued++
        this.lostT = ahead ? 24 : 9 + this.joined * 2 // a full squad finds fewer, so there is somebody left for the stops after this one
        this.events.push({ type: 'rescue', id: p.id, cls: p.cls, n: this.team.length, ahead, gain: this.pay('found', this.worth(50)) })
      } else if (Math.hypot(p.x - L.x, p.z - L.z) > 34) {
        this.lost = this.lost.filter(q => q !== p)
        this.lostT = 2
      }
    }
    if (!this.lost.length && this.lostT < -1) this.lostT = 6
    // Whoever goes on ahead: to the bus if it is there, or else down the road it will come by.
    const bus = this.bus?.state === 'waiting' ? this.bus : null
    for (const p of this.going) {
      p.t += dt
      const dx = bus ? bus.x - p.x : Math.sign(p.x - L.x || 1) * 9, dz = (bus ? bus.z : nearestRoad(p.z)) - p.z, d = Math.hypot(dx, dz) || 1, e = 1 - Math.exp(-dt * 8)
      p.vx += (dx / d * 6 - p.vx) * e; p.vz += (dz / d * 6 - p.vz) * e
      p.x += p.vx * dt; p.z += p.vz * dt
      p.face = Math.atan2(p.vx, p.vz)
      this.slide(p, 0.34)
    }
    this.going = this.going.filter(p => p.t < 9 && Math.hypot(p.x - L.x, p.z - L.z) < 20 && !(bus && Math.abs(p.x - bus.x) < 5.2 && Math.abs(p.z - bus.z) < 2.2))
  }

  private common(): ZKind { const b = STOP[this.place].base; return b[Math.floor(this.crowd() * b.length)]! }

  /** Few at first, never dozens. The crowd grows by one body every ten seconds or so. */
  private spawn(dt: number): void {
    const L = this.duo ? this.middle : this.team[0]
    if (!L) return
    this.spawnT -= dt
    const t = this.t, here = STOP[this.place], late = t + this.stop * 12, worse = this.missed, dark = this.last && t > this.bell.leaves ? t - this.bell.leaves : 0
    const want = Math.min(14 + this.stop * 1.5, 1 + late * 0.125 + (this.team.length - 1) * 1.2) + worse * 3 + dark * 1.6
    if (t > this.bossAt) { this.bosses++; this.bossAt = this.bosses < 2 ? 128 - Math.min(20, this.stop * 6) : Infinity; this.put(here.boss, L, 15) }
    if (this.spawnT > 0 || this.zeds.length >= want) return
    this.spawnT = dark ? 0.15 : Math.max(0.3, 2.3 - late * 0.02) / (1 + worse * 0.3)
    const roll = this.crowd()
    const line = here.crowd.find(c => late > c.from && roll < c.share && this.zeds.filter(z => z.kind === c.kind).length < (c.cap?.(late) ?? 99))
    this.put(line?.kind ?? this.common(), L, t < 3 ? 8 : 13 + this.crowd() * 2.5)
  }

  private put(kind: ZKind, L: { x: number; z: number }, d: number): void {
    // Mostly ahead of where the squad is heading, so running in a line is not a plan.
    const a = this.heading + (this.crowd() + this.crowd() - 1) * Math.PI * 1.15
    const s = this.free(L.x + Math.sin(a) * d, L.z + Math.cos(a) * d, ZED[kind].r + 0.1)
    this.addZed(kind, s.x, s.z)
  }

  // ---------- between two stops ----------

  /** Canisters along the way in, in the lane where the wrecks are. */
  private load(): void {
    for (let i = 0, x = -RIDE.len + 34; x < -34; i++, x += 17 + this.who() * 6) {
      const z = i % 2 ? -2.2 : 1.7
      for (let k = 0; k < 4; k++) if (isFree(-x * -this.bus!.dir + 0, z, 0.4)) this.drop('cell', x * this.bus!.dir + k * 1.5 * this.bus!.dir, z)
    }
  }
  /** Everyone in their place on the roof. */
  private seat(): void {
    const b = this.bus!
    this.team.forEach((p, i) => { const [x, z] = ROOF[i]!; p.x = b.x + x * b.dir; p.z = b.z + z; p.vx = p.vz = 0 })
  }

  private drive(dt: number, input: Input, second?: Input | null): void {
    const b = this.bus!, q = this.ride!, left = Math.abs(b.x)
    q.t += dt
    q.bump = Math.max(0, q.bump - dt)
    const want = Math.min(RIDE.speed, 1.4 + left * 1.05) * (q.bump > 0 ? 0.55 : 1)
    q.v += (want - q.v) * (1 - Math.exp(-dt * (want < q.v ? 7 : 1.7)))
    b.x += b.dir * q.v * dt
    // Yours to steer, until it has to stop where the stop is.
    const steer = this.duo ? (input.z + (second?.z ?? 0)) * 0.5 : input.z
    const pull = left < 24 ? (-2.3 - b.z) * 3 : steer * 6.2
    b.z = Math.max(-RIDE.side, Math.min(RIDE.side, b.z + pull * dt))
    for (const k of [RIDE.nose, 2.5, 0, -2.5]) for (const c of solidsNear(b.x + b.dir * k, b.z)) {
      const gap = c.r + RIDE.half - Math.abs(c.z - b.z)
      if (Math.abs(c.x - b.x - b.dir * k) > c.r + 0.7 || gap <= 0 || Math.abs(c.z) > 4.4) continue
      b.z -= Math.sign(c.z - b.z || 1) * Math.min(gap, 11 * dt)
      if (q.bump <= 0) { q.bump = 0.9; this.events.push({ type: 'bump', x: c.x, z: c.z }); if (this.chain.n) this.bank(true) }
    }
    this.seat()
    for (const p of this.team) p.t += dt
    this.shoot(dt)
    this.fly(dt)
    // They come up the road to meet it.
    q.spawn -= dt
    if (q.spawn <= 0 && left > 46 && this.zeds.length < 18) {
      q.spawn = 0.34 + this.crowd() * 0.3
      const n = this.crowd() < 0.3 ? 3 : 1, z = (this.crowd() - 0.5) * 6.4, x = b.x + b.dir * (27 + this.crowd() * 5)
      for (let i = 0; i < n; i++) { const s = this.free(x + i * 1.1 * b.dir, Math.max(-3.8, Math.min(3.8, z + (i % 2 ? 1 : -0.4) * i * 0.7)), 0.4); this.addZed(this.crowd() < 0.3 ? 'crawler' : this.common(), s.x, s.z) }
    }
    for (const z of [...this.zeds]) {
      z.hurt = Math.max(0, z.hurt - dt); this.hold(z, dt); z.spot = Math.max(0, z.spot - dt)
      if (z.named || this.scorch(z, dt)) continue
      const dx = b.x + b.dir * 3 - z.x, dz = b.z - z.z, d = Math.hypot(dx, dz) || 1, s = z.pin > 0 ? 0 : ZED[z.kind].speed * 0.9, e = 1 - Math.exp(-dt * 6)
      z.face += angle(Math.atan2(dx, dz) - z.face) * (1 - Math.exp(-dt * 7))
      z.vx += (dx / d * s - z.vx) * e; z.vz += (dz / d * s - z.vz) * e
      z.x += z.vx * dt; z.z += z.vz * dt
      const r = ZED[z.kind].r
      if (Math.abs(z.x - b.x) < RIDE.nose + r && Math.abs(z.z - b.z) < RIDE.half + r) this.hurt(z, 99 * 1.7 ** this.stop, b.dir * 0.8, Math.sign(z.z - b.z || 1) * 0.6, 9)
    }
    this.zeds = this.zeds.filter(z => z.hp > 0 && (!!z.named || (z.x - b.x) * b.dir > -19))
    const wide = RIDE.half + 0.7 + this.has('magnet') * 0.8
    this.items = this.items.filter(i => {
      i.t = 0 // they keep until you get there
      if (i.kind !== 'cell' || Math.abs(i.x - b.x) > RIDE.nose || Math.abs(i.z - b.z) > wide) return true
      this.cells++
      this.pay('road', 2)
      this.events.push({ type: 'item', kind: 'cell', x: i.x, z: i.z })
      return false
    })
    if (this.chain.n && (this.chain.t -= dt) <= 0) this.bank(false)
    if (left > 0.35 && (b.x * b.dir < 0)) return
    // Doors open.
    this.ride = null
    b.state = 'leaving'
    this.team.forEach((p, i) => { p.x = b.x + (i ? (i % 2 ? 1.3 : -1.3) * Math.ceil(i / 2) : 0); p.z = b.z + 3.4 + (i % 3) * 0.4; p.safe = 1.6 })
    this.heading = 0
    this.items = this.items.filter(i => Math.abs(i.x) < 24)
    this.events.push({ type: 'arrive' })
  }

  // ---------- the bus ----------

  private driveBus(dt: number): void {
    const L = this.duo ? this.middle : this.team[0]
    if (!L) return
    if (!this.bus && this.t > this.bell.at && this.t < this.bell.leaves) {
      const dir = this.sky() < 0.5 ? -1 : 1, stopX = L.x + dir * RULES.busFar * 0.75
      const z = nearestRoad(L.z) - 2.3
      this.bus = { x: stopX + dir * 60, z, dir: -dir, stopX, state: 'coming' }
      this.events.push({ type: 'bus', state: 'coming' })
    }
    const b = this.bus
    if (!b) return
    const gone = b.state === 'leaving'
    if (gone && this.t < RULES.busAt) { b.x += b.dir * Math.min(15, 1 + this.t * 6) * dt; if (Math.abs(b.x) > 75) this.bus = null; return }
    if (b.state === 'coming') {
      const left = Math.abs(b.stopX - b.x)
      b.x += b.dir * Math.min(17, 1.2 + left * 1.6) * dt
      if (left < 0.4) { b.state = 'waiting'; this.events.push({ type: 'bus', state: 'waiting' }) }
    } else if (gone) {
      b.x += b.dir * 15 * dt
      if (Math.abs(b.x - L.x) > 75 && !this.last) this.bus = null
    } else if (this.t > this.bell.leaves) { b.state = 'leaving'; this.miss(); this.events.push({ type: 'bus', state: 'leaving' }) }
    if (b.state !== 'waiting') {
      for (const z of [...this.zeds]) if (Math.abs(z.x - b.x) < 5.6 && Math.abs(z.z - b.z) < 1.9 + ZED[z.kind].r) this.hurt(z, 40, b.dir, 0, 9)
    } else {
      const near = (p: { x: number; z: number }) => Math.hypot(Math.max(0, Math.abs(p.x - b.x) - 4.9), Math.max(0, Math.abs(p.z - b.z) - 1.45)) < RULES.door
      if ((this.duo ? this.drivers.some((p): p is Person => !!p && near(p)) : near(L))) this.climb = { t: 0, wait: 0.12, n: 0 }
    }
  }

  /** One by one, each up the step closest to them, while the others keep shooting. Every one of them is counted where you can see it. */
  private getOn(dt: number): void {
    const c = this.climb!, b = this.bus!
    c.t += dt
    c.wait -= dt
    for (const p of this.team) {
      p.safe = 1
      if (p.state === 'aboard') continue
      const side = Math.sign(p.z - b.z) || 1, dx = Math.max(b.x - 3.6, Math.min(b.x + 3.6, p.x)) - p.x, dz = b.z + side * 1.9 - p.z, d = Math.hypot(dx, dz), v = Math.min(6.5, d * 9)
      p.vx = d > 0.3 ? dx / d * v : 0
      p.vz = d > 0.3 ? dz / d * v : 0
      p.x += p.vx * dt
      p.z += p.vz * dt
      if ((d > 0.3 && c.t < 1.6) || c.wait > 0) continue
      p.state = 'aboard'
      const seat = this.drivers.indexOf(p)
      if (seat >= 0) this.drivers[seat] = null
      c.wait = 0.2
      c.n++
      this.events.push({ type: 'aboard', id: p.id, n: c.n, gain: this.pay('bus', this.worth(RULES.seat)) })
    }
    this.shoot(dt)
    this.fly(dt)
    this.moveZeds(dt)
    if (c.n < this.team.length || c.wait > 0) return
    if (this.ahead.length) this.events.push({ type: 'aboard', id: 0, n: c.n + this.ahead.length, gain: this.pay('bus', this.worth(this.ahead.length * RULES.seat)) })
    if (this.team.length === RULES.teamMax) this.pay('full', this.worth(RULES.full))
    this.finish(true)
  }

  /** The one that left was the last one there is. */
  get last(): boolean { return this.booth && this.missed >= RULES.buses }
  /** Another one is on its way. So is everything else: one more of the big ones, one more disaster, and a crate to get through it. */
  private miss(): void {
    const t = this.t
    this.missed++
    if (this.last) return
    const at = t + RULES.again, stop = at + RULES.busStop - RULES.busAt
    this.bell = { at, stop, leaves: stop + RULES.waits[Math.min(this.booth ? 3 : this.missed, RULES.waits.length) - 1]! }
    this.supplyAt = t + 3
    this.perilAt = t + 9
    this.bossAt = stop + 2
  }

  private finish(out: boolean): void {
    if (this.over !== 'no') return
    this.over = out ? 'out' : 'dead'
    if (this.chain.n) this.bank(false)
    this.events.push({ type: 'end', out })
  }
}

export function angle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2
  while (a < -Math.PI) a += Math.PI * 2
  return a
}

/** The autopilot: plays the attract screen, and measures the difficulty. `skill` goes from 0 to 1. */
export function pilot(s: Sim, skill: number, wobble: number, seat: 0 | 1 = 0): Input {
  const L = s.driver(seat)
  if (!L) return { x: 0, z: 0 }
  if (s.ride) {
    // At the wheel: into the crowd, and out of the way of the wrecks.
    const b = s.bus!, on = (q: { x: number; z: number }, far: number) => { const d = (q.x - b.x) * b.dir; return d > 3 && d < far }
    const ahead = [...s.zeds, ...s.items].filter(q => on(q, 22) && Math.abs(q.z) < 4)
    let want = ahead.length ? ahead.reduce((a, q) => a + q.z, 0) / ahead.length : b.z
    for (const k of [6, 11, 16]) for (const c of solidsNear(b.x + b.dir * k, 2.5)) if (Math.abs(c.z) < 4.4 && on(c, 8 + skill * 14)) want = Math.min(want, c.z - c.r - 1.9)
    return { x: 0, z: Math.max(-1, Math.min(1, (want - b.z) * 0.9 + Math.sin(wobble * 1.3) * (1 - skill) * 0.7)) }
  }
  let x = 0, z = 0
  let goal: { x: number; z: number } | null = null
  if (s.bus && s.bus.state === 'waiting') goal = { x: s.bus.x, z: s.bus.z }
  else if (s.lost[0]) goal = s.lost[0]
  else if (s.supply && skill > 0.3) goal = s.supply
  else {
    let bd = 9
    for (const i of s.items) { const d = Math.hypot(i.x - L.x, i.z - L.z); if (d < bd) { bd = d; goal = i } }
  }
  if (goal) { const d = Math.hypot(goal.x - L.x, goal.z - L.z) || 1; x += (goal.x - L.x) / d * 0.9; z += (goal.z - L.z) / d * 0.9 }
  for (const q of s.zeds) {
    const dx = L.x - q.x, dz = L.z - q.z, d = Math.max(0.3, Math.hypot(dx, dz) - ZED[q.kind].r - ZED[q.kind].reach * 0.6)
    const care = (1.2 + skill * 2.6) * (isBoss(q.kind) ? 1.6 : L.cls === 'fists' && !MASS[q.kind] ? 0.45 : 1)
    if (d < care + 1.5) {
      const f = Math.pow(care / d, 1.6) * (0.35 + skill * 0.65)
      x += dx / (d + 0.3) * f + dz / (d + 0.3) * f * 0.45
      z += dz / (d + 0.3) * f - dx / (d + 0.3) * f * 0.45
    }
  }
  const run = s.peril && s.peril.t > (1 - skill) * 1.3 ? wayOut(s.peril, L.x, L.z, 0.9) : null
  if (run) { x = x * 0.3 + run.x * (1.2 + skill * 2.4); z = z * 0.3 + run.z * (1.2 + skill * 2.4) }
  eachSolid(L.x, L.z, c => {
    const dx = L.x - c.x, dz = L.z - c.z, d = Math.hypot(dx, dz) || 1
    if (d < c.r + 1.1) { x += dx / d * 0.8 + dz / d * 0.5; z += dz / d * 0.8 - dx / d * 0.5 }
  })
  x += Math.sin(wobble * 1.3) * (1 - skill) * 0.9
  z += Math.cos(wobble * 0.9) * (1 - skill) * 0.9
  const m = Math.hypot(x, z)
  return m < 0.18 ? { x: 0, z: 0 } : { x: x / m, z: z / m }
}
