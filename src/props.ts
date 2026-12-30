// What was left by the side of Route 9. The big things are sculpted models, one draw call per kind; signs and poles are built here.
import * as THREE from 'three'
import { Build } from './geo'
import { evenly, paintMaterial, SHADOW, thingMaterial } from './look'
import { CHUNK, type Chunk, depth, place, type Prop, rng } from './map'
import type { Place } from './places'
import { MARKED, Marks, sign } from './marks'
import { copy, model, type ModelName } from './models'

/** How each model takes the light, and how many can be around at once. */
const KIND: Partial<Record<ModelName, { max: number; rough?: number; metal?: number; leaf?: number }>> = {
  sedan: { max: 24, rough: 0.6, metal: 0.15 }, pickup: { max: 24, rough: 0.6, metal: 0.15 }, rv: { max: 12, rough: 0.6 }, pumps: { max: 8 }, oak: { max: 60, leaf: 2 }, cypress: { max: 60, leaf: 1 },
  rocks: { max: 60 }, ruin: { max: 14 }, fence: { max: 20 }, barrel: { max: 60, rough: 0.6, metal: 0.2 }, tires: { max: 40 }, crate: { max: 40 }, billboard: { max: 6 }, bones: { max: 20 }, bush: { max: 160, leaf: 0.1 }, cone: { max: 20 },
  palm: { max: 60, leaf: 3 }, boat: { max: 14, rough: 0.7 }, shack: { max: 12 }, tower: { max: 8 }, parasol: { max: 36 }, driftwood: { max: 24 }, boards: { max: 16, rough: 0.5 },
  pine: { max: 90, leaf: 1.6 }, snowrock: { max: 40 }, cabin: { max: 12 }, plow: { max: 8, rough: 0.55, metal: 0.15 }, sled: { max: 16, rough: 0.5, metal: 0.1 }, snowman: { max: 20 }, logs: { max: 20 },
}
/** What stands where, so that a place can be ready before anyone sees it. */
const EVERYWHERE: ModelName[] = ['bus', 'sedan', 'pickup', 'rv', 'barrel', 'crate', 'tires', 'cone', 'fence', 'billboard', 'rocks', 'bush', 'tent', 'medkit']
export const THINGS: Record<Place, ModelName[]> = {
  meadow: [...EVERYWHERE, 'oak', 'cypress', 'ruin', 'pumps', 'bones', 'tanker'],
  shore: [...EVERYWHERE, 'palm', 'boat', 'shack', 'tower', 'parasol', 'driftwood', 'boards'],
  snow: [...EVERYWHERE, 'pine', 'snowrock', 'cabin', 'plow', 'sled', 'snowman', 'logs'],
}
/** Trees touch the ground with their trunk, not with their crown. */
const TRUNK = new Set<ModelName>(['oak', 'cypress', 'palm', 'pine'])
const UP = new THREE.Vector3(0, 1, 0)

/** Everything of one kind that is around, seen or not, and the mesh that draws what is. */
interface Lot { mesh: THREE.InstancedMesh; tint: THREE.InstancedBufferAttribute; max: number; at: Float32Array; hue: Float32Array; high: number; wide: number }
/** 2 it is in the picture, 1 only its shadow can be, 0 neither. */
export type Eye = (x: number, z: number, high: number, wide: number) => 0 | 1 | 2

export class Scenery {
  readonly group = new THREE.Group()
  private sets = new Map<ModelName, Lot>()
  private shade: THREE.InstancedMesh
  private marks = new Marks()
  private n = new Map<ModelName, number>()

