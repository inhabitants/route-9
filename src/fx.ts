// Blood, brass, smoke, tracers, and the stains that stay for the rest of the run.
import * as THREE from 'three'
import { SHADOW, stainMaterial } from './look'
import { depth, place } from './map'
import { shadeMaterial } from './props'

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color()
const HIDE = new THREE.Matrix4().makeScale(0, 0, 0)

const RAYS = 150, STITCHES = 240, PRINTS = 520, AHEAD = new THREE.Vector3(0, 0, 1), UP = new THREE.Vector3(0, 1, 0)
const NADE = new THREE.CapsuleGeometry(0.085, 0.13, 4, 10), NADEM = new THREE.MeshStandardMaterial({ color: 0x3f5a34, roughness: 0.5, metalness: 0.2 })

interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; life: number; max: number; g: number; spin: number; grow: number }

/** One pool of small drops. `lit` ones take the light of the scene, the others burn on their own. */
class Bits {
  mesh: THREE.InstancedMesh
  private list: (Bit | null)[]
  private ink: Float32Array
  private at = 0
  constructor(scene: THREE.Scene, private n: number, lit: boolean) {
    this.ink = new Float32Array(n * 3)
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.6, lit ? 1 : 2), lit ? new THREE.MeshLambertMaterial() : new THREE.MeshBasicMaterial(), n)
    this.mesh.frustumCulled = false
    this.mesh.castShadow = false
    this.list = Array<Bit | null>(n).fill(null)
    for (let i = 0; i < n; i++) { this.mesh.setMatrixAt(i, HIDE); this.mesh.setColorAt(i, C.set(0xffffff)) }
    scene.add(this.mesh)
  }
  add(color: number, b: Partial<Bit> & { x: number; y: number; z: number }, power = 1): void {
    const i = this.at
    this.at = (this.at + 1) % this.n
    const life = b.life ?? 0.6
    this.list[i] = { vx: 0, vy: 0, vz: 0, s: 0.06, g: 9, spin: Math.random() * 9, grow: 0, ...b, life, max: life }
    C.set(color).multiplyScalar(power).toArray(this.ink, i * 3)
  }
  /** Only what is in the air gets drawn: the live ones move up to the front. */
  step(dt: number): void {
    let n = 0
    for (let i = 0; i < this.n; i++) {
      const b = this.list[i]
      if (!b) continue
      b.life -= dt
      if (b.life <= 0) { this.list[i] = null; continue }
      b.vy -= b.g * dt
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt
      if (b.y < b.s * 0.5 && b.g > 0) { b.y = b.s * 0.5; b.vy *= -0.3; b.vx *= 0.5; b.vz *= 0.5; b.spin *= 0.4 }
      b.s += b.grow * dt
      const k = Math.min(1, b.life / b.max * 2.4) * b.s
      M.compose(P.set(b.x, b.y, b.z), Q.setFromEuler(E.set(b.spin * b.life, b.spin, 0)), S.set(k, k, k))
      this.mesh.setMatrixAt(n, M)
      this.mesh.setColorAt(n++, C.fromArray(this.ink, i * 3))
    }
    this.mesh.count = n
    this.mesh.visible = n > 0
    if (n) this.mesh.instanceMatrix.needsUpdate = this.mesh.instanceColor!.needsUpdate = true
  }
  clear(): void { this.list.fill(null); this.mesh.count = 0; this.mesh.visible = false }
}

