// The world, as data. No drawing here: the same chunk always holds the same things, so the
// rules (and the bots that test them) see exactly what the player sees.
import { type Place, wet } from './places'

export const CHUNK = 16
export const ROAD_EVERY = 5 // a road crosses every fifth row of chunks
export const ROAD_HALF = 4.6

export type PropKind =
  | 'wreck' | 'van' | 'barrel' | 'sign' | 'pole' | 'tree' | 'rock' | 'ruin'
  | 'pumps' | 'tires' | 'crate' | 'billboard' | 'fence' | 'bones' | 'cone' | 'scrub'
  | 'palm' | 'boat' | 'shack' | 'tower' | 'parasol' | 'driftwood' | 'boards'
  | 'pine' | 'snowrock' | 'cabin' | 'plow' | 'sled' | 'snowman' | 'logs'

export interface Prop { kind: PropKind; x: number; z: number; rot: number; seed: number }
export interface Circle { x: number; z: number; r: number; tall: boolean }
export interface Chunk { cx: number; cz: number; props: Prop[]; solids: Circle[] }

export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const hash = (x: number, z: number, s: number) =>
  (Math.imul(x + 4099, 73856093) ^ Math.imul(z + 7919, 19349663) ^ Math.imul(s + 13, 83492791)) >>> 0

export const nearestRoad = (z: number) => Math.round(z / (CHUNK * ROAD_EVERY)) * CHUNK * ROAD_EVERY
export const isRoadRow = (cz: number) => ((cz % ROAD_EVERY) + ROAD_EVERY) % ROAD_EVERY === 0

/** Where we are. One place at a time: changing it throws away the chunks of the last one. */
let here: Place = 'meadow'
export const place = (): Place => here
export function setPlace(p: Place): void {
  if (p === here) return
  here = p
  cache.clear()
  nearby.clear()
}
/** How far into the water, or onto the ice, a point is. Zero on dry land. */
export const depth = (x: number, z: number): number => Math.max(0, wet(here, x, z - nearestRoad(z)))

/** Solid circles of one prop, in world space. */
function solidsOf(p: Prop): Circle[] {
  const c = Math.cos(p.rot), s = Math.sin(p.rot)
  const at = (lx: number, lz: number, r: number, tall = false): Circle =>
    ({ x: p.x + lx * c + lz * s, z: p.z - lx * s + lz * c, r, tall })
  switch (p.kind) {
    case 'wreck': return [at(-1.35, 0, 0.95), at(0, 0, 1), at(1.35, 0, 0.95)]
    case 'van': return [at(-1.8, 0, 1.15, true), at(-0.6, 0, 1.15, true), at(0.6, 0, 1.15, true), at(1.8, 0, 1.1, true)]
    case 'barrel': return [at(0, 0, 0.42)]
    case 'sign': return [at(0, 0, 0.2)]
    case 'pole': return [at(0, 0, 0.25)]
    case 'tree': return [at(0, 0, 0.38)]
    case 'rock': return [at(0, 0, 0.95)]
    case 'crate': return [at(0, 0, 0.62)]
    case 'tires': return [at(0, 0, 0.6)]
    case 'billboard': return [at(-1.9, 0, 0.25), at(1.9, 0, 0.25)]
    case 'pumps': return [at(-1, 0, 0.75), at(1, 0, 0.75)]
    case 'fence': return [-1.6, -0.8, 0, 0.8, 1.6].map(x => at(x, 0, 0.32))
    case 'palm': return [at(0, 0, 0.32)]
    case 'pine': return [at(0, 0, 0.42)]
    case 'boat': return [at(-1.5, 0, 0.8), at(0, 0, 0.95), at(1.4, 0, 0.85)]
    case 'tower': return [at(0, 0, 1.15, true), at(0, 1.3, 0.75), at(0, 2.2, 0.65), at(0, 3, 0.55)]
    case 'parasol': return [at(0, -0.3, 0.5), at(0, 0.4, 0.5)]
    case 'driftwood': return [at(-0.9, 0, 0.36), at(0, 0, 0.4), at(0.9, 0, 0.36)]
    case 'boards': return [at(-0.9, 0, 0.35), at(0, 0, 0.35), at(0.9, 0, 0.35)]
    case 'snowrock': return [at(0, 0, 1)]
    case 'plow': return [at(-2, 0, 1.2, true), at(-0.7, 0, 1.2, true), at(0.7, 0, 1.2, true), at(2, 0, 1.25, true)]
    case 'sled': return [at(-0.7, 0, 0.5), at(0.6, 0, 0.5)]
    case 'snowman': return [at(0, 0, 0.55)]
    case 'logs': return [at(-1, 0, 0.62), at(0, 0, 0.66), at(1, 0, 0.62)]
    case 'shack':
    case 'cabin':
    case 'ruin': {
      // An L of broken wall: always two open sides, so nobody gets boxed in.
      const out: Circle[] = []
      for (let i = 0; i <= 7; i++) out.push(at(-2.8 + i * 0.8, -2.2, 0.48, true))
      for (let i = 1; i <= 4; i++) out.push(at(-2.8, -2.2 + i * 0.8, 0.48, true))
      return out
    }
    default: return []
  }
}

