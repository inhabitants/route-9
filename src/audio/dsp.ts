// The workshop: noise, strings, bells, throats and rooms, all from arithmetic. No recording anywhere in this game.
export const SR = 44100
export type Buf = Float32Array
/** Something that holds still, or changes with time in seconds. */
export type Mod = number | ((t: number) => number)
const val = (m: Mod, t: number): number => typeof m === 'number' ? m : m(t)

export const buf = (s: number): Buf => new Float32Array(Math.max(1, Math.round(s * SR)))
export const secs = (x: Buf): number => x.length / SR
export const hz = (m: number): number => 440 * 2 ** ((m - 69) / 12)
export const clamp = (v: number, a = 0, b = 1): number => Math.max(a, Math.min(b, v))
/** The same numbers every time: a gun sounds like that gun on every machine. */
export function rand(seed: number): (a?: number, b?: number) => number {
  let s = (seed * 2654435761 >>> 0) || 1
  return (a = 0, b = 1) => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return a + ((t ^ (t >>> 14)) >>> 0) / 4294967296 * (b - a) }
}
/** Straight lines between points: [second, value]. */
export const line = (...p: [number, number][]) => (t: number): number => {
  if (t <= p[0]![0]) return p[0]![1]
  for (let i = 1; i < p.length; i++) { const [b, w] = p[i]!; if (t < b) { const [a, v] = p[i - 1]!; return v + (w - v) * (t - a) / (b - a) } }
  return p[p.length - 1]![1]
}
/** From one value to another, fast at first. */
export const fall = (from: number, to: number, tau: number) => (t: number): number => to + (from - to) * Math.exp(-t / tau)

export function noise(s: number, seed: number): Buf { const x = buf(s), r = rand(seed); for (let i = 0; i < x.length; i++) x[i] = r(-1, 1); return x }
export function shape(x: Buf, m: Mod): Buf { for (let i = 0; i < x.length; i++) x[i] = x[i]! * val(m, i / SR); return x }
/** Struck: up in `up` seconds, down by itself. */
export const hit = (x: Buf, tau: number, up = 0.0008): Buf => shape(x, t => Math.min(1, t / up) * Math.exp(-t / tau))
export function add(to: Buf, x: Buf, at = 0, k = 1): Buf { const o = Math.round(at * SR); for (let i = Math.max(0, -o); i < x.length && i + o < to.length; i++) to[i + o] = to[i + o]! + x[i]! * k; return to }
export const sum = (s: number, ...parts: [Buf, number?, number?][]): Buf => { const o = buf(s); for (const [x, k = 1, at = 0] of parts) add(o, x, at, k); return o }
export function drive(x: Buf, k: number): Buf { const n = Math.tanh(k); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i]! * k) / n; return x }
/** To full scale, with no click at either end. */
export function finish(x: Buf, peak = 1, out = 0.012): Buf {
  let dc = 0, m = 1e-9
  for (const v of x) dc += v
  dc /= x.length
  const n = Math.min(x.length, Math.round(out * SR))
  for (let i = 0; i < n; i++) x[x.length - 1 - i] = x[x.length - 1 - i]! * i / n
  for (let i = 0; i < x.length; i++) { const v = x[i]! - dc * (i < 200 || i > x.length - 200 ? 0 : 1); x[i] = v; m = Math.max(m, Math.abs(v)) }
  for (let i = 0; i < x.length; i++) x[i] = x[i]! * peak / m
  return x
}
/** Bends the end into the beginning, so it can go round forever. */
export function loop(x: Buf, fade: number): Buf {
  const n = Math.round(fade * SR), out = x.slice(0, x.length - n)
  for (let i = 0; i < n; i++) { const k = i / n; out[i] = x[i]! * Math.sqrt(k) + x[out.length + i]! * Math.sqrt(1 - k) }
  return out
}