interface Puff { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; grow: number; life: number; max: number; a: number }
/** Soft round smoke that always faces you. */
class Puffs {
  private list: (Puff | null)[]
  private at = 0
  private spot: THREE.BufferAttribute
  private tint: THREE.BufferAttribute
  constructor(scene: THREE.Scene, private n: number) {
    this.list = Array<Puff | null>(n).fill(null)
    const g = new THREE.BufferGeometry()
    this.spot = new THREE.BufferAttribute(new Float32Array(n * 4), 4)
    this.tint = new THREE.BufferAttribute(new Float32Array(n * 4), 4)
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3))
    g.setAttribute('spot', this.spot)
    g.setAttribute('tint', this.tint)
    const m = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uH: { value: 1 } },
      vertexShader: 'uniform float uH; attribute vec4 spot,tint; varying vec4 vT; void main(){ vT=tint; vec4 v=modelViewMatrix*vec4(spot.xyz,1.); gl_Position=tint.a>0.?projectionMatrix*v:vec4(0.,0.,9.,1.); gl_PointSize=spot.w*projectionMatrix[1][1]*uH/-v.z; }',
      fragmentShader: 'varying vec4 vT; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); if(d>1.) discard; float k=(1.-d); gl_FragColor=vec4(vT.rgb*(1.05+.35*(-p.y)*k),vT.a*k*k); }',
    }))
    m.frustumCulled = false
    m.renderOrder = 9
    const v = new THREE.Vector2()
    m.onBeforeRender = r => { (m.material as THREE.ShaderMaterial).uniforms['uH']!.value = r.getRenderTarget()?.height ?? r.getDrawingBufferSize(v).y }
    scene.add(m)
  }
  add(color: number, a: number, p: Omit<Puff, 'max' | 'a'>): void {
    const i = this.at
    this.at = (i + 1) % this.n
    this.list[i] = { ...p, max: p.life, a }
    C.set(color)
    this.tint.setXYZW(i, C.r, C.g, C.b, a)
  }
  step(dt: number): void {
    this.list.forEach((b, i) => {
      if (!b) return
      b.life -= dt
      if (b.life <= 0) { this.list[i] = null; this.tint.setW(i, 0); return }
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.s += b.grow * dt
      const k = b.life / b.max
      this.spot.setXYZW(i, b.x, b.y, b.z, b.s)
      this.tint.setW(i, b.a * Math.min(1, (1 - k) * 8) * Math.min(1, k * 1.6))
    })
    this.spot.needsUpdate = this.tint.needsUpdate = true
  }
  clear(): void { this.list.forEach((_, i) => { this.list[i] = null; this.tint.setW(i, 0) }) }
}

export class Fx {
  private hard: Bits
  private hot: Bits
  private soft: Puffs
  private stains: THREE.InstancedMesh
  private stainAt = 0
  private rays: THREE.InstancedMesh
  private ray: { t: number; m: THREE.Matrix4 }[] = []
  private rayAt = 0
  private threads: THREE.InstancedMesh
  private needles: THREE.InstancedMesh
  private flash: { t: number; max: number; power: number }[] = [{ t: 0, max: 1, power: 0 }, { t: 0, max: 1, power: 0 }, { t: 0, max: 1, power: 0 }]
  private flashAt = 0
  private rings: { mesh: THREE.Mesh; t: number }[] = []
  /** Grenades in the air. */
  private lobs: { mesh: THREE.Mesh; from: THREE.Vector3; tx: number; tz: number; t: number; dur: number }[] = []
  private prints: THREE.InstancedMesh
  private printAt = 0
  private fuel = 0

