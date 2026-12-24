// What was left by the side of Route 9.
import * as THREE from 'three'
import { Build } from './geo'
import { CHUNK, type Chunk, type Prop, rng } from './map'

const RUST = [0x7a3f22, 0x8a4a28, 0x5d3a2a, 0x6e5a3c], PAINT = [0x8f8a78, 0x6f7a63, 0x8a3b2c, 0xa08340, 0x4e5a5c]
const TIRE = 0x17150f, GLASS = 0x10151a, WOOD = 0x5a4128, CONC = 0x8a7f70

function car(b: Build, r: () => number, van: boolean): void {
  const c = r() < 0.45 ? RUST[Math.floor(r() * 4)]! : PAINT[Math.floor(r() * 5)]!, tilt = { rz: (r() - 0.5) * 0.08, rx: (r() - 0.5) * 0.06 }
  if (van) {
    b.box(5.2, 1.5, 2, c, 0, 1.25, 0, tilt).box(5.3, 0.25, 2.06, 0x2a2018, 0, 0.5, 0)
    b.box(0.08, 0.55, 1.6, GLASS, 2.6, 1.55, 0, tilt).box(2.6, 0.5, 2.05, GLASS, 0.6, 1.6, 0, tilt)
    b.box(1.4, 0.1, 1.2, RUST[0]!, -0.8, 2.05, 0.1, tilt)
  } else {
    b.box(4.3, 0.52, 1.75, c, 0, 0.62, 0, tilt)
    b.wedge(2.4, 1.6, 1.6, 1.35, 0.55, GLASS, -0.2, 1.12, 0, tilt).box(1.5, 0.07, 1.3, c, -0.2, 1.42, 0, tilt)
    if (r() < 0.6) b.box(1.05, 0.06, 1.55, RUST[1]!, 1.7, 1.12, 0, { rz: 0.75 }).box(0.8, 0.3, 1, 0x211c1a, 1.5, 0.8, 0)
    b.box(0.06, 0.16, 1.4, 0x3a3128, 2.18, 0.62, 0).box(0.06, 0.14, 0.3, 0x7c1c14, -2.17, 0.7, 0.6).box(0.06, 0.14, 0.3, 0x7c1c14, -2.17, 0.7, -0.6)
  }
  const w = van ? 1.7 : 1.35
  for (const x of [-w, w]) for (const z of [-0.88, 0.88]) if (r() < 0.8) b.cyl(0.36, 0.36, 0.24, TIRE, x, 0.34, z, { rx: Math.PI / 2 }, 8)
}

function tree(b: Build, r: () => number): void {
  const c = 0x2e211a, h = 2.6 + r() * 1.6
  b.cyl(0.13, 0.27, h, c, 0, h / 2, 0, { rz: (r() - 0.5) * 0.2 }, 5)
  for (let i = 0; i < 6; i++) {
    const a = r() * 6.28, y = h * (0.45 + r() * 0.5), l = 0.8 + r() * 1.3
    b.cyl(0.025, 0.08, l, c, Math.sin(a) * l * 0.36, y + l * 0.33, Math.cos(a) * l * 0.36, { rx: Math.cos(a) * 0.85, rz: -Math.sin(a) * 0.85 }, 4)
  }
}

