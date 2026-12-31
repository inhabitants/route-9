// Everybody with the same body is drawn in one go. What each of them is doing goes to the graphics card in one picture, a row for each.
import * as THREE from 'three'
import { type BodyLook, folkMaterial, folkShadow } from './look'
import { copy, type ModelName } from './models'

/** What a row holds, four numbers at a time: thirteen bones, the ground it stands on, and how it looks. */
const BONES = 13, STAND = BONES * 3, LOOK = STAND + 3, WIDE = LOOK + 3
/** More than have ever been in one picture: the team, whoever comes for them, and the fallen. */
const MOST = 96

/** The first three lines of a matrix. The fourth is always the same. */
function lines(m: THREE.Matrix4, to: Float32Array, at: number): void {
  const e = m.elements
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) to[at + r * 4 + c] = e[c * 4 + r]!
}

/** Somebody with bones. Their row changes only when they move. */
export class Soul {
  readonly row = new Float32Array(WIDE * 4)
  constructor(readonly name: ModelName, readonly root: THREE.Object3D, private look: BodyLook) { souls.add(this) }
  bone(i: number, m: THREE.Matrix4): void { lines(m, this.row, i * 12) }
  /** Where it is and what it looks like, just before it is drawn. */
  stand(): void {
    const l = this.look, r = this.row, a = LOOK * 4
    lines(this.root.matrixWorld, r, STAND * 4)
    r[a] = l.flash.value; r[a + 1] = l.dead.value; r[a + 2] = l.rot.value; r[a + 3] = l.glow.value
    l.tint.value.toArray(r, a + 4); l.sway.value.toArray(r, a + 8)
  }
  leave(): void { souls.delete(this) }
}
const souls = new Set<Soul>()

interface Rank { mesh: THREE.Mesh; geo: THREE.InstancedBufferGeometry; who: THREE.InstancedBufferAttribute; here: Soul[] }
/** Draws everybody who stands in one scene. */
export class Ranks {
  private ranks = new Map<ModelName, Rank>()
  private data = new Float32Array(WIDE * MOST * 4)
  private picture = new THREE.DataTexture(this.data, WIDE, MOST, THREE.RGBAFormat, THREE.FloatType)
  private uniforms = { tFolk: { value: this.picture } }
  private shadow = folkShadow(this.uniforms)

  constructor(private scene: THREE.Scene) { scene.onBeforeRender = () => this.gather() }

  private rank(name: ModelName): Rank {
    let r = this.ranks.get(name)
    if (r) return r
    const geo = copy(name, undefined, new THREE.InstancedBufferGeometry()), who = new THREE.InstancedBufferAttribute(new Float32Array(MOST), 1)
    geo.setAttribute('who', who)
    const mesh = new THREE.Mesh(geo, folkMaterial(name, this.uniforms))
    mesh.castShadow = mesh.receiveShadow = true
    mesh.customDepthMaterial = this.shadow
    mesh.frustumCulled = mesh.matrixAutoUpdate = false
    this.scene.add(mesh)
    this.ranks.set(name, r = { mesh, geo, who, here: [] })
    return r
  }

  /** Who is in the picture right now. */
  gather(): void {
    for (const s of souls) if (s.root.parent === this.scene) { const r = this.rank(s.name); if (s.root.visible) r.here.push(s) }
    let n = 0
    for (const r of this.ranks.values()) {
      let k = 0
      for (const s of r.here) {
        if (n === MOST) break
        s.stand()
        this.data.set(s.row, n * WIDE * 4)
        if (r.who.array[k] !== n) { r.who.array[k] = n; r.who.needsUpdate = true }
        k++; n++
      }
      r.here.length = 0
      r.geo.instanceCount = k
      r.mesh.visible = k > 0
    }
    if (n) this.picture.needsUpdate = true
  }
  dispose(): void { this.picture.dispose(); this.shadow.dispose(); for (const r of this.ranks.values()) { (r.mesh.material as THREE.Material).dispose(); r.mesh.removeFromParent() } }
}