/** One filter for everything, and it can move while it works. In place. */
export function filt(x: Buf, kind: 'lp' | 'hp' | 'bp', f: Mod, q: Mod = 0.707): Buf {
  let a = 0, b = 0, a1 = 0, a2 = 0, a3 = 0, k = 0
  const moves = typeof f === 'function' || typeof q === 'function'
  for (let i = 0; i < x.length; i++) {
    if (i === 0 || (moves && i % 24 === 0)) { const t = i / SR, g = Math.tan(Math.PI * clamp(val(f, t), 12, SR * 0.46) / SR); k = 1 / val(q, t); a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2 }
    const v = x[i]!, c = v - b, p = a1 * a + a2 * c, l = b + a2 * a + a3 * c
    a = 2 * p - a; b = 2 * l - b
    x[i] = kind === 'lp' ? l : kind === 'bp' ? k * p : v - k * p - l
  }
  return x
}
/** A pickup hears how fast the string moves, not where it is: from the first note up, each octave is half as loud. */
export function weigh(x: Buf, f: number): Buf { const a = 1 - Math.exp(-2 * Math.PI * f / SR); let y = 0; for (let i = 0; i < x.length; i++) { y += (x[i]! - y) * a; x[i] = y } return x }
/** Lifts or cuts around one note. */
export const bell = (x: Buf, f: Mod, q: number, k: number): Buf => add(x, filt(x.slice(), 'bp', f, q), 0, k)

/** A saw without the digital fizz. `wide` between 0 and 1 makes it a pulse of that width instead. */
export function saw(s: number, f: Mod, wide = 0, phase = 0): Buf {
  const x = buf(s)
  let p = phase
  const blep = (t: number, d: number) => t < d ? 2 * t / d - (t / d) ** 2 - 1 : t > 1 - d ? ((t - 1) / d) ** 2 + 2 * (t - 1) / d + 1 : 0
  for (let i = 0; i < x.length; i++) {
    const d = val(f, i / SR) / SR
    p = (p + d) % 1
    let v = 2 * p - 1 - blep(p, d)
    if (wide) { const w = (p + wide) % 1; v = (v - (2 * w - 1 - blep(w, d))) * 0.7 }
    x[i] = v
  }
  return x
}
export function sine(s: number, f: Mod, phase = 0): Buf { const x = buf(s); let p = phase; for (let i = 0; i < x.length; i++) { p += val(f, i / SR) / SR; x[i] = Math.sin(p * 2 * Math.PI) } return x }
/** Metal, glass, wood: a handful of notes that die at their own pace. [hertz, seconds to silence, loudness] */
export function ring(s: number, modes: [number, number, number][], seed = 0): Buf {
  const x = buf(s), r = rand(seed + 5)
  for (const [f, t60, k] of modes) {
    if (f > SR * 0.45) continue
    const w = 2 * Math.PI * f / SR, g = 10 ** (-3 / (t60 * SR)), c = Math.cos(w) * g, d = Math.sin(w) * g, a0 = seed ? r(0, 6.283) : 0
    let u = Math.cos(a0) * k, v = Math.sin(a0) * k
    for (let i = 0, n = Math.min(x.length, Math.round(t60 * 1.2 * SR)); i < n; i++) { const p = u * c - v * d; v = u * d + v * c; u = p; x[i] = x[i]! + v }
  }
  return x
}