  constructor() {
    this.shade = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), shadeMaterial(), 420)
    this.shade.frustumCulled = false
    this.shade.renderOrder = 1
    this.group.add(this.shade, this.marks.group)
  }

  /** The things of one more stop have come in. */
  stock(names: ModelName[]): void {
    for (const name of names) {
      const k = KIND[name]
      if (!k || this.sets.has(name)) continue
      const m = model(name), geo = copy(name), tint = new THREE.InstancedBufferAttribute(new Float32Array(k.max * 3), 3)
      geo.setAttribute('tint', tint)
      const mesh = new THREE.InstancedMesh(geo, thingMaterial(m.map, k), k.max), lot: Lot = { mesh, tint, max: k.max, at: new Float32Array(k.max * 16), hue: new Float32Array(k.max * 3), high: m.hi[1], wide: Math.hypot(Math.max(m.hi[0], -m.lo[0]), Math.max(m.hi[2], -m.lo[2])) }
      mesh.castShadow = mesh.receiveShadow = true
      mesh.customDepthMaterial = SHADOW
      mesh.frustumCulled = false
      mesh.count = 0
      // What is in the picture comes first in the list, and what only throws a shadow into it comes after.
      let seen = 0
      mesh.onBeforeShadow = () => { seen = mesh.count; mesh.count = mesh.userData['cast'] as number }
      mesh.onAfterShadow = () => { mesh.count = seen }
      this.sets.set(name, lot)
      this.group.add(mesh)
    }
  }

  /** Leave out whatever is not in the picture and does not throw a shadow into it. */
  sift(eye: Eye): void {
    for (const [name, s] of this.sets) {
      const all = this.n.get(name) ?? 0, to = s.mesh.instanceMatrix.array, hue = s.tint.array
      let n = 0, seen = 0
      const kind = Array.from({ length: all }, (_, i) => { const m = i * 16, k = Math.max(Math.hypot(s.at[m]!, s.at[m + 1]!, s.at[m + 2]!), Math.hypot(s.at[m + 4]!, s.at[m + 5]!, s.at[m + 6]!)); return eye(s.at[m + 12]!, s.at[m + 14]!, s.high * k, s.wide * k) })
      for (const want of [2, 1]) {
        for (let i = 0; i < all; i++) if (kind[i] === want) { to.set(s.at.subarray(i * 16, i * 16 + 16), n * 16); hue.set(s.hue.subarray(i * 3, i * 3 + 3), n * 3); n++ }
        if (want === 2) seen = n
      }
      s.mesh.count = seen
      s.mesh.userData['cast'] = n
      s.mesh.visible = n > 0
      if (n) s.mesh.instanceMatrix.needsUpdate = s.tint.needsUpdate = true
    }
  }

  /** `size` scales, `hue` turns, `sat` fades, `val` dims. */
  private put(name: ModelName, p: Prop, x: number, z: number, rot: number, size: number | [number, number, number], hue = 0, sat = 1, val = 1, sink = 0, tip = 0): void {
    const s = this.sets.get(name), i = this.n.get(name) ?? 0
    if (!s || i >= s.max) return
    const c = Math.cos(p.rot), q = Math.sin(p.rot), wx = p.x + x * c + z * q, wz = p.z - x * q + z * c, k = typeof size === 'number' ? [size, size, size] as const : size
    const m = new THREE.Matrix4().compose(new THREE.Vector3(wx, -sink, wz), new THREE.Quaternion().setFromAxisAngle(UP, p.rot + rot).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(tip, 0, tip * 0.7))), new THREE.Vector3(...k))
    m.toArray(s.at, i * 16)
    s.hue.set([hue, sat, val], i * 3)
    this.n.set(name, i + 1)
    if (MARKED.has(name) && p.seed % 3 === 0) this.marks.thing(name, m)
    // Things press on the ground: a soft dark patch where they meet it.
    const g = model(name), at = this.n.get('heap') ?? 0
    if (at >= 420) return
    const w = TRUNK.has(name) ? 0.8 : (g.hi[0] - g.lo[0]) * 0.58 * k[0], d = TRUNK.has(name) ? 0.8 : (g.hi[2] - g.lo[2]) * 0.62 * k[2]
    this.shade.setMatrixAt(at, new THREE.Matrix4().compose(new THREE.Vector3(wx, 0.02 + (at % 30) * 0.0006, wz), new THREE.Quaternion().setFromAxisAngle(UP, p.rot + rot), new THREE.Vector3(w + 0.25, 1, d + 0.25)))
    this.n.set('heap', at + 1)
  }

  private prop(p: Prop): void {
    const r = rng(p.seed), a = r(), b = r(), c = r(), flip = a < 0.5 ? 0 : Math.PI, tip = (c - 0.5) * 0.05
    switch (p.kind) {
      case 'wreck': this.put(b < 0.55 ? 'sedan' : 'pickup', p, 0, 0, flip, 1, (c - 0.5) * 2.4, 0.8 + a * 0.4, 0.92 + b * 0.2, 0.04, tip); break
      case 'van': this.put('rv', p, 0, 0, flip, 1, 0, 1, 1, 0.05, tip); break
      case 'barrel': this.put('barrel', p, 0, 0, a * 6, 0.95, b < 0.55 ? 0 : -0.55, 1); if (c < 0.35) this.put('barrel', p, 0.86, 0.3, a * 9, 0.88, b < 0.3 ? -0.55 : 0, 0.8); break
      case 'tree': {
        const s = 0.84 + b * 0.42
        if (a < 0.62) this.put('oak', p, 0, 0, c * 6, s, (c - 0.5) * 0.28, 1, 0.95 + b * 0.15); else this.put('cypress', p, 0, 0, c * 6, [s * 0.95, s * 1.05, s * 0.95], 0, 1, 1.15)
        if (c < 0.6) this.put('bush', p, 0.8, 0.5, b * 6, 0.55 + a * 0.3, (b - 0.5) * 0.4)
        break
      }
      case 'rock': this.put('rocks', p, 0, 0, a * 6, 0.95 + b * 0.18, 0, 1, 1); if (b < 0.6) this.put('bush', p, 1.05, 0.4, c * 6, 0.6, (a - 0.5) * 0.4); break
      case 'crate': this.put('crate', p, 0, 0, a * 6, 1); break
      case 'tires': this.put('tires', p, 0, 0, a * 6, 1); break
      case 'cone': this.put('cone', p, 0, 0, a * 6, 1, 0, 1, 1, 0, b < 0.3 ? 1.35 : 0); break
      case 'scrub': this.put('bush', p, 0, 0, a * 6, 0.62 + b * 0.55, (c - 0.5) * 0.5 - (place() === 'shore' ? 0.3 : 0), place() === 'shore' ? 0.8 : 1, 0.95 + a * 0.2); if (c < 0.5) this.put('bush', p, 0.7, 0.4, b * 6, 0.45 + a * 0.3, (b - 0.5) * 0.5); break
      case 'bones': this.put('bones', p, 0, 0, 0, 1); break
      case 'fence': this.put('fence', p, 0, 0, flip, 1); break
      case 'pumps': this.put('pumps', p, 0, 0, 0, 1); break
      case 'billboard': this.put('billboard', p, 0, 0, 0, 1); break
      case 'palm': this.put('palm', p, 0, 0, c * 6, 0.86 + b * 0.34, (c - 0.5) * 0.2, 1, 1.05 + a * 0.15); if (b < 0.4) this.put('bush', p, 0.6, 0.4, a * 6, 0.45 + a * 0.2, -0.2, 0.85); break
      case 'boat': { const at = Math.min(0.55, depth(p.x, p.z) * 0.3); this.put('boat', p, 0, 0, flip, 0.95 + b * 0.12, (c - 0.5) * (b < 0.5 ? 0.2 : 2.2), 1, 1.05, at, (c < 0.5 ? -1 : 1) * (0.05 + a * 0.08)); break }
      case 'shack': this.put('shack', p, 0, -0.4, 0, 1, a < 0.45 ? 0 : a < 0.75 ? 2.6 : 3.6, 1, 1.05); break
      case 'tower': this.put('tower', p, 0, 0, 0, 1, 0, 1, 1.05); break
      case 'parasol': this.put('parasol', p, 0, 0, a * 6, 1, b < 0.4 ? 0 : b < 0.7 ? 2.7 : -0.9, 1, 1.06, 0, (c - 0.5) * 0.12); break
      case 'driftwood': this.put('driftwood', p, 0, 0, flip, 0.9 + b * 0.25, 0, 0.8, 1.2); break
      case 'boards': this.put('boards', p, 0, 0, 0, 1, 0, 1, 1.05); break
      case 'pine': { const q = 0.78 + b * 0.5; this.put('pine', p, 0, 0, c * 6, [q * 1.02, q * (0.94 + a * 0.16), q * 1.02], (a - 0.5) * 0.12, 1, 1.05); break }
      case 'snowrock': this.put('snowrock', p, 0, 0, a * 6, 0.95 + b * 0.2, 0, 1, 1.05); break
      case 'cabin': this.put('cabin', p, 0, -0.4, 0, 1, 0, 1, 1.1); break
      case 'plow': this.put('plow', p, 0, 0, flip, 1, 0, 1, 1, 0.04, tip); break
      case 'sled': this.put('sled', p, 0, 0, flip, 1, b < 0.5 ? 0 : 2.4 + c, 1, 1.05, 0.03, tip); break
      case 'snowman': this.put('snowman', p, 0, 0, (a - 0.5) * 1.6 + 0.5, 0.85 + b * 0.25, 0, 1, 1.05, 0.03, (c - 0.5) * 0.16); break
      case 'logs': this.put('logs', p, 0, 0, flip, 1, 0, 1, 1.05); break
      case 'ruin': this.put('ruin', p, 0, -0.45, 0, 1); break
    }
  }

  show(chunks: Chunk[]): void {
    this.n.clear()
    this.marks.begin()
    for (const c of chunks) { for (const p of c.props) this.prop(p); this.marks.ground(c, place()) }
    this.marks.end()
    this.shade.count = this.n.get('heap') ?? 0
    this.shade.instanceMatrix.needsUpdate = true
  }
}

