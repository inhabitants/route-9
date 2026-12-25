// The band and the effects without a browser: writes .wav files to .shots/sound, and says how loud and how bright each one is.
// Usage: sh check/listen.sh band | effects | <name of one sound>
import { mkdirSync, writeFileSync } from 'node:fs'
import { BAND, DRUMS, find, type Inst, LEAVE, type Pitched, PLAYERS, ROOM, SEATS, TONE } from '../src/audio/band'
import { type Buf, half, hz, room as wooden, secs, SR, springs, valley } from '../src/audio/dsp'
import { MIX, SFX } from '../src/audio/sfx'
import { bar, type Mood, type Note, SONGS, sting, type Sting } from '../src/audio/score'
import { PLACES } from '../src/places'

declare const process: { argv: string[] }
const out = '.shots/sound/'
mkdirSync(out, { recursive: true })
export function wav(name: string, l: Float32Array, r: Float32Array): void {
  const b = new DataView(new ArrayBuffer(44 + l.length * 4)), word = (at: number, w: string) => [...w].forEach((c, i) => b.setUint8(at + i, c.charCodeAt(0))), one = (v: number) => Math.max(-32767, Math.min(32767, Math.round(v * 32767)))
  word(0, 'RIFF'); b.setUint32(4, 36 + l.length * 4, true); word(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 2, true); b.setUint32(24, SR, true); b.setUint32(28, SR * 4, true); b.setUint16(32, 4, true); b.setUint16(34, 16, true); word(36, 'data'); b.setUint32(40, l.length * 4, true)
  for (let i = 0; i < l.length; i++) { b.setInt16(44 + i * 4, one(l[i]!), true); b.setInt16(46 + i * 4, one(r[i]!), true) }
  writeFileSync(`${out}${name}.wav`, new Uint8Array(b.buffer))
}
const pots = new Map<string, { data: Buf; rate: number }>()
const took = new Map<string, number>()
export function pot(name: string): { data: Buf; rate: number } {
  let p = pots.get(name)
  if (!p) { const b = BAND.find(q => q.name === name)!, t = performance.now(), d = b.cook(); p = b.low ? { data: half(d), rate: SR / 2 } : { data: d, rate: SR }; took.set(name, performance.now() - t); pots.set(name, p) }
  return p
}
/** What the browser does with a note, done by hand. */
function play(L: Float32Array, R: Float32Array, W: Float32Array, H: Float32Array, n: Note, t0: number, step: number): void {
  const f = find(n.i, n.m), s = pot(f.name), [g, pan, wet] = SEATS[n.i], k = f.rate * s.rate / SR, o = Math.round((t0 + n.at * step) * SR), a = (pan + 1) * Math.PI / 4, l = Math.cos(a), r = Math.sin(a)
  const cut = n.len === undefined ? Infinity : n.len * step * SR
  for (let i = 0, w = 0; w < s.data.length - 1 && i + o < L.length; i++, w += k * 2 ** ((n.slide ?? 0) * Math.max(0, 1 - i / SR / 0.075) / 12)) {
    const j = Math.floor(w), e = i > cut ? Math.exp(-(i - cut) / ((LEAVE[n.i] ?? 0.05) * SR * 0.5)) : 1
    if (e < 0.001) break
    const v = (s.data[j]! + (s.data[j + 1]! - s.data[j]!) * (w - j)) * g * n.v * e
    L[i + o] = L[i + o]! + v * l; R[i + o] = R[i + o]! + v * r; W[i + o] = W[i + o]! + v * wet; H[i + o] = H[i + o]! + v * ROOM
  }
}
function fft(re: Float64Array, im: Float64Array, inv = false): void {
  const n = re.length
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j]!, re[i]!]; [im[i], im[j]] = [im[j]!, im[i]!] } }
  for (let len = 2; len <= n; len <<= 1) { const a = 2 * Math.PI / len * (inv ? 1 : -1), wr = Math.cos(a), wi = Math.sin(a); for (let i = 0; i < n; i += len) { let ur = 1, ui = 0; for (let k = 0; k < len / 2; k++) { const p = i + k, q = p + len / 2, xr = re[q]! * ur - im[q]! * ui, xi = re[q]! * ui + im[q]! * ur; re[q] = re[p]! - xr; im[q] = im[p]! - xi; re[p] = re[p]! + xr; im[p] = im[p]! + xi; const t = ur * wr - ui * wi; ui = ur * wi + ui * wr; ur = t } } }
  if (inv) for (let i = 0; i < n; i++) { re[i] = re[i]! / n; im[i] = im[i]! / n }
}
export function room(x: Float32Array, ir: Buf): Float32Array {
  let n = 1; while (n < x.length + ir.length) n <<= 1
  const a = new Float64Array(n), b = new Float64Array(n), c = new Float64Array(n), d = new Float64Array(n)
  a.set(x); c.set(ir); fft(a, b); fft(c, d)
  for (let i = 0; i < n; i++) { const r = a[i]! * c[i]! - b[i]! * d[i]!; b[i] = a[i]! * d[i]! + b[i]! * c[i]!; a[i] = r }
  fft(a, b, true)
  return Float32Array.from(a.subarray(0, x.length))
}
const db = (v: number) => (20 * Math.log10(Math.max(1e-6, v))).toFixed(1).padStart(6)
/** Loudness, the note in the middle of all the energy, and how much lives below 150 and above 5000. */
export function facts(x: Float32Array): string {
  let e = 0, p = 0
  for (const v of x) { e += v * v; p = Math.max(p, Math.abs(v)) }
  const N = 8192, sp = new Float64Array(N / 2)
  for (let o = 0; o + N <= Math.max(N, x.length); o += Math.max(N, Math.floor(x.length / 40))) { const re = new Float64Array(N), im = new Float64Array(N); for (let i = 0; i < N; i++) re[i] = (x[o + i] ?? 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / N)); fft(re, im); for (let i = 1; i < N / 2; i++) sp[i] = sp[i]! + re[i]! ** 2 + im[i]! ** 2 }
  let all = 0, c = 0, low = 0, high = 0
  sp.forEach((v, i) => { const f = i * SR / N; all += v; c += v * f; if (f < 150) low += v; if (f > 5000) high += v })
  return `peak ${db(p)}  rms ${db(Math.sqrt(e / x.length))}  centre ${String(Math.round(c / all)).padStart(5)} Hz  low ${(low / all * 100).toFixed(0).padStart(3)}%  high ${(high / all * 100).toFixed(1).padStart(5)}%`
}
export function mix(name: string, notes: [number, number, Note[]][], len: number): void {
  const n = Math.round(len * SR), L = new Float32Array(n), R = new Float32Array(n), W = new Float32Array(n), H = new Float32Array(n)
  for (const [t, step, l] of notes) for (const x of l) play(L, R, W, H, x, t, step)
  const [a, b] = IR ??= springs(1.6), [c, d] = wooden(0.5), wl = room(W, a), wr = room(W, b), hl = room(H, c), hr = room(H, d)
  for (let i = 0; i < n; i++) { L[i] = L[i]! + wl[i]! + hl[i]!; R[i] = R[i]! + wr[i]! + hr[i]! }
  console.log(name.padEnd(18), `${len.toFixed(1)} s `, facts(L))
  let p = 0; for (let i = 0; i < n; i++) p = Math.max(p, Math.abs(L[i]!), Math.abs(R[i]!))
  const k = Math.min(1.6, 0.9 / p); for (let i = 0; i < n; i++) { L[i] = L[i]! * k; R[i] = R[i]! * k }
  wav(name, L, R)
}
let IR: [Buf, Buf] | null = null
const what = process.argv[2] ?? 'band'
if (what === 'band') {
  const t = performance.now(), only = process.argv[3]
  for (const place of PLACES) if (!only || only === place) {
    const step = 60 / SONGS[place].bpm / 4, l: [number, number, Note[]][] = []
    // Half a trip: eight bars each of the start, the middle and the end, then danger, then a win.
    const road: [number, Partial<Mood>][] = [[0, { heat: 0.05 }], [8, { heat: 0.3 }], [16, { heat: 0.6 }], [24, { heat: 0.9 }], [32, { heat: 0.9, danger: true }]]
    let at = 0.1
    for (const [from, m] of road) for (let i = 0; i < (m.danger ? 4 : 8); i++) { l.push([at, step, bar(from + i, { place, heat: 0, danger: false, soft: false, ...m })]); at += step * 16 }
    l.push([at, 0.1, sting('win', place)])
    mix(`song-${place}`, l, at + 4)
  }
  if (!only || only === 'stings') {
    const all: Sting[] = ['rescue', 'pass', 'rest', 'cards', 'pick', 'arrive', 'boss', 'heal', 'bank', 'broken', 'down', 'lose', 'win']
    mix('stings', all.map((s, i) => [0.1 + i * 6, 0.1, sting(s, 'meadow', 3)]), all.length * 6)
    const v = valley(1.5); wav('room-valley', v[0], v[1]); const q = springs(1.6); wav('room-springs', q[0], q[1])
  }
  console.log(`cooked in ${[...took.values()].reduce((a, v) => a + v, 0).toFixed(0)} ms, ${pots.size} pots, ${([...pots.values()].reduce((a, v) => a + v.data.length * 4, 0) / 1e6).toFixed(1)} MB; all in ${(performance.now() - t).toFixed(0)} ms`)
}
if (what === 'tune') {
  // Is every note the note it says it is? Autocorrelation around the expected period, in cents.
  for (const i of Object.keys(PLAYERS) as Pitched[]) {
    const p = PLAYERS[i], l: string[] = []
    let first = ''
    for (let m = p.from; m < p.to + p.step; m += p.step) {
      const s = pot(`${i}${m}`), P = s.rate / hz(m), from = Math.round(0.3 * s.rate * (i === 'chug' ? 0.2 : 1)), n = Math.round(P * 12)
      let best = 0, at = 0
      const c = (d: number) => { let v = 0, a = 0, b = 0; for (let k = 0; k < n; k++) { const x = s.data[from + k]!, w = from + k + d, j = Math.floor(w), y = s.data[j]! + ((s.data[j + 1] ?? 0) - s.data[j]!) * (w - j); v += x * y; a += x * x; b += y * y } return v / Math.sqrt(a * b + 1e-9) }
      for (let q = 0.955; q < 1.046; q += 0.001) { const v = c(P * q); if (v > best) { best = v; at = q } }
      for (let q = at - 0.001; q < at + 0.001; q += 0.0001) { const v = c(P * q); if (v > best) { best = v; at = q } }
      l.push((-1200 * Math.log2(at)).toFixed(0))
      if (m === p.from + p.step * Math.floor((p.to - p.from) / p.step / 2)) first = facts(s.data)
    }
    console.log(i.padEnd(8), first, ' cents off', l.join(' '))
  }
  for (const d of Object.keys(DRUMS)) console.log(d.padEnd(8), facts(pot(d).data))
}
if (what === 'solo') {
  // One of them alone in the room: does anybody recognise it?
  const who: Record<string, [Mood['place'], number, Inst[]]> = { gtr: ['meadow', 0.3, ['gtr']], surf: ['shore', 0.3, ['gtr']], whistle: ['meadow', 0.3, ['whistle']], brass: ['meadow', 0.9, ['brass']], drums: ['shore', 0.6, ['kick', 'snare', 'ride', 'hat', 'tomhi', 'tommid', 'tomlow', 'crash', 'tamb']], glock: ['snow', 0.3, ['glock']], upright: ['snow', 0.5, ['upright']], organ: ['shore', 0.3, ['organ']] }
  const w = process.argv[3]!, [place, heat, l] = who[w]!, step = 60 / SONGS[place].bpm / 4, from = { whistle: 8, brass: 24, organ: 8 }[w] ?? 0
  mix(`solo-${w}`, Array.from({ length: 8 }, (_, i) => [0.1 + i * step * 16, step, bar(from + i, { place, heat, danger: false, soft: false }).filter(n => l.includes(n.i))]), step * 128 + 2)
}
if (what === 'try') {
  // The same phrase through a few guitars, and what is inside one of its notes as it dies.
  const [name, json] = [process.argv[3]!, process.argv[4] ?? '{}']
  Object.assign(TONE, JSON.parse(json))
  const step = 60 / SONGS.meadow.bpm / 4
  mix(`try-${name}`, Array.from({ length: 6 }, (_, i) => [0.1 + i * step * 16, step, bar(i, { place: 'meadow', heat: 0.05, danger: false, soft: false }).filter(n => n.i === 'gtr')]), step * 96 + 2)
  const s = pot('gtr58'), f = hz(58)
  for (const t of [0.04, 0.25, 0.7, 1.4]) { const l: string[] = []; for (let h = 1; h <= 12; h++) { let a = 0, b = 0; const n = Math.round(s.rate * 0.06); for (let i = 0; i < n; i++) { const w = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n), v = s.data[Math.round(t * s.rate) + i]! * w; a += v * Math.cos(2 * Math.PI * f * h * i / s.rate); b += v * Math.sin(2 * Math.PI * f * h * i / s.rate) } l.push(db(Math.hypot(a, b) / n * 4)) } console.log(`  ${t} s`, l.join('')) }
}
if (what === 'effects') {
  // Every effect in a row, all takes, half a second apart; and what each one weighs.
  const only = process.argv[3], [vl, vr] = valley(1.5), order: string[] = []
  const t0 = performance.now()
  let at = 0.2, bytes = 0
  const names = Object.keys(SFX).filter(k => !only || only.split(',').some(q => k.startsWith(q))), cooked = names.map(k => ({ k, l: SFX[k]!.cook.map(c => { const t = performance.now(), d = c(); return { d, ms: performance.now() - t } }) }))
  console.log(`cooked in ${(performance.now() - t0).toFixed(0)} ms`)
  const len = cooked.reduce((a, c) => a + c.l.reduce((q, x) => q + secs(x.d) + 0.45, 0) + 0.5, 1), L = new Float32Array(Math.round(len * SR)), W = new Float32Array(L.length)
  for (const { k, l } of cooked) {
    const [g, hills] = MIX[k] ?? [0.3, 0]
    order.push(`${at.toFixed(1)} ${k}`)
    for (const { d } of l) { const o = Math.round(at * SR); d.forEach((v, i) => { if (Number.isNaN(v)) throw new Error(`${k} broke`); L[o + i] = L[o + i]! + v * g; W[o + i] = W[o + i]! + v * g * hills }); at += secs(d) + 0.45; bytes += d.length * (SFX[k]!.low ? 2 : 4) }
    at += 0.5
    console.log(k.padEnd(14), `x${l.length} ${secs(l[0]!.d).toFixed(2)} s ${l.reduce((a, x) => a + x.ms, 0).toFixed(0).padStart(5)} ms `, facts(l[0]!.d))
  }
  const a = room(W, vl), b = room(W, vr), R = L.slice()
  for (let i = 0; i < L.length; i++) { L[i] = L[i]! + a[i]!; R[i] = R[i]! + b[i]! }
  wav(only ? `fx-${only.replace(/,/g, '-')}` : 'effects', L, R)
  console.log(order.join(' | '), `\n${(bytes / 1e6).toFixed(1)} MB`)
}
