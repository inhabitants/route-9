// Somebody was here before, with a finger, a spray can or a stencil. Nobody in the game ever points at it.
import * as THREE from 'three'
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js'
import { patch } from './look'
import { type Chunk, isRoadRow } from './map'
import { model, type ModelName, whenFull } from './models'
import type { Place } from './places'

type Ink = 'paint' | 'sand' | 'snow' | 'spray' | 'white' | 'navy' | 'plate'
/** One finger, no lifting: S i n t, and then the rest, lighter. */
const HAND: [string, string] = [
  'M62 30C50 8 8 10 12 36C16 60 66 52 62 84C58 112 10 108 8 84 M90 50L88 104 M92 24L92 25 M114 50L112 104 M113 68C126 44 152 46 150 70L148 104 M182 22L178 92C178 106 190 106 198 98 M164 50L202 48',
  'M222 102L222 103 M272 30C262 12 246 20 246 40L242 106 M230 58L266 56 M284 54L300 92 M322 52L296 122C292 132 282 134 276 128 M344 52L342 104 M346 28L346 29',
]
function draw(ink: Ink): THREE.CanvasTexture {
  const c = document.createElement('canvas'), g = c.getContext('2d')!
  c.width = 512; c.height = 192
  const hand = (color: string, dx: number, dy: number, w: number, thin = 0.62, faint = 0.75) => {
    g.save(); g.translate(20 + dx, 4 + dy); g.scale(1.3, 1.3); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = color
    g.lineWidth = w; g.stroke(new Path2D(HAND[0])); g.globalAlpha = faint; g.lineWidth = w * thin; g.stroke(new Path2D(HAND[1])); g.restore()
  }
  const type = (color: string, px: number, faint = 0.62, y = 100) => {
    g.fillStyle = color; g.textBaseline = 'middle'
    g.font = `800 ${px}px 'Barlow Condensed',sans-serif`; const a = g.measureText('Sint').width
    g.font = `600 ${px}px 'Barlow Condensed',sans-serif`; const x = (512 - a - g.measureText('.fyi').width) / 2
    g.globalAlpha = faint; g.fillText('.fyi', x + a, y); g.globalAlpha = 1
    g.font = `800 ${px}px 'Barlow Condensed',sans-serif`; g.fillText('Sint', x, y)
  }
  if (ink === 'sand') { hand('#fff3da', 2, 4, 15); hand('#7c5734', 0, 0, 13) }
  else if (ink === 'snow') { hand('#ffffff', 2, 4, 17); hand('#7f9cc9', 0, 0, 14) }
  else if (ink === 'spray') { g.shadowColor = '#2f86ea'; g.shadowBlur = 10; hand('#1f74dc', 0, 0, 14, 0.62, 0.8) }
  else if (ink === 'plate') { g.fillStyle = '#f3efe0'; g.beginPath(); g.roundRect(6, 6, 500, 180, 26); g.fill(); g.strokeStyle = '#1c2a3a'; g.lineWidth = 9; g.stroke(); type('#1c2a3a', 172, 0.6, 104) }
  else type(ink === 'navy' ? '#1c3f6e' : '#f4f1e6', 190)
  if (ink === 'paint' || ink === 'white') {
    // Years of tyres and weather.
    g.globalCompositeOperation = 'destination-out'
    let s = 7
    const r = () => (s = s * 16807 % 2147483647) / 2147483647
    for (let i = 0; i < (ink === 'paint' ? 900 : 260); i++) { g.globalAlpha = 0.25 + r() * 0.6; g.beginPath(); g.ellipse(r() * 512, r() * 192, 1 + r() * 7, 1 + r() * 3, r() * 3, 0, 7); g.fill() }
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}
const drawn = new Map<Ink, THREE.MeshLambertMaterial>()
function inkOf(ink: Ink): THREE.MeshLambertMaterial {
  let m = drawn.get(ink)
  if (!m) {
    m = patch(new THREE.MeshLambertMaterial({ map: draw(ink), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, opacity: ink === 'paint' ? 0.7 : ink === 'sand' || ink === 'snow' ? 0.8 : 0.92 }), { key: 'mark' })
    drawn.set(ink, m)
  }
  return m
}

/** Where on each model: `from` is the side it is seen from, `at` how far along it and how high, `wide` in metres. */
interface Spot { ink: Ink; from: 'z' | '-z' | 'x' | '-x' | 'top'; at: [number, number]; wide: number; tilt?: number }
const SPOTS: Partial<Record<ModelName, Spot[]>> = {
  sedan: [{ ink: 'plate', from: 'x', at: [0, 0.62], wide: 0.62 }, { ink: 'plate', from: '-x', at: [0, 0.62], wide: 0.62 }],
  pickup: [{ ink: 'plate', from: 'x', at: [0, 0.66], wide: 0.62 }, { ink: 'plate', from: '-x', at: [0, 0.66], wide: 0.62 }],
  boat: [{ ink: 'white', from: 'z', at: [1.1, 0.75], wide: 1.3 }, { ink: 'white', from: '-z', at: [1.1, 0.75], wide: 1.3 }],
  boards: [{ ink: 'navy', from: 'z', at: [0, 1.2], wide: 0.5, tilt: 1.4 }],
  ruin: [{ ink: 'spray', from: 'z', at: [0.35, 1.05], wide: 2.3, tilt: 0.05 }],
  cabin: [{ ink: 'white', from: 'z', at: [0.8, 0.8], wide: 1, tilt: -0.04 }],
  tanker: [{ ink: 'navy', from: 'x', at: [0, 1.9], wide: 2.4 }, { ink: 'navy', from: '-x', at: [0, 1.9], wide: 2.4 }],
  crate: [{ ink: 'white', from: 'z', at: [0, 0.5], wide: 0.8 }, { ink: 'white', from: 'x', at: [0, 0.5], wide: 0.8 }],
}
const cut = new Map<ModelName, { ink: Ink; geo: THREE.BufferGeometry }[]>()
/** Projected onto the model itself, so it bends with the hull and breaks on the planks. When the full hull comes, once more. */
export function marksOn(name: ModelName): { ink: Ink; geo: THREE.BufferGeometry }[] {
  const was = cut.get(name)
  if (was) return was
  const out = project(name)
  cut.set(name, out)
  whenFull(name, () => project(name).forEach((d, i) => { const g = out[i]?.geo; if (g) { g.dispose(); g.copy(d.geo) } }))
  return out
}
function project(name: ModelName): { ink: Ink; geo: THREE.BufferGeometry }[] {
  const m = model(name), mesh = new THREE.Mesh(m.geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), out: { ink: Ink; geo: THREE.BufferGeometry }[] = []
  mesh.updateMatrixWorld()
  for (const s of SPOTS[name] ?? []) {
    const turn = s.from === 'z' ? 0 : s.from === '-z' ? Math.PI : s.from === 'x' ? Math.PI / 2 : -Math.PI / 2
    const face = new THREE.Vector3(Math.sin(turn), 0, Math.cos(turn)), along = new THREE.Vector3(Math.cos(turn), 0, -Math.sin(turn))
    const start = along.clone().multiplyScalar(s.at[0]).setY(s.at[1]).addScaledVector(face, 9), hit = new THREE.Raycaster(start, face.clone().negate(), 0, 18).intersectObject(mesh)[0]
    if (!hit) { out.push({ ink: s.ink, geo: new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([], 3)) }); continue }
    const high = s.wide * 192 / 512
    out.push({ ink: s.ink, geo: new DecalGeometry(mesh, hit.point, new THREE.Euler(0, turn, s.tilt ?? 0, 'YXZ'), new THREE.Vector3(s.wide, high, 0.5)) })
  }
  return out
}
/** The same marks, on something there is only one of. */
export function sign(name: ModelName, on: THREE.Object3D): void { for (const m of marksOn(name)) { const d = new THREE.Mesh(m.geo, inkOf(m.ink)); d.receiveShadow = true; d.renderOrder = 2; d.frustumCulled = false; on.add(d) } }