/** A soft dark patch, darkest in the middle. */
export function shadeMaterial(strong = 0.5, sole = false): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTone: { value: new THREE.Color(0x5a5f8c) } }, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    vertexShader: 'varying vec2 vP; void main(){ vP=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }',
    fragmentShader: sole ? /* narrow at the arch */ `uniform vec3 uTone; varying vec2 vP; void main(){ float d=1.-smoothstep(.45,1.,length(vP*vec2(1.+.7*exp(-pow(vP.y*3.6+.5,2.)),1.))); gl_FragColor=vec4(uTone,d*${strong.toFixed(2)}); }`
      : `varying vec2 vP; void main(){ vec2 q=vP*vP; float d=1.-smoothstep(.15,1.,sqrt(q.x*q.x+q.y*q.y)); gl_FragColor=vec4(.10,.06,.09,d*${strong.toFixed(2)}); }`,
  })
}

/** Road signs and poles of one chunk. */
export function chunkGeometry(c: Chunk): THREE.BufferGeometry | null {
  const b = new Build(c.cx * 71 + c.cz * 131 + 5)
  let some = false
  for (const p of c.props) {
    if (p.kind !== 'sign' && p.kind !== 'pole') continue
    some = true
    const r = rng(p.seed)
    b.base = new THREE.Matrix4().makeRotationY(p.rot).setPosition(p.x, 0, p.z)
    if (p.kind === 'sign') { // the route shield, blue: the one colour out here that means people
      b.cyl(0.05, 0.05, 2.5, 0x8d8a82, 0, 1.25, 0)
      b.box(1.05, 0.7, 0.06, 0xf0f2f2, 0, 2.45, 0.04).wedge(0.4, 0.06, 1.05, 0.06, 0.45, 0xf0f2f2, 0, 1.9, 0.04)
      b.box(0.93, 0.62, 0.07, 0x1763b8, 0, 2.43, 0.05).wedge(0.34, 0.07, 0.93, 0.07, 0.4, 0x1763b8, 0, 1.93, 0.05)
      b.box(1.0, 0.13, 0.08, 0xc2412f, 0, 2.7, 0.06).nine(0.62, 0xf2f5f7, 0, 2.23, 0.1, { glow: 0.1 })
    } else {
      b.cyl(0.09, 0.14, 6.4, 0x8a6a4e, 0, 3.2, 0, { rz: (r() - 0.5) * 0.06 }).box(0.12, 0.12, 1.9, 0x8a6a4e, 0, 5.9, 0).box(0.1, 0.1, 1.3, 0x8a6a4e, 0, 5.4, 0)
      for (const z of [-0.8, 0.8]) b.cyl(0.05, 0.05, 0.16, 0x9fc4c0, 0, 6.03, z).box(CHUNK, 0.018, 0.018, 0x5a5048, CHUNK / 2, 6.08, z)
    }
  }
  return some ? b.geometry() : null
}

