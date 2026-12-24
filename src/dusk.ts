// Light on paper: a run starts in low sun and ends in the dark, when the bus is due.
import * as THREE from 'three'

/** 0 by day, 1 at night. Shared by every material and by the painter. */
export const NIGHT = { value: 0 }

export interface Sky { at: number; sun: number; high: number; land: THREE.Color; fill: number }
const sky = (at: number, sun: number, high: number, land: number, fill: number): Sky => ({ at, sun, high, land: new THREE.Color(land), fill })
const DARK = sky(84, 1.35, 0.6, 0xd0ccc4, 1.2)
/** The light itself is always white: on paper, only the living and the fire have colour. */
export const SKY: Sky[] = [sky(0, 3.9, 0.56, 0xe8e4dc, 1), sky(38, 3.9, 0.4, 0xe0dcd4, 1), sky(64, 3.4, 0.28, 0xd8d4cc, 0.95), DARK, { ...DARK, at: 400 }]
