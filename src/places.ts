// The stops of Route 9. Rules only, no screen: what each place is called, who walks there, and what the ground does to your feet.
import type { ZKind } from './sim'

export type Place = 'meadow' | 'shore' | 'snow'
export const PLACES: Place[] = ['meadow', 'shore', 'snow']
/** A trip goes through each of them once, and then the road ends. */
export const STOPS = PLACES.length

/** `share` is the top of the roll: the first line that fits wins. `cap` keeps the big ones rare. */
export interface Crowd { kind: ZKind; from: number; share: number; cap?: (t: number) => number }
export interface Stop { name: string; line: string; crowd: Crowd[]; base: ZKind[]; boss: ZKind }

export const STOP: Record<Place, Stop> = {
  meadow: {
    name: 'The Meadow', line: 'Tall grass, and something in it',
    crowd: [
      { kind: 'stilt', from: 52, share: 0.1, cap: t => 1 + Math.floor(t / 90) }, { kind: 'bloat', from: 36, share: 0.22, cap: () => 2 },
      { kind: 'runner', from: 24, share: 0.42 }, { kind: 'crawler', from: 12, share: 0.6 },
    ],
    base: ['walker'], boss: 'heap',
  },
  shore: {
    name: 'The Shore', line: 'The sea slows you down',
    crowd: [
      { kind: 'diver', from: 34, share: 0.14, cap: () => 2 }, { kind: 'bloat', from: 56, share: 0.21, cap: () => 1 },
      { kind: 'runner', from: 24, share: 0.38 }, { kind: 'crawler', from: 12, share: 0.54 },
    ],
    base: ['surfer', 'surfer', 'walker'], boss: 'hull',
  },
  snow: {
    name: 'The Pass', line: 'Mind the ice',
    crowd: [
      { kind: 'climber', from: 42, share: 0.12, cap: () => 2 }, { kind: 'stilt', from: 74, share: 0.17, cap: () => 1 },
      { kind: 'skier', from: 18, share: 0.4, cap: t => 2 + Math.floor(t / 45) }, { kind: 'crawler', from: 12, share: 0.56 },
    ],
    base: ['walker'], boss: 'snowball',
  },
}
export const after = (p: Place): Place => PLACES[(PLACES.indexOf(p) + 1) % PLACES.length]!

/** Metres past the edge of the water (or the ice), counted from the nearest road. Below zero is dry land. The ground shader draws the same line. */
export function wet(p: Place, x: number, rz: number): number {
  if (p === 'meadow') return -9
  const w = Math.sin(x * 0.11) * 1.1 + Math.sin(x * 0.31 + 2) * 0.5
  const strip = Math.min(-rz - (10.6 + w), rz + 34 + w)
  return p === 'shore' ? strip : Math.min(strip, 5.5 * Math.sin(x * 0.085 + 0.9) + 3)
}
