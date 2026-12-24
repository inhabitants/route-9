// The five on the road: who they are, how they carry themselves, and how they hold what they shoot with.
// Each one has to be told apart by outline alone, from above, in a crowd. Blue is what they share.
import type { ModelName } from './models'
import type { Cls } from './sim'

type V3 = [number, number, number]
/** How a body moves. `splay` keeps the arms off a wide belly. */
export interface Gait { bob: number; step: number; stride: number; lean: number; roll: number; nod: number; splay: number }
/** Where the grip sits, from the point between the shoulders: [x, y, z] in metres, then how far the barrel dips and turns. `fore` is where the left hand goes along the barrel; without it, that arm is free. */
export interface Hold { gun: ModelName; up: [V3, number, number]; low: [V3, number, number]; fore?: V3; muzzle: V3; twist: number }
export interface Role { name: string; gun: string; body: ModelName; gait: Gait; hold: Hold; joins: string[]; loses: string[] }

export const CAST: Record<Cls, Role> = {
  pistol: {
    name: 'Dot', gun: 'Pistol', body: 'dot',
    gait: { bob: 0.11, step: 0.9, stride: 2.9, lean: 0.14, roll: 0.05, nod: 0.1, splay: 0.1 },
    hold: { gun: 'pistol', up: [[-0.12, -0.02, 0.5], 0, 0], low: [[-0.27, -0.4, 0.2], 0.7, 0.1], muzzle: [0, 0.09, 0.32], twist: 0.25 },
    joins: ['Took you long enough.'], loses: ['Not one of us. Not again.'],
  },
  shotgun: {
    name: 'Bull', gun: 'Shotgun', body: 'bull',
    gait: { bob: 0.05, step: 0.6, stride: 2.2, lean: 0.02, roll: 0.14, nod: 0.03, splay: 0.3 },
    hold: { gun: 'shotgun', up: [[-0.24, -0.2, 0.42], 0, 0], low: [[-0.3, -0.42, 0.42], 0.3, 0.75], fore: [0, 0.02, 0.46], muzzle: [0, 0.1, 0.85], twist: -0.3 },
    joins: ['Stand behind me, kids.', 'Somebody owes me a truck.'], loses: ['They will pay for that one.'],
  },
  smg: {
    name: 'Spike', gun: 'SMG', body: 'spike',
    gait: { bob: 0.07, step: 0.9, stride: 2.4, lean: 0.26, roll: 0.08, nod: 0.18, splay: 0.12 },
    hold: { gun: 'smg', up: [[-0.18, -0.16, 0.46], 0, 0], low: [[-0.3, -0.42, 0.24], 0.5, 0.15], muzzle: [0, 0.1, 0.46], twist: 0.2 },
    joins: ['I had it under control.', 'Finally, an audience.'], loses: ['Hey. Hey, get up.'],
  },
  rifle: {
    name: 'Vesper', gun: 'Rifle', body: 'vesper',
    gait: { bob: 0.015, step: 0.5, stride: 2.5, lean: 0.03, roll: 0.015, nod: 0.01, splay: 0.06 },
    hold: { gun: 'rifle', up: [[-0.13, -0.08, 0.28], 0, 0], low: [[-0.2, -0.34, 0.24], 0.35, 0.8], fore: [0, 0.03, 0.42], muzzle: [0, 0.1, 1.15], twist: -0.35 },
    joins: ['I saw you coming an hour ago.'], loses: ['I should have seen it.'],
  },
  medic: {
    name: 'Doc', gun: 'Medic', body: 'doc',
    gait: { bob: 0.06, step: 0.8, stride: 3.6, lean: 0.18, roll: 0.07, nod: 0.05, splay: 0.3 },
    hold: { gun: 'pistol', up: [[-0.14, -0.06, 0.46], 0, 0], low: [[-0.34, -0.34, 0.22], 0.6, 0.1], muzzle: [0, 0.09, 0.32], twist: 0.2 },
    joins: ['Who is bleeding? Everyone. Good.'], loses: ['I only had two hands.'],
  },
}
