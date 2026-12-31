// The living and the dead: a sculpted body each, thirteen bones, and guns that are real things in real hands.
import * as THREE from 'three'
import { CAST } from './cast'
import { t as say } from './words'
import { Build } from './geo'
import { hipsTurn, Legs, type Leg, type Pair } from './legs'
import { bodyLook, bodyMaterial, evenly, paintMaterial, thingMaterial } from './look'
import { copy, model, type ModelName } from './models'
import { Soul } from './ranks'
import type { Cls, ZKind } from './sim'

// 0 hips, 1 chest, 2 head, 3 armL, 4 foreL, 5 armR, 6 foreR, 7 legL, 8 shinL, 9 legR, 10 shinR, 11 footL, 12 footR. Left is +x, ahead is +z.
const PARENT = [-1, 0, 1, 1, 3, 1, 5, 0, 7, 0, 9, 8, 10]
/** How far the hips swing with every step. */
const SWAY = 0.12
/** From the wrist to the middle of a closed hand. */
const PALM = 0.085

const V = () => new THREE.Vector3(), DOWN = new THREE.Vector3(0, -1, 0), UP = new THREE.Vector3(0, 1, 0), ONE = new THREE.Vector3(1, 1, 1)
const M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), QC = new THREE.Quaternion(), E = new THREE.Euler(), A = V(), B = V(), C = V(), D = V(), P = V()

interface Rig { rest: THREE.Vector3[]; inverse: THREE.Matrix4[]; arm: [number, number]; mid: number; pair: Pair }
const rigs = new Map<string, Rig>()
/** The sole of a shoe: how low, and from where to where. */
function sole(geo: THREE.BufferGeometry, foot: number): THREE.Vector3[] {
  const p = geo.getAttribute('position'), bone = geo.getAttribute('skinIndex'), much = geo.getAttribute('skinWeight'), of: number[] = []
  let low = Infinity
  for (let i = 0; i < p.count; i++) {
    let best = 0
    for (let c = 1; c < 4; c++) if (much.getComponent(i, c) > much.getComponent(i, best)) best = c
    if (bone.getComponent(i, best) === foot) { of.push(i); low = Math.min(low, p.getY(i)) }
  }
  const under = of.filter(i => p.getY(i) < low + 0.035), z = under.map(i => p.getZ(i)).sort((a, b) => a - b), x = under.reduce((a, i) => a + p.getX(i), 0) / under.length, from = z[Math.floor(z.length * 0.04)]!, to = z[Math.floor(z.length * 0.96)]!
  return [from, to, (from + to) / 2].map(at => new THREE.Vector3(x, low, at))
}
/** The bodies were made with their arms out. Here the arms rest hanging down, so every pose is a swing from there. */
function rig(name: ModelName): Rig {
  const had = rigs.get(name)
  if (had) return had
  const j = model(name).joints.map(p => new THREE.Vector3(...p)) // hips, chest, neck, then shoulder/elbow/wrist x2, hip/knee/ankle x2
  const at = [0, 1, 2, 3, 4, 6, 7, 9, 10, 12, 13, 11, 14].map(i => j[i]!), upper = j[3]!.distanceTo(j[4]!), lower = j[4]!.distanceTo(j[5]!)
  const rest = at.map((p, i) => i === 4 || i === 6 ? new THREE.Vector3(0, -upper, 0) : PARENT[i]! < 0 ? p.clone() : p.clone().sub(at[PARENT[i]!]!))
  const turn = (a: number, b: number) => new THREE.Quaternion().setFromUnitVectors(DOWN, j[b]!.clone().sub(j[a]!).normalize())
  const spin: Record<number, THREE.Quaternion> = { 3: turn(3, 4), 4: turn(4, 5), 5: turn(6, 7), 6: turn(7, 8) }
  const inverse = at.map((p, i) => new THREE.Matrix4().compose(p, spin[i] ?? new THREE.Quaternion(), ONE).invert())
  const leg = (hip: number, foot: number): Leg => { const [heel, toe, mid] = sole(model(name).geo, foot).map(p => p.sub(at[foot]!)); return { hip: rest[hip]!, thigh: rest[hip + 1]!, shin: rest[foot]!, heel: heel!, toe: toe!, mid: mid! } }
  const pair: Pair = { legs: [leg(7, 11), leg(9, 12)], hips: rest[0]!, tall: at[7]!.y }
  const r = { rest, inverse, arm: [upper, lower + PALM] as [number, number], mid: (j[3]!.y + j[6]!.y) / 2, pair }
  rigs.set(name, r)
  return r
}