function prop(b: Build, p: Prop): void {
  const r = rng(p.seed)
  b.base = new THREE.Matrix4().makeRotationY(p.rot).setPosition(p.x, 0, p.z)
  switch (p.kind) {
    case 'wreck': car(b, r, false); break
    case 'van': car(b, r, true); break
    case 'barrel': {
      const c = r() < 0.4 ? 0xa8701c : RUST[Math.floor(r() * 4)]!
      b.cyl(0.36, 0.36, 0.95, c, 0, 0.48, 0, {}, 9).cyl(0.38, 0.38, 0.06, 0x2c1d13, 0, 0.32, 0, {}, 9).cyl(0.38, 0.38, 0.06, 0x2c1d13, 0, 0.66, 0, {}, 9)
      if (r() < 0.3) b.cyl(0.36, 0.36, 0.95, RUST[2]!, 0.95, 0.36, 0.3, { rz: 1.57, ry: r() * 3 }, 9)
      break
    }
    case 'sign': // the route shield, blue: the one colour out here that means people
      b.cyl(0.05, 0.05, 2.5, 0x6d6a62, 0, 1.25, 0)
      b.box(1.05, 0.7, 0.06, 0xe4e8ea, 0, 2.45, 0.04).wedge(0.4, 0.06, 1.05, 0.06, 0.45, 0xe4e8ea, 0, 1.9, 0.04)
      b.box(0.93, 0.62, 0.07, 0x1763b8, 0, 2.43, 0.05, { glow: 0.12 }).wedge(0.34, 0.07, 0.93, 0.07, 0.4, 0x1763b8, 0, 1.93, 0.05, { glow: 0.12 })
      b.box(1.0, 0.13, 0.08, 0xb2392b, 0, 2.7, 0.06).nine(0.62, 0xf2f5f7, 0, 2.23, 0.1, { glow: 0.15 })
      break
    case 'pole':
      b.cyl(0.09, 0.14, 6.4, 0x3b2b1f, 0, 3.2, 0, { rz: (r() - 0.5) * 0.12 }).box(0.12, 0.12, 1.9, 0x3b2b1f, 0, 5.9, 0).box(0.1, 0.1, 1.3, 0x3b2b1f, 0, 5.4, 0)
      for (const z of [-0.8, 0.8]) b.box(CHUNK, 0.045, 0.045, 0x2a201a, CHUNK / 2, 5.95, z)
      break
    case 'tree': tree(b, r); break
    case 'rock':
      b.ball(0.95, 0x7a5a42, 0, 0.32, 0, { jit: 0.2, sy: 0.75, ry: r() * 6 }, 1).ball(0.45, 0x6b4d3a, 0.95, 0.12, 0.35, { jit: 0.1, sy: 0.7 }, 1)
      break
    case 'crate':
      b.box(0.95, 0.85, 0.95, WOOD, 0, 0.43, 0, { ry: r() })
      if (r() < 0.6) b.box(0.62, 0.55, 0.62, 0x6d5233, 0.05, 1.12, 0.02, { ry: r() * 2 })
      break
    case 'tires':
      for (let i = 0; i < 3; i++) b.cyl(0.42, 0.42, 0.22, TIRE, (r() - 0.5) * 0.14, 0.12 + i * 0.23, (r() - 0.5) * 0.14, {}, 9)
      b.cyl(0.42, 0.42, 0.22, TIRE, 0.75, 0.3, 0.2, { rx: 1.2, ry: r() * 3 }, 9)
      break
    case 'cone': b.cyl(0.04, 0.2, 0.55, 0xc4561c, 0, 0.3, 0, { rz: r() < 0.3 ? 1.4 : 0 }, 7).box(0.45, 0.05, 0.45, 0x2c1d13, 0, 0.03, 0); break
    case 'scrub':
      for (let i = 0; i < 9; i++) { const a = r() * 6.28, h = 0.3 + r() * 0.45; b.cyl(0.004, 0.035, h, r() < 0.5 ? 0x6e5a2e : 0x544a2c, Math.sin(a) * 0.16, h / 2, Math.cos(a) * 0.16, { rx: Math.cos(a) * 0.7, rz: -Math.sin(a) * 0.7 }, 3) }
      break
    case 'bones':
      for (let i = 0; i < 6; i++) b.box(0.05, 0.62, 0.06, 0xcfc2a4, i * 0.2 - 0.5, 0.28, 0.2, { rx: 0.5 }).box(0.05, 0.62, 0.06, 0xcfc2a4, i * 0.2 - 0.5, 0.28, -0.2, { rx: -0.5 })
      b.box(1.5, 0.09, 0.09, 0xcfc2a4, 0, 0.5, 0).wedge(0.3, 0.26, 0.22, 0.2, 0.5, 0xd8ccb0, 1.05, 0.2, 0, { rz: 1.4 }).cyl(0.01, 0.05, 0.5, 0xb7a988, 0.95, 0.4, 0.25, { rx: 1 }).cyl(0.01, 0.05, 0.5, 0xb7a988, 0.95, 0.4, -0.25, { rx: -1 })
      break
    case 'fence':
      for (let i = -2; i <= 2; i++) if (r() < 0.85) b.box(0.13, 1.1, 0.1, WOOD, i * 0.85, 0.52, 0, { rz: (r() - 0.5) * 0.35, rx: (r() - 0.5) * 0.3 })
      b.box(3.7, 0.12, 0.06, 0x6d5233, 0, 0.75, 0.06, { rz: (r() - 0.5) * 0.12 }).box(2.6, 0.12, 0.06, 0x6d5233, -0.4, 0.4, 0.06, { rz: (r() - 0.5) * 0.2 })
      break
    case 'pumps':
      b.box(5, 0.16, 1.5, CONC, 0, 0.08, 0)
      for (const x of [-1.6, 1.6]) b.box(0.75, 1.5, 0.5, x < 0 ? 0xa33826 : 0x9a8f7c, x, 0.9, 0).box(0.55, 0.36, 0.53, 0x1a1c1d, x, 1.3, 0).box(0.8, 0.12, 0.55, 0xd9cfb8, x, 1.7, 0)
      b.cyl(0.02, 0.02, 0.9, 0x111111, 2.05, 0.8, 0.2, { rz: 0.4 })
      break
    case 'billboard':
      for (const x of [-1.9, 1.9]) b.box(0.22, 3.4, 0.22, 0x3b2b1f, x, 1.7, 0)
      b.box(5.6, 2.5, 0.14, 0xc9bfa8, 0, 4.1, 0).box(5.3, 2.2, 0.16, 0x2a78c8, 0, 4.1, 0.02, { glow: 0.06 })
      for (const [x, y, s] of [[-1, 3.9, 0.55], [-0.3, 4.2, 0.75], [0.6, 4.05, 0.62], [1.2, 3.85, 0.42]] as const) b.cyl(s, s, 0.05, 0xe9eef2, x, y, 0.13, { rx: Math.PI / 2 }, 12)
      b.box(2.7, 0.42, 0.05, 0xe9eef2, 0.1, 3.6, 0.13).box(1.1, 1.3, 0.05, 0x9c8f77, 2.2, 3.7, 0.14, { rz: 0.2 })
      break
    case 'ruin': {
      const wall = r() < 0.5 ? 0x8f7a62 : 0x7f7468
      const seg = (x: number, z: number, along: boolean, i: number) => {
        const h = 0.5 + r() * (i < 3 ? 2 : 1.2)
        b.box(along ? 0.82 : 0.3, h, along ? 0.3 : 0.82, wall, x, h / 2, z)
        if (r() < 0.5) b.box(along ? 0.5 : 0.32, 0.25, along ? 0.32 : 0.5, 0x6a3f2c, x, h * 0.6, z)
      }
      for (let i = 0; i <= 7; i++) seg(-2.8 + i * 0.8, -2.2, true, i)
      for (let i = 1; i <= 4; i++) seg(-2.8, -2.2 + i * 0.8, false, i)
      b.box(5.8, 0.06, 4.2, 0x5f5145, 0, 0.03, -0.2)
      for (let i = 0; i < 9; i++) b.box(0.2 + r() * 0.4, 0.15 + r() * 0.2, 0.2 + r() * 0.3, r() < 0.5 ? wall : 0x6a3f2c, (r() - 0.5) * 6, 0.1, (r() - 0.5) * 4.4, { ry: r() * 6 })
      b.box(0.14, 0.14, 3, 0x33241a, 0.4, 0.75, -0.9, { rx: 0.42, ry: 0.5 })
      break
    }
  }
  b.base = null
}

