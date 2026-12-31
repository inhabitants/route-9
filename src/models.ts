// The cast and the scenery. Everybody comes twice: a light body, so that the road opens at once, and the full one,
// put on over the light one while people are already playing. How they got this small: models/README.md.
import * as THREE from 'three'
import index from './pack/index.json'
import type { Place } from './places'

type V3 = [number, number, number]
type Span = [at: number, long: number]
interface Fixed { lo: V3; hi: V3; j?: V3[] }
interface Light { zip: Span; mesh: Record<string, [points: number, corners: number, at: number]>; tex: Record<string, Span> }
interface Full { name: string; tex: Span; zip?: Span; mesh?: [points: number, corners: number] }
export interface Model { geo: THREE.BufferGeometry; map: THREE.Texture; lo: V3; hi: V3; joints: V3[] }
/** What every stop needs, and what only one of them does. */
export type Pack = 'core' | Place
export type ModelName = keyof typeof index.is

const URLS = import.meta.glob<string>('./pack/*.bin', { eager: true, query: '?url', import: 'default' })
const is = index.is as unknown as Record<string, Fixed>, light = index.light as unknown as Record<Pack, Light>, full = index.full as unknown as Record<Pack, Full[]>
/** How many bits of a position and of a place on the picture each kind keeps. The same as BITS in split.mjs. */
const BITS = { light: { p: 12, u: 11 }, full: { p: 16, u: 16 } }

const models = new Map<string, Model>(), textures = new Map<string, THREE.Texture>()
export const model = (name: ModelName): Model => models.get(name)!
export const texture = (name: string): THREE.Texture => textures.get(name)!

// ---------- copies: the same body with something of its own ----------
interface Copy { geo: THREE.BufferGeometry; own?: (geo: THREE.BufferGeometry, points: number) => void }
const copies = new Map<string, Copy[]>(), later = new Map<string, (() => void)[]>()
function wear(to: THREE.BufferGeometry, from: THREE.BufferGeometry): void {
  for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) { const a = from.getAttribute(k); if (a) to.setAttribute(k, a) }
  to.setIndex(from.index)
}
/** A copy that shares every byte with the model, and gets the full body when the model does. `own` puts on what it has per point. */
export function copy<T extends THREE.BufferGeometry = THREE.BufferGeometry>(name: ModelName, own?: Copy['own'], geo = new THREE.BufferGeometry() as T): T {
  const m = model(name)
  wear(geo, m.geo)
  geo.boundingSphere = m.geo.boundingSphere
  own?.(geo, geo.getAttribute('position').count)
  copies.set(name, [...copies.get(name) ?? [], { geo, ...(own ? { own } : {}) }])
  return geo
}
/** For whatever was measured on the light body and has to be measured again. */
export const whenFull = (name: ModelName, again: () => void): void => { later.set(name, [...later.get(name) ?? [], again]) }

// ---------- reading ----------
/** split.mjs wrote each number as the step from the one before, low halves first. */
function unpack(b: Uint8Array, h: Fixed, n: number, corners: number, at: number, bits: { p: number; u: number }): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry()
  const steps = <T extends Float32Array | Uint16Array>(out: T, wide: number, put: (v: number, c: number) => number): T => {
    for (let c = 0; c < wide; c++) for (let k = 0, v = 0, lo = at + c * n, hi = lo + wide * n; k < n; k++) { const z = b[lo + k]! | b[hi + k]! << 8; v = v + (z >> 1 ^ -(z & 1)) & 65535; out[k * wide + c] = put(v, c) }
    at += n * wide * 2
    return out
  }
  const plain = (out: Uint8Array | Int8Array, wide: number, has: number) => { for (let c = 0; c < has; c++) for (let k = 0, v = 0, from = at + c * n; k < n; k++) { v = v + b[from + k]! & 255; out[k * wide + c] = v } at += n * has; return out }
  const topP = (1 << bits.p) - 1, topU = (1 << bits.u) - 1
  g.setAttribute('position', new THREE.BufferAttribute(steps(new Float32Array(n * 3), 3, (v, c) => h.lo[c]! + v / topP * (h.hi[c]! - h.lo[c]!)), 3))
  // Three bytes per normal upset some drivers, four do not.
  g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(plain(new Int8Array(n * 4), 4, 3), 4), 3, 0, true))
  g.setAttribute('uv', new THREE.BufferAttribute(steps(new Uint16Array(n * 2), 2, v => Math.round(v / topU * 65535)), 2, true))
  if (h.j) {
    g.setAttribute('skinIndex', new THREE.BufferAttribute(plain(new Uint8Array(n * 4), 4, 4), 4))
    g.setAttribute('skinWeight', new THREE.BufferAttribute(plain(new Uint8Array(n * 4), 4, 4), 4, true))
    ankles(g, h.j)
  }
  const ix = new Uint16Array(corners)
  for (let k = 0, next = 0; k < corners; k++) { const back = b[at + k]! | b[at + corners + k]! << 8; ix[k] = next - back; if (!back) next++ }
  g.setIndex(new THREE.BufferAttribute(ix, 1))
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e3)
  return g
}
/** The bodies were made in eleven pieces, with the foot stuck to the shin. Whatever is under the ankle becomes a piece of its own: 11 on the left, 12 on the right. */
function ankles(g: THREE.BufferGeometry, j: V3[]): void {
  const p = g.getAttribute('position'), bone = g.getAttribute('skinIndex').array, much = g.getAttribute('skinWeight').array
  for (let i = 0; i < p.count; i++) for (let c = i * 4; c < i * 4 + 4; c++) {
    const right = bone[c] === 10
    if (!much[c] || !(right || bone[c] === 8)) continue
    // Two fingers of skin around the ankle go half with one and half with the other.
    const x = Math.min(1, Math.max(0, (j[right ? 14 : 11]![1] + 0.04 - p.getY(i)) / 0.06)), part = Math.round(much[c]! * x * x * (3 - 2 * x))
    if (!part) continue
    const free = [0, 1, 2, 3].map(k => i * 4 + k).find(k => !much[k]), foot = right ? 12 : 11
    if (part === much[c] || free === undefined) { if (part * 2 >= much[c]!) bone[c] = foot } else { bone[free] = foot; much[free] = part; much[c]! -= part }
    break
  }
}
const unzip = async (b: Uint8Array<ArrayBuffer>): Promise<Uint8Array> => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
/** `cap`: no wider than this. A telephone has the pixels of a stamp and the memory of one too. */
async function picture(b: Uint8Array<ArrayBuffer>, cap = Infinity): Promise<ImageBitmap> {
  const all = await createImageBitmap(new Blob([b], { type: 'image/webp' }), { colorSpaceConversion: 'none' })
  if (all.width <= cap) return all
  const small = await createImageBitmap(all, { resizeWidth: cap, resizeHeight: Math.round(all.height * cap / all.width), resizeQuality: 'high', colorSpaceConversion: 'none' })
  all.close()
  return small
}
const url = (p: Pack, kind: 'light' | 'full') => URLS[`./pack/${p}-${kind}.bin`]!