const guns = new Map<string, { geo: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial }>()
function gun(name: ModelName): THREE.Mesh {
  let made = guns.get(name)
  if (!made) { made = { geo: copy(name, evenly(1.12)), mat: thingMaterial(model(name).map, { rough: 0.5, metal: 0.25, solid: true }) }; guns.set(name, made) }
  const g = new THREE.Mesh(made.geo, made.mat)
  g.castShadow = true
  g.frustumCulled = false
  return g
}

let skis: { geo: THREE.BufferGeometry; mat: THREE.Material } | null = null
/** Two planks, for whoever never got to the bottom of the run. */
function ski(side: number): THREE.Mesh {
  skis ??= { geo: new Build(6).box(0.13, 0.035, 1.75, 0xf2b631, 0, 0.03, 0.08).box(0.13, 0.03, 0.34, 0xf2b631, 0, 0.1, 1.08, { rx: -0.45 }).box(0.14, 0.05, 0.3, 0x2b3a4a, 0, 0.05, 0).geometry(), mat: paintMaterial() }
  const m = new THREE.Mesh(skis.geo, skis.mat)
  m.position.set(side * 0.2, 0, 0)
  m.castShadow = true
  return m
}

let pins: { geo: THREE.BufferGeometry; mat: THREE.Material } | null = null
/** Three needles, one between every two fingers. */
function fan(reach: number): THREE.Mesh {
  if (!pins) {
    const b = new Build(9)
    for (const i of [-1, 0, 1]) b.cyl(0.012, 0.002, 0.3, 0xdfe6ee, Math.sin(i * 0.26) * 0.15, -Math.cos(i * 0.26) * 0.15, 0, { rz: i * 0.26 })
    pins = { geo: b.geometry(), mat: paintMaterial() }
  }
  const m = new THREE.Mesh(pins.geo, pins.mat)
  m.position.set(0, -reach, 0)
  m.castShadow = true
  m.frustumCulled = false
  return m
}

const WHOLE: Partial<Record<ZKind | 'person', 'heap' | 'hull' | 'snowball'>> = { heap: 'heap', hull: 'hull', snowball: 'snowball' }
/** The middle of the snowball, and how far it is to the ground. */
const BALL = 1.88
const shape = (kind: ZKind | 'person', cls: Cls, v: number): ModelName =>
  kind === 'person' || kind === 'turned' ? CAST[cls].body : kind === 'crawler' ? (['walker1', 'walker2', 'walker3'] as const)[v % 3]! : kind === 'walker' ? (['walker1', 'walker2', 'walker3'] as const)[v % 3]! : kind

export class Body {
  readonly root = new THREE.Group()
  /** How high it stands and how far it reaches from the middle, arms and all. */
  readonly tall: number
  readonly wide: number
  private bones: THREE.Bone[] = []
  private look = bodyLook()
  readonly flash = this.look.flash
  readonly dead = this.look.dead
  /** The second gun, once the card is taken. */
  twin = false
  private phase = Math.random() * 6.28
  private rig: Rig | null = null
  /** Its own only when it has no bones. */
  private mat: THREE.Material | null = null
  private held: THREE.Mesh | null = null
  private other: THREE.Mesh | null = null
  private shift = 0
  private soul: Soul | null = null
  /** Where every bone ends up, seen from the root. */
  private lie = PARENT.map(() => new THREE.Matrix4())
  /** What hangs from a bone. */
  private hung: { it: THREE.Object3D; bone: number; at: THREE.Matrix4 }[] = []
  private skis: THREE.Mesh[] = []
  /** Right hand first. */
  private pins: THREE.Mesh[] = []
  private roll = 0
  private left = false
  private lastKick = 0
  /** Whoever goes on two feet. */
  private legs: Legs | null = null
  /** Where its feet came down in this frame. Nothing to say when it has none, or nobody was looking. */
  get landed(): Legs['landed'] | null { return this.legs && this.root.visible ? this.legs.landed : null }

