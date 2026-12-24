// The living and the dead. One rigid skeleton, many shapes; each body is a single draw call.
import * as THREE from 'three'
import { Build, skinMaterial } from './geo'
import type { Cls, ZKind } from './sim'

// 0 hips, 1 chest, 2 head, 3 armL, 4 foreL, 5 armR, 6 foreR, 7 legL, 8 shinL, 9 legR, 10 shinR
const PARENT = [-1, 0, 1, 1, 3, 1, 5, 0, 7, 0, 9]

interface Shape { leg: number; torso: number; arm: number; wide: number; thick: number; head: number; neck: number; belly: number }
const MAN: Shape = { leg: 0.86, torso: 0.6, arm: 0.62, wide: 0.44, thick: 0.15, head: 0.29, neck: 0.05, belly: 0 }

type J = [number, number, number]
function joints(s: Shape): J[] {
  const hip = s.leg, sh = hip + s.torso, ax = s.wide / 2 + s.thick * 0.45, lx = s.wide * 0.27
  return [
    [0, hip, 0], [0, hip + s.torso * 0.25, 0], [0, sh + s.neck, 0],
    [ax, sh - 0.07, 0], [ax, sh - 0.07 - s.arm / 2, 0], [-ax, sh - 0.07, 0], [-ax, sh - 0.07 - s.arm / 2, 0],
    [lx, hip, 0], [lx, hip / 2, 0], [-lx, hip, 0], [-lx, hip / 2, 0],
  ]
}

interface Look { skin: number; top: number; low: number; boot: number; dead?: boolean; ragged?: boolean; oneArm?: boolean }

function body(b: Build, s: Shape, k: Look): void {
  const j = joints(s), hip = s.leg, sh = hip + s.torso, t = s.thick
  const blood = 0x3a0806
  b.wedge(s.wide * 0.82, t * 1.5, s.wide * 0.86, t * 1.55, 0.2, k.low, 0, hip, 0, { bone: 0 })
  b.wedge(s.wide * 0.8, t * 1.5, s.wide * 1.08, t * 1.75, s.torso * 0.86, k.top, 0, hip + s.torso * 0.56, 0, { bone: 1 })
  if (s.belly) b.ball(s.belly, k.top, 0, hip + s.torso * 0.35, t * 0.5, { bone: 1, jit: s.belly * 0.12, sy: 0.95 }, 1)
  b.box(t * 0.8, s.neck + 0.1, t * 0.8, k.skin, 0, sh + s.neck * 0.4, 0, { bone: 2 })
  b.wedge(s.head * 0.8, s.head * 0.86, s.head * 0.95, s.head * 0.98, s.head * 1.08, k.skin, 0, sh + s.neck + s.head * 0.55, 0.02, { bone: 2 })
  for (const side of [0, 1]) {
    const a = j[3 + side * 2]!, l = j[7 + side * 2]!, B = 3 + side * 2, L = 7 + side * 2
    const bare = k.ragged && side === 1
    if (k.oneArm && side === 0) { b.box(t, 0.16, t, blood, a[0], a[1] - 0.05, 0, { bone: B }); }
    else {
      b.wedge(t * 0.8, t * 0.8, t * 1.05, t * 1.05, s.arm / 2 + 0.05, bare ? k.skin : k.top, a[0], a[1] - s.arm / 4 + 0.03, 0, { bone: B })
      b.wedge(t * 0.7, t * 0.7, t * 0.85, t * 0.85, s.arm / 2, k.dead ? k.skin : k.top, a[0], a[1] - s.arm * 0.75, 0, { bone: B + 1 })
      b.box(t * 0.8, t * 0.9, t * 0.8, k.skin, a[0], a[1] - s.arm - 0.03, 0, { bone: B + 1 })
    }
    b.wedge(t, t * 1.1, t * 1.25, t * 1.35, s.leg / 2 + 0.05, k.low, l[0], s.leg * 0.75, 0, { bone: L })
    b.wedge(t * 0.9, t, t, t * 1.1, s.leg / 2, bare ? k.skin : k.low, l[0], s.leg * 0.27, 0, { bone: L + 1 })
    b.box(t * 1.1, 0.12, t * 1.9, k.boot, l[0], 0.06, t * 0.35, { bone: L + 1 })
  }
  if (k.dead) {
    const hy = sh + s.neck + s.head * 0.5, f = s.head * 0.5 + 0.02
    b.box(s.head * 0.5, s.head * 0.32, 0.04, 0x140304, 0, hy - s.head * 0.26, f, { bone: 2 })
    b.box(s.head * 0.62, s.head * 0.2, 0.05, blood, 0, hy - s.head * 0.45, f - 0.02, { bone: 2 })
    for (const x of [-1, 1]) b.box(s.head * 0.2, s.head * 0.14, 0.04, 0xffc46a, x * s.head * 0.23, hy + s.head * 0.18, f, { bone: 2, glow: 1.6 })
    b.box(s.wide * 0.5, s.torso * 0.3, 0.03, blood, s.wide * 0.1, hip + s.torso * 0.72, t * 0.88, { bone: 1, rz: 0.4 })
  }
}