export function chunkGeometry(c: Chunk): THREE.BufferGeometry | null {
  if (!c.props.length) return null
  const b = new Build(c.cx * 71 + c.cz * 131 + 5)
  for (const p of c.props) prop(b, p)
  return b.geometry()
}

/** The team bus. The nine is on the roof because that is the side the camera sees. */
export function busGeometry(): THREE.BufferGeometry {
  const b = new Build(9), blue = 0x1668c8, white = 0xe8eef2
  b.box(9.6, 1.75, 2.6, blue, 0, 1.55, 0).box(9.4, 0.3, 2.5, 0x14181d, 0, 0.55, 0).wedge(9.6, 2.6, 9.2, 2.2, 0.26, blue, 0, 2.55, 0)
  b.box(9.65, 0.16, 2.65, white, 0, 1.12, 0, { glow: 0.1 })
  for (let i = 0; i < 6; i++) b.box(1.1, 0.62, 2.64, 0xffd9a0, -3.3 + i * 1.32, 1.85, 0, { glow: 0.55 })
  b.box(0.06, 0.85, 2.2, 0x9fc4e8, 4.8, 1.75, 0, { glow: 0.3 }).box(0.06, 0.85, 2.2, 0x9fc4e8, -4.8, 1.75, 0, { glow: 0.3 })
  for (const x of [-4.84, 4.84]) for (const z of [-0.95, 0.95]) b.box(0.08, 0.24, 0.42, 0xfff2cf, x, 0.95, z, { glow: 2.4 })
  for (const x of [-3.1, 3.1]) for (const z of [-1.22, 1.22]) b.cyl(0.5, 0.5, 0.3, TIRE, x, 0.5, z, { rx: Math.PI / 2 }, 10)
  b.nine(2, white, 0, 2.71, 0, { rx: -Math.PI / 2, glow: 0.35 }).box(1.6, 0.18, 1.1, 0x2a2f36, -3.2, 2.74, 0).box(1.5, 0.3, 0.9, 0x6a4c2e, 3, 2.8, 0.2)
  b.box(9.9, 0.2, 0.12, 0x2a2f36, 0, 0.42, 1.36).box(9.9, 0.2, 0.12, 0x2a2f36, 0, 0.42, -1.36)
  return b.geometry()
}

