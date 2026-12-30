// From the one big pack that pack.py writes to what the browser really downloads.
// Every model comes twice: a light body, a fifth of the triangles, so that the road opens at once, and the full one,
// not a triangle less, for whoever has the machine for it. One file of each for what every stop needs, and one for each stop.
// node models/split.mjs            (models/pack -> src/pack)
import { spawnSync } from 'node:child_process'
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { gunzipSync, gzipSync } from 'node:zlib'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'

const here = new URL('.', import.meta.url), from = f => new URL(`pack/${f}`, here), to = f => new URL(`../src/pack/${f}`, here)
await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready])
const all = JSON.parse(readFileSync(from('index.json'), 'utf8')), raw = gunzipSync(readFileSync(from('models.bin'))), pics = readFileSync(from('textures.bin'))
const bytes = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)

/** What only one stop needs. Everything else is for all of them. The same split as THINGS in props.ts and the crowds in places.ts. */
const ONLY = {
  meadow: ['ground-soil', 'ground-meadow', 'oak', 'cypress', 'ruin', 'pumps', 'bones', 'heap'],
  shore: ['ground-shore', 'ground-turf', 'palm', 'boat', 'shack', 'tower', 'parasol', 'driftwood', 'boards', 'surfer', 'diver', 'hull'],
  snow: ['ground-snow', 'pine', 'snowrock', 'cabin', 'plow', 'sled', 'snowman', 'logs', 'skier', 'climber', 'snowball'],
}
const packOf = n => Object.keys(ONLY).find(p => ONLY[p].includes(n)) ?? 'core'
/** What fills the screen comes first: the ground, then people, then the dead, then things. */
const PEOPLE = ['pistol', 'smg', 'rifle', 'shotgun', 'launcher', 'flamer', 'crossbow', 'coil'], rank = n => n.startsWith('ground') ? 0 : all.mesh[n].j ? /^(walker|runner|bloat|stilt)/.test(n) ? 2 : 1 : PEOPLE.includes(n) ? 1.5 : 3

function read(name) {
  const h = all.mesh[name], n = h.n
  return { n, p: new Uint16Array(bytes, h.p, n * 3), q: new Int8Array(bytes, h.q, n * 3), u: new Uint16Array(bytes, h.u, n * 2), i: Uint32Array.from(new Uint16Array(bytes, h.i, h.t)), ...(h.b === undefined ? {} : { b: new Uint8Array(bytes, h.b, n * 4), w: new Uint8Array(bytes, h.w, n * 4) }) }
}
/** The same surface with fewer triangles. It keeps points it already had, so the picture still fits. */
function thin(m, h, share, slack) {
  const pos = new Float32Array(m.n * 3), more = new Float32Array(m.n * 5)
  for (let i = 0; i < m.n; i++) {
    for (let c = 0; c < 3; c++) { pos[i * 3 + c] = h.lo[c] + m.p[i * 3 + c] / 65535 * (h.hi[c] - h.lo[c]); more[i * 5 + c] = m.q[i * 3 + c] / 127 }
    for (let c = 0; c < 2; c++) more[i * 5 + 3 + c] = m.u[i * 2 + c] / 65535
  }
  return MeshoptSimplifier.simplifyWithAttributes(m.i, pos, 3, more, 5, [0.3, 0.3, 0.3, 1, 1], null, Math.floor(h.t / 3 * share) * 3, slack, ['Permissive', 'Prune'])[0]
}
/** Bytes that zip well: each number as the step from the one before, low halves together, then high halves. `keep`: how many bits of it matter. */
function pack(m, idx, bits) {
  const i = new Uint32Array(idx), [map, n] = MeshoptEncoder.reorderMesh(i, true, true), old = new Uint32Array(n), out = []
  map.forEach((v, k) => { if (v !== 0xffffffff) old[v] = k })
  const steps = (a, wide, keep) => {
    const lo = new Uint8Array(n * wide), hi = new Uint8Array(n * wide), top = (1 << keep) - 1
    for (let c = 0, was = 0; c < wide; c++, was = 0) for (let k = 0; k < n; k++) {
      const v = Math.round(a[old[k] * wide + c] / 65535 * top), d = (v - was) << 16 >> 16, z = (d << 1 ^ d >> 15) & 65535
      was = v; lo[c * n + k] = z; hi[c * n + k] = z >> 8
    }
    out.push(lo, hi)
  }
  const plain = (a, wide, has) => { const o = new Uint8Array(n * has); for (let c = 0; c < has; c++) for (let k = 0, was = 0; k < n; k++) { const v = a[old[k] * wide + c]; o[c * n + k] = v - was; was = v } out.push(o) }
  steps(m.p, 3, bits.p); plain(m.q, 3, 3); steps(m.u, 2, bits.u)
  if (m.b) { plain(m.b, 4, 4); plain(m.w, 4, 4) }
  // A point nobody has used yet is always the next one: count back from there.
  const lo = new Uint8Array(i.length), hi = new Uint8Array(i.length)
  let next = 0
  i.forEach((v, k) => { const back = next - v; lo[k] = back; hi[k] = back >> 8; if (v === next) next++ })
  out.push(lo, hi)
  return { n, t: i.length, bytes: Buffer.concat(out) }
}

