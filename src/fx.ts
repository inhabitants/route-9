// Blood, brass, smoke, tracers, and the stains that stay for the rest of the run.
import * as THREE from 'three'
import { ART } from './art'
import { rng } from './map'

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color()
const HIDE = new THREE.Matrix4().makeScale(0, 0, 0)

interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; life: number; max: number; g: number; spin: number; grow: number }

/** One pool of small drops. `lit` ones take the light of the scene, the others burn on their own. */
class Bits {
  mesh: THREE.InstancedMesh
  private list: (Bit | null)[]
  private at = 0
  constructor(scene: THREE.Scene, private n: number, lit: boolean) {
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.6, 1), lit ? new THREE.MeshLambertMaterial() : new THREE.MeshBasicMaterial(), n)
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

/** A splash: one round pool with arms thrown out of it. */
function splat(seed: number): THREE.BufferGeometry {
  const r = rng(seed), s = new THREE.Shape(), n = 72, arms = Array.from({ length: 7 }, () => [r() * 6.283, 0.25 + r() * 0.75, 5 + r() * 9] as const)
  for (let i = 0; i <= n; i++) {
    const a = i / n * 6.283
    let d = 0.52 + Math.sin(a * 3 + 1) * 0.06 + Math.sin(a * 5) * 0.05
    for (const [at, len, thin] of arms) d += len * 0.55 * Math.exp(-((Math.atan2(Math.sin(a - at), Math.cos(a - at)) * thin) ** 2) * 0.5)
    if (i) s.lineTo(Math.cos(a) * d, Math.sin(a) * d); else s.moveTo(Math.cos(a) * d, Math.sin(a) * d)
  }
  return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2)
}