export interface String { bright: number; damp: number; ring: number; pick: number; hear?: number; bend?: (t: number) => number; seed?: number; /** How much of the burst is a clean pull instead of a scrape. */ pull?: number; /** Wire is stiff: the high notes inside it run ahead. Without this it is a video game. */ stiff?: number }
/** A plucked string: a burst that runs up and down a wire and loses a little each time. `bend` in cents. */
export function pluck(s: number, f: number, o: String): Buf {
  const x = buf(s), P = SR / f, N = 8192, wire = new Float32Array(N), n = Math.ceil(P), e = new Float32Array(n * 2 + 2), r = rand(o.seed ?? Math.round(f)), g = 10 ** (-3 / (f * o.ring))
  let l = 0, m = 0, l2 = 0
  const pull = o.pull ?? 0
  for (let i = 0; i < n; i++) { l += (r(-1, 1) - l) * o.bright; l2 += ((i < 3 ? n * 0.22 : 0) - l2) * o.bright; e[i] = l * (1 - pull) + l2 * pull; m += e[i]! / n }
  const at = Math.round(P * o.pick)
  for (let i = 0; i < n; i++) e[i] = e[i]! - m
  for (let i = e.length - 1; i >= at; i--) e[i] = e[i]! - e[i - at]! // plucked near one end
  let prev = 0
  const S = o.stiff ? P > 120 ? 3 : P > 80 ? 2 : 1 : 0, sa = -(o.stiff ?? 0), za = new Float32Array(4), zb = new Float32Array(4), late = S * (1 - sa) / (1 + sa)
  for (let i = 0; i < x.length; i++) {
    const D = P / (o.bend ? 2 ** (o.bend(i / SR) / 1200) : 1) - o.damp - late, w = i - D, j = Math.floor(w), u = w - j
    const q = (k: number) => wire[(j + k + N) & (N - 1)]!, a = q(-1), b = q(0), c = q(1), d = q(2)
    const y = i < D ? 0 : b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)))
    let z = ((1 - o.damp) * y + o.damp * prev) * g
    prev = y
    for (let k = 0; k < S; k++) { const v = sa * z + za[k]! - sa * zb[k]!; za[k] = z; zb[k] = v; z = v }
    z += i < e.length ? e[i]! : 0
    wire[i & (N - 1)] = z
    x[i] = z
  }
  if (o.hear) { const h = Math.round(P * o.hear); for (let i = x.length - 1; i >= h; i--) x[i] = x[i]! - x[i - h]! * 0.85 } // where the pickup sits
  return x
}

/** Mouth shapes: the first four resonances of a throat. */
const MOUTH = { uh: [440, 1020, 2240, 3300], ah: [730, 1090, 2440, 3400], oh: [450, 800, 2620, 3300], oo: [310, 870, 2250, 3200], er: [490, 1350, 1690, 3200], ee: [300, 2250, 3000, 3600], ae: [660, 1720, 2410, 3500], mm: [250, 900, 2100, 3000] } as const
export type Mouth = keyof typeof MOUTH
export interface Throat { len: number; pitch: Mod; loud: Mod; mouth: [number, Mouth][]; rough: number; breath: number; size: number; seed: number; push?: number }
/** Something that used to talk. `rough`: how badly the cords close. `size` above 1 is a longer neck. */
export function voice(o: Throat): Buf {
  const src = buf(o.len), r = rand(o.seed), air = noise(o.len, o.seed + 9)
  let p = 0, jit = 1, amp = 1, slow = 0, odd = 0
  for (let i = 0; i < src.length; i++) {
    const t = i / SR
    p += val(o.pitch, t) * jit / SR
    if (p >= 1) { p -= 1; odd ^= 1; slow += (r(-1, 1) - slow) * 0.35; jit = 1 + r(-1, 1) * o.rough * 0.09 + slow * o.rough * 0.16; amp = (odd ? 1 : 1 - o.rough * 0.62) * r(1 - o.rough * 0.45, 1) }
    const open = p < 0.6 ? Math.sin(Math.PI * p / 0.44) * Math.exp(2.4 * p - 1.4) : -1.02 * Math.exp(-(p - 0.6) / 0.028)
    src[i] = (open * amp + air[i]! * o.breath * (0.35 + 0.65 * (p < 0.6 ? 1 : 0.2))) * val(o.loud, t)
  }
  const out = buf(o.len), gain = [1, 0.62, 0.3, 0.16]
  for (let k = 0; k < 4; k++) {
    const f = line(...o.mouth.map(([t, m]): [number, number] => [t, MOUTH[m][k]! / o.size]))
    add(out, filt(src.slice(), 'bp', t => f(t) * (1 + 0.03 * Math.sin(t * 31 + k)), 5 + k * 2), 0, gain[k]!)
  }
  filt(out, 'hp', 105 / o.size)
  return drive(finish(out), o.push ?? 1.6)
}