const drawn = spawnSync('python', [new URL('light.py', here).pathname.replace(/^\/(\w:)/, '$1')], { maxBuffer: 1 << 28 })
if (drawn.status) throw new Error(`${drawn.stderr}`)
const len = drawn.stdout.readUInt32LE(0), sizes = JSON.parse(drawn.stdout.subarray(4, 4 + len)), small = {}
let from1 = 4 + len
for (const [n, k] of Object.entries(sizes)) { small[n] = drawn.stdout.subarray(from1, from1 + k); from1 += k }

const index = { is: {}, light: {}, full: {} }, BITS = { light: { p: 12, u: 11 }, full: { p: 16, u: 16 } }
for (const f of readdirSync(to(''))) if (/\.bin$/.test(f)) rmSync(to(f))
for (const [n, h] of Object.entries(all.mesh)) index.is[n] = { lo: h.lo, hi: h.hi, ...(h.j ? { j: h.j } : {}) }
for (const p of ['core', ...Object.keys(ONLY)]) {
  const names = Object.keys(all.tex).filter(n => packOf(n) === p).sort((a, b) => rank(a) - rank(b)), solid = names.filter(n => all.mesh[n])
  // Light: one zip with every body in it, then the pictures. It is all or nothing, so it might as well be small.
  {
    const head = {}, body = [], pictures = {}
    let at = 0
    for (const n of solid) { const m = read(n), k = pack(m, thin(m, all.mesh[n], 0.22, 0.028), BITS.light); head[n] = [k.n, k.t, at]; at += k.bytes.length; body.push(k.bytes) }
    const zip = gzipSync(Buffer.concat(body), { level: 9 }), parts = [Buffer.from('R9L1'), zip]
    let off = 4 + zip.length
    for (const n of names) { pictures[n] = [off, small[n].length]; off += small[n].length; parts.push(small[n]) }
    index.light[p] = { zip: [4, zip.length], mesh: head, tex: pictures }
    writeFileSync(to(`${p}-light.bin`), Buffer.concat(parts))
  }
  // Full: one after the other, each complete in itself, so that each can be put on as soon as it is here.
  {
    const list = [], parts = [Buffer.from('R9F1')]
    let off = 4
    for (const n of names) {
      const [a, k] = all.tex[n], one = { name: n, tex: [off, k] }
      parts.push(pics.subarray(a, a + k)); off += k
      if (all.mesh[n]) { const m = read(n), b = pack(m, m.i, BITS.full), zip = gzipSync(b.bytes, { level: 9 }); one.mesh = [b.n, b.t]; one.zip = [off, zip.length]; parts.push(zip); off += zip.length }
      list.push(one)
    }
    index.full[p] = list
    writeFileSync(to(`${p}-full.bin`), Buffer.concat(parts))
  }
  const kb = f => `${Math.round(readFileSync(to(f)).length / 1024)} KB`, tris = Object.values(index.light[p].mesh).reduce((s, m) => s + m[1] / 3, 0), was = solid.reduce((s, n) => s + all.mesh[n].t / 3, 0)
  console.log(`${p.padEnd(7)} ${String(names.length).padStart(3)}  light ${kb(`${p}-light.bin`).padStart(8)}, ${tris} triangles   full ${kb(`${p}-full.bin`).padStart(8)}, ${was}`)
}
writeFileSync(to('index.json'), JSON.stringify(index))