const BLUE = 0x1f7fe0
const LOOKS: Record<Cls, { shape: Partial<Shape>; look: Look }> = {
  pistol: { shape: {}, look: { skin: 0xb57a55, top: BLUE, low: 0x4a3a2c, boot: 0x1d1613 } },
  shotgun: { shape: { wide: 0.54, thick: 0.18 }, look: { skin: 0x7a4a31, top: 0x1b69c4, low: 0x3c3f45, boot: 0x1d1613 } },
  smg: { shape: { wide: 0.38, thick: 0.13 }, look: { skin: 0xd7a07a, top: 0x35a0f2, low: 0x26262c, boot: 0x7a2e22 } },
  rifle: { shape: { leg: 0.9 }, look: { skin: 0xc48c66, top: 0x1a5fb4, low: 0x5a4a34, boot: 0x1d1613 } },
  medic: { shape: { wide: 0.42 }, look: { skin: 0x8d5a3c, top: 0x2b8de8, low: 0x6b6a66, boot: 0x1d1613 } },
}

function gear(b: Build, s: Shape, cls: Cls, dead: boolean): void {
  const sh = s.leg + s.torso, hy = sh + s.neck + s.head * 0.55, H = s.head, t = s.thick
  const hair = { pistol: 0x1a1210, shotgun: 0x2a1c12, smg: 0xe6452e, rifle: 0x6b4a24, medic: 0x120e0c }[cls]
  b.box(H * 1.04, H * 0.42, H * 1.05, hair, 0, hy + H * 0.42, -0.01, { bone: 2 })
  b.box(H * 1.04, H * 0.7, H * 0.4, hair, 0, hy + H * 0.12, -H * 0.36, { bone: 2 })
  // A pale band across the shoulders: the squad reads from above, day or night.
  b.box(s.wide * 1.12, 0.07, t * 1.85, 0xdfe9f2, 0, sh - 0.1, 0, { bone: 1, glow: dead ? 0 : 0.18 })
  if (cls === 'pistol') b.box(s.wide * 0.6, 0.34, 0.16, 0x6a4c2e, 0, sh - 0.28, -t * 1.25, { bone: 1 })
  if (cls === 'shotgun') { b.cyl(H * 1.02, H * 1.08, 0.05, 0x8a5a2c, 0, hy + H * 0.52, 0, { bone: 2 }, 8); b.cyl(H * 0.5, H * 0.6, 0.18, 0x8a5a2c, 0, hy + H * 0.8, 0, { bone: 2 }, 7) }
  if (cls === 'smg') { b.box(0.07, H * 0.6, H * 1.1, 0xff5a3a, 0, hy + H * 0.82, -0.02, { bone: 2 }); b.box(H * 1.06, 0.07, 0.05, 0x111318, 0, hy + 0.05, H * 0.5, { bone: 2 }) }
  if (cls === 'rifle') { b.wedge(s.wide * 1.25, t * 2.4, s.wide * 0.9, t * 1.7, 0.62, 0x1a5fb4, 0, s.leg * 0.72, -0.02, { bone: 0 }); b.wedge(H * 1.3, H * 1.3, H * 0.6, H * 0.7, H * 0.9, 0x174f96, 0, hy + H * 0.3, -H * 0.2, { bone: 2 }) }
  if (cls === 'medic') {
    b.box(s.wide * 0.86, 0.46, 0.24, 0xd9dcdc, 0, sh - 0.3, -t * 1.5, { bone: 1 })
    b.box(0.08, 0.26, 0.02, 0xd23b2a, 0, sh - 0.3, -t * 1.5 - 0.13, { bone: 1, glow: 0.3 }); b.box(0.26, 0.08, 0.02, 0xd23b2a, 0, sh - 0.3, -t * 1.5 - 0.13, { bone: 1, glow: 0.3 })
    b.cyl(H * 0.66, H * 0.72, 0.16, 0xe6e8e6, 0, hy + H * 0.6, 0, { bone: 2 }, 8)
  }
  if (dead) return
  // Guns are modelled pointing down the arm; when the arm comes up, they point ahead.
  const j = joints(s)[5]!, hx = j[0] + 0.05, y = j[1] - s.arm, metal = 0x23262b, wood = 0x6b3f20
  if (cls === 'pistol' || cls === 'medic') { b.box(0.07, 0.3, 0.09, metal, hx, y - 0.16, 0.05, { bone: 6 }); b.box(0.06, 0.08, 0.16, 0x15120f, hx, y - 0.03, -0.01, { bone: 6 }) }
  if (cls === 'shotgun') { b.box(0.11, 0.78, 0.08, metal, hx, y - 0.3, 0.07, { bone: 6 }); b.box(0.1, 0.34, 0.13, wood, hx, y + 0.12, 0.02, { bone: 6 }); b.box(0.13, 0.2, 0.11, wood, hx, y - 0.36, 0.02, { bone: 6 }) }
  if (cls === 'smg') { b.box(0.09, 0.46, 0.11, metal, hx, y - 0.16, 0.05, { bone: 6 }); b.box(0.06, 0.09, 0.3, metal, hx, y - 0.16, -0.1, { bone: 6 }) }
  if (cls === 'rifle') { b.box(0.07, 1.15, 0.07, metal, hx, y - 0.42, 0.06, { bone: 6 }); b.box(0.08, 0.42, 0.13, wood, hx, y + 0.12, 0.02, { bone: 6 }); b.cyl(0.045, 0.045, 0.3, 0x0e1013, hx, y - 0.1, 0.16, { bone: 6 }) }
}

