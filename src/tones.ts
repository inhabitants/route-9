// Three bright ways to paint the same road. ?tone=meadow | wheat | shore, or P while playing.
import * as THREE from 'three'

export type Tone = 'shore' | 'wheat' | 'meadow'
export const TONES: Tone[] = ['shore', 'wheat', 'meadow'] // the shaders count on this order
/** Shared by every material and by the painter, so one switch repaints the whole world. `uLate` goes from 0 in the morning to 1 at sunset. */
export const TONE = { uTone: { value: 2 }, uLate: { value: 0 } }
export const toneNow = (): Tone => TONES[TONE.uTone.value]!
export const setTone = (a: Tone): void => { TONE.uTone.value = Math.max(0, TONES.indexOf(a)) }

export interface Sky { at: number; sun: THREE.Color; power: number; high: number; sky: THREE.Color; land: THREE.Color; fill: number }
const sky = (at: number, sun: number, power: number, high: number, s: number, land: number, fill: number): Sky =>
  ({ at, sun: new THREE.Color(sun), power, high, sky: new THREE.Color(s), land: new THREE.Color(land), fill })
const stay = (s: Sky): Sky[] => [s, { ...s, at: 400 }]

/** A run goes from morning to sunset. It never gets dark: the shadows grow long and turn blue instead. */
export const SKIES: Record<Tone, Sky[]> = {
  shore: [
    sky(0, 0xfff2dc, 4.3, 0.86, 0xb4d0ff, 0xf4e0c4, 2.9),
    sky(50, 0xffe6be, 4.4, 0.58, 0xb0c4ff, 0xf4d4b8, 2.9),
    ...stay(sky(98, 0xffbf98, 4.3, 0.36, 0xb8acfa, 0xf4bcac, 2.9)),
  ],
  wheat: [
    sky(0, 0xfff0cc, 3.5, 0.86, 0xb8c4f0, 0xf0d0a0, 2.4),
    sky(50, 0xffdb9c, 3.7, 0.56, 0xb8acf0, 0xf0c090, 2.4),
    ...stay(sky(98, 0xffb07c, 4.1, 0.34, 0xc4a4f8, 0xf4ac9c, 2.8)),
  ],
  meadow: [
    sky(0, 0xfff6e0, 3.6, 0.86, 0xa8ccff, 0xd8e8b0, 2.6),
    sky(50, 0xffeac0, 3.7, 0.58, 0xa8bcff, 0xe0dca8, 2.6),
    ...stay(sky(98, 0xffd4a4, 4.7, 0.40, 0xbcb4ff, 0xf8d8b8, 3.3)),
  ],
}