const cache = new Map<string, Chunk>(), nearby = new Map<number, Circle[]>()

interface Kit { r: () => number; put: (kind: PropKind, x: number, z: number, rot?: number) => void; around: () => number; cx: number; start: boolean; row: number }
const every = (v: number, n: number) => ((v % n) + n) % n

function meadow({ r, put, around, cx, start, row }: Kit): void {
  if (row === 0) {
    // The far lane (z < 0) stays clear: that is where the bus comes in.
    if (!start && r() < 0.62) put(r() < 0.24 ? 'van' : 'wreck', around() * 0.7, 2.1 + r() * 1.4, (r() - 0.5) * 1.5)
    if (r() < 0.5) put('cone', around(), 1.2 + r() * 2.6)
    if (r() < 0.45) put('tires', around(), 6 + r() * 1.4)
    put('pole', -5.5, -6.6, 0)
    if (every(cx, 3) === 1) put('sign', 4.5, 5.9, 0)
    if (every(cx, 7) === 3) put('billboard', 0, -7.1, 0)
    if (r() < 0.5) put('scrub', around(), 6.6)
    if (r() < 0.4) put('barrel', around(), 5.6 + r())
  } else {
    const t = r()
    if (t < 0.2) {
      put('ruin', (r() - 0.5) * 5, (r() - 0.5) * 5, Math.floor(r() * 4) * Math.PI / 2)
      put('crate', 5.5, around() * 0.8)
      if (r() < 0.6) put('barrel', 6.2, around() * 0.6)
    } else if (t < 0.4) {
      put('wreck', around() * 0.6, around() * 0.6); put('tires', around(), around())
      put('barrel', around(), around()); put('crate', around(), around())
    } else if (t < 0.52) {
      put('pumps', 0, 0, 0); put('sign', 5.8, 4.6, 0); put('wreck', -4.6, 4.4, r() * 0.6)
    } else if (t < 0.78) {
      for (let i = 0; i < 3; i++) put('tree', around(), around())
      put('rock', around(), around()); put('scrub', around(), around())
    } else {
      put('fence', around() * 0.7, around() * 0.7, r() < 0.5 ? 0 : Math.PI / 2)
      put('bones', around(), around()); put('rock', around(), around())
    }
    for (let i = 0; i < 3; i++) if (r() < 0.6) put('scrub', around(), around())
  }
}