const ROT = [0x9fb07c, 0xb0a7a4, 0xbdb58c, 0x86a596, 0xb0a27e]
const RAGS = [0x5b3a33, 0x4a4f4b, 0x6b5a3a, 0x3e4453, 0x7a3b2a, 0x59513f]

function zedGeometry(kind: ZKind, v: number, cls: Cls): { geo: THREE.BufferGeometry; joints: J[]; parent: number[] } {
  const b = new Build(v * 97 + kind.length * 13 + kind.charCodeAt(0))
  const skin = ROT[v % ROT.length]!, top = RAGS[(v * 5 + 1) % RAGS.length]!, low = RAGS[(v * 3 + 2) % RAGS.length]!
  let s: Shape = { ...MAN }
  let parent = PARENT
  if (kind === 'heap') return heapGeometry(b)
  if (kind === 'turned') {
    const L = LOOKS[cls]
    s = { ...MAN, ...L.shape }
    body(b, s, { ...L.look, skin: 0xa2b184, dead: true, ragged: true })
    gear(b, s, cls, true)
  } else if (kind === 'stilt') {
    // Far too tall. Arms that reach the ground, two more it was not born with, and a small head on a long neck.
    s = { leg: 1.72, torso: 0.9, arm: 2.35, wide: 0.5, thick: 0.16, head: 0.27, neck: 0.55, belly: 0 }
    const pale = 0xd6cbb2
    body(b, s, { skin: pale, top: 0xc2b498, low: 0x4c3a36, boot: pale, dead: true, ragged: true })
    const sh = s.leg + s.torso, j = joints(s)
    for (let i = 0; i < 5; i++) b.box(s.wide * 1.1, 0.045, 0.34, 0x5a2a22, 0, s.leg + 0.2 + i * 0.14, 0.02, { bone: 1 })
    for (const k of [3, 5]) for (let f = -1; f <= 1; f++) b.wedge(0.02, 0.02, 0.07, 0.07, 0.5, 0x2a1d18, j[k]![0] + f * 0.09, j[k]![1] - s.arm - 0.26, 0.02 + Math.abs(f) * 0.03, { bone: k + 1, rz: f * 0.22 })
    for (const q of [-1, 1]) {
      b.wedge(0.08, 0.08, 0.11, 0.11, 0.6, pale, q * 0.34, s.leg + 0.42, 0.26, { bone: 1, rx: -1.1, rz: q * 0.5 })
      b.wedge(0.06, 0.06, 0.08, 0.08, 0.55, pale, q * 0.42, s.leg + 0.3, 0.72, { bone: 1, rx: -2.2 })
    }
    for (let i = 0; i < 4; i++) b.wedge(0.02, 0.02, 0.09, 0.09, 0.3, 0x8a7a62, 0, s.leg + 0.25 + i * 0.22, -0.24, { bone: 1, rx: -1.9 })
    b.box(0.3, 0.12, 0.1, 0x3a0806, 0, sh + s.neck + 0.02, 0.12, { bone: 2 })
  } else if (kind === 'bloat') {
    // The shirt gave up first. Hit it near the others.
    s = { leg: 0.66, torso: 0.8, arm: 0.78, wide: 0.74, thick: 0.2, head: 0.33, neck: 0.1, belly: 0 }
    const flesh = 0xc99c86
    body(b, s, { skin: 0xb7b58c, top: 0x5f7a78, low: 0x3e4a63, boot: 0x1d1613, dead: true })
    b.ball(0.62, flesh, 0, 0.98, 0.26, { bone: 1, jit: 0.05, sy: 0.95 }, 1)
    b.ball(0.4, flesh, 0.1, 0.72, 0.42, { bone: 0, jit: 0.04 }, 1)
    for (const q of [-1, 1]) b.wedge(0.2, 0.62, 0.16, 0.34, 0.72, 0x5f7a78, q * 0.44, 1.02, 0.02, { bone: 1, rz: q * -0.22, jit: 0.02 })
    b.ball(0.2, 0xb7b58c, 0, 1.36, 0.06, { bone: 1, jit: 0.02 }, 1)
    b.box(0.05, 0.8, 0.04, 0x6b1a12, 0.02, 0.98, 0.87, { bone: 1, rz: 0.1 })
    for (let i = 0; i < 12; i++) {
      const a = b.rnd(-1.5, 1.5), e = b.rnd(-0.7, 0.9), r = 0.6
      b.ball(b.rnd(0.07, 0.15), 0xffa02a, Math.sin(a) * Math.cos(e) * r, 0.98 + Math.sin(e) * r, 0.26 + Math.cos(a) * Math.cos(e) * r, { bone: 1, glow: 1 })
    }
  } else if (kind === 'runner') {
    s = { ...MAN, leg: 0.95, torso: 0.54, arm: 0.72, wide: 0.36, thick: 0.115 }
    body(b, s, { skin: 0xa8765f, top: v % 2 ? 0x7d2f26 : 0x9a6a52, low: 0x2d2a2c, boot: 0x9a6a52, dead: true, ragged: true })
  } else if (kind === 'crawler') {
    s = { ...MAN, arm: 0.74 }
    body(b, { ...s }, { skin, top, low: 0x3a0806, boot: 0x3a0806, dead: true, ragged: true })
  } else {
    s = { ...MAN, wide: 0.4 + (v % 3) * 0.05, head: 0.28 + (v % 2) * 0.03, torso: 0.56 + (v % 4) * 0.03, belly: v % 5 === 4 ? 0.3 : 0 }
    body(b, s, { skin, top, low, boot: v % 2 ? 0x1d1613 : skin, dead: true, ragged: v % 3 !== 0, oneArm: v % 4 === 1 })
    const hy = s.leg + s.torso + s.neck + s.head
    if (v % 5 === 0) b.box(s.head, 0.1, s.head, 0x2b1d14, 0, hy + 0.03, -0.02, { bone: 2 })
    if (v % 5 === 2) { b.cyl(0.17, 0.2, 0.15, 0xd0a21e, 0, hy + 0.05, 0, { bone: 2 }, 7); b.box(0.34, 0.03, 0.42, 0xd0a21e, 0, hy, 0.04, { bone: 2 }) }
    if (v % 5 === 3) b.box(0.05, 0.5, 0.05, 0x7a6f5e, 0.1, s.leg + 0.5, -0.25, { bone: 1, rx: 1.1 })
  }
  return { geo: b.geometry(true), joints: joints(s), parent }
}

