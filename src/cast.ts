// The five on the road. Each one has to be told apart by outline alone, from above, in a crowd:
// a cloud of hair, a hat on a barrel, a fin, a bell, a walking backpack. Blue is what they share.
import type { Build } from './geo'
import type { Cls } from './sim'

export interface Shape { leg: number; torso: number; arm: number; wide: number; thick: number; head: number; neck: number; belly: number }
export interface Look { skin: number; top: number; low: number; boot: number; sleeve?: number; dead?: boolean; ragged?: boolean; oneArm?: boolean }
/** How a body carries itself. */
export interface Gait { bob: number; step: number; stride: number; lean: number; roll: number; hands: 1 | 2; nod: number; loose: number }
export interface Role {
  name: string; gun: string
  shape: Shape; look: Look; gait: Gait
  /** Where the loose thing hangs (scarf, braid, lantern): two extra bones. */
  tail: [number, number, number]; tailLen: number
  joins: string[]; loses: string[]
}

export const CAST: Record<Cls, Role> = {
  pistol: {
    name: 'Dot', gun: 'Pistol',
    shape: { leg: 0.8, torso: 0.5, arm: 0.58, wide: 0.42, thick: 0.13, head: 0.29, neck: 0.05, belly: 0 },
    look: { skin: 0x8a5232, top: 0x1f7fe0, low: 0xd79a2e, boot: 0xe9e4d8 },
    gait: { bob: 0.13, step: 0.95, stride: 2.9, lean: 0.14, roll: 0.05, hands: 2, nod: 0.12, loose: 1 },
    tail: [0, 1.3, -0.16], tailLen: 0.42,
    joins: ['Took you long enough.'], loses: ['Not one of us. Not again.'],
  },
  shotgun: {
    name: 'Bull', gun: 'Shotgun',
    shape: { leg: 0.62, torso: 0.8, arm: 0.76, wide: 0.8, thick: 0.25, head: 0.31, neck: 0, belly: 0.43 },
    look: { skin: 0xc4805a, top: 0xd9ccb0, low: 0x5a3a24, boot: 0x23170f, sleeve: 0xc4805a },
    gait: { bob: 0.05, step: 0.6, stride: 2.2, lean: 0.02, roll: 0.17, hands: 2, nod: 0.03, loose: 0.3 },
    tail: [0, 1.0, -0.3], tailLen: 0.2,
    joins: ['Stand behind me, kids.', 'Somebody owes me a truck.'], loses: ['They will pay for that one.'],
  },
  smg: {
    name: 'Spike', gun: 'SMG',
    shape: { leg: 1.02, torso: 0.5, arm: 0.72, wide: 0.35, thick: 0.105, head: 0.265, neck: 0.12, belly: 0 },
    look: { skin: 0xe2b293, top: 0x1c1a22, low: 0xa3282a, boot: 0x121015, sleeve: 0xe2b293 },
    gait: { bob: 0.07, step: 0.9, stride: 2.4, lean: 0.34, roll: 0.09, hands: 1, nod: 0.2, loose: 0.8 },
    tail: [0.1, 1.1, -0.12], tailLen: 0.3,
    joins: ['I had it under control.', 'Finally, an audience.'], loses: ['Hey. Hey, get up.'],
  },
  rifle: {
    name: 'Vesper', gun: 'Rifle',
    shape: { leg: 1, torso: 0.6, arm: 0.66, wide: 0.36, thick: 0.13, head: 0.25, neck: 0.1, belly: 0 },
    look: { skin: 0xb98058, top: 0x27409e, low: 0x2b2233, boot: 0x1a1418 },
    gait: { bob: 0.015, step: 0.5, stride: 2.5, lean: 0.03, roll: 0.015, hands: 2, nod: 0.01, loose: 0.7 },
    tail: [0, 1.72, -0.15], tailLen: 0.42,
    joins: ['I saw you coming an hour ago.'], loses: ['I should have seen it.'],
  },
  medic: {
    name: 'Doc', gun: 'Medic',
    shape: { leg: 0.54, torso: 0.56, arm: 0.55, wide: 0.48, thick: 0.18, head: 0.34, neck: 0, belly: 0.27 },
    look: { skin: 0xd9a27e, top: 0xe9e4d6, low: 0x6f6a5c, boot: 0x3a2a1e },
    gait: { bob: 0.06, step: 0.8, stride: 3.6, lean: 0.24, roll: 0.07, hands: 1, nod: 0.06, loose: 1 },
    tail: [0.12, 2.12, 0.1], tailLen: 0.14,
    joins: ['Who is bleeding? Everyone. Good.'], loses: ['I only had two hands.'],
  },
}