const MAX = 8
/** Everything written out there right now: a few on things, one now and then on the ground. */
export class Marks {
  readonly group = new THREE.Group()
  private sets = new Map<string, THREE.InstancedMesh>()
  private flat = new THREE.PlaneGeometry(1, 192 / 512).rotateX(-Math.PI / 2)

  private put(key: string, geo: THREE.BufferGeometry, ink: Ink, m: THREE.Matrix4): void {
    let s = this.sets.get(key)
    if (!s) {
      s = new THREE.InstancedMesh(geo, inkOf(ink), MAX)
      s.count = 0; s.frustumCulled = false; s.receiveShadow = true; s.renderOrder = 2
      this.sets.set(key, s)
      this.group.add(s)
    }
    if (s.count < MAX) s.setMatrixAt(s.count++, m)
  }
  begin(): void { for (const s of this.sets.values()) s.count = 0 }
  /** On a thing that stands at `m`. */
  thing(name: ModelName, m: THREE.Matrix4): void { marksOn(name).forEach((d, i) => this.put(name + i, d.geo, d.ink, m)) }
  /** On the ground: worn paint on the far lane, a finger in the sand, boots in the snow. */
  ground(c: Chunk, place: Place): void {
    if (!isRoadRow(c.cz) || ((c.cx % 4) + 4) % 4 !== 1) return
    const ink: Ink = place === 'meadow' ? 'paint' : place === 'shore' ? 'sand' : 'snow', wide = place === 'meadow' ? 3.4 : 3
    this.put(ink, this.flat, ink, new THREE.Matrix4().makeRotationY(place === 'meadow' ? 0 : 0.22).scale(new THREE.Vector3(wide, 1, wide)).setPosition(c.cx * 16 + 0.6, 0.035, c.cz * 16 - (place === 'meadow' ? 2.3 : 8.3)))
  }
  end(): void { for (const s of this.sets.values()) { s.visible = s.count > 0; s.instanceMatrix.needsUpdate = true } }
}
export const MARKED = new Set(Object.keys(SPOTS) as ModelName[])