const HEAP_ARMS = 15, HEAP_LEGS = 8
/** Several people who stopped being several. Bones: 0 the mass, then the arms, then the legs. */
function heapGeometry(b: Build): { geo: THREE.BufferGeometry; joints: J[]; parent: number[] } {
  const J: J[] = [[0, 1.05, 0]], parent = [-1], up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3()
  const cloth = [0x8a3b2c, 0x4e6a72, 0xa08a4a, 0x5b4a66, 0x3f5f46, 0x9a5a34, 0x51586e, 0x7d2f4a, 0x6d6a5a]
  b.ball(0.95, 0xb58a78, 0, 1.02, 0, { jit: 0.1, sy: 0.9 }, 1).ball(0.6, 0x9c6a5e, 0.25, 0.75, 0.45, { jit: 0.08 }, 1)
  for (let i = 0; i < 9; i++) {
    const low = i < 6, a = low ? i / 6 * 6.283 + b.rnd(-0.15, 0.15) : (i - 6) / 3 * 6.283 + 0.5, e = low ? b.rnd(0.12, 0.42) : b.rnd(0.95, 1.2)
    const dir = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), skin = ROT[i % ROT.length]!
    const m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(up, dir)).setPosition(0, 1.05, 0)
    // A chest growing out of the mass...
    b.base = m
    b.wedge(0.5, 0.36, 0.54, 0.34, 0.72, cloth[i]!, 0, 0.92, 0).box(0.16, 0.2, 0.16, skin, 0, 1.32, 0)
    // ...with its own head, still looking for something...
    b.base = new THREE.Matrix4().makeRotationY(a).setPosition(v.copy(dir).multiplyScalar(1.5).add(new THREE.Vector3(0, 1.05, 0)))
    b.box(0.32, 0.36, 0.32, skin, 0, 0.06, 0, { rz: b.rnd(-0.4, 0.4) }).box(0.18, 0.13, 0.06, 0x140304, 0, -0.06, 0.16)
    for (const q of [-1, 1]) b.box(0.075, 0.06, 0.05, 0xffb14a, q * 0.08, 0.12, 0.17, { glow: 1.8 })
    if (i % 3 === 0) b.box(0.34, 0.12, 0.34, 0x2a1c12, 0, 0.24, -0.02)
    // ...and its own arms.
    for (const q of low ? [-1, 1] : [1]) {
      const sh = new THREE.Vector3(q * 0.33, 1.14, 0).applyMatrix4(m), bone = J.length
      J.push([sh.x, sh.y, sh.z]); parent.push(0)
      b.base = new THREE.Matrix4().makeRotationY(a + q * 0.25).setPosition(sh)
      b.wedge(0.12, 0.12, 0.16, 0.16, 0.46, cloth[i]!, q * 0.08, -0.05, 0.2, { bone, rx: -1.25 })
      b.wedge(0.1, 0.1, 0.12, 0.12, 0.46, skin, q * 0.1, 0.1, 0.52, { bone, rx: -2.4 })
      for (let f = -1; f <= 1; f++) b.box(0.035, 0.2, 0.035, skin, q * 0.1 + f * 0.055, 0.34, 0.72, { bone, rx: 0.5, rz: -f * 0.25 })
    }
  }
  b.base = null
  for (let i = 0; i < HEAP_LEGS; i++) {
    const a = i / HEAP_LEGS * 6.283 + 0.2, x = Math.sin(a) * 0.72, z = Math.cos(a) * 0.72, bone = J.length
    J.push([x, 0.72, z]); parent.push(0)
    b.wedge(0.16, 0.16, 0.24, 0.24, 0.7, cloth[(i * 2) % 9]!, x, 0.38, z, { bone, ry: a }).box(0.16, 0.1, 0.34, i % 2 ? 0x1d1613 : ROT[i % 5]!, x + Math.sin(a) * 0.08, 0.05, z + Math.cos(a) * 0.08, { bone, ry: a })
  }
  return { geo: b.geometry(true), joints: J, parent }
}