/** A drop: the note a bubble makes as it closes. */
export function bubble(f: number, rise: number, tau: number): Buf { return hit(sine(tau * 6, t => f * (1 + rise * t / tau)), tau, 0.0015) }
/** Many small things at once: `n` of them, thrown between `from` and `to`. */
export function scatter(s: number, n: number, from: number, to: number, seed: number, one: (r: ReturnType<typeof rand>, i: number) => Buf, late = 1): Buf {
  const x = buf(s), r = rand(seed)
  for (let i = 0; i < n; i++) { const k = r() ** late; add(x, one(r, i), from + (to - from) * k, r(0.35, 1) * (1 - k * 0.55)) }
  return x
}

/** Inside an old amplifier there are two springs. Each echo arrives as a drip: low notes first. */
export function springs(s: number): [Buf, Buf] {
  const one = (delay: number, seed: number): Buf => {
    const n = Math.round(s * SR), D = Math.round(delay * SR), out = new Float32Array(n), line1 = new Float32Array(D), M = 90, za = new Float32Array(M), zb = new Float32Array(M), a = 0.62
    let lp = 0
    for (let i = 0; i < n; i++) {
      let v = (i === 0 ? 1 : 0) - line1[i % D]! * 0.7
      for (let k = 0; k < M; k++) { const y = -a * v + za[k]! + a * zb[k]!; za[k] = v; zb[k] = y; v = y }
      lp += (v - lp) * 0.5
      line1[i % D] = lp
      out[i] = lp
    }
    const wash = filt(noise(s, seed), 'bp', 1500, 0.6)
    shape(wash, t => Math.min(1, t / 0.05) * Math.exp(-t / 0.34))
    finish(out)
    return filt(filt(add(out, wash, 0, 0.10), 'hp', 220), 'lp', 4600)
  }
  const a = one(0.0371, 3), b = one(0.0433, 4), l = buf(s), r = buf(s)
  add(add(l, a), b, 0, 0.35); add(add(r, b), a, 0, 0.35)
  return [level(l), level(r)]
}
/** A wooden room, not large, with the band standing close to the walls. */
export function room(s: number): [Buf, Buf] {
  return [1, 2].map(k => {
    const r = rand(70 + k * 3), x = buf(s)
    for (let i = 0; i < 70; i++) { const at = 0.0035 + r() ** 1.5 * 0.085; add(x, filt(hit(noise(0.004, 400 + i * 3 + k), 0.0006), 'lp', r(2600, 8000)), at, (r() > 0.5 ? 1 : -1) * Math.exp(-at / 0.035)) }
    const tail = filt(filt(noise(s, 150 + k), 'lp', fall(6500, 1500, 0.12)), 'hp', 160)
    return level(add(x, shape(tail, t => Math.min(1, t / 0.02) * Math.exp(-t / 0.075)), 0, 0.35))
  }) as [Buf, Buf]
}
/** Open country: a few hard answers from the hills, then a long dark breath. */
export function valley(s: number): [Buf, Buf] {
  return [1, 2].map(k => {
    const r = rand(40 + k), x = buf(s)
    for (let i = 0; i < 9; i++) { const at = 0.021 + i * 0.043 + r(0, 0.028); add(x, filt(hit(noise(0.02, 60 + i * 7 + k), 0.0025), 'lp', 5200 * Math.exp(-at * 4) + 500), at, 2.2 * Math.exp(-at / 0.2)) }
    const tail = filt(noise(s, 90 + k), 'lp', fall(3600, 420, 0.4))
    return level(add(x, shape(tail, t => Math.min(1, t / 0.09) * Math.exp(-t / 0.36)), 0, 0.55))
  }) as [Buf, Buf]
}
/** An echo that neither adds nor takes: the same energy in as out. */
function level(x: Buf): Buf { let e = 0; for (const v of x) e += v * v; const k = 1 / Math.sqrt(e); for (let i = 0; i < x.length; i++) x[i] = x[i]! * k; return finish1(x) }
function finish1(x: Buf): Buf { const n = 600; for (let i = 0; i < n; i++) x[x.length - 1 - i] = x[x.length - 1 - i]! * i / n; return x }
/** For low things: half the samples, half the memory. */
export function half(x: Buf): Buf { filt(filt(x, 'lp', 9000, 0.6), 'lp', 9000, 0.9); const o = new Float32Array(x.length >> 1); for (let i = 0; i < o.length; i++) o[i] = x[i * 2]!; return o }