  constructor(readonly kind: ZKind | 'person', readonly cls: Cls, variant: number) {
    const name = shape(kind, cls, variant), m = model(name), l = this.look, solid = WHOLE[kind]
    this.tall = m.hi[1] * 1.12 + (kind === 'snowball' ? BALL : 0.4)
    this.wide = Math.max(m.hi[0], m.hi[2], -m.lo[0], -m.lo[2]) + 0.7
    if (solid) {
      const g = new THREE.Mesh(m.geo, this.mat = bodyMaterial(m.map, l, solid))
      g.castShadow = g.receiveShadow = true
      g.frustumCulled = false
      if (kind === 'snowball') g.position.y = BALL
      if (kind === 'hull') l.glow.value = 0.8
      this.root.add(g)
      return
    }
    const r = this.rig = rig(name)
    r.rest.forEach(p => {
      const b = new THREE.Bone()
      b.position.copy(p)
      this.bones.push(b)
    })
    this.soul = new Soul(name, this.root, l)
    if (kind !== 'crawler' && kind !== 'skier') {
      const g = CAST[cls].gait, tall = r.pair.tall
      this.legs = new Legs(r.pair, kind === 'person' ? { lift: tall * 0.2 * g.step, bounce: g.bob * 0.6, stride: 2 * Math.PI / g.stride, pace: 4.5 } : { lift: tall * (kind === 'runner' ? 0.28 : kind === 'climber' || kind === 'stilt' ? 0.14 : 0.09), bounce: kind === 'runner' ? 0.06 : 0.03 })
    }
    if (kind === 'walker' || kind === 'crawler' || kind === 'runner' || kind === 'surfer' || kind === 'skier') {
      // The same three people, never the same twice: how tall, how faded, what colour the shirt was.
      const k = (n: number) => ((variant * n + 7) % 17) / 16
      l.tint.value.set((k(5) - 0.5) * (kind === 'runner' ? 0.2 : kind === 'surfer' ? 0.9 : kind === 'skier' ? 1.1 : 0.55), 0.75 + k(11) * 0.35, 0.98 + k(3) * 0.3)
      this.root.scale.setScalar(0.93 + k(7) * 0.16)
    }
    if (kind === 'bloat') l.glow.value = 0.9
    if (kind === 'diver') l.glow.value = 0.7
    if (kind === 'skier') { this.skis = [ski(1), ski(-1)]; this.root.add(...this.skis) }
    if (kind === 'turned') l.rot.value = 1
    if (kind === 'crawler') for (const i of [7, 9]) this.bones[i]!.scale.setScalar(0.02) // only the upper half made it
    if (kind === 'person') { l.tint.value.set(0, 1.08, 1.22); const g = CAST[cls].hold.gun; if (g) { this.held = gun(g); this.root.add(this.held) } if (cls === 'needles') this.pins = [6, 4].map(i => { const f = fan(r.arm[1] - 0.02); this.hang(f, i); return f }) }
    this.bend()
  }

  private hang(it: THREE.Object3D, bone: number): void {
    it.updateMatrix()
    it.matrixAutoUpdate = false
    this.hung.push({ it, bone, at: it.matrix.clone() })
    this.root.add(it)
  }