const cache = new Map<string, { geo: THREE.BufferGeometry; joints: J[]; parent: number[] }>()
const ghost = new THREE.MeshBasicMaterial({ color: 0x3ea0ff, transparent: true, opacity: 0.5, depthFunc: THREE.GreaterDepth, depthWrite: false,
  // Only scenery hides people: every body marks its own pixels first, so the ghost skips them.
  stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc })

export class Body {
  root = new THREE.Group()
  bones: THREE.Bone[] = []
  flash = { value: 0 }
  dead = { value: 0 }
  phase = Math.random() * 6.28
  mesh: THREE.SkinnedMesh
  private hipY: number
  private ghost: THREE.Object3D | null = null

  constructor(readonly kind: ZKind | 'person', readonly cls: Cls, variant: number) {
    const v = variant % (kind === 'walker' ? 20 : 4), key = kind === 'person' || kind === 'turned' ? kind + cls : kind + v
    let d = cache.get(key)
    if (!d) {
      if (kind === 'person') {
        const b = new Build(cls.length * 31), s = { ...MAN, ...LOOKS[cls].shape }
        body(b, s, LOOKS[cls].look)
        gear(b, s, cls, false)
        d = { geo: b.geometry(true), joints: joints(s), parent: PARENT }
      } else d = zedGeometry(kind, v, cls)
      cache.set(key, d)
    }
    const J = d.joints
    J.forEach((p, i) => {
      const bone = new THREE.Bone(), q = d.parent[i]!, o = q < 0 ? [0, 0, 0] : J[q]!
      bone.position.set(p[0] - o[0]!, p[1] - o[1]!, p[2] - o[2]!)
      if (q >= 0) this.bones[q]!.add(bone)
      this.bones.push(bone)
    })
    this.hipY = J[0]![1]
    const mat = skinMaterial(this.flash, this.dead)
    Object.assign(mat, { stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp })
    this.mesh = new THREE.SkinnedMesh(d.geo, mat)
    this.mesh.renderOrder = 2
    this.mesh.add(this.bones[0]!)
    this.mesh.updateMatrixWorld(true)
    const skeleton = new THREE.Skeleton(this.bones)
    this.mesh.bind(skeleton)
    this.mesh.castShadow = this.mesh.receiveShadow = true
    this.mesh.frustumCulled = false
    this.root.add(this.mesh)
    if (kind === 'crawler') for (const i of [7, 9]) this.bones[i]!.scale.setScalar(0.3) // only the upper half made it
    if (kind === 'person') {
      // Behind a wall, your people still show as a blue shape.
      const g = new THREE.SkinnedMesh(d.geo, ghost)
      g.bind(skeleton, this.mesh.bindMatrix)
      g.frustumCulled = false
      g.renderOrder = 5
      this.root.add(g)
      this.ghost = g
    }
  }