/** The road runs along the beach. Ahead (z < 0) it is sand, then sea; behind it, dunes. */
function shore({ r, put, around, cx, start, row }: Kit): void {
  if (row === 0) {
    if (!start && r() < 0.5) put(r() < 0.4 ? 'van' : 'wreck', around() * 0.7, 2.1 + r() * 1.4, (r() - 0.5) * 1.5)
    if (r() < 0.4) put('cone', around(), 1.2 + r() * 2.6)
    if (every(cx, 2) === 1) put('palm', -5.2, -6.9); else put('parasol', 4 + r() * 2.5, -7.2)
    if (r() < 0.45) put('palm', around(), 6.7)
    if (every(cx, 3) === 1) put('sign', 4.5, 5.9, 0)
    if (every(cx, 6) === 3) put('billboard', 1, 7.4, Math.PI)
    if (r() < 0.45) put('boards', around(), 6.4 + r(), (r() - 0.5) * 0.6)
    if (r() < 0.4) put('barrel', around(), 5.6 + r())
  } else if (row === 4) {
    // The waterline: everything here sits on the last metres of sand, or has been taken by the tide.
    if (r() < 0.55) put('boat', around() * 0.6, 1.5 + r() * 3.4, (r() - 0.5) * 1.2)
    if (every(cx, 3) === 0) put('tower', around() * 0.5, 5.4, 0)
    if (r() < 0.7) put('parasol', around(), 6 + r() * 1.2)
    if (r() < 0.6) put('driftwood', around(), 4.6 + r() * 2.4)
    if (r() < 0.3) put('rock', around(), -5 + r() * 4)
  } else if (row === 3) {
    if (r() < 0.25) put('rock', around(), 1 + r() * 4)
    if (r() < 0.5) put('palm', around(), -7); if (r() < 0.4) put('driftwood', around(), -5.6)
  } else {
    const t = r()
    if (t < 0.3) {
      put('shack', (r() - 0.5) * 5, (r() - 0.5) * 5, Math.floor(r() * 4) * Math.PI / 2)
      put('crate', 5.5, around() * 0.8)
      if (r() < 0.6) put('boards', 6, around() * 0.6, 1.3 + r() * 0.5)
    } else if (t < 0.5) {
      put('boat', around() * 0.6, around() * 0.6); put('barrel', around(), around()); put('driftwood', around(), around()); put('tires', around(), around())
    } else if (t < 0.8) {
      for (let i = 0; i < 3; i++) put('palm', around(), around())
      put('rock', around(), around()); put('scrub', around(), around())
    } else {
      put('fence', around() * 0.7, around() * 0.7, r() < 0.5 ? 0 : Math.PI / 2)
      put('parasol', around(), around()); put('parasol', around(), around()); put('bones', around(), around())
    }
    for (let i = 0; i < 3; i++) if (r() < 0.6) put('scrub', around(), around())
  }
}