export function campGeometry(): THREE.BufferGeometry {
  const b = new Build(4)
  b.wedge(2.4, 2, 2.4, 0.08, 1.35, 0x2f6fb0, 0, 0.68, 0).box(1.6, 0.05, 0.6, 0x57442e, 0.4, 0.04, 1.6)
  b.cyl(0.03, 0.03, 3, 0x6d6a62, 1.7, 1.5, -0.3).box(1.05, 0.6, 0.03, 0x1e7fe6, 2.25, 2.65, -0.3, { glow: 0.5 }).nine(0.42, 0xf2f5f7, 2.25, 2.65, -0.26, { glow: 0.5 })
  for (let i = 0; i < 7; i++) b.ball(0.13, 0x4a4038, 1 + Math.sin(i * 0.9) * 0.42, 0.08, 1.3 + Math.cos(i * 0.9) * 0.42, { jit: 0.02 })
  b.ball(0.2, 0xff7a26, 1, 0.1, 1.3, { glow: 1.4, jit: 0.05 })
  return b.geometry()
}

export function itemGeometry(kind: 'cell' | 'med'): THREE.BufferGeometry {
  const b = new Build(3)
  if (kind === 'cell') return b.cyl(0.075, 0.075, 0.24, 0x4fc3ff, 0, 0, 0, { glow: 1.5 }).cyl(0.085, 0.085, 0.05, 0x1c2229, 0, 0.13, 0).cyl(0.085, 0.085, 0.05, 0x1c2229, 0, -0.13, 0).geometry()
  return b.box(0.5, 0.34, 0.34, 0xeef2f2, 0, 0, 0, { glow: 0.12 }).box(0.11, 0.26, 0.37, 0x1e8cf0, 0, 0, 0, { glow: 0.5 }).box(0.3, 0.1, 0.37, 0x1e8cf0, 0, 0, 0, { glow: 0.5 }).box(0.11, 0.37, 0.28, 0x1e8cf0, 0, 0, 0, { glow: 0.5 }).box(0.34, 0.37, 0.1, 0x1e8cf0, 0, 0, 0, { glow: 0.5 }).geometry()
}