  constructor(private scene: THREE.Scene, private lights: THREE.PointLight[]) {
    this.hard = new Bits(scene, 420, true)
    this.hot = new Bits(scene, 260, false)
    this.soft = new Puffs(scene, 420)
    this.stains = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), stainMaterial(), 420)
    this.stains.frustumCulled = false
    this.stains.receiveShadow = true
    this.stains.renderOrder = 1
    this.rays = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.035, 1), new THREE.MeshBasicMaterial(), RAYS)
    this.rays.frustumCulled = false
    for (let i = 0; i < RAYS; i++) { this.rays.setMatrixAt(i, HIDE); this.rays.setColorAt(i, C.set(0xffffff)); this.ray.push({ t: 0, m: new THREE.Matrix4() }) }
    this.prints = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), shadeMaterial(0.42, true), PRINTS)
    this.prints.frustumCulled = false
    this.prints.renderOrder = 1
    this.threads = new THREE.InstancedMesh(this.rays.geometry, this.rays.material, STITCHES)
    this.threads.frustumCulled = false
    this.threads.count = 0
    for (let i = 0; i < STITCHES; i++) { this.threads.setMatrixAt(i, HIDE); this.threads.setColorAt(i, C.set(0xffffff)) }
    // As long as it is tall, eye up, point down.
    this.needles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.012, 1, 6), new THREE.MeshLambertMaterial({ color: 0x8fa6c4, emissive: 0x2c3a52 }), STITCHES)
    this.needles.frustumCulled = false
    this.needles.castShadow = true
    this.needles.customDepthMaterial = SHADOW
    this.rays.visible = this.threads.visible = this.needles.visible = false
    this.needles.count = 0
    scene.add(this.stains, this.rays, this.prints, this.threads, this.needles)
    this.clear()
  }

  clear(): void {
    for (let i = 0; i < 420; i++) { this.stains.setMatrixAt(i, HIDE); this.stains.setColorAt(i, C.set(0x7d2320)) }
    this.stains.instanceMatrix.needsUpdate = true
    for (let i = 0; i < PRINTS; i++) this.prints.setMatrixAt(i, HIDE)
    this.prints.instanceMatrix.needsUpdate = true
    this.prints.visible = place() !== 'meadow'
    ;((this.prints.material as THREE.ShaderMaterial).uniforms['uTone']!.value as THREE.Color).set(place() === 'shore' ? 0x7a4a2c : 0x5a5f8c)
    for (const l of this.lobs) l.mesh.removeFromParent()
    this.lobs = []
    this.hard.clear()
    this.soft.clear()
    this.hot.clear()
  }

  /** Snow and sand remember who went by. */
  print(x: number, z: number, face: number, side: number, size: number): void {
    if (!this.prints.visible || depth(x, z) > 0) return
    const i = this.printAt
    this.printAt = (i + 1) % PRINTS
    const px = x + Math.cos(face) * side * 0.13, pz = z - Math.sin(face) * side * 0.13
    this.prints.setMatrixAt(i, M.compose(P.set(px, 0.008 + (i % 20) * 0.0003, pz), Q.setFromEuler(E.set(0, face, 0)), S.set(0.1 * size, 1, 0.19 * size)))
    this.prints.instanceMatrix.needsUpdate = true
  }

  /** Someone wading. */
  splash(x: number, z: number, big = 1): void {
    for (let i = 0; i < 3 * big; i++) this.hard.add(0xe8f4f2, { x: x + (Math.random() - 0.5) * 0.6, y: 0.1, z: z + (Math.random() - 0.5) * 0.6, vx: (Math.random() - 0.5) * 2.2, vy: 1.2 + Math.random() * 1.8 * big, vz: (Math.random() - 0.5) * 2.2, s: 0.05 + Math.random() * 0.05, life: 0.5 })
    this.ring(x, z, 0xbfe0dc, 0.9 * big)
  }

  private ray1(ax: number, ay: number, az: number, bx: number, by: number, bz: number, thick: number, t: number, r: number, g: number, b: number): void {
    const dx = bx - ax, dy = by - ay, dz = bz - az, d = Math.hypot(dx, dy, dz) || 0.01, i = this.rayAt
    this.rayAt = (i + 1) % RAYS
    M.compose(P.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2), Q.setFromUnitVectors(AHEAD, S.set(dx / d, dy / d, dz / d)), S.set(thick, thick, d))
    this.ray[i] = { t, m: M.clone() }
    this.rays.setColorAt(i, C.setRGB(r, g, b))
    this.rays.instanceColor!.needsUpdate = true
    this.rays.visible = true
  }

  /** A bolt: slow enough to be seen, quiet enough to have no flash. `thin` makes a needle of it. */
  bolt(from: THREE.Vector3, tx: number, tz: number, thin = 1): void {
    const dx = tx - from.x, dz = tz - from.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d
    this.ray1(from.x, from.y, from.z, tx, 1, tz, 0.55 * thin, 0.1, 0.75, 0.95, 1.2)
    this.ray1(tx - ux * 0.75, 1.05, tz - uz * 0.75, tx + ux * 0.1, 0.98, tz + uz * 0.1, 1.3 * thin, 0.24, thin < 1 ? 1.3 : 0.5, thin < 1 ? 1.4 : 0.3, thin < 1 ? 1.5 : 0.16)
    this.soft.add(0xf2ead8, 0.2, { x: from.x, y: from.y, z: from.z, vx: ux * 0.6, vy: 0.2, vz: uz * 0.6, s: 0.12, grow: 0.5, life: 0.25 })
  }

  /**
   * Whoever Aria has sewn to the ground: three needles around their feet, and a pink thread from each one to the body, pulled tight.
   * `h`: where the thread is tied. `age`: how long the needles have been in. `left`: how long they will hold.
   */
  sew(held: { x: number; y: number; z: number; r: number; h: number; face: number; age: number; left: number }[]): void {
    let n = 0, m = 0
    const lay = (ax: number, ay: number, az: number, bx: number, by: number, bz: number, up: THREE.Vector3, thick: number, long: boolean) => {
      const dx = bx - ax, dy = by - ay, dz = bz - az, d = Math.hypot(dx, dy, dz) || 0.01
      Q.setFromUnitVectors(up, S.set(dx / d, dy / d, dz / d))
      return M.compose(P.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2), Q, long ? S.set(thick, thick, d) : S.set(thick, d, thick))
    }
    for (const q of held) {
      const drop = Math.max(0, 1 - q.age / 0.1) * 1.6, loose = q.left < 0.22 ? 0.07 : 0.018
      for (let i = 0; i < 3; i++) {
        const a = q.face + 0.5 + i * 2.094, sx = Math.sin(a), sz = Math.cos(a), shake = Math.sin(q.age * 95 + i * 2) * loose
        const gx = q.x + sx * q.r, gz = q.z + sz * q.r, ex = gx + sx * 0.3 + shake, ey = q.y + 0.78 + drop, ez = gz + sz * 0.3
        if (m >= STITCHES) break
        this.needles.setMatrixAt(m++, lay(gx, q.y + drop - 0.08, gz, ex, ey, ez, UP, 1, false))
        if (drop) continue
        this.threads.setMatrixAt(n, lay(ex, ey - 0.04, ez, q.x + sx * 0.1 + shake, q.y + q.h + shake, q.z + sz * 0.1, AHEAD, 1.7, true))
        this.threads.setColorAt(n++, C.setRGB(1.5, 0.09, 0.42))
      }
    }
    this.threads.count = n
    this.needles.count = m
    this.threads.visible = n > 0; this.needles.visible = m > 0
    if (!n && !m) return
    this.needles.instanceMatrix.needsUpdate = true
    this.threads.instanceMatrix.needsUpdate = true
    this.threads.instanceColor!.needsUpdate = true
  }
  /** The needles go in: earth jumps where each one lands. */
  nail(x: number, z: number, r: number): void {
    for (let i = 0; i < 9; i++) { const a = i * 0.7 + Math.random(); this.hard.add(place() === 'snow' ? 0xeef4fb : place() === 'shore' ? 0xd8bc8a : 0x8a6a48, { x: x + Math.sin(a) * r, y: 0.1, z: z + Math.cos(a) * r, vx: Math.sin(a) * 1.6, vy: 1.6 + Math.random() * 1.6, vz: Math.cos(a) * 1.6, s: 0.05 + Math.random() * 0.06, life: 0.4 }) }
    this.ring(x, z, 0xff5c98, r * 1.9)
  }
  /** The threads give: what is left of them, and the needles, go up in the air. */
  snap(x: number, z: number, r: number): void {
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + Math.random(); this.hot.add(0xf2f7ff, { x: x + Math.sin(a) * r, y: 0.5, z: z + Math.cos(a) * r, vx: Math.sin(a) * 2.6, vy: 3 + Math.random() * 1.5, vz: Math.cos(a) * 2.6, s: 0.06, life: 0.36 }, 1.5) }
    for (let i = 0; i < 6; i++) { const a = Math.random() * 6.28; this.hot.add(0xff4d8f, { x, y: 0.8, z, vx: Math.sin(a) * 2, vy: 0.8 + Math.random() * 1.6, vz: Math.cos(a) * 2, s: 0.045, life: 0.3 }, 1.4) }
  }

  /** Lightning: every leg breaks in a few places, and it is gone before you can look. */
  arc(from: THREE.Vector3, pts: [number, number][]): void {
    let ax = from.x, ay = from.y, az = from.z
    pts.slice(1).forEach(([bx, bz], leg) => {
      const n = Math.max(3, Math.round(Math.hypot(bx - ax, bz - az) / 0.6)), sx = ax, sy = ay, sz = az
      for (let k = 1; k <= n; k++) {
        const u = k / n, off = k === n ? 0 : 0.26, x = sx + (bx - sx) * u + (Math.random() - 0.5) * off * 2, y = sy + (1.15 - sy) * u + (Math.random() - 0.5) * off * 2, z = sz + (bz - sz) * u + (Math.random() - 0.5) * off * 2
        this.ray1(ax, ay, az, x, y, z, 2.1 - leg * 0.16, 0.1 + Math.random() * 0.06, 0.22, 0.95, 4.2)
        ax = x; ay = y; az = z
      }
      for (let i = 0; i < 5; i++) { const a = Math.random() * 6.28; this.hot.add(0xa8dcff, { x: bx, y: 1.1, z: bz, vx: Math.sin(a) * 3, vy: 1 + Math.random() * 2.4, vz: Math.cos(a) * 3, s: 0.055, life: 0.22 }, 2.4) }
    })
    this.light(from.x, from.y, from.z, 0x8fd0ff, 14, 0.1)
  }

  /** A jet, fed every frame while the trigger is down: white at the nozzle, orange on the way, dark red where it ends. */
  flame(from: THREE.Vector3, face: number, range: number, dt: number): void {
    const dive = Math.max(0, from.y - 2) * 3 // from the roof of the bus it points down
    this.fuel += dt * 95
    for (; this.fuel > 0; this.fuel--) {
      const a = face + (Math.random() - 0.5) * 0.42, k = Math.random(), v = range * (2 + k), back = Math.random() * dt * v, sx = Math.sin(a), sz = Math.cos(a)
      this.soft.add(k < 0.42 ? 0xffc63a : k < 0.8 ? 0xff7a14 : 0xe03c10, 0.86, { x: from.x + sx * back, y: from.y - 0.04, z: from.z + sz * back, vx: sx * v, vy: 0.1 + Math.random() * 0.8 - dive, vz: sz * v, s: 0.13, grow: 2.3 + Math.random() * 1.3, life: 0.3 + Math.random() * 0.16 })
      if (k < 0.34) this.hot.add(k < 0.12 ? 0xfff0b0 : 0xffa030, { x: from.x + sx * back, y: from.y, z: from.z + sz * back, vx: sx * v * 1.05, vy: Math.random() * 1.2 - dive, vz: sz * v * 1.05, s: 0.1, life: 0.16 + Math.random() * 0.14, g: 0, grow: 0.7 }, 2)
    }
    this.light(from.x + Math.sin(face) * 1.4, 1, from.z + Math.cos(face) * 1.4, 0xff9a40, 9, 0.12)
  }
  /** What a burning one leaves behind it. */
  burn(x: number, z: number, h: number): void {
    this.soft.add(Math.random() < 0.6 ? 0xffa030 : 0xe8551c, 0.6, { x: x + (Math.random() - 0.5) * 0.5, y: 0.5 + Math.random() * h, z: z + (Math.random() - 0.5) * 0.5, vx: 0.3, vy: 1.5 + Math.random(), vz: 0, s: 0.3, grow: -0.2, life: 0.35 })
  }

  lob(from: THREE.Vector3, tx: number, tz: number, dur: number): void {
    const mesh = new THREE.Mesh(NADE, NADEM)
    mesh.castShadow = true
    this.scene.add(mesh)
    this.lobs.push({ mesh, from: from.clone(), tx, tz, t: 0, dur })
    for (let i = 0; i < 5; i++) this.soft.add(0xe8e2d6, 0.45, { x: from.x, y: from.y, z: from.z, vx: (tx - from.x) * 0.25 + (Math.random() - 0.5), vy: 0.6 + Math.random() * 0.6, vz: (tz - from.z) * 0.25 + (Math.random() - 0.5), s: 0.22, grow: 1.1, life: 0.5 })
    this.light(from.x, from.y, from.z, 0xffd9a0, 8, 0.07)
  }

  /** Our own explosions: smaller, cleaner, and as wide as they really reach. */
  blast(x: number, z: number, r: number): void {
    const wet1 = place() === 'shore' && depth(x, z) > 0.3
    for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 5; this.hard.add(wet1 ? 0xe8f4f2 : place() === 'snow' ? 0xeef4fb : i % 2 ? 0x8a6a48 : 0x5c4a3a, { x, y: 0.3, z, vx: Math.sin(a) * v, vy: 3 + Math.random() * 5, vz: Math.cos(a) * v, s: 0.06 + Math.random() * 0.12, life: 0.7 + Math.random() * 0.5 }) }
    for (let i = 0; i < 16; i++) { const a = Math.random() * 6.28, v = r * (0.8 + Math.random() * 1.6); this.hot.add(i % 2 ? 0xff9a2a : 0xffd070, { x, y: 0.5, z, vx: Math.sin(a) * v, vy: 1 + Math.random() * 3, vz: Math.cos(a) * v, s: 0.14 + Math.random() * 0.2, life: 0.18 + Math.random() * 0.2, g: 1 }, 2.2) }
    for (let i = 0; i < 9; i++) { const a = Math.random() * 6.28, v = r * 0.5; this.soft.add(i % 2 ? 0xd8c4a8 : 0x9a8878, 0.5, { x, y: 0.5, z, vx: Math.sin(a) * v, vy: 0.8 + Math.random(), vz: Math.cos(a) * v, s: 0.6, grow: 1.2, life: 0.6 + Math.random() * 0.4 }) }
    if (!wet1) this.stain(x, z, r * 0.42, 0x4a4038)
    this.light(x, 1.3, z, 0xffa04a, 32, 0.22)
    this.ring(x, z, 0xffb050, r)
  }

  /** A lump of dust, smoke or powder: colour, thickness, size, how it grows, how long it lasts, how fast it climbs. */
  cloud(x: number, y: number, z: number, color: number, a: number, s: number, grow: number, life: number, up = 0.5, vx = 0, vz = 0): void {
    this.soft.add(color, a, { x, y, z, vx: vx + (Math.random() - 0.5) * 1.2, vy: up * (0.6 + Math.random() * 0.8), vz: vz + (Math.random() - 0.5) * 1.2, s: s * (0.7 + Math.random() * 0.6), grow, life: life * (0.7 + Math.random() * 0.6) })
  }
  /** Drops torn off the top of a wave. */
  spray(x: number, y: number, z: number, vx: number, vz: number): void {
    this.hard.add(0xf2faf8, { x, y, z, vx: vx * (0.6 + Math.random() * 0.9), vy: 1.5 + Math.random() * 3.5, vz: vz * (0.6 + Math.random() * 0.9), s: 0.06 + Math.random() * 0.12, life: 0.7 + Math.random() * 0.4 })
    if (Math.random() < 0.6) this.cloud(x, y, z, 0xeef8f6, 0.4, 0.6, 1.4, 0.6, 0.8, vx * 0.6, vz * 0.6)
  }

  /** Everything the truck was carrying. */
  crash(x: number, z: number, r: number): void {
    this.blast(x, z, r)
    for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, v = r * (0.5 + Math.random() * 1.5); this.hot.add(i % 3 ? 0xff8420 : 0xffd668, { x, y: 0.9, z, vx: Math.sin(a) * v, vy: 2 + Math.random() * 7, vz: Math.cos(a) * v, s: 0.3 + Math.random() * 0.6, life: 0.35 + Math.random() * 0.5, g: 5 }, 2.2) }
    for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * r * 0.9; this.soft.add(i % 3 ? 0xffa238 : 0xe4521a, 0.8, { x, y: 0.8, z, vx: Math.sin(a) * v, vy: 1.4 + Math.random() * 3, vz: Math.cos(a) * v, s: 1.2, grow: 2.2, life: 0.4 + Math.random() * 0.5 }) }
    for (let i = 0; i < 22; i++) { const a = Math.random() * 6.28, v = 0.6 + Math.random() * 3; this.soft.add(0x55494a, 0.6, { x, y: 1.4 + Math.random(), z, vx: Math.sin(a) * v, vy: 1.8 + Math.random() * 2, vz: Math.cos(a) * v, s: 1.4, grow: 1.7, life: 1.4 + Math.random() * 1.2 }) }
    for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, v = 3 + Math.random() * 8; this.hard.add(i % 3 ? 0xb8402c : 0xd9c69c, { x, y: 1, z, vx: Math.sin(a) * v, vy: 4 + Math.random() * 7, vz: Math.cos(a) * v, s: 0.12 + Math.random() * 0.3, life: 1.3 + Math.random() }) }
    for (let i = 0; i < 5; i++) this.stain(x + (Math.random() - 0.5) * 3, z + (Math.random() - 0.5) * 3, 1.4 + Math.random(), 0x3a3230)
    this.light(x, 2.4, z, 0xff8a3a, 110, 0.6)
    this.ring(x, z, 0xffa040, r)
  }

  /** A little of it, for whoever gets caught. */
  crumb(x: number, z: number): void { for (let i = 0; i < 6; i++) this.cloud(x, 0.6, z, 0xf4f8ff, 0.6, 0.6, 1.5, 0.7) }

  /** A great ball of snow comes apart. */
  crumble(x: number, z: number): void {
    for (let i = 0; i < 90; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 7; this.hard.add(i % 5 ? 0xf2f6fc : 0xb8cbe4, { x: x + Math.sin(a), y: 0.6 + Math.random() * 2.6, z: z + Math.cos(a), vx: Math.sin(a) * v, vy: 1 + Math.random() * 6, vz: Math.cos(a) * v, s: 0.12 + Math.random() * 0.34, life: 1.1 + Math.random() }) }
    for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 3; this.soft.add(0xf4f8ff, 0.6, { x, y: 0.8 + Math.random() * 1.8, z, vx: Math.sin(a) * v, vy: 0.5 + Math.random(), vz: Math.cos(a) * v, s: 1, grow: 1.3, life: 1 + Math.random() * 0.8 }) }
    this.ring(x, z, 0xe8f2ff, 4)
  }

  /** The air a fist moves. */
  punch(x: number, z: number, face: number, hit: boolean): void {
    const px = x + Math.sin(face) * 1.1, pz = z + Math.cos(face) * 1.1
    if (hit) { for (let i = 0; i < 8; i++) { const a = face + (Math.random() - 0.5) * 2; this.hot.add(0xfff0c8, { x: px, y: 1.25, z: pz, vx: Math.sin(a) * 5, vy: 1 + Math.random() * 2, vz: Math.cos(a) * 5, s: 0.07, life: 0.16, g: 0 }, 2.4) } this.hot.add(0xffffff, { x: px, y: 1.25, z: pz, s: 0.34, life: 0.06, g: 0 }, 2.6) }
    this.soft.add(0xf6efe2, 0.4, { x: px, y: 1.2, z: pz, vx: Math.sin(face) * 2.4, vy: 0.2, vz: Math.cos(face) * 2.4, s: 0.3, grow: 1.6, life: 0.24 })
  }

  stain(x: number, z: number, s: number, color = 0x7d2320): void {
    if (place() === 'shore' && depth(x, z) > 0.2) return // the sea takes it
    const i = this.stainAt
    this.stainAt = (i + 1) % 420
    M.compose(P.set(x, 0.012 + (i % 40) * 0.0004, z), Q.setFromEuler(E.set(0, Math.random() * 6.28, 0)), S.set(s * (1.3 + Math.random() * 0.8), 1, s * 1.7))
    this.stains.setMatrixAt(i, M)
    this.stains.setColorAt(i, C.set(color))
    this.stains.instanceMatrix.needsUpdate = true
    if (this.stains.instanceColor) this.stains.instanceColor.needsUpdate = true
  }

  light(x: number, y: number, z: number, color: number, power: number, t: number): void {
    const i = this.flashAt
    this.flashAt = (i + 1) % 3
    this.flash[i] = { t, max: t, power }
    this.lights[i]!.position.set(x, y + 0.7, z)
    this.lights[i]!.color.set(color)
  }

  /** From the mouth of the gun to wherever it ended. */
  shot(from: THREE.Vector3, tx: number, tz: number, big: number): void {
    const mx = from.x, mz = from.z, y = from.y, dx = tx - mx, dz = tz - mz, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, len = Math.max(0.3, d - 0.2)
    this.ray1(mx, y, mz, mx + ux * len, y > 2.4 ? 1.1 : y, mz + uz * len, big, 0.055, 3.4, 2.3, 1)
    for (let k = 0; k < 3; k++) this.hot.add(0xffc25a, { x: mx, y, z: mz, vx: ux * (3 + Math.random() * 5) + (Math.random() - 0.5) * 3, vy: (Math.random() - 0.3) * 2, vz: uz * (3 + Math.random() * 5) + (Math.random() - 0.5) * 3, s: 0.13 * big, life: 0.07, g: 0 }, 2.6)
    this.hot.add(0xffe2a0, { x: mx, y, z: mz, s: 0.3 * big, life: 0.05, g: 0 }, 3)
    this.hard.add(0xb98a3a, { x: mx - ux * 0.35, y, z: mz - uz * 0.35, vx: -uz * 1.8 + (Math.random() - 0.5), vy: 2.4 + Math.random(), vz: ux * 1.8 + (Math.random() - 0.5), s: 0.055, life: 1.6 })
    this.soft.add(0xf2ead8, 0.3, { x: mx, y, z: mz, vx: ux * 1.2, vy: 0.5, vz: uz * 1.2, s: 0.16 * big, grow: 0.9, life: 0.4 })
    this.light(mx, y, mz, 0xffd9a0, 7 * big, 0.07)
  }

  blood(x: number, z: number, dx: number, dz: number, n: number, y = 1.1): void {
    for (let i = 0; i < n; i++) this.hard.add(i % 4 ? 0xa8283a : 0xd8474a, { x, y: y + Math.random() * 0.4, z, vx: dx * (1.5 + Math.random() * 4) + (Math.random() - 0.5) * 2.4, vy: 1 + Math.random() * 2.6, vz: dz * (1.5 + Math.random() * 4) + (Math.random() - 0.5) * 2.4, s: 0.05 + Math.random() * 0.08, life: 0.7 + Math.random() * 0.5 })
    this.stain(x + dx * (0.5 + Math.random()), z + dz * (0.5 + Math.random()), 0.14 + Math.random() * 0.2)
  }

  boom(x: number, z: number): void {
    for (let i = 0; i < 46; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 7; this.hard.add(i % 3 ? 0x6b2a12 : 0x9a7a3a, { x, y: 0.8, z, vx: Math.sin(a) * v, vy: 2 + Math.random() * 6, vz: Math.cos(a) * v, s: 0.08 + Math.random() * 0.2, life: 1 + Math.random() }) }
    for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 5; this.hot.add(i % 2 ? 0xff8a2a : 0xffc860, { x, y: 0.7, z, vx: Math.sin(a) * v, vy: 1 + Math.random() * 3, vz: Math.cos(a) * v, s: 0.16 + Math.random() * 0.24, life: 0.25 + Math.random() * 0.3, g: 1 }, 2) }
    for (let i = 0; i < 6; i++) this.stain(x + (Math.random() - 0.5) * 3, z + (Math.random() - 0.5) * 3, 0.6 + Math.random() * 0.9, i % 2 ? 0x5a4a20 : 0x6d211e)
    for (let i = 0; i < 16; i++) { const a = Math.random() * 6.28, v = 0.6 + Math.random() * 2; this.soft.add(i % 2 ? 0x8a5a34 : 0x5c4a40, 0.5, { x, y: 0.7 + Math.random() * 0.6, z, vx: Math.sin(a) * v, vy: 0.7 + Math.random(), vz: Math.cos(a) * v, s: 0.7, grow: 1.1, life: 0.9 + Math.random() * 0.7 }) }
    this.light(x, 1.6, z, 0xff8a3a, 45, 0.35)
    this.ring(x, z, 0xffa040, 3)
  }

  ring(x: number, z: number, color: number, size: number): void {
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.6), transparent: true, depthWrite: false }))
    mesh.position.set(x, 0.05, z)
    mesh.userData['size'] = size
    this.scene.add(mesh)
    this.rings.push({ mesh, t: 0 })
  }

  dust(x: number, z: number): void {
    this.soft.add(place() === 'snow' ? 0xf6f9ff : place() === 'shore' ? 0xe6d2ac : 0xd9c29a, place() === 'snow' ? 0.42 : 0.28, { x, y: 0.12, z, vx: (Math.random() - 0.5) * 0.7 + 0.4, vy: 0.35, vz: (Math.random() - 0.5) * 0.7, s: 0.25, grow: 0.7, life: 0.7 })
  }

  /** Blue smoke over someone waiting to be found; a wink of light when a bar of power is picked up. */
  flare(x: number, z: number, a = 0x2f9bff, b = 0x8fd0ff): void {
    this.soft.add(Math.random() < 0.5 ? a : b, 0.34, { x: x + 0.45, y: 0.2, z: z + 0.3, vx: 0.35 + Math.random() * 0.35, vy: 1.1 + Math.random() * 0.7, vz: (Math.random() - 0.5) * 0.35, s: 0.24, grow: 0.42, life: 1.9 })
    if (Math.random() < 0.6) this.hot.add(a === 0x2f9bff ? 0xbfe6ff : 0xffd9a0, { x: x + 0.45, y: 0.12, z: z + 0.3, vx: (Math.random() - 0.5) * 2, vy: 1 + Math.random() * 2, vz: (Math.random() - 0.5) * 2, s: 0.06, life: 0.25 }, 2.4)
  }

  spark(x: number, y: number, z: number, color: number, n: number): void {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; this.hot.add(color, { x, y, z, vx: Math.sin(a) * 1.8, vy: 1 + Math.random() * 2.4, vz: Math.cos(a) * 1.8, s: 0.06, life: 0.4 }, 1.7) }
  }

  step(dt: number): void {
    this.lobs = this.lobs.filter(l => {
      l.t += dt
      const k = Math.min(1, l.t / l.dur), y = l.from.y * (1 - k) + 0.15 * k + Math.sin(k * Math.PI) * (0.9 + l.dur * 1.9)
      l.mesh.position.set(l.from.x + (l.tx - l.from.x) * k, y, l.from.z + (l.tz - l.from.z) * k)
      l.mesh.rotation.set(l.t * 14, 0, l.t * 9)
      if (Math.random() < dt * 60) this.soft.add(0xe8e2d6, 0.32, { x: l.mesh.position.x, y, z: l.mesh.position.z, vx: 0, vy: 0.2, vz: 0, s: 0.13, grow: 0.5, life: 0.35 })
      if (k < 1) return true
      l.mesh.removeFromParent()
      return false
    })
    this.hard.step(dt)
    this.soft.step(dt)
    this.hot.step(dt)
    if (this.rays.visible) {
      let live = false
      this.ray.forEach((r, i) => { if (r.t > 0) { r.t -= dt; this.rays.setMatrixAt(i, r.t > 0 ? r.m : HIDE); live ||= r.t > 0 } })
      this.rays.instanceMatrix.needsUpdate = true
      this.rays.visible = live
    }
    this.flash.forEach((f, i) => { f.t = Math.max(0, f.t - dt); this.lights[i]!.intensity = f.power * f.t / f.max })
    this.rings = this.rings.filter(r => {
      r.t += dt * 2.6
      const k = 1 - (1 - Math.min(1, r.t)) ** 3
      r.mesh.scale.setScalar(k * (r.mesh.userData['size'] as number) + 0.01)
      ;(r.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - r.t
      if (r.t < 1) return true
      r.mesh.removeFromParent(); r.mesh.geometry.dispose(); (r.mesh.material as THREE.Material).dispose()
      return false
    })
  }
}