/** One of a kind, with the attribute the instanced ones carry. */
function single(name: ModelName, o: Parameters<typeof thingMaterial>[1], solid = true): THREE.Mesh {
  const mesh = new THREE.Mesh(copy(name, evenly(1)), thingMaterial(model(name).map, { ...o, solid }))
  mesh.castShadow = mesh.receiveShadow = true
  mesh.frustumCulled = false
  return mesh
}

/** The team bus. The nine is on the roof because that is the side the camera sees. */
export function busModel(): { root: THREE.Group; body: THREE.Mesh; top: number } {
  const root = new THREE.Group(), body = single('bus', { rough: 0.45, metal: 0.1 }, false), top = model('bus').hi[1]
  const nine = new THREE.Mesh(new Build(9).nine(1.9, 0xf4f8fa, 0, top + 0.05, 0, { rx: -Math.PI / 2, glow: 0.35 }).geometry(), paintMaterial())
  root.add(body, nine)
  return { root, body, top }
}

/** A truck full of fuel, and nobody at the wheel. */
export function tankerModel(): THREE.Mesh { const m = single('tanker', { rough: 0.5, metal: 0.1 }); sign('tanker', m); return m }

/** What falls from the sky once a stop. */
export function supplyModel(): THREE.Group {
  const root = new THREE.Group(), box = single('crate', {})
  box.scale.setScalar(1.12)
  sign('crate', box)
  const flag = new THREE.Mesh(new Build(8).cyl(0.025, 0.025, 1.9, 0x8d8a82, 0.45, 1.4, 0).box(0.72, 0.42, 0.03, 0xff8a1f, 0.83, 2.1, 0, { glow: 0.55 }).geometry(), paintMaterial())
  flag.castShadow = true
  root.add(box, flag)
  return root
}