  /** The sticker they were wearing when it happened: that is how you know who it was. */
  wear(name: string): void {
    if (!this.rig) return
    const c = document.createElement('canvas'), g = c.getContext('2d')!, font = (w: number, px: number) => { g.font = `${w} ${px}px 'Barlow Condensed',sans-serif` }
    c.width = 256; c.height = 200
    g.fillStyle = '#1763b8'; g.fillRect(0, 0, 256, 200)
    g.fillStyle = '#fffdf6'; g.fillRect(8, 48, 240, 144)
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillStyle = '#fffdf6'; font(700, 34); g.fillText(say('Hello, I am').toUpperCase(), 128, 26)
    g.fillStyle = '#1c2a3a'; font(800, 74); name.split(' ').forEach((w, i) => g.fillText(w, 128, 86 + i * 68, 226))
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 4
    // Find the front of this chest: a barrel for some, a board for others.
    const p = model(CAST[this.cls].body).geo.getAttribute('position'), chest = this.rig.rest[0]!.clone().add(this.rig.rest[1]!), y = chest.y + 0.16
    let z = 0.1
    for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i)) < 0.16 && Math.abs(p.getY(i) - y) < 0.12) z = Math.max(z, p.getZ(i))
    this.badge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.015), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.25 }))
    this.badge.position.set(0, y - chest.y, z + 0.05 - chest.z)
    this.badge.rotation.x = -0.12
    this.badge.castShadow = true
    this.hang(this.badge, 1)
    this.bend()
  }
  private badge: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial> | null = null

  private turn(i: number, x: number, y = 0, z = 0): void { this.bones[i]!.rotation.set(x, y, z) }

  /** Bend one arm so that its hand lands on a point (in the space of the body). `out` is where the elbow would rather be. */
  private reach(shoulder: number, to: THREE.Vector3, out: THREE.Vector3, chest: THREE.Matrix4, k: number): void {
    const [a, b] = this.rig!.arm, s = A.copy(this.rig!.rest[shoulder]!).applyMatrix4(chest), d = B.copy(to).sub(s), far = Math.min(d.length(), (a + b) * 0.995)
    d.normalize()
    const along = (a * a - b * b + far * far) / (2 * far), high = Math.sqrt(Math.max(0, a * a - along * along))
    const pole = C.copy(out).addScaledVector(d, -out.dot(d)).normalize(), elbow = P.copy(s).addScaledVector(d, along).addScaledVector(pole, high), hand = D.copy(s).addScaledVector(d, far)
    QC.setFromRotationMatrix(chest).invert()
    const up = Q.setFromUnitVectors(DOWN, s.subVectors(elbow, s).normalize()), low = Q2.setFromUnitVectors(DOWN, hand.sub(elbow).normalize())
    this.bones[shoulder + 1]!.quaternion.slerp(up.clone().invert().multiply(low), k)
    this.bones[shoulder]!.quaternion.slerp(QC.multiply(up), k)
  }

  /** Where the bullet leaves, in the world. */
  muzzle(to: THREE.Vector3, second = false): THREE.Vector3 {
    const g = second && this.other ? this.other : this.held
    this.root.updateMatrixWorld()
    return g ? g.localToWorld(to.set(...CAST[this.cls].hold.muzzle)) : this.root.localToWorld(to.set(0, 1.35, 0.95))
  }

  /** speed in m/s; aim 0..1; swing 0..1 through an attack; fall 0..1 when dying; stuck 0..1: the feet are nailed down and the rest still wants to go. */
  pose(dt: number, o: { speed: number; aim?: number; swing?: number; fall?: number; kick?: number; cower?: number; side?: number; stuck?: number }): void {
    const k = this.kind, t = performance.now() / 1000 + this.phase
    this.phase += dt * o.speed * (k === 'stilt' ? 1.7 : k === 'person' ? CAST[this.cls].gait.stride : 2.5)
    if (!this.root.visible && !o.fall && k !== 'person' && k !== 'snowball') { this.legs?.forget(); return } // nobody is looking
    this.move(dt, t, o)
    if (this.soul) this.bend()
  }

  /** From how it bends to where every bone ends up. */
  private bend(): void {
    this.bones.forEach((b, i) => {
      const at = this.lie[i]!, up = PARENT[i]!
      b.updateMatrix()
      if (up < 0) at.copy(b.matrix); else at.multiplyMatrices(this.lie[up]!, b.matrix)
      this.soul!.bone(i, M.multiplyMatrices(at, this.rig!.inverse[i]!))
    })
    for (const h of this.hung) h.it.matrix.multiplyMatrices(this.lie[h.bone]!, h.at)
  }

  private move(dt: number, t: number, o: { speed: number; aim?: number; swing?: number; fall?: number; kick?: number; cower?: number; side?: number; stuck?: number }): void {
    const k = this.kind, p = this.phase, run = Math.min(1, o.speed / 2.2), fall = o.fall ?? 0, sw = o.swing ?? 0, G = CAST[this.cls].gait
    if (k === 'snowball') {
      this.roll += o.speed * dt / BALL
      const g = this.root.children[0]!
      g.rotation.set(this.roll, 0, 0)
      g.scale.setScalar(1 - fall * 0.4)
      return
    }
    if (k === 'hull') {
      this.look.sway.value.set(t, p, sw, fall)
      this.root.children[0]!.rotation.set(sw * 0.16, Math.sin(p * 0.3) * 0.08, Math.sin(p * 0.75) * 0.06)
      return
    }
    if (CAST[this.cls].body === 'azul') this.look.sway.value.set(fall || o.cower ? 0 : run, t, 0, 0)
    if (k === 'heap') {
      this.look.sway.value.set(t, p, sw, fall)
      this.root.children[0]!.rotation.set(sw * 0.24, Math.sin(p * 0.35) * 0.3, Math.sin(p * 0.9) * 0.07)
      return
    }
    const b = this.bones, r = this.rig!, hip = r.rest[0]!.y, R = this.turn.bind(this)
    // On their own two feet, unless they are lying down, cowering or nailed to the ground.
    const feet = this.legs && !fall && !o.stuck && !o.cower ? this.legs : null
    if (feet) feet.step(dt, this.root, o.speed === 0); else this.legs?.forget()
    const s = feet ? feet.s : Math.sin(p), c = feet ? Math.sqrt(Math.max(0, 1 - s * s)) : Math.cos(p)
    b[0]!.position.y = hip
    if (k === 'crawler') {
      b[0]!.position.y = 0.2
      R(0, 1.32); R(1, -0.12 + sw * -0.5, 0, s * 0.16); R(2, -0.95)
      R(3, -2.5 + s * 0.7 - sw * 0.4, 0, 0.3); R(4, -0.5 - c * 0.4); R(5, -2.5 - s * 0.7 - sw * 0.4, 0, -0.3); R(6, -0.5 + c * 0.4)
      if (fall) b[0]!.position.y = 0.2 - fall * 0.05
      return
    }
    if (k === 'skier') {
      // Crouched, knees together, pushing with poles it lost long ago.
      const push = Math.sin(p * 0.9), w = sw * 1.1
      b[0]!.position.y = hip - 0.2 + Math.abs(push) * 0.03
      R(0, 0.5, 0, push * 0.1); R(1, 0.25 - w * 0.5, push * 0.1); R(2, -0.62 - w * 0.2, 0, Math.sin(t * 2.3) * 0.14)
      R(7, -1.05, 0, 0.05); R(8, 1.05); R(9, -1.05, 0, -0.05); R(10, 1.05)
      R(3, -0.9 + push * 0.7 - w * 1.2, 0, 0.3); R(4, -0.5); R(5, -0.9 + push * 0.7 - w * 1.2, 0, -0.3); R(6, -0.5)
      for (const q of this.skis) { q.position.y = 0.02 + fall * 0.3; q.rotation.x = -fall * 0.9 }
    }
    // Whoever falls lets go of the ground, and the legs straighten on the way down.
    if (k !== 'skier' && !feet) for (let q = 7; q < 13; q++) b[q]!.quaternion.slerp(Q.identity(), 1 - Math.exp(-dt * 14))
    if (k === 'skier') { /* already on its way down */ } else if (k === 'person') this.person(o, run, s, c, t, feet, dt)
    else if (k === 'stilt') {
      const w = sw > 0 ? Math.sin(Math.min(1, sw) * Math.PI * 0.5) : 0
      this.hips(feet, dt, 0.12, 0, 0); R(1, 0.3 - w * 0.6, 0, s * 0.07); this.square(feet, s, run); R(2, -0.35 + Math.sin(t * 3.1) * 0.1, Math.sin(t * 1.3) * 0.4, Math.sin(t * 7) * 0.05)
      R(3, -0.45 + s * 0.35 - w * 2.1, 0, 0.16); R(4, -0.35 - w * 0.3); R(5, -0.45 - s * 0.35 - w * 2.1, 0, -0.16); R(6, -0.35 - w * 0.3)
    } else {
      const fast = k === 'runner', wide = k === 'bloat' ? 0.55 : k === 'diver' || k === 'climber' ? 0.32 : k === 'turned' ? 0.1 + G.splay : 0.1, arms = fast ? -0.6 : k === 'bloat' ? -0.7 : k === 'climber' ? -0.35 + s * 0.3 * run : k === 'diver' ? -0.8 : -1.15, w = sw * (k === 'climber' ? 2.1 : 0.75)
      this.hips(feet, dt, fast ? 0.35 : 0.08, s, 0.09)
      R(1, (fast ? 0.35 : 0.2) - w * 0.5, Math.sin(t * 0.9) * 0.15, s * 0.1); this.square(feet, s, run); R(2, -0.12 - w * 0.2, 0, 0.16 + Math.sin(t * 1.7) * 0.12)
      R(3, arms + Math.sin(t * 1.4) * 0.16 + (fast ? s * 1.1 : 0) - w, 0, wide); R(4, -0.35)
      R(5, arms * 0.85 + Math.sin(t * 1.1 + 2) * 0.16 - (fast ? s * 1.1 : 0) - w, 0, -wide); R(6, -0.45)
    }
    if (o.stuck && !fall) {
      // Everything above the knees goes for you and comes back, two or three times a second. The feet stay.
      const q = o.stuck, pull = Math.abs(Math.sin(t * 7.5)), y = Math.sin(t * 5.1), w = sw * 0.75
      b[0]!.position.y = hip - 0.09 * q
      R(0, (0.16 + 0.2 * pull) * q, y * 0.22 * q, y * 0.1 * q)
      R(1, (0.3 + 0.42 * pull) * q - w * 0.5, y * 0.4 * q, 0); R(2, (-0.5 - 0.25 * pull) * q, -y * 0.3 * q, y * 0.35 * q)
      R(3, (-1.35 - 0.55 * pull) * q - w, 0, 0.3 + y * 0.25 * q); R(4, -0.5 + 0.4 * pull)
      R(5, (-1.75 + 0.55 * pull) * q - w, 0, -0.3 + y * 0.25 * q); R(6, -0.1 - 0.4 * pull)
      R(7, (-0.55 - 0.2 * pull) * q, 0, 0.16); R(8, 0.32 * q); R(9, (0.2 - 0.2 * pull) * q, 0, -0.16); R(10, 0.22 * q)
    }
    if (fall) {
      const e = 1 - (1 - fall) ** 3, side = o.side ?? 1
      b[0]!.position.y = hip * (1 - e) + (k === 'bloat' ? 0.4 : 0.2) * e
      b[0]!.rotation.set(-1.5 * e, 0, side * 0.35 * e)
      R(3, -0.6 * e, 0, 1.5 * e); R(4, -0.5 * e); R(5, -0.3 * e, 0, -1.1 * e); R(6, -0.4 * e); R(7, -0.5 * e, 0, 0.25 * e); R(8, 0.9 * e); R(9, 0.1 * e, 0, -0.2 * e); R(2, -0.3 * e, 0.6 * e, 0)
    }
  }

  /** The hips lean, turn to where the feet are going, and the legs find the ground from there. */
  private hips(feet: Legs | null, dt: number, ahead: number, s: number, roll: number, side = 0): void {
    const b = this.bones
    if (!feet) { this.turn(0, ahead, 0, s * roll); return }
    // Starting, stopping and turning: the body leans into it before the feet are done.
    const go = (x: number, most: number) => Math.max(-most, Math.min(most, x))
    hipsTurn(b[0]!.quaternion, ahead + go(feet.pull.z * 0.008, 0.13), side + go(feet.pull.x * 0.009, 0.15), feet.turn - s * SWAY, s * roll)
    feet.stand(dt, b[0]!, b)
  }
  /** And the shoulders stay with the eyes. */
  private square(feet: Legs | null, s: number, run: number): void { if (feet) this.bones[1]!.quaternion.premultiply(Q.setFromAxisAngle(UP, -feet.turn + s * SWAY * (1 + run * 0.5))) }

  private person(o: { aim?: number; fall?: number; kick?: number; cower?: number }, run: number, s: number, c: number, t: number, feet: Legs | null, dt: number): void {
    const b = this.bones, r = this.rig!, { gait: G, hold: H } = CAST[this.cls], kick = o.kick ?? 0, low = o.cower ?? 0, idle = 1 - run, R = this.turn.bind(this)
    this.shift += ((o.aim ?? 0) - this.shift) * 0.25
    const aim = this.shift
    // It leans to where it is going. Backwards, hardly at all.
    const way = feet?.way ?? { x: 0, z: 1 }, ahead0 = G.lean * run * (way.z > 0 ? 0.4 + 0.6 * way.z : 0.4 + 0.3 * way.z), aside = G.lean * run * way.x * 0.7
    this.hips(feet, dt, ahead0 + low * 0.25, s, G.roll * run, aside)
    R(1, 0.04 - kick * 0.1 + low * 0.45 + Math.sin(t * 1.9) * 0.02 * idle, H.twist * aim * (this.twin ? 0 : 1) + s * 0.12 * run * (1 - aim), -s * G.roll * 0.5 * run)
    this.square(feet, s, run * (1 - aim))
    R(2, -0.06 - ahead0 * 0.9 + low * 0.35 + Math.abs(c) * G.nod * run, -H.twist * aim * (this.twin ? 0 : 0.9) + Math.sin(t * 0.7) * 0.25 * idle * (1 - aim), Math.sin(t * 1.1) * G.nod * 0.4 * idle)
    // The arms on their own: one swings against the legs, the other waits for its gun.
    R(3, s * 0.85 * run - 0.05 - low * 2.2, 0, G.splay + 0.05 * idle); R(4, -0.3 - 0.75 * run - low)
    R(5, -0.3 - low * 2.2, 0, -G.splay); R(6, -0.5 - low)
    if (low) { b[0]!.position.y = r.rest[0]!.y * (1 - low * 0.42); R(7, -1.35 * low); R(8, 1.9 * low); R(9, -0.9 * low); R(10, 1.9 * low) }
    if (!H.gun) { this.guard(aim, kick, run, s, low || (o.fall ?? 0), ahead0, aside); return }
    const g = this.held!
    if (this.twin && !this.other) { this.other = gun(H.gun); this.root.add(this.other) }
    g.visible = !low && !o.fall
    if (this.other) this.other.visible = g.visible
    if (!g.visible) return
    b[0]!.updateMatrix(); b[1]!.updateMatrix()
    const chest = M.multiplyMatrices(b[0]!.matrix, b[1]!.matrix), base = r.mid + b[0]!.position.y - r.rest[0]!.y - Math.sin(ahead0) * 0.08, ahead = Math.sin(ahead0) * r.mid * 0.45
    const put = (m: THREE.Mesh, side: number) => {
      const [u, up, uy] = H.up, [l, lp, ly] = H.low, mix = (a: number, q: number) => q + (a - q) * aim
      m.position.set(mix(u[0], l[0]) * side + Math.sin(aside) * r.mid * 0.45, base + mix(u[1], l[1]) + s * 0.02 * run, mix(u[2], l[2]) + ahead - kick * 0.09)
      m.quaternion.setFromEuler(E.set(mix(up, lp) - kick * 0.22, mix(uy, ly) * side, 0, 'YXZ'))
      m.updateMatrix()
      M2.copy(m.matrix)
    }
    put(g, 1)
    const elbow = V().set(-0.55, -1, -0.25)
    this.reach(5, H.hand ? V().set(...H.hand).applyMatrix4(M2) : g.position.clone(), elbow, chest.clone(), 1)
    if (H.fore) this.reach(3, V().set(...H.fore).applyMatrix4(M2), elbow.set(0.5, -1, -0.1), chest.clone(), H.lone ? Math.min(1, aim * 1.25) : 1)
    else if (this.twin) { put(this.other!, -1); this.reach(3, this.other!.position.clone(), elbow.set(0.55, -1, -0.25), chest.clone(), 1) }
  }

  /** No gun: fists up, and one of them goes out with every blow. */
  private guard(aim: number, kick: number, run: number, s: number, off: number, lean: number, aside: number): void {
    const b = this.bones, r = this.rig!, H = CAST[this.cls].hold
    if (kick > this.lastKick + 0.3) this.left = !this.left
    this.lastKick = kick
    this.pins.forEach((f, i) => { f.visible = !off && !(kick > 0.35 && (i === 1) === this.left) })
    if (off) return
    const out = Math.sin(Math.min(1, kick) * Math.PI * 0.5), turn = (this.left ? -1 : 1) * out * 0.7
    b[1]!.rotation.y += turn * aim
    b[0]!.updateMatrix(); b[1]!.updateMatrix()
    const chest = M.multiplyMatrices(b[0]!.matrix, b[1]!.matrix).clone(), base = r.mid + b[0]!.position.y - r.rest[0]!.y - Math.sin(lean) * 0.08, ahead = Math.sin(lean) * r.mid * 0.45
    for (const side of [1, -1]) {
      // side 1 is the right hand (x < 0)
      const go = (side === 1) !== this.left ? out : 0, [u] = H.up, [l] = H.low, mix = (a: number, q: number) => q + (a - q) * aim
      const to = V().set(mix(u[0], l[0]) * side * (1 - go * 0.75) + Math.sin(aside) * r.mid * 0.45, base + mix(u[1], l[1]) + s * side * 0.05 * run + go * 0.12, mix(u[2], l[2] + s * side * 0.22 * run) + ahead + go * 0.52)
      this.reach(side === 1 ? 5 : 3, to, V().set(-0.8 * side, -0.8, -0.2), chest, 1)
    }
  }

  dispose(): void {
    this.mat?.dispose()
    if (this.badge) { this.badge.material.map?.dispose(); this.badge.material.dispose(); this.badge.geometry.dispose() }
    this.soul?.leave()
    this.root.removeFromParent()
  }
}
