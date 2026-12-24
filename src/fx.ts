// Blood, brass, smoke, tracers, and the stains that stay for the rest of the run.
import * as THREE from 'three'
import { stainMaterial } from './look'

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color()
const HIDE = new THREE.Matrix4().makeScale(0, 0, 0)

interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; life: number; max: number; g: number; spin: number; grow: number }

/** One pool of small drops. `lit` ones take the light of the scene, the others burn on their own. */
class Bits {
  mesh: THREE.InstancedMesh
  private list: (Bit | null)[]
  private at = 0
  constructor(scene: THREE.Scene, private n: number, lit: boolean) {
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
    this.mesh.setColorAt(i, C.set(color).multiplyScalar(power))
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true
  }
  step(dt: number): void {
    for (let i = 0; i < this.n; i++) {
      const b = this.list[i]
      if (!b) continue
      b.life -= dt
      if (b.life <= 0) { this.list[i] = null; this.mesh.setMatrixAt(i, HIDE); continue }
      b.vy -= b.g * dt
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt
      if (b.y < b.s * 0.5 && b.g > 0) { b.y = b.s * 0.5; b.vy *= -0.3; b.vx *= 0.5; b.vz *= 0.5; b.spin *= 0.4 }
      b.s += b.grow * dt
      const k = Math.min(1, b.life / b.max * 2.4) * b.s
      M.compose(P.set(b.x, b.y, b.z), Q.setFromEuler(E.set(b.spin * b.life, b.spin, 0)), S.set(k, k, k))
      this.mesh.setMatrixAt(i, M)
    }
    this.mesh.instanceMatrix.needsUpdate = true
  }
  clear(): void { this.list.fill(null); for (let i = 0; i < this.n; i++) this.mesh.setMatrixAt(i, HIDE); this.mesh.instanceMatrix.needsUpdate = true }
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
  private flash: { t: number; max: number; power: number }[] = [{ t: 0, max: 1, power: 0 }, { t: 0, max: 1, power: 0 }, { t: 0, max: 1, power: 0 }]
  private flashAt = 0
  private rings: { mesh: THREE.Mesh; t: number }[] = []

  constructor(private scene: THREE.Scene, private lights: THREE.PointLight[]) {
    this.hard = new Bits(scene, 420, true)
    this.hot = new Bits(scene, 260, false)
    this.soft = new Puffs(scene, 260)
    this.stains = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), stainMaterial(), 420)
    this.stains.frustumCulled = false
    this.stains.receiveShadow = true
    this.stains.renderOrder = 1
    this.rays = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.035, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 2.3, 1) }), 48)
    this.rays.frustumCulled = false
    for (let i = 0; i < 48; i++) { this.rays.setMatrixAt(i, HIDE); this.ray.push({ t: 0, m: new THREE.Matrix4() }) }
    scene.add(this.stains, this.rays)
    this.clear()
  }

  clear(): void {
    for (let i = 0; i < 420; i++) { this.stains.setMatrixAt(i, HIDE); this.stains.setColorAt(i, C.set(0x7d2320)) }
    this.stains.instanceMatrix.needsUpdate = true
    this.hard.clear()
    this.soft.clear()
    this.hot.clear()
  }

  stain(x: number, z: number, s: number, color = 0x7d2320): void {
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
    M.compose(P.set(mx + ux * len / 2, y, mz + uz * len / 2), Q.setFromEuler(E.set(0, Math.atan2(ux, uz), 0)), S.set(big, big, len))
    const i = this.rayAt
    this.rayAt = (i + 1) % 48
    this.ray[i] = { t: 0.055, m: M.clone() }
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
this.soft.add(0xd9c29a, 0.28, { x, y: 0.12, z, vx: (Math.random() - 0.5) * 0.7 + 0.4, vy: 0.35, vz: (Math.random() - 0.5) * 0.7, s: 0.25, grow: 0.7, life: 0.7 })
  }

  /** Blue smoke over someone waiting to be found; a wink of light when a bar of power is picked up. */
  flare(x: number, z: number): void {
    this.soft.add(Math.random() < 0.5 ? 0x2f9bff : 0x8fd0ff, 0.34, { x: x + 0.45, y: 0.2, z: z + 0.3, vx: 0.35 + Math.random() * 0.35, vy: 1.1 + Math.random() * 0.7, vz: (Math.random() - 0.5) * 0.35, s: 0.24, grow: 0.42, life: 1.9 })
    if (Math.random() < 0.6) this.hot.add(0xbfe6ff, { x: x + 0.45, y: 0.12, z: z + 0.3, vx: (Math.random() - 0.5) * 2, vy: 1 + Math.random() * 2, vz: (Math.random() - 0.5) * 2, s: 0.06, life: 0.25 }, 2.4)
  }

  spark(x: number, y: number, z: number, color: number, n: number): void {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; this.hot.add(color, { x, y, z, vx: Math.sin(a) * 1.8, vy: 1 + Math.random() * 2.4, vz: Math.cos(a) * 1.8, s: 0.06, life: 0.4 }, 1.7) }
  }

  step(dt: number): void {
    this.hard.step(dt)
    this.soft.step(dt)
    this.hot.step(dt)
    this.ray.forEach((r, i) => { if (r.t > 0) { r.t -= dt; this.rays.setMatrixAt(i, r.t > 0 ? r.m : HIDE) } })
    this.rays.instanceMatrix.needsUpdate = true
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