export function campModel(): THREE.Group {
  const root = new THREE.Group(), b = new Build(4)
  b.cyl(0.03, 0.03, 3, 0x8d8a82, 2.1, 1.5, -0.3).box(1.05, 0.6, 0.03, 0x1e7fe6, 2.65, 2.65, -0.3, { glow: 0.3 }).nine(0.42, 0xf2f5f7, 2.65, 2.65, -0.26, { glow: 0.4 })
  for (let i = 0; i < 7; i++) b.ball(0.13, 0x8a7d6c, 1.4 + Math.sin(i * 0.9) * 0.42, 0.08, 1.7 + Math.cos(i * 0.9) * 0.42, { jit: 0.02 })
  b.ball(0.2, 0xff7a26, 1.4, 0.1, 1.7, { glow: 1.6, jit: 0.05 })
  const rest = new THREE.Mesh(b.geometry(), paintMaterial())
  rest.castShadow = rest.receiveShadow = true
  root.add(single('tent', {}), rest)
  return root
}

export function cellGeometry(): THREE.BufferGeometry {
  return new Build(3).cyl(0.075, 0.075, 0.24, 0x3fb8ff, 0, 0, 0, { glow: 1.7 }).cyl(0.085, 0.085, 0.05, 0x2c3742, 0, 0.13, 0).cyl(0.085, 0.085, 0.05, 0x2c3742, 0, -0.13, 0).geometry()
}
export function medMesh(max: number): THREE.InstancedMesh {
  const m = single('medkit', {}), mesh = new THREE.InstancedMesh(m.geometry, m.material, max)
  mesh.customDepthMaterial = SHADOW
  mesh.castShadow = true
  mesh.frustumCulled = false
  return mesh
}
