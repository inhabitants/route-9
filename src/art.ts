// Three ways to paint the same game. ?art=oil | ink | gold, or P while playing.
import * as THREE from 'three'

export type Art = 'oil' | 'ink' | 'gold'
export const ARTS: Art[] = ['oil', 'ink', 'gold']
/** Shared by every material, so one switch repaints the whole world. */
export const ART = { uStyle: { value: 0 }, uNight: { value: 0 } }
export const artNow = (): Art => ARTS[ART.uStyle.value]!
export const setArt = (a: Art): void => { ART.uStyle.value = Math.max(0, ARTS.indexOf(a)) }

export interface Sky { at: number; sun: THREE.Color; power: number; high: number; sky: THREE.Color; land: THREE.Color; fill: number; tint: THREE.Color }
const sky = (at: number, sun: number, power: number, high: number, s: number, land: number, fill: number, tint = 0xffffff): Sky =>
  ({ at, sun: new THREE.Color(sun), power, high, sky: new THREE.Color(s), land: new THREE.Color(land), fill, tint: new THREE.Color(tint) })
const night = (s: Sky): Sky[] => [s, { ...s, at: 400 }]

/** One dusk per art: the run starts in low sun and ends in the dark, when the bus is due. */
export const SKIES: Record<Art, Sky[]> = {
  oil: [
    sky(0, 0xffdcae, 5.2, 0.54, 0x8fa2d8, 0x7a6656, 2.5, 0xfffaf0),
    sky(38, 0xffc083, 5.2, 0.4, 0x7f8fd4, 0x6e5650, 2.5, 0xfff5ea),
    sky(64, 0xff8e55, 4.5, 0.27, 0x6a78c8, 0x5a4058, 2.6, 0xffeee6),
    ...night(sky(84, 0xa6dbe0, 2.6, 0.6, 0x4a83a0, 0x2f3350, 2.4, 0xeaf4f4)),
  ],
  ink: [
    sky(0, 0xffffff, 3.9, 0.56, 0xffffff, 0xe8e4dc, 1),
    sky(38, 0xffffff, 3.9, 0.4, 0xffffff, 0xe0dcd4, 1),
    sky(64, 0xffffff, 3.4, 0.28, 0xffffff, 0xd8d4cc, 0.95),
    ...night(sky(84, 0xffffff, 1.3, 0.6, 0xffffff, 0xd0ccc4, 1.15)),
  ],
  gold: [
    sky(0, 0xfff4dc, 3.1, 0.56, 0xfff6e6, 0xe8c890, 1.75),
    sky(38, 0xffe6c0, 3.1, 0.4, 0xffeed8, 0xe0b880, 1.75),
    sky(64, 0xffc890, 2.8, 0.28, 0xf0d8d0, 0xc09080, 1.65),
    ...night(sky(84, 0xc8dcf0, 1.7, 0.6, 0xa8bcdc, 0x606880, 1.5)),
  ],
}