/** Over the mountains. Pines, a few cabins, and long frozen ponds beside the road. */
function snow({ r, put, around, cx, start, row }: Kit): void {
  if (row === 0) {
    if (!start && r() < 0.5) { if (r() < 0.3) put('plow', around() * 0.6, 2.7, (r() - 0.5) * 0.5); else put('wreck', around() * 0.7, 2.1 + r() * 1.4, (r() - 0.5) * 1.5) }
    if (r() < 0.45) put('cone', around(), 1.2 + r() * 2.6)
    put('pole', -5.5, -6.6, 0)
    if (every(cx, 3) === 1) put('sign', 4.5, 5.9, 0)
    if (every(cx, 7) === 3) put('billboard', 0, 7.2, Math.PI)
    if (r() < 0.5) put('pine', around(), 7)
    if (r() < 0.35) put('logs', around(), 6.6, (r() - 0.5) * 0.5)
    if (r() < 0.3) put('snowman', around(), 6)
  } else if (row === 4 || row === 3) {
    // Beside the ponds: nothing solid on the ice itself but a rock or two.
    if (r() < 0.75) put('pine', around(), row === 4 ? 6.6 + r() : -6.6 - r())
    if (r() < 0.5) put('sled', around(), row === 4 ? 5.6 : -5.6)
    if (r() < 0.45) put('snowrock', around(), around())
    if (r() < 0.4) put('snowman', around() * 0.8, row === 4 ? 6.2 : -4)
  } else {
    const t = r()
    if (t < 0.3) {
      put('cabin', (r() - 0.5) * 5, (r() - 0.5) * 5, Math.floor(r() * 4) * Math.PI / 2)
      put('logs', 5.6, around() * 0.7, 1.57)
      if (r() < 0.5) put('sled', 5.8, around() * 0.4)
    } else if (t < 0.45) {
      put('wreck', around() * 0.6, around() * 0.6); put('barrel', around(), around()); put('crate', around(), around()); put('pine', around(), around())
    } else if (t < 0.85) {
      for (let i = 0; i < 4; i++) put('pine', around(), around())
      put('snowrock', around(), around()); if (r() < 0.5) put('logs', around(), around())
    } else {
      put('fence', around() * 0.7, around() * 0.7, r() < 0.5 ? 0 : Math.PI / 2)
      put('snowman', around(), around()); put('sled', around(), around()); put('pine', around(), around())
    }
  }
}

export function chunkAt(cx: number, cz: number): Chunk {
  const key = cx + ',' + cz
  const hit = cache.get(key)
  if (hit) return hit
  const r = rng(hash(cx, cz, 9))
  const ox = cx * CHUNK, oz = cz * CHUNK
  const props: Prop[] = []
  const put = (kind: PropKind, x: number, z: number, rot = r() * Math.PI * 2) =>
    props.push({ kind, x: ox + x, z: oz + z, rot, seed: Math.floor(r() * 1e9) })
  const around = () => (r() - 0.5) * (CHUNK - 3)
  const start = Math.abs(cx) <= 0 && cz === 0

  const kit: Kit = { r, put, around, cx, start, row: ((cz % ROAD_EVERY) + ROAD_EVERY) % ROAD_EVERY }
  if (here === 'shore') shore(kit)
  else if (here === 'snow') snow(kit)
  else meadow(kit)
  const chunk: Chunk = { cx, cz, props, solids: props.flatMap(solidsOf) }
  if (cache.size > 900) cache.clear()
  cache.set(key, chunk)
  return chunk
}

export const chunkOf = (v: number) => Math.round(v / CHUNK)

/** Every solid close enough to matter around a point (the 3 x 3 chunks around it, kept ready). */
export function solidsNear(x: number, z: number): Circle[] {
  const cx = chunkOf(x), cz = chunkOf(z), key = (cx + 5000) * 10007 + (cz + 5000)
  let list = nearby.get(key)
  if (!list) {
    list = []
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) list.push(...chunkAt(cx + i, cz + j).solids)
    if (nearby.size > 900) nearby.clear()
    nearby.set(key, list)
  }
  return list
}

export function eachSolid(x: number, z: number, fn: (c: Circle) => void): void {
  for (const c of solidsNear(x, z)) fn(c)
}

export function isFree(x: number, z: number, r: number): boolean {
  let ok = true
  eachSolid(x, z, c => { if (Math.hypot(c.x - x, c.z - z) < c.r + r) ok = false })
  return ok
}

/** True when a tall solid (wall, van) stands between two points. */
export function blocked(ax: number, az: number, bx: number, bz: number): boolean {
  const dx = bx - ax, dz = bz - az, len2 = dx * dx + dz * dz || 1
  for (const c of solidsNear((ax + bx) / 2, (az + bz) / 2)) {
    if (!c.tall) continue
    const k = Math.max(0, Math.min(1, ((c.x - ax) * dx + (c.z - az) * dz) / len2))
    if (Math.hypot(ax + dx * k - c.x, az + dz * k - c.z) < c.r * 0.85) return true
  }
  return false
}
