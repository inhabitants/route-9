// Once a stop, something bigger than everyone comes through: a runaway truck, a wave, an avalanche.
// Rules only, no screen. It is announced, it follows red lanes on the ground, and it takes the dead as gladly as us.
import { type Place } from './places'
import { nearestRoad, solidsNear } from './map'

export type PerilKind = 'truck' | 'wave' | 'slide'
interface Spec { kind: PerilKind; warn: number; speed: number; half: number; lanes: number[]; from: number; to: number; drag: number; blast: number }
/** `warn`: seconds of red on the ground before it moves. `drag`: how much of its speed it gives to whoever it catches. */
export const PERIL: Record<Place, Spec> = {
  meadow: { kind: 'truck', warn: 3, speed: 17, half: 2, lanes: [0], from: 30, to: 3, drag: 0, blast: 4.9 },
  shore: { kind: 'wave', warn: 3, speed: 9.5, half: 7.6, lanes: [0], from: 24, to: 17, drag: 0.7, blast: 0 },
  snow: { kind: 'slide', warn: 3.3, speed: 14, half: 2.5, lanes: [-8.8, 0, 8.8], from: 27, to: 22, drag: 0.45, blast: 0 },
}
/** `x, z` is the spot it was aimed at; `dx, dz` the way it runs. The front goes from `-from` to `to` along that line. */
export interface Peril extends Spec { x: number; z: number; dx: number; dz: number; t: number; hit: Set<number>; done: boolean }

export function brew(place: Place, at: { x: number; z: number }, r: () => number): Peril {
  const s = PERIL[place], lean = (r() - 0.5) * 0.5, side = r() < 0.5 ? -1 : 1
  let a = 0
  if (s.kind === 'wave') {
    // From whichever sea is nearer, towards the land.
    const rel = at.z - nearestRoad(at.z)
    a = (Math.abs(rel + 22) < Math.abs(58 - rel) ? 0 : Math.PI) + lean
  } else if (s.kind === 'slide') a = (side > 0 ? 0 : Math.PI) + lean
  else {
    // Across the field, along the line with the fewest trees and walls in the way.
    let best = 1e9
    for (let i = 0; i < 9; i++) {
      const q = side * Math.PI / 2 + (i - 4) * 0.13 + lean * 0.2, dx = Math.sin(q), dz = Math.cos(q)
      let n = Math.abs(i - 4) * 0.3
      for (let k = -s.from + 6; k <= s.to; k += 3) for (const c of solidsNear(at.x + dx * k, at.z + dz * k)) if (Math.hypot(c.x - at.x - dx * k, c.z - at.z - dz * k) < 2.4) n += 1
      if (n < best) { best = n; a = q }
    }
  }
  return { ...s, x: at.x, z: at.z, dx: Math.sin(a), dz: Math.cos(a), t: 0, hit: new Set(), done: false }
}

export const front = (p: Peril): number => Math.min(p.to, -p.from + Math.max(0, p.t - p.warn) * p.speed)
/** A point as the peril sees it: how far along its way, and how far to the side. */
export const along = (p: Peril, x: number, z: number): [number, number] => [(x - p.x) * p.dx + (z - p.z) * p.dz, (x - p.x) * p.dz - (z - p.z) * p.dx]
/** Standing in a lane, with this much elbow room. */
export function inLane(p: Peril, x: number, z: number, room = 0): boolean {
  const [a, s] = along(p, x, z)
  return a > -p.from && a < p.to + 1 + room && p.lanes.some(l => Math.abs(s - l) < p.half + room)
}

/** The way out from here, or null where it is safe. The nearest edge of the lane; away from the crash, if there is going to be one. */
export function wayOut(p: Peril, x: number, z: number, room = 0.7): { x: number; z: number } | null {
  if (p.done) return null
  const [a, s] = along(p, x, z)
  if (p.blast) {
    const ex = x - p.x - p.dx * p.to, ez = z - p.z - p.dz * p.to, d = Math.hypot(ex, ez)
    // Sideways first: running down the lane is running with the truck.
    if (d < p.blast + room) { const w = (s < 0 ? -1 : 1), qx = ex / (d || 1) * 0.6 + p.dz * w, qz = ez / (d || 1) * 0.6 - p.dx * w, m = Math.hypot(qx, qz) || 1; return { x: qx / m, z: qz / m } }
  }
  if (a < front(p) - (p.blast ? 7 : 3.6) || !inLane(p, x, z, room)) return null
  const lane = p.lanes.reduce((b, l) => Math.abs(s - l) < Math.abs(s - b) ? l : b), w = s < lane ? -1 : 1
  return { x: p.dz * w, z: -p.dx * w }
}