/** Everything that makes them themselves, on top of the plain body. Bones: 1 chest, 2 head, 6 gun hand, 11 and 12 the loose thing. */
export function dress(b: Build, cls: Cls, dead: boolean): void {
  const { shape: s, tail: T, tailLen: tl } = CAST[cls], sh = s.leg + s.torso, H = s.head, hy = sh + s.neck + H * 0.55, t = s.thick, soft = b.soft
  const metal = 0x23262b, wood = 0x7a4722, hx = -(s.wide / 2 + t * 0.45), y = sh - 0.07 - s.arm
  const eyes = (c: number, w = 0.05) => { if (!dead) for (const q of [-1, 1]) b.box(w, 0.05, 0.03, c, q * H * 0.22, hy + 0.01, H * 0.5, { bone: 2 }) }
  if (cls === 'pistol') {
    // A cloud of hair with headphones clamped on it, a jacket two sizes too big, a yellow scarf that never catches up.
    b.ball(0.29, 0x24140e, 0, hy + 0.15, -0.13, { bone: 2, jit: 0.03 }, 0)
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; b.ball(0.125, 0x2c1810, Math.sin(a) * 0.25, hy + 0.2 + (i % 2) * 0.09 + Math.max(0, Math.cos(a)) * 0.04, -0.12 + Math.cos(a) * 0.17, { bone: 2, jit: 0.02 }) }
    for (const q of [-1, 1]) b.cyl(0.11, 0.11, 0.09, 0xf0ece0, q * 0.25, hy, 0, { bone: 2, rz: Math.PI / 2 }).cyl(0.075, 0.075, 0.1, 0x2fa4ff, q * 0.262, hy, 0, { bone: 2, rz: Math.PI / 2, glow: dead ? 0 : 0.8 })
    for (let i = -3; i <= 3; i++) b.box(0.09, 0.05, 0.08, 0xf0ece0, Math.sin(i * 0.42) * 0.32, hy + Math.cos(i * 0.42) * 0.36 + 0.06, 0, { bone: 2, rz: -i * 0.42 })
    b.wedge(0.56, 0.42, 0.62, 0.4, 0.46, 0x1f7fe0, 0, sh - 0.22, -0.01, { bone: 1 }).box(0.5, 0.09, 0.37, 0xe8e0cc, 0, sh - 0.46, 0, { bone: 1 })
    for (const q of [-1, 1]) b.ball(0.13, 0x1f7fe0, q * 0.29, sh - 0.1, 0, { bone: q > 0 ? 3 : 5 }).box(0.13, 0.08, 0.13, 0xe8e0cc, q * (s.wide / 2 + t * 0.45), y + 0.06, 0, { bone: q > 0 ? 4 : 6 })
    b.box(0.36, 0.14, 0.34, 0xf3b52c, 0, sh + 0.03, 0.01, { bone: 1 })
    b.wedge(0.15, 0.05, 0.12, 0.05, tl + 0.08, 0xf3b52c, T[0], T[1] - tl / 2, T[2], { bone: 11 }).wedge(0.2, 0.04, 0.15, 0.05, 0.44, 0xf3b52c, T[0], T[1] - tl - 0.2, T[2], { bone: 12 })
    eyes(0x140d0a)
  }
  if (cls === 'shotgun') {
    // A barrel with a hat. The beard is the only thing on this road that is well kept.
    b.cyl(0.5, 0.54, 0.05, 0x8f5c2b, 0, hy + 0.17, 0, { bone: 2 }, 12).cyl(0.2, 0.27, 0.25, 0x9c6630, 0, hy + 0.31, 0, { bone: 2 }, 9).cyl(0.275, 0.285, 0.07, 0x1f7fe0, 0, hy + 0.22, 0, { bone: 2, glow: dead ? 0 : 0.25 }, 9)
    for (const q of [-1, 1]) b.box(0.13, 0.05, 0.82, 0x8f5c2b, q * 0.47, hy + 0.21, 0, { bone: 2, rz: q * 0.75 })
    b.wedge(0.12, 0.1, 0.36, 0.24, 0.5, 0xb4511f, 0, hy - 0.27, 0.17, { bone: 2 }).box(0.32, 0.07, 0.1, 0xc65c24, 0, hy - 0.07, 0.18, { bone: 2 }).box(0.09, 0.11, 0.1, 0xb56e4a, 0, hy, 0.19, { bone: 2 })
    for (const q of [-1, 1]) b.wedge(0.3, 0.52, 0.34, 0.46, 0.78, 0x1b66c8, q * 0.33, sh - 0.4, -0.05, { bone: 1, rz: q * 0.04 }).ball(0.2, 0xc4805a, q * 0.49, sh - 0.1, 0, { bone: q > 0 ? 3 : 5 }).box(0.24, 0.12, 0.24, 0x3a2414, q * (s.wide / 2 + t * 0.45), y + 0.1, 0, { bone: q > 0 ? 4 : 6 })
    b.box(0.84, 0.1, 0.62, 0x2a1a10, 0, s.leg + 0.05, 0.04, { bone: 0 }).box(0.16, 0.11, 0.06, 0xd8b04a, 0, s.leg + 0.05, 0.36, { bone: 0 })
    eyes(0x140d0a)
  }
  if (cls === 'smg') {
    // All legs and a fin of blue hair. Leans into everything.
    for (let i = 0; i < 7; i++) { const a = -0.95 + i * 0.36; b.wedge(0.05, 0.13, 0.02, 0.03, 0.42 - Math.abs(i - 2) * 0.035, 0x18a2ff, 0, hy + Math.cos(a) * 0.32, -Math.sin(a) * 0.3 + 0.01, { bone: 2, rx: -a, glow: dead ? 0 : 0.35 }) }
    b.box(H * 0.98, H * 0.5, H * 0.9, 0x3a2a26, 0, hy + H * 0.2, -H * 0.12, { bone: 2 })
    b.box(H * 1.02, 0.085, 0.06, 0x0b0b10, 0, hy + 0.02, H * 0.47, { bone: 2 }).box(H * 0.8, 0.025, 0.065, 0xff5a3a, 0, hy + 0.03, H * 0.48, { bone: 2, glow: dead ? 0 : 0.6 })
    b.wedge(0.36, 0.24, 0.46, 0.25, 0.42, 0x1c1a22, 0, sh - 0.2, 0, { bone: 1 }).box(0.24, 0.24, 0.03, 0x1f7fe0, 0, sh - 0.2, -0.14, { bone: 1, glow: dead ? 0 : 0.2 })
    for (const q of [-1, 1]) {
      for (let i = 0; i < 3; i++) b.wedge(0.04, 0.04, 0.005, 0.005, 0.11, 0xd6d6de, q * (0.17 + i * 0.045), sh + 0.05 - i * 0.03, 0, { bone: 1, rz: -q * 0.4 })
      b.box(0.1, 0.06, 0.1, 0x0f0e13, q * (s.wide / 2 + t * 0.45), y + 0.1, 0, { bone: q > 0 ? 4 : 6 }).box(0.16, 0.36, 0.18, 0x121015, q * s.wide * 0.27, 0.22, 0.01, { bone: q > 0 ? 8 : 10 })
    }
    b.wedge(0.04, 0.03, 0.05, 0.03, tl + 0.06, 0xe8e0cc, T[0], T[1] - tl / 2, T[2], { bone: 11 }).wedge(0.04, 0.03, 0.04, 0.03, 0.3, 0xe8e0cc, T[0], T[1] - tl - 0.14, T[2], { bone: 12 })
  }
  if (cls === 'rifle') {
    // A bell that glides. Straw cone, long braid, and no hurry at all.
    b.cyl(0.015, 0.5, 0.26, 0xd2a855, 0, hy + 0.2, -0.01, { bone: 2 }, 14).cyl(0.5, 0.46, 0.03, 0x9a7433, 0, hy + 0.065, -0.01, { bone: 2 }, 14)
    b.box(H * 1.02, H * 0.9, H * 0.7, 0x120d10, 0, hy + 0.02, -H * 0.24, { bone: 2 }).box(H * 1.06, H * 0.42, H * 0.8, 0x2f8df0, 0, hy - H * 0.38, 0.02, { bone: 2 })
    b.wedge(0.52, 0.42, 0.44, 0.3, 0.42, 0x27409e, 0, sh - 0.17, -0.01, { bone: 1 })
    b.wedge(0.98, 0.86, 0.46, 0.34, 1.12, 0x243b94, 0, s.leg * 0.72 + 0.1, -0.05, { bone: 0 }).wedge(1.02, 0.9, 0.98, 0.86, 0.09, 0x6fb4ff, 0, s.leg * 0.72 - 0.44, -0.05, { bone: 0 })
    for (let i = 0; i < 4; i++) b.ball(0.07 - i * 0.004, 0x120d10, T[0], T[1] - 0.05 - i * 0.11, T[2], { bone: 11 })
    for (let i = 0; i < 4; i++) b.ball(0.055 - i * 0.004, 0x120d10, T[0], T[1] - tl - 0.05 - i * 0.1, T[2], { bone: 12 })
    b.cyl(0.05, 0.03, 0.12, 0x2f8df0, T[0], T[1] - tl - 0.46, T[2], { bone: 12 })
    eyes(0x140d0a, 0.045)
  }
  if (cls === 'medic') {
    // Half person, half luggage. The lantern is on a stick so both hands stay free.
    b.wedge(0.72, 0.5, 0.5, 0.36, 0.62, 0xe9e4d6, 0, s.leg - 0.02, -0.02, { bone: 0 })
    for (const q of [-1, 1]) b.ball(0.12, 0xf4f1ea, q * 0.17, hy + 0.02, -0.06, { bone: 2, jit: 0.03 }).cyl(0.085, 0.085, 0.09, 0x3a3f45, q * 0.085, hy + 0.03, H * 0.5, { bone: 2, rx: Math.PI / 2 }, 8).cyl(0.062, 0.062, 0.1, 0x8ff0ff, q * 0.085, hy + 0.03, H * 0.51, { bone: 2, rx: Math.PI / 2, glow: dead ? 0.2 : 1.2 }, 8)
    b.box(0.2, 0.09, 0.1, 0xf4f1ea, 0, hy - 0.1, H * 0.48, { bone: 2 }).box(0.07, 0.08, 0.09, 0xc78a68, 0, hy - 0.04, H * 0.54, { bone: 2 })
    b.box(0.68, 0.78, 0.4, 0x1f6fd0, 0, sh - 0.12, -0.4, { bone: 1 }).box(0.6, 0.34, 0.16, 0x1a58ab, 0, sh - 0.3, -0.63, { bone: 1 })
    b.box(0.1, 0.32, 0.03, 0xf4f1ea, 0, sh + 0.08, -0.61, { bone: 1, glow: dead ? 0 : 0.4 }).box(0.32, 0.1, 0.03, 0xf4f1ea, 0, sh + 0.08, -0.612, { bone: 1, glow: dead ? 0 : 0.4 })
    b.cyl(0.13, 0.13, 0.82, 0xb98a4a, 0, sh + 0.38, -0.4, { bone: 1, rz: Math.PI / 2 }, 9).cyl(0.09, 0.09, 0.22, 0xc0c4c0, 0.42, sh - 0.3, -0.42, { bone: 1 }, 8)
    b.cyl(0.02, 0.025, 1.1, 0x5a4128, 0.12, sh + 0.55, -0.32, { bone: 1 }).cyl(0.018, 0.018, 0.5, 0x5a4128, 0.12, T[1], -0.1, { bone: 1, rx: Math.PI / 2 })
    b.cyl(0.07, 0.085, 0.16, 0xffc266, T[0], T[1] - tl - 0.02, T[2], { bone: 11, glow: dead ? 0 : 2 }, 8).cyl(0.02, 0.09, 0.06, 0x2a2622, T[0], T[1] - tl + 0.09, T[2], { bone: 11 }, 8)
    for (const q of [-1, 1]) b.box(0.15, 0.14, 0.15, 0x2f8df0, q * (s.wide / 2 + t * 0.45), y, 0, { bone: q > 0 ? 4 : 6 })
  }
  if (dead) return
  // Guns are modelled pointing down the arm; when the arm comes up, they point ahead.
  b.soft = 0.12
  const X = hx + 0.03
  if (cls === 'pistol') b.box(0.08, 0.34, 0.1, metal, X, y - 0.18, 0.05, { bone: 6 }).box(0.07, 0.09, 0.18, wood, X, y - 0.03, -0.02, { bone: 6 })
  if (cls === 'medic') b.box(0.07, 0.24, 0.09, 0xd8d8d0, X, y - 0.14, 0.05, { bone: 6 }).box(0.07, 0.08, 0.15, metal, X, y - 0.03, -0.01, { bone: 6 })
  if (cls === 'shotgun') b.box(0.17, 0.92, 0.09, metal, X, y - 0.36, 0.09, { bone: 6 }).box(0.13, 0.42, 0.17, wood, X, y + 0.14, 0.02, { bone: 6 }).box(0.18, 0.24, 0.14, wood, X, y - 0.4, 0.02, { bone: 6 })
  if (cls === 'smg') b.box(0.11, 0.5, 0.13, metal, X, y - 0.18, 0.05, { bone: 6 }).box(0.07, 0.11, 0.42, metal, X, y - 0.18, -0.15, { bone: 6 }).box(0.05, 0.2, 0.05, 0x6d727a, X, y - 0.5, 0.05, { bone: 6 })
  if (cls === 'rifle') b.box(0.07, 1.45, 0.07, metal, X, y - 0.54, 0.06, { bone: 6 }).box(0.09, 0.5, 0.15, wood, X, y + 0.14, 0.02, { bone: 6 }).cyl(0.05, 0.05, 0.36, 0x0e1013, X, y - 0.12, 0.17, { bone: 6 })
  b.soft = soft
}
