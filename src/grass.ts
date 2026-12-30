// Grass and flowers around the camera. The map of where they grow lives in look.ts, next to the ground's.
import * as THREE from 'three'
import { BROAD, grassMaterial, SPAN } from './look'
import { rng } from './map'

function tuft(): THREE.BufferGeometry {
  const p: number[] = [], ix: number[] = [], r = rng(5)
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.283 + r(), d = 0.05 + r() * 0.12, h = 0.2 + r() * 0.16, x = Math.sin(a) * d, z = Math.cos(a) * d, w = 0.019 + r() * 0.012, b = a + 1.2 + r(), ux = Math.cos(b) * w, uz = Math.sin(b) * w, out = 0.05 + r() * 0.09
    const at = (k: number, s: number): [number, number, number] => [x + Math.sin(a) * out * k * k + ux * s * (1 - k * 0.9), h * k, z + Math.cos(a) * out * k * k + uz * s * (1 - k * 0.9)]
    p.push(...at(0, -1), ...at(0, 1), ...at(0.55, 1), ...at(0.55, -1), ...at(1, 0))
    ix.push(...[0, 1, 2, 0, 2, 3, 3, 2, 4].map(q => q + i * 5))
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)).setIndex(ix)
}
function flower(): THREE.BufferGeometry {
  const p: number[] = []
  for (const [x, z, h] of [[0, 0, 0.4], [0.16, 0.07, 0.33], [-0.1, 0.13, 0.36]] as const) {
    p.push(x - 0.012, 0, z, x + 0.012, 0, z, x, h, z)
    // Five petals, tipped a little towards the sun.
    for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283, b = a + 0.95, m = a + 0.475, R = 0.062; p.push(x, h, z, x + Math.sin(a) * R, h + 0.012 + Math.cos(a) * 0.012, z + Math.cos(a) * R, x + Math.sin(m) * R * 1.45, h + 0.02, z + Math.cos(m) * R * 1.45, x, h, z, x + Math.sin(m) * R * 1.45, h + 0.02, z + Math.cos(m) * R * 1.45, x + Math.sin(b) * R, h + 0.012, z + Math.cos(b) * R) }
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3))
}

export class Grass {
  readonly group = new THREE.Group()
  private sets: { mesh: THREE.Mesh; geo: THREE.InstancedBufferGeometry; all: Float32Array; spot: THREE.InstancedBufferAttribute }[] = []
  private share = 1
  constructor(many = 15000, blooms = 1500) {
    for (const [base, n, bloom] of [[tuft(), many, false], [flower(), blooms, true]] as const) {
      const g = new THREE.InstancedBufferGeometry(), r = rng(bloom ? 8 : 3), spot = new Float32Array(n * 4), side = Math.ceil(Math.sqrt(n))
      g.setAttribute('position', base.getAttribute('position'))
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(base.getAttribute('position').count * 3).map((_, i) => i % 3 === 1 ? 1 : 0), 3))
      g.setIndex(base.getIndex())
      const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => Math.imul(a, 2654435761) % 1009 - Math.imul(b, 2654435761) % 1009) // so that fewer means thinner, not a hole
      order.forEach((c, i) => spot.set([(c % side + r()) / side * SPAN, (Math.floor(c / side) + r()) / side * SPAN, r(), r()], i * 4))
      const near = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage)
      g.setAttribute('spot', near)
      g.instanceCount = 0
      const mesh = new THREE.Mesh(g, grassMaterial(bloom))
      mesh.frustumCulled = false
      mesh.receiveShadow = true
      mesh.renderOrder = 6 // after the blue shapes of people behind walls, or every blade would count as a wall
      this.sets.push({ mesh, geo: g, all: spot, spot: near })
      this.group.add(mesh)
    }
  }
  /** 0 to 1: a weak machine grows less of it, and each tuft opens wider to cover the same ground. */
  thin(k: number): void { this.share = k; BROAD.value = Math.min(1.7, 1 / Math.sqrt(Math.max(0.1, k))) }
  /** Only the tufts in the picture get drawn. It is a quarter of them. */
  sift(x: number, z: number, sees: (x: number, z: number) => boolean): void {
    for (const s of this.sets) {
      const to = s.spot.array, last = Math.floor(s.all.length / 4 * this.share) * 4, half = SPAN / 2
      let n = 0
      for (let i = 0; i < last; i += 4) {
        // Where the shader will put it.
        const a = s.all[i]! - x + half, b = s.all[i + 1]! - z + half
        if (!sees(x - half + a - Math.floor(a / SPAN) * SPAN, z - half + b - Math.floor(b / SPAN) * SPAN)) continue
        to[n] = s.all[i]!; to[n + 1] = s.all[i + 1]!; to[n + 2] = s.all[i + 2]!; to[n + 3] = s.all[i + 3]!
        n += 4
      }
      s.geo.instanceCount = n / 4
      s.mesh.visible = n > 0
      if (!n) continue
      s.spot.clearUpdateRanges()
      s.spot.addUpdateRange(0, n)
      s.spot.needsUpdate = true
    }
  }
  follow(x: number, z: number): void {
    for (const s of this.sets) { const u = (s.mesh.material as THREE.Material).userData['u'] as Record<string, THREE.IUniform> | undefined; if (u) (u['uEye']!.value as THREE.Vector2).set(x, z) }
  }
}