  /** speed in m/s; aim 0..1; swing 0..1 through an attack; fall 0..1 when dying. */
  pose(dt: number, o: { speed: number; aim?: number; swing?: number; fall?: number; kick?: number; cower?: number; side?: number }): void {
    const b = this.bones, k = this.kind, t = performance.now() / 1000 + this.phase
    if (this.ghost) this.ghost.visible = !o.fall
    const run = Math.min(1, o.speed / 2.2), fall = o.fall ?? 0, sw = o.swing ?? 0, aim = o.aim ?? 0
    const stride = k === 'stilt' ? 1.7 : k === 'person' ? 2.6 : 2.5
    this.phase += dt * o.speed * stride
    const p = this.phase, R = (i: number, x: number, y = 0, z = 0) => b[i]!.rotation.set(x, y, z)
    if (k === 'heap') {
      b[0]!.position.y = this.hipY + Math.sin(t * 2.1) * 0.06 - fall * 0.55
      R(0, Math.sin(t * 1.7) * 0.06 + sw * 0.28, 0, Math.sin(p * 0.9) * 0.08)
      for (let i = 1; i <= HEAP_ARMS; i++) R(i, Math.sin(t * 2.6 + i * 1.9) * 0.55 - sw * 0.7 + fall, Math.sin(t * 1.3 + i) * 0.4, Math.cos(t * 2.1 + i * 2.7) * 0.35)
      for (let i = HEAP_ARMS + 1; i <= HEAP_ARMS + HEAP_LEGS; i++) R(i, Math.sin(p * 1.6 + i * 2.2) * 0.55 * Math.max(run, 0.12), 0, 0)
      return
    }
    const s = Math.sin(p), c = Math.cos(p), bob = Math.abs(c) * 0.05 * run
    b[0]!.position.y = this.hipY + bob
    b[0]!.position.z = 0
    if (k === 'crawler') {
      b[0]!.position.y = 0.2
      R(0, 1.32); R(1, -0.12 + sw * -0.5, 0, s * 0.16); R(2, -1.05)
      R(3, -2.5 + s * 0.7 - sw * 0.4, 0, -0.25); R(4, -0.5 - c * 0.4); R(5, -2.5 - s * 0.7 - sw * 0.4, 0, 0.25); R(6, -0.5 + c * 0.4)
      R(7, 0.25, 0, 0.1); R(8, 0.15); R(9, 0.2, 0, -0.12); R(10, 0.35)
      if (fall) b[0]!.position.y = 0.2 - fall * 0.05
      return
    }
    const step = k === 'person' ? 0.85 : k === 'runner' ? 1.05 : k === 'stilt' ? 0.5 : 0.52
    R(7, -s * step * run); R(8, Math.max(0, c) * step * 1.15 * run + 0.05)
    R(9, s * step * run); R(10, Math.max(0, -c) * step * 1.15 * run + 0.05)
    if (k === 'person') {
      const kick = o.kick ?? 0, low = o.cower ?? 0
      R(0, 0.12 * run + low * 0.25, 0, 0)
      R(1, 0.05 - kick * 0.16 + low * 0.45, s * 0.1 * run * (1 - aim), 0)
      R(2, -0.08 + low * 0.35, 0, 0)
      const up = -1.5 * aim - 0.9 * (1 - aim) * (1 - low) - low * 2.3
      R(5, up + s * 0.12 * (1 - aim) + kick * 0.35, 0.1, 0); R(6, -0.05 - 0.5 * (1 - aim) - low)
      R(3, up * 0.94 - s * 0.12 * (1 - aim), -0.62 * aim - 0.4 * (1 - aim), 0); R(4, -0.35 - 0.5 * (1 - aim) - low)
      if (low) { b[0]!.position.y = this.hipY - low * 0.34; R(7, -1.25 * low); R(8, 1.7 * low); R(9, -0.9 * low); R(10, 1.8 * low) }
    } else if (k === 'stilt') {
      const w = sw > 0 ? Math.sin(Math.min(1, sw) * Math.PI * 0.5) : 0
      R(0, 0.22); R(1, 0.42 - w * 0.7, 0, s * 0.07); R(2, -0.5 + Math.sin(t * 3.1) * 0.12, Math.sin(t * 1.3) * 0.4, Math.sin(t * 7) * 0.06)
      R(3, -0.35 + s * 0.35 - w * 2.1, 0, 0.12); R(4, -0.3 - w * 0.3); R(5, -0.35 - s * 0.35 - w * 2.1, 0, -0.12); R(6, -0.3 - w * 0.3)
    } else {
      const arms = k === 'runner' ? -0.6 : -1.15, w = sw * 0.75
      R(0, k === 'runner' ? 0.35 : 0.08, 0, s * 0.09)
      R(1, (k === 'runner' ? 0.35 : 0.22) - w * 0.5, Math.sin(t * 0.9) * 0.15, s * 0.1); R(2, -0.15 - w * 0.2, 0, 0.18 + Math.sin(t * 1.7) * 0.12)
      R(3, arms + Math.sin(t * 1.4) * 0.16 + (k === 'runner' ? s * 1.1 : 0) - w, 0, 0.08); R(4, -0.35)
      R(5, arms * 0.85 + Math.sin(t * 1.1 + 2) * 0.16 - (k === 'runner' ? s * 1.1 : 0) - w, 0, -0.08); R(6, -0.45)
    }
    if (fall) {
      const e = 1 - (1 - fall) ** 3, side = o.side ?? 1
      b[0]!.position.y = this.hipY * (1 - e) + 0.16 * e
      b[0]!.rotation.set(-1.5 * e, 0, side * 0.35 * e)
      R(3, -2.4 * e, 0, 0.7 * e); R(5, -0.3 * e, 0, -1.1 * e); R(7, -0.5 * e, 0, 0.25 * e); R(8, 0.9 * e); R(9, 0.1 * e, 0, -0.2 * e); R(2, -0.3 * e, 0.6 * e, 0)
    }
  }

  dispose(): void {
    ;(this.mesh.material as THREE.Material).dispose()
    this.mesh.skeleton.dispose()
    this.root.removeFromParent()
  }
}
