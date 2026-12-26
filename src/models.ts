// The cast and the scenery, unpacked once before the first frame. How they got this small: models/README.md.
import * as THREE from 'three'
import index from './pack/index.json'
import meshUrl from './pack/models.bin?url'
import texUrl from './pack/textures.bin?url'

type V3 = [number, number, number]
interface Head { n: number; t: number; lo: V3; hi: V3; p: number; q: number; u: number; i: number; b?: number; w?: number; j?: V3[] }
export interface Model { geo: THREE.BufferGeometry; map: THREE.Texture; lo: V3; hi: V3; joints: V3[] }

const heads = index.mesh as unknown as Record<string, Head>, pics = index.tex as unknown as Record<string, [number, number]>
export type ModelName = keyof typeof index.mesh
const models = new Map<string, Model>(), textures = new Map<string, THREE.Texture>()

export const model = (name: ModelName): Model => models.get(name)!
export const texture = (name: string): THREE.Texture => textures.get(name)!

function unpack(b: ArrayBuffer, h: Head): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(), raw = new Uint16Array(b, h.p, h.n * 3), pos = new Float32Array(h.n * 3)
  for (let i = 0; i < raw.length; i++) pos[i] = h.lo[i % 3]! + raw[i]! / 65535 * (h.hi[i % 3]! - h.lo[i % 3]!)
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  // Three bytes per normal upset some drivers, four do not.
  const n = new Int8Array(b, h.q, h.n * 3), n4 = new Int8Array(h.n * 4)
  for (let i = 0; i < h.n; i++) { n4[i * 4] = n[i * 3]!; n4[i * 4 + 1] = n[i * 3 + 1]!; n4[i * 4 + 2] = n[i * 3 + 2]! }
  g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(n4, 4), 3, 0, true))
  g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, h.u, h.n * 2), 2, true))
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, h.i, h.t), 1))
  if (h.b !== undefined && h.w !== undefined) {
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(b, h.b, h.n * 4), 4))
    g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(b, h.w, h.n * 4), 4, true))
  }
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e3)
  return g
}

export async function loadModels(): Promise<void> {
  const [packed, pictures] = await Promise.all([meshUrl, texUrl].map(u => fetch(u).then(r => r.arrayBuffer())))
  // Some hosts (itch.io) notice the file is gzip and hand it over already open.
  const zipped = new Uint8Array(packed, 0, 2).join() === '31,139'
  const buf = zipped ? await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : packed
  await Promise.all(Object.entries(pics).map(async ([name, [at, len]]) => {
    const im = await createImageBitmap(new Blob([new Uint8Array(pictures, at, len)], { type: 'image/webp' }), { colorSpaceConversion: 'none' })
    const t = new THREE.Texture(im as unknown as HTMLImageElement)
    t.flipY = false
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 4
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.needsUpdate = true
    textures.set(name, t)
  }))
  for (const [name, h] of Object.entries(heads)) models.set(name, { geo: unpack(buf, h), map: textures.get(name)!, lo: h.lo, hi: h.hi, joints: h.j ?? [] })
}