const here = new Map<Pack, Promise<void>>(), done = new Set<Pack>()
/** Is the light side of this one in. */
export const loaded = (p: Pack): boolean => done.has(p)
/** The light side of a pack: small, and all at once. */
export function load(p: Pack): Promise<void> {
  let job = here.get(p)
  if (!job) { job = open(p); here.set(p, job); job.catch(() => here.delete(p)) } // a lost connection is not forever: whoever asks next tries again
  return job
}
async function open(p: Pack): Promise<void> {
  const h = light[p], answer = await fetch(url(p, 'light'))
  if (!answer.ok) throw new Error(`${p}: ${answer.status}`)
  const b = new Uint8Array(await answer.arrayBuffer()), cut = ([at, long]: Span) => b.subarray(at, at + long)
  const [solid] = await Promise.all([unzip(cut(h.zip)), ...Object.entries(h.tex).map(async ([name, span]) => {
    const t = new THREE.Texture(await picture(cut(span)) as unknown as HTMLImageElement)
    t.flipY = false
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 4
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.needsUpdate = true
    textures.set(name, t)
  })])
  for (const [name, [n, corners, at]] of Object.entries(h.mesh)) { const f = is[name]!; models.set(name, { geo: unpack(solid, f, n, corners, at, BITS.light), map: textures.get(name)!, lo: f.lo, hi: f.hi, joints: f.j ?? [] }) }
  done.add(p)
}

/** One model with everything it has, ready to be put on. */
export interface Dress { name: string; put: (upload: (t: THREE.Texture) => void) => void }
/** The full side of a pack, model by model, in the order it comes in. The light side has to be here already. `next` may take its time: the rest waits. */
export async function enrich(p: Pack, next: (d: Dress) => Promise<void> | void, cap?: number): Promise<void> {
  const answer = await fetch(url(p, 'full'), { priority: 'low' })
  if (!answer.ok || !answer.body) throw new Error(`${p}: ${answer.status}`)
  const last = full[p][full[p].length - 1]!, end = last.zip ?? last.tex, b = new Uint8Array(end[0] + end[1]), reader = answer.body.getReader()
  let have = 0
  const until = async (n: number) => {
    while (have < n) { const { value, done: over } = await reader.read(); if (over) throw new Error(`${p}: cut short`); b.set(value.subarray(0, b.length - have), have); have += value.length }
  }
  for (const f of full[p]) {
    const cut = ([at, long]: Span) => b.slice(at, at + long), stop = f.zip ?? f.tex
    await until(stop[0] + stop[1])
    const [image, geo] = await Promise.all([picture(cut(f.tex), cap), f.zip && f.mesh ? unzip(cut(f.zip)).then(raw => unpack(raw, is[f.name]!, ...f.mesh!, 0, BITS.full)) : null])
    await next({ name: f.name, put: upload => {
      const t = textures.get(f.name)!
      // The graphics card set aside room for the small picture: that has to go first.
      t.dispose()
      t.image = image
      t.needsUpdate = true
      upload(t)
      if (!geo) return
      const m = models.get(f.name)!, mine = copies.get(f.name) ?? []
      for (const g of [m.geo, ...mine.map(c => c.geo)]) g.dispose()
      wear(m.geo, geo)
      for (const c of mine) { wear(c.geo, geo); c.own?.(c.geo, geo.getAttribute('position').count) }
      for (const again of later.get(f.name) ?? []) again()
    } })
  }
}