export class Fx {
  private hard: Bits
  private hot: Bits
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
    const m = new THREE.MeshLambertMaterial({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false, transparent: true, opacity: 0.86,
      // Colour blends in, but the ground underneath still counts as ground.
      blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor })
    this.stains = new THREE.InstancedMesh(splat(7), m, 420)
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
    for (let i = 0; i < 420; i++) { this.stains.setMatrixAt(i, HIDE); this.stains.setColorAt(i, C.set(0x2a0504)) }
    this.stains.instanceMatrix.needsUpdate = true
    this.hard.clear()
    this.hot.clear()
  }

  stain(x: number, z: number, s: number, color = 0x2c0505): void {
    const i = this.stainAt
    this.stainAt = (i + 1) % 420
    M.compose(P.set(x, 0.012 + (i % 40) * 0.0004, z), Q.setFromEuler(E.set(0, Math.random() * 6.28, 0)), S.set(s * (0.7 + Math.random() * 0.6), 1, s))
    this.stains.setMatrixAt(i, M)
    this.stains.setColorAt(i, C.set(color))
    this.stains.instanceMatrix.needsUpdate = true
    if (this.stains.instanceColor) this.stains.instanceColor.needsUpdate = true
  }

  light(x: number, y: number, z: number, color: number, power: number, t: number): void {
    const i = this.flashAt
    this.flashAt = (i + 1) % 3
    this.flash[i] = { t, max: t, power: power * [0.34, 0.5, 0.45][ART.uStyle.value]! }
    this.lights[i]!.position.set(x, y + 0.7, z)
    this.lights[i]!.color.set(color)
  }

  shot(x: number, z: number, tx: number, tz: number, big: number): void {
    const dx = tx - x, dz = tz - z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, y = 1.32
    const mx = x + ux * 0.95, mz = z + uz * 0.95, len = Math.max(0.3, d - 1)
    M.compose(P.set(mx + ux * len / 2, y, mz + uz * len / 2), Q.setFromEuler(E.set(0, Math.atan2(ux, uz), 0)), S.set(big, big, len))
    const i = this.rayAt
    this.rayAt = (i + 1) % 48
    this.ray[i] = { t: 0.055, m: M.clone() }
    for (let k = 0; k < 3; k++) this.hot.add(0xffc25a, { x: mx, y, z: mz, vx: ux * (3 + Math.random() * 5) + (Math.random() - 0.5) * 3, vy: (Math.random() - 0.3) * 2, vz: uz * (3 + Math.random() * 5) + (Math.random() - 0.5) * 3, s: 0.13 * big, life: 0.07, g: 0 }, 2.6)
    this.hot.add(0xffe2a0, { x: mx, y, z: mz, s: 0.3 * big, life: 0.05, g: 0 }, 3)
    this.hard.add(0xb98a3a, { x: x + ux * 0.4, y: 1.25, z: z + uz * 0.4, vx: -uz * 1.8 + (Math.random() - 0.5), vy: 2.4 + Math.random(), vz: ux * 1.8 + (Math.random() - 0.5), s: 0.055, life: 1.6 })
    this.light(mx, 1.5, mz, 0xffb45e, 16 * big, 0.07)
  }

  blood(x: number, z: number, dx: number, dz: number, n: number, y = 1.1): void {
    for (let i = 0; i < n; i++) this.hard.add(i % 4 ? 0x5a0d08 : 0x8a1a10, { x, y: y + Math.random() * 0.4, z, vx: dx * (1.5 + Math.random() * 4) + (Math.random() - 0.5) * 2.4, vy: 1 + Math.random() * 2.6, vz: dz * (1.5 + Math.random() * 4) + (Math.random() - 0.5) * 2.4, s: 0.05 + Math.random() * 0.08, life: 0.7 + Math.random() * 0.5 })
    this.stain(x + dx * (0.5 + Math.random()), z + dz * (0.5 + Math.random()), 0.14 + Math.random() * 0.2)
  }

  boom(x: number, z: number): void {
    for (let i = 0; i < 46; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 7; this.hard.add(i % 3 ? 0x6b2a12 : 0x9a7a3a, { x, y: 0.8, z, vx: Math.sin(a) * v, vy: 2 + Math.random() * 6, vz: Math.cos(a) * v, s: 0.08 + Math.random() * 0.2, life: 1 + Math.random() }) }
    for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 5; this.hot.add(i % 2 ? 0xff8a2a : 0xffc860, { x, y: 0.7, z, vx: Math.sin(a) * v, vy: 1 + Math.random() * 3, vz: Math.cos(a) * v, s: 0.16 + Math.random() * 0.24, life: 0.25 + Math.random() * 0.3, g: 1 }, 2) }
    for (let i = 0; i < 6; i++) this.stain(x + (Math.random() - 0.5) * 3, z + (Math.random() - 0.5) * 3, 0.6 + Math.random() * 0.9, i % 2 ? 0x4a2a08 : 0x2c0505)
    this.light(x, 1.6, z, 0xff8a3a, 90, 0.35)
    this.ring(x, z, 0xffa040, 3)
  }

  ring(x: number, z: number, color: number, size: number): void {
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.6), transparent: true, depthWrite: false }))
    mesh.position.set(x, 0.05, z)
    mesh.userData['size'] = size
    this.scene.add(mesh)
    this.rings.push({ mesh, t: 0 })
  }

  dust(x: number, z: number, night: number): void {
    this.hard.add(night > 0.5 ? 0x6b6a72 : 0xa8835c, { x, y: 0.08, z, vx: (Math.random() - 0.5) * 0.7 + 0.5, vy: 0.5, vz: (Math.random() - 0.5) * 0.7, s: 0.07, grow: 0.12, life: 0.5, g: 0.3 })
  }

  /** Blue smoke over someone waiting to be found; a wink of light when a bar of power is picked up. */
  flare(x: number, z: number): void {
    this.hot.add(0x3aa6ff, { x: x + 0.45, y: 0.15, z: z + 0.3, vx: 0.35 + Math.random() * 0.3, vy: 1.3 + Math.random() * 0.9, vz: (Math.random() - 0.5) * 0.4, s: 0.1, grow: 0.13, life: 1.5, g: -0.2 }, 0.75)
    if (Math.random() < 0.6) this.hot.add(0xbfe6ff, { x: x + 0.45, y: 0.12, z: z + 0.3, vx: (Math.random() - 0.5) * 2, vy: 1 + Math.random() * 2, vz: (Math.random() - 0.5) * 2, s: 0.06, life: 0.25 }, 2.4)
  }

  spark(x: number, y: number, z: number, color: number, n: number): void {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; this.hot.add(color, { x, y, z, vx: Math.sin(a) * 1.8, vy: 1 + Math.random() * 2.4, vz: Math.cos(a) * 1.8, s: 0.06, life: 0.4 }, 1.7) }
  }

  step(dt: number): void {
    this.hard.step(dt)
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
