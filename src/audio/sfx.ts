// Everything that is not music. Each sound is a stack of small causes: a crack, a body, a weight, a mechanism, a place.
import type { Cls, ZKind } from '../sim'
import { add, bell, bubble, buf, type Buf, clamp, drive, fall, filt, finish, half, hit, line, loop, type Mod, type Mouth, noise, pluck, rand, ring, saw, scatter, shape, sine, sum, voice } from './dsp'

type R = ReturnType<typeof rand>
/** Steel on steel, small. */
const click = (f: number, seed: number, tau = 0.012): Buf => sum(tau * 9, [ring(tau * 9, [[f, tau * 7, 1], [f * 1.47, tau * 5, 0.7], [f * 2.19, tau * 4, 0.6], [f * 3.31, tau * 2.5, 0.4]], seed), 0.6], [filt(hit(noise(0.02, seed), 0.002), 'hp', 2200), 0.8])
const thump = (len: number, from: number, to: number, bend: number, tau: number): Buf => hit(sine(len, fall(from, to, bend)), tau, 0.0012)

interface Gun { len: number; seed: number; crack: number; body: [k: number, from: number, to: number, tau: number]; low: [k: number, from: number, to: number, tau: number]; push: number; tail: number; barrel?: [hz: number, k: number]; steel?: [at: number, hz: number, k: number][] }
/** The shock at the muzzle, the gas behind it, the weight in the shoulder, then the works, then the hills. */
function gun(o: Gun): Buf {
  const x = buf(o.len), s = o.seed, [bk, bf, bt, btau] = o.body, [lk, lf, lt, ltau] = o.low
  const n = Math.round(0.0011 * 44100), snap = buf(0.02)
  for (let i = 0; i < n; i++) snap[i] = 1 - 2 * i / n
  add(x, snap, 0, o.crack); add(x, filt(hit(noise(0.05, s), 0.0045), 'hp', 1700), 0, o.crack * 0.8)
  const gas = filt(filt(noise(o.len, s + 1), 'lp', fall(bf * 1.5, bt * 1.6, btau * 0.9), 0.8), 'hp', 180)
  if (o.barrel) bell(gas, o.barrel[0], 2.4, o.barrel[1])
  add(x, shape(gas, t => Math.min(1, t / 0.0006) * (Math.exp(-t / (btau * 0.8)) + 0.22 * Math.exp(-t / (btau * 3.2)))), 0, bk * 3.4)
  add(x, thump(o.len, lf, lt, ltau * 0.4, ltau), 0, lk * 0.34)
  drive(x, o.push)
  const dry = filt(x.slice(0, Math.round(0.12 * 44100)), 'lp', 1500)
  for (const [at, k, f] of [[0.068, 0.26, 1500], [0.121, 0.2, 1150], [0.19, 0.16, 900], [0.302, 0.12, 700], [0.45, 0.07, 520]] as const) add(x, filt(dry.slice(), 'lp', f), at, k * o.tail)
  add(x, shape(filt(noise(o.len, s + 2), 'lp', fall(3200, 420, 0.16)), t => clamp((t - 0.01) / 0.03) * Math.exp(-t / 0.2)), 0, 0.42 * o.tail)
  for (const [at, f, k] of o.steel ?? []) add(x, click(f, s + Math.round(at * 100)), at, k)
  bell(x, 2300, 0.8, 0.35)
  return finish(filt(x, 'hp', 75), 1, 0.05)
}

/** Something wet, hit hard. */
function flesh(len: number, seed: number, big: number): Buf {
  const r = rand(seed)
  return finish(drive(sum(len,
    [thump(len, 190 / big, 62 / big, 0.02, 0.045 * big), 0.5],
    [hit(filt(noise(len, seed), 'bp', fall(1900 / big, 420 / big, 0.03), 1.1), 0.04 * big), 1.3],
    [filt(hit(noise(0.02, seed + 1), 0.002), 'hp', 1500), 0.35],
    [scatter(len, Math.round(7 * big), 0.012, 0.13 * big, seed + 2, q => bubble(q(320, 1150) / big, q(0.5, 2.2), q(0.006, 0.02) * big)), 0.55],
    [scatter(len, Math.round(12 * big), 0.03, 0.26 * big, seed + 3, q => filt(hit(noise(0.02, Math.floor(q(1, 9999))), 0.003), 'bp', q(900, 3200), 2)), r(0.25, 0.4)],
  ), 1.7), 1, 0.05)
}
/** It comes apart, and what is left falls down. */
function burst(len: number, seed: number, big: number): Buf {
  const x = buf(len)
  add(x, flesh(0.5 * big, seed, big), 0, 0.55)
  const wet = filt(noise(len, seed + 4), 'bp', line([0, 700 / big], [0.05, 1500 / big], [0.12, 500 / big], [0.2, 900 / big], [0.4, 300 / big]), 2.6)
  add(x, shape(wet, t => clamp(t / 0.012) * Math.exp(-t / (0.12 * big)) * Math.max(0, 0.45 + 0.75 * Math.sin(t * 215 / big + 5 * Math.sin(t * 61)))), 0.004, 3.2)
  add(x, scatter(len, Math.round(26 * big), 0.015, 0.4 * big, seed + 5, q => bubble(q(240, 1250) / big, q(0.5, 2.6), q(0.008, 0.026) * big)), 0, 1.3)
  add(x, sum(0.3, [thump(0.3, 105 / big, 46, 0.03, 0.06), 1], [filt(hit(noise(0.2, seed + 6), 0.03), 'lp', 620), 1.1]), 0.27 * big, 0.2)
  return finish(drive(x, 1.5), 1, 0.08)
}
function explosion(len: number, seed: number, big: number): Buf {
  const x = buf(len)
  add(x, filt(hit(noise(0.1, seed), 0.006), 'hp', 900), 0, 1.2)
  add(x, shape(filt(noise(len, seed + 1), 'lp', fall(7200, 190, 0.15 * big), 0.8), t => Math.min(1, t / 0.004) * (Math.exp(-t / (0.13 * big)) + 0.32 * Math.exp(-t / (0.42 * big)))), 0, 2.4)
  add(x, thump(len, 124, 38, 0.09, 0.2 * big), 0, 0.7)
  drive(x, 2.8); bell(x, 700, 0.7, 0.5)
  add(x, shape(filt(noise(len, seed + 2), 'lp', fall(1500, 170, 0.5)), t => clamp((t - 0.06) / 0.1) * Math.exp(-t / (0.5 * big)) * (0.7 + 0.3 * Math.sin(t * 23 + 2 * Math.sin(t * 9)))), 0, 0.8)
  add(x, scatter(len, Math.round(34 * big), 0.18, len * 0.8, seed + 3, q => q() > 0.6 ? click(q(900, 3800), Math.floor(q(1, 9999)), q(0.004, 0.012)) : filt(hit(noise(0.05, Math.floor(q(1, 9999))), q(0.004, 0.02)), 'bp', q(350, 1900), 1.2), 1.7), 0, 0.5)
  return finish(filt(x, 'hp', 48), 1, 0.3)
}

/** How each of them sounds: length, pitch, roughness, breath, how long the neck is, and the shapes of the mouth. */
const THROATS: Record<ZKind, { len: number; low: number; up: number; rough: number; breath: number; size: number; push?: number; m: Mouth[][] }> = {
  walker: { len: 1.15, low: 78, up: 1.2, rough: 0.8, breath: 0.3, size: 1.08, m: [['mm', 'uh', 'oh', 'mm'], ['uh', 'ah', 'uh'], ['oh', 'uh', 'er'], ['er', 'ah', 'oh']] },
  turned: { len: 1.5, low: 96, up: 1.35, rough: 0.55, breath: 0.4, size: 1.02, m: [['oh', 'ah', 'oh', 'mm'], ['uh', 'oh', 'oo']] },
  crawler: { len: 0.9, low: 128, up: 1.1, rough: 1, breath: 1.1, size: 0.96, m: [['er', 'ee', 'er'], ['uh', 'er', 'ae'], ['ee', 'er']] },
  runner: { len: 0.75, low: 205, up: 1.75, rough: 0.95, breath: 0.6, size: 0.95, push: 2.6, m: [['er', 'ae', 'ah'], ['ae', 'ah', 'er'], ['ah', 'ae']] },
  bloat: { len: 1.25, low: 52, up: 1.1, rough: 0.9, breath: 0.5, size: 1.3, m: [['oh', 'oo', 'uh'], ['mm', 'oh', 'oo']] },
  stilt: { len: 1.9, low: 290, up: 1.7, rough: 0.35, breath: 0.55, size: 1.1, m: [['oo', 'ee', 'oo'], ['oo', 'er', 'ee', 'oo']] },
  heap: { len: 2.4, low: 41, up: 1.3, rough: 1, breath: 0.6, size: 1.5, push: 3, m: [['oh', 'ah', 'oh', 'uh'], ['uh', 'ah', 'er', 'oh']] },
  surfer: { len: 0.95, low: 92, up: 1.5, rough: 0.6, breath: 0.35, size: 1, m: [['uh', 'ae', 'oh'], ['ah', 'oh', 'oo'], ['er', 'uh', 'ah']] },
  diver: { len: 1.4, low: 56, up: 1.15, rough: 0.7, breath: 1, size: 1.45, m: [['oo', 'oh', 'oo'], ['mm', 'oo', 'oh']] },
  hull: { len: 2.6, low: 37, up: 1.2, rough: 0.9, breath: 0.4, size: 1.6, push: 3, m: [['oh', 'er', 'oh', 'oo'], ['uh', 'oh', 'er']] },
  skier: { len: 0.9, low: 168, up: 1.6, rough: 0.8, breath: 0.9, size: 0.98, push: 2.2, m: [['ae', 'ee', 'er'], ['er', 'ae', 'uh'], ['ah', 'er']] },
  climber: { len: 1.3, low: 63, up: 1.3, rough: 0.95, breath: 0.5, size: 1.22, push: 2.2, m: [['uh', 'ah', 'er'], ['oh', 'ae', 'uh']] },
  snowball: { len: 2.5, low: 44, up: 1.4, rough: 1, breath: 0.8, size: 1.5, push: 3, m: [['uh', 'ah', 'oh'], ['oh', 'ae', 'uh', 'mm']] },
}
function throat(k: ZKind, n: number): Buf {
  const t = THROATS[k], r = rand(n * 131 + t.low), len = t.len * r(0.82, 1.18), base = t.low * r(0.88, 1.14), top = base * (1 + (t.up - 1) * r(0.6, 1.3)), peak = r(0.22, 0.5), mouth = t.m[n % t.m.length]!
  const x = voice({ len, seed: n * 17 + Math.round(t.low), rough: t.rough, breath: t.breath, size: t.size * r(0.95, 1.06), push: t.push ?? 1.8,
    pitch: line([0, base * 0.92], [len * peak, top], [len * 0.75, base], [len, base * 0.66]),
    loud: q => clamp(q / (len * 0.16)) * clamp((len - q) / (len * 0.4)) ** 1.3 * (0.8 + 0.2 * Math.sin(q * r(26, 27) + 2 * Math.sin(q * 7))),
    mouth: mouth.map((m, i): [number, Mouth] => [i / (mouth.length - 1) * len, m]) })
  if (k === 'diver') { filt(x, 'bp', 620, 0.8); add(x, scatter(len, 22, 0.1, len, n + 3, q => bubble(q(240, 900), q(0.5, 2), q(0.008, 0.022)))) } // from inside a brass helmet
  if (k === 'hull') add(x, filt(saw(len, t2 => 62 + 9 * Math.sin(t2 * 3.1) + 4 * Math.sin(t2 * 11)), 'bp', line([0, 500], [len / 2, 900], [len, 420]), 6), 0, 0.5) // timber that has seen weather
  if (k === 'heap' || k === 'hull' || k === 'snowball') add(x, voice({ len, seed: n + 77, rough: 1, breath: 0.4, size: 1.7, pitch: q => base * 0.5 * (1 + 0.2 * Math.sin(q * 2)), loud: q => clamp(q / 0.3) * clamp((len - q) / 0.8), mouth: [[0, 'oh'], [len, 'uh']], push: 3 }), 0, 0.7)
  return finish(x, 1, 0.08)
}

/** Diesel: six cylinders that do not quite agree. Goes round forever. */
function engine(rpm: number, seed: number, rattle: number): Buf {
  const s = 1.6, x = buf(s), r = rand(seed), n = Math.round(rpm * s), uneven = [1, 0.72, 0.9, 0.66, 0.96, 0.78]
  for (let i = 0; i < n; i++) {
    const k = uneven[i % 6]! * r(0.9, 1.1), one = sum(0.3, [hit(ring(0.3, [[58, 0.24, 1], [97, 0.16, 0.8], [171, 0.1, 0.55], [316, 0.06, 0.4], [640, 0.03, 0.2]], i + 2), 0.07), 1], [filt(hit(noise(0.05, i + seed), 0.006), 'bp', 1300, 0.8), 0.3 * rattle], [click(2300 + 500 * uneven[(i + 2) % 6]!, i % 6 + 3, 0.004), 0.1 * rattle]), o = Math.round(i / n * x.length)
    for (let j = 0; j < one.length; j++) { const w = (o + j) % x.length; x[w] = x[w]! + one[j]! * k }
  }
  let m = 0; for (const v of x) m = Math.max(m, Math.abs(v))
  for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i]! / m * 1.8)
  return x
}
const horn = (len: number, notes: number[]): Buf => {
  const x = buf(len)
  notes.forEach((f, i) => { for (const d of [1, 1.004]) add(x, saw(len, t => f * d * (1 - 0.05 * Math.exp(-t / 0.03)) * (1 - 0.02 * clamp((t - len + 0.14) / 0.14)), 0.38, i * 0.3), 0, 0.5) })
  filt(x, 'lp', t => 700 + 2700 * clamp(t / 0.05)); bell(x, 1150, 1.6, 1.1); bell(x, 2300, 2, 0.6); filt(x, 'hp', 170)
  add(x, filt(noise(len, 5), 'bp', 2600, 0.7), 0, 0.12)
  return finish(drive(shape(finish(x), line([0, 0], [0.03, 1], [len - 0.09, 0.95], [len, 0])), 2), 1, 0.03)
}
/** Air that never repeats soon enough to notice, and has no seam. */
const wind = (s: number, seed: number, parts: [from: number, to: number, q: number, k: number, pace: number][]): Buf => {
  const x = buf(s + 1.2)
  parts.forEach(([a, b, q, k, pace], i) => { const r = rand(seed + i), l = line(...Array.from({ length: Math.ceil((s + 1.5) / pace) + 1 }, (_, j): [number, number] => [j * pace, r()])); add(x, shape(filt(noise(s + 1.2, seed + i * 5), 'bp', t => a + (b - a) * l(t), q), t => 0.25 + 0.75 * l(t + 0.2)), 0, k) })
  return loop(finish(x, 1, 0.001), 1.2)
}
const steps = (one: (r: R, i: number) => Buf, n: number) => Array.from({ length: n }, (_, i) => () => one(rand(i * 91 + 7), i))

/** Every effect, with a few takes of each so nothing fires the same way twice. `low` ones are kept at half the size. */
export const SFX: Record<string, { cook: (() => Buf)[]; low?: boolean }> = {
  pistol: { cook: steps((r, i) => gun({ len: 1, seed: 100 + i * 9, crack: 1.4, body: [1.1, 8600 * r(0.92, 1.08), 520, 0.052], low: [0.7, 235 * r(0.95, 1.05), 84, 0.045], push: 2.7, tail: 1.4, barrel: [980, 0.9], steel: [[0.062, 2900, 0.1], [0.094, 3700, 0.07]] }), 4) },
  smg: { cook: steps((r, i) => gun({ len: 0.55, seed: 200 + i * 9, crack: 1.3, body: [1.05, 8200 * r(0.9, 1.1), 700, 0.036], low: [0.55, 215 * r(0.95, 1.06), 98, 0.03], push: 2.6, tail: 0.85, barrel: [1350, 1.1], steel: [[0.034, 3300 * r(0.95, 1.05), 0.14]] }), 5) },
  rifle: { cook: steps((r, i) => gun({ len: 1.35, seed: 300 + i * 9, crack: 1.4, body: [1.15, 9000 * r(0.94, 1.06), 420, 0.066], low: [1.05, 200, 52, 0.075], push: 2.8, tail: 1.5, barrel: [760, 0.8], steel: [[0.38, 2100, 0.13], [0.43, 2700, 0.1], [0.55, 1900, 0.14]] }), 3) },
  shotgun: { cook: steps((r, i) => gun({ len: 1.05, seed: 400 + i * 9, crack: 1.1, body: [1.5, 5200 * r(0.93, 1.07), 240, 0.095], low: [1.35, 168, 41, 0.11], push: 3.2, tail: 1.15, barrel: [520, 0.9], steel: [[0.33, 1500, 0.2], [0.352, 2300, 0.12], [0.455, 1250, 0.24], [0.475, 1900, 0.14]] }), 3) },
  launcher: { cook: steps((r, i) => finish(sum(0.8, [thump(0.8, 240 * r(0.95, 1.05), 82, 0.035, 0.08), 0.6], [hit(filt(noise(0.8, 500 + i), 'bp', fall(1300, 300, 0.05), 1.2), 0.07), 2.8], [ring(0.8, [[152, 0.32, 0.5], [303, 0.2, 0.3], [458, 0.14, 0.2]]), 0.6], [click(1300, 7 + i, 0.02), 0.22, 0.27], [click(1900, 9 + i, 0.014), 0.16, 0.33])), 2) },
  crossbow: { cook: steps((r, i) => finish(sum(0.5, [pluck(0.5, 118 * r(0.96, 1.05), { bright: 0.7, damp: 0.5, ring: 0.24, pick: 0.3, seed: 600 + i }), 0.9], [click(640, 5 + i, 0.02), 0.7], [click(1180, 8 + i, 0.012), 0.5, 0.004], [shape(filt(noise(0.3, 601 + i), 'bp', fall(5200, 1700, 0.09), 1.6), t => clamp(t / 0.012) * Math.exp(-t / 0.055)), 0.9, 0.012], [thump(0.3, 160, 80, 0.02, 0.035), 0.6])), 3) },
  needles: { cook: steps((r, i) => finish(sum(0.3, ...[0, 0.026, 0.055].map((at, k): [Buf, number, number] => [shape(filt(noise(0.16, 650 + i * 5 + k), 'bp', fall(7600 * r(0.93, 1.07), 2900, 0.05), 2.2), t => clamp(t / 0.006) * Math.exp(-t / 0.028)), 1 - k * 0.15, at]), [click(3100 * r(0.96, 1.04), 660 + i, 0.03), 0.35, 0.09]), 1, 0.05), 4) },
  /** Three needles into the ground, and the thread between them goes tight. Then the thread gives. */
  sewn: { cook: steps((r, i) => finish(sum(0.42, ...[0, 0.03, 0.058].flatMap((at, k): [Buf, number, number][] => [[thump(0.14, 260 * r(0.9, 1.1), 96, 0.012, 0.022), 0.8 - k * 0.15, at], [click(2500 * r(0.92, 1.08) + k * 420, 670 + i * 5 + k, 0.014), 0.55 - k * 0.1, at]]), [pluck(0.36, 392 * r(0.97, 1.04), { bright: 0.85, damp: 0.6, ring: 0.13, pick: 0.2, seed: 680 + i }), 0.85, 0.07]), 1, 0.06), 4) },
  snap: { cook: steps((r, i) => finish(sum(0.2, [click(3600 * r(0.93, 1.07), 690 + i, 0.006), 0.7], [pluck(0.18, 740 * r(0.95, 1.06), { bright: 0.9, damp: 0.8, ring: 0.05, pick: 0.15, seed: 695 + i }), 0.7]), 1, 0.05), 3) },
  flamer: { cook: steps((_, i) => { const x = filt(noise(0.62, 700 + i), 'lp', line([0, 700], [0.12, 1900], [0.62, 420]), 0.8); add(x, filt(noise(0.62, 710 + i), 'bp', 210, 1), 0, 1.5); return finish(drive(shape(x, t => clamp(t / 0.07) * clamp((0.62 - t) / 0.36) * (0.72 + 0.28 * Math.sin(t * 131 + 4 * Math.sin(t * 37 + i)))), 2), 1, 0.05) }, 4) },
  coil: { cook: steps((r, i) => { const x = saw(0.5, t => 100 + 14 * Math.sin(t * 190), 0.2); drive(x, 5); filt(x, 'hp', 700); shape(x, t => Math.exp(-t / 0.13) * (Math.sin(t * 1700 + 9 * Math.sin(t * 610)) > -0.2 ? 1 : 0.15)); add(x, scatter(0.5, 46, 0, 0.26, 800 + i, q => filt(hit(noise(0.01, Math.floor(q(1, 9999))), 0.0009), 'hp', q(2000, 6000)), 1.5), 0, 1.7); add(x, hit(sine(0.5, fall(3400 * r(0.9, 1.1), 180, 0.035)), 0.05), 0, 0.5); return finish(filt(x, 'hp', 160)) }, 3) },
  fists: { cook: steps((r, i) => finish(shape(filt(noise(0.2, 900 + i), 'bp', line([0, 380], [0.075, 1500 * r(0.85, 1.15)], [0.2, 420]), 1.3), t => Math.sin(Math.PI * clamp(t / 0.17)) ** 2)), 3) },
  thud: { cook: steps((r, i) => finish(drive(sum(0.34, [thump(0.34, 230 * r(0.9, 1.1), 74, 0.018, 0.045), 0.6], [filt(hit(noise(0.05, 920 + i), 0.006), 'bp', 1500, 0.8), 2], [scatter(0.2, 5, 0.004, 0.05, 930 + i, q => click(q(500, 1300), Math.floor(q(1, 999)), 0.005)), 0.5], [flesh(0.3, 940 + i, 1), 0.5]), 2.2)), 4) },
  hit: { cook: steps((_, i) => flesh(0.32, 1000 + i * 13, 0.85), 5) },
  kill: { cook: steps((_, i) => burst(0.75, 1100 + i * 13, 1), 5) },
  killbig: { cook: steps((_, i) => burst(1.5, 1200 + i * 13, 1.9), 3) },
  blast: { cook: steps((_, i) => explosion(1.4, 1300 + i * 13, 0.75), 3) },
  boom: { cook: steps((_, i) => explosion(2.6, 1400 + i * 13, 1.5), 2) },
  bite: { cook: steps((_, i) => finish(drive(sum(0.42, [scatter(0.3, 9, 0, 0.12, 1500 + i, q => filt(hit(noise(0.03, Math.floor(q(1, 9999))), 0.004), 'bp', q(700, 2600), 2.4), 0.8), 1.5], [flesh(0.4, 1510 + i, 0.9), 0.6], [voice({ len: 0.4, seed: 1520 + i, rough: 1, breath: 0.5, size: 1.05, pitch: line([0, 150], [0.12, 105], [0.4, 80]), loud: t => clamp(t / 0.02) * Math.exp(-t / 0.12), mouth: [[0, 'ae'], [0.4, 'er']], push: 2.4 }), 0.55]), 1.8)), 3) },
  /** Your own heart, for a moment. */
  heart: { cook: [() => finish(sum(0.7, [thump(0.4, 92, 40, 0.03, 0.07), 1], [thump(0.4, 78, 38, 0.03, 0.08), 0.75, 0.2], [filt(hit(noise(0.1, 3), 0.02), 'lp', 300), 0.6]))] },
  item: { cook: [() => finish(sum(0.5, [ring(0.5, [[1046.5, 0.42, 1], [2093 * 1.003, 0.26, 0.4], [3490, 0.12, 0.25], [5230, 0.06, 0.12]]), 1], [bubble(780, 1.3, 0.012), 0.5], [filt(hit(noise(0.01, 4), 0.0012), 'hp', 3000), 0.2]), 1, 0.05)] },
  cash: { cook: [() => finish(sum(1.1, [click(2600, 3, 0.014), 0.7], [click(1700, 5, 0.018), 0.6, 0.07], [ring(1.1, [[2093, 1, 1], [2637, 0.9, 0.7], [4186, 0.5, 0.4], [5588, 0.35, 0.3]], 4), 0.5, 0.11], [scatter(0.6, 9, 0.12, 0.42, 6, q => click(q(3800, 6800), Math.floor(q(1, 999)), 0.009)), 0.5]), 1, 0.2)] },
  card: { cook: steps((r, i) => finish(sum(0.22, [shape(filt(noise(0.2, 30 + i), 'bp', line([0, 1600], [0.06, 4200 * r(0.9, 1.1)], [0.2, 2200]), 1), t => clamp(t / 0.02) * Math.exp(-t / 0.045)), 1], [click(1500, 31 + i, 0.006), 0.4, 0.055])), 3) },
  crate: { cook: [() => { const x = buf(1.9); add(x, shape(sine(1, t => 1750 - 1150 * t ** 1.3), t => clamp(t / 0.25) * 0.5 * (1 + 0.15 * Math.sin(t * 60))), 0, 0.22); add(x, shape(filt(noise(1, 40), 'bp', t => 2600 - 1700 * t, 2), t => clamp(t / 0.5) ** 2), 0, 0.35); add(x, sum(0.9, [thump(0.9, 150, 60, 0.04, 0.09), 0.8], [filt(hit(noise(0.4, 41), 0.05), 'lp', 2200), 1.8], [ring(0.5, [[212, 0.2, 1], [347, 0.16, 0.8], [590, 0.1, 0.6], [905, 0.07, 0.5]], 5), 0.6], [scatter(0.7, 14, 0.03, 0.5, 42, q => ring(0.08, [[q(380, 1400), 0.05, 1], [q(1500, 2600), 0.03, 0.5]], Math.floor(q(1, 99)))), 0.45]), 0.98, 1); return finish(drive(x, 1.5), 1, 0.1) }] },
  wood: { cook: steps((_, i) => finish(sum(0.6, [scatter(0.5, 10, 0, 0.16, 50 + i, q => ring(0.09, [[q(300, 1200), 0.07, 1], [q(1300, 3000), 0.04, 0.6]], Math.floor(q(1, 99))), 1.4), 1], [filt(hit(noise(0.2, 51 + i), 0.02), 'bp', 1900, 0.7), 0.9], [thump(0.4, 170, 70, 0.02, 0.05), 0.7])), 2) },
  splash: { cook: steps((r, i) => finish(sum(0.4, [shape(filt(noise(0.4, 60 + i), 'bp', fall(3200 * r(0.8, 1.2), 900, 0.08), 0.9), t => clamp(t / 0.012) * Math.exp(-t / 0.07)), 1], [scatter(0.4, 12, 0.02, 0.24, 61 + i, q => bubble(q(420, 1700), q(0.4, 2), q(0.005, 0.014))), 0.9])), 4) },
  stepdirt: { cook: steps((r, i) => finish(sum(0.18, [scatter(0.16, 16, 0, 0.07, 70 + i, q => filt(hit(noise(0.02, Math.floor(q(1, 9999))), 0.0022), 'bp', q(900, 4200), 1.4)), 1], [thump(0.15, 120 * r(0.9, 1.1), 70, 0.02, 0.02), 0.7])), 4) },
  steproad: { cook: steps((r, i) => finish(sum(0.14, [filt(hit(noise(0.05, 80 + i), 0.006), 'bp', 1500 * r(0.85, 1.15), 1), 1], [thump(0.12, 165, 90, 0.01, 0.014), 0.8], [filt(hit(noise(0.06, 81 + i), 0.02), 'hp', 3000), 0.14])), 4) },
  stepsand: { cook: steps((r, i) => finish(shape(filt(filt(noise(0.2, 90 + i), 'bp', line([0, 1700], [0.2, 900 * r(0.8, 1.2)]), 0.7), 'lp', 3600), t => clamp(t / 0.03) * Math.exp(-t / 0.05) * (0.7 + 0.3 * Math.sin(t * 400)))), 4) },
  stepsnow: { cook: steps((r, i) => finish(sum(0.26, [scatter(0.24, 40, 0, 0.13, 95 + i, q => filt(hit(noise(0.012, Math.floor(q(1, 9999))), 0.0016), 'bp', q(1400, 3600) * r(0.9, 1.1), 3), 0.9), 1], [shape(filt(noise(0.2, 96 + i), 'bp', 700, 1), t => Math.sin(Math.PI * clamp(t / 0.14))), 0.35])), 4) },
  /** A bus, and everything a bus does. */
  horn: { cook: [() => { const x = buf(1.75); add(x, horn(0.24, [233, 294, 349])); add(x, horn(1.15, [233, 294, 349]), 0.38); return x }] },
  engine: { low: true, cook: [() => engine(15, 21, 1)] },
  brake: { cook: [() => finish(sum(1.5, [shape(filt(filt(noise(1.5, 22), 'hp', fall(2600, 1100, 0.3)), 'lp', 5200), t => clamp(t / 0.02) * Math.exp(-t / 0.22)), 1], [shape(filt(noise(1.5, 23), 'bp', 2600, 0.7), t => t < 0.75 ? 0 : Math.exp(-(t - 0.75) / 0.1)), 0.5], [shape(sine(0.7, t => 2350 - 260 * t + 12 * Math.sin(t * 90)), t => clamp(t / 0.1) * clamp((0.7 - t) / 0.3)), 0.1]), 1, 0.1)] },
  door: { cook: [() => finish(sum(0.9, [shape(filt(noise(0.5, 24), 'bp', 2300, 0.8), t => clamp(t / 0.02) * Math.exp(-t / 0.14)), 1], [click(420, 25, 0.03), 0.7, 0.36], [thump(0.3, 140, 60, 0.02, 0.05), 0.9, 0.36]), 1, 0.1)] },
  bump: { cook: steps((_, i) => finish(drive(sum(1.5, [thump(0.6, 130, 38, 0.04, 0.13), 1.5], [hit(filt(noise(0.7, 26 + i), 'lp', fall(5200, 260, 0.09)), 0.11), 1.6], [ring(1.5, Array.from({ length: 22 }, (_, j): [number, number, number] => { const r = rand(j + i * 40 + 1); return [r(210, 3400), r(0.2, 0.9), r(0.2, 1)] }), 6 + i), 0.16], [scatter(1.2, 26, 0.06, 0.8, 27 + i, q => click(q(2600, 7200), Math.floor(q(1, 999)), q(0.004, 0.014)), 1.6), 0.5]), 1.8), 1, 0.2), 2) },
  /** What comes down the road, out of the sea, off the mountain. */
  truck: { low: true, cook: [() => engine(27.5, 33, 1.6)] },
  airhorn: { cook: [() => horn(1.5, [277, 330, 415])] },
  water: { low: true, cook: [() => wind(5, 34, [[90, 190, 0.8, 1.6, 0.5], [380, 900, 0.7, 1.1, 0.35], [1500, 3400, 0.6, 0.55, 0.25]])] },
  slide: { low: true, cook: [() => { const x = wind(5, 35, [[45, 95, 1, 2.4, 0.4], [140, 420, 0.8, 1.2, 0.22], [900, 2400, 0.7, 0.3, 0.2]]); return drive(x, 1.6) }] },
  icecrack: { cook: [() => finish(sum(1.6, [filt(hit(noise(0.05, 36), 0.003), 'hp', 900), 1], [shape(sine(0.6, fall(2600, 240, 0.045)), t => Math.exp(-t / 0.09)), 0.9], [shape(sine(0.6, fall(3300, 310, 0.06)), t => Math.exp(-t / 0.07)), 0.5, 0.13], [explosion(1.4, 37, 0.5), 0.4]), 1, 0.2)] },
  /** The places, when nobody is shooting. */
  airmeadow: { low: true, cook: [() => { const x = wind(9, 51, [[180, 420, 0.9, 1, 1.7], [700, 1500, 0.8, 0.22, 1.1]]); const c = buf(9), r = rand(8); for (let t = 0.2; t < 8.4; t += r(0.55, 1.1)) add(c, shape(sine(0.4, 4150 * r(0.995, 1.005)), q => Math.max(0, Math.sin(q * 2 * Math.PI * 27)) ** 2 * Math.sin(Math.PI * clamp(q / 0.4))), t, r(0.03, 0.07)); return finish(add(x, c), 1, 0.001) }] },
  airshore: { low: true, cook: [() => { const s = 11, x = buf(s + 1.5), swell = (at: number, p: number) => (t: number) => { const u = ((t - at) % p + p) % p; return u < p * 0.42 ? (u / (p * 0.42)) ** 2.2 : Math.exp(-(u - p * 0.42) / (p * 0.16)) }, a = swell(0, 5.5), b = swell(2.1, 11); add(x, shape(filt(noise(s + 1.5, 52), 'lp', t => 260 + 2100 * a(t)), t => 0.16 + 0.84 * a(t))); add(x, shape(filt(noise(s + 1.5, 53), 'lp', t => 220 + 1500 * b(t)), t => 0.1 + 0.8 * b(t))); add(x, shape(filt(noise(s + 1.5, 54), 'hp', 3000), t => a(t + 0.35) ** 1.5), 0, 0.16); return finish(loop(x, 1.5), 1, 0.001) }] },
  airsnow: { low: true, cook: [() => wind(10, 55, [[330, 980, 9, 0.8, 1.1], [620, 1500, 12, 0.4, 0.8], [160, 420, 0.7, 0.9, 1.4], [1800, 3200, 0.8, 0.05, 0.7]])] },
  birdmeadow: { cook: [() => { const s = 1.5; return finish(shape(filt(add(saw(s, t => (3150 - 950 * t / s + 60 * Math.sin(t * 160)) * (1 - 0.35 * Math.exp(-t / 0.05)), 0.5), noise(s, 56), 0, 0.5), 'bp', t => 3000 - 800 * t, 2), t => clamp(t / 0.04) * clamp((s - t) / 1.1) ** 1.4)) }, () => { const x = buf(1.3); [0, 0.36, 0.72].forEach((at, i) => add(x, voice({ len: 0.26, seed: 57 + i, rough: 1, breath: 0.4, size: 0.62, pitch: line([0, 470], [0.1, 560], [0.26, 430]), loud: t => clamp(t / 0.02) * clamp((0.26 - t) / 0.1), mouth: [[0, 'ae'], [0.26, 'ah']], push: 2.6 }), at, 1 - i * 0.12)); return finish(x) }] },
  birdshore: { cook: steps((r, i) => { const x = buf(2.3); let t = 0; for (let k = 0; k < 4 + i; k++) { const l = k ? r(0.24, 0.32) : 0.55, f = (k ? 1180 : 960) * r(0.95, 1.05); add(x, voice({ len: l, seed: 60 + k + i * 9, rough: 0.35, breath: 0.25, size: 0.5, pitch: line([0, f * 0.8], [l * 0.35, f * 1.35], [l, f * 0.85]), loud: q => clamp(q / 0.03) * clamp((l - q) / (l * 0.5)), mouth: [[0, 'ee'], [l * 0.4, 'ae'], [l, 'ah']], push: 2 }), t, k ? 0.8 : 1); t += l + r(0.05, 0.1) } return finish(x) }, 2) },
  birdsnow: { cook: [() => { const x = buf(1.4); [0, 0.45].forEach((at, i) => add(x, voice({ len: 0.36, seed: 58 + i, rough: 0.9, breath: 0.3, size: 0.75, pitch: line([0, 260], [0.1, 330], [0.36, 240]), loud: t => clamp(t / 0.03) * clamp((0.36 - t) / 0.15), mouth: [[0, 'oh'], [0.36, 'ah']], push: 2.4 }), at)); return finish(x) }] },
  /** Two fingers in the mouth: somebody is out there and wants you to come. */
  call: { cook: [() => { const f = line([0, 1500], [0.09, 2150], [0.24, 2150], [0.27, 1500], [0.34, 1650], [0.5, 2750], [0.62, 2500]), x = sine(0.7, f); add(x, filt(noise(0.7, 59), 'bp', f, 7), 0, 0.5); return finish(shape(x, t => clamp(t / 0.03) * (t > 0.24 && t < 0.31 ? 0.12 : 1) * clamp((0.66 - t) / 0.08))) }] },
}
for (const k of Object.keys(THROATS) as ZKind[]) SFX[`groan-${k}`] = { cook: Array.from({ length: THROATS[k].len > 1.8 ? 2 : k === 'walker' ? 6 : 3 }, (_, i) => () => throat(k, i + 1)), low: THROATS[k].low < 70 }

/** Loudness on the way out, how much of the hills comes back, and how soon the same thing may sound again. */
export const MIX: Record<string, [gain: number, hills: number, again: number]> = {
  pistol: [0.34, 0.35, 0.05], smg: [0.2, 0.18, 0.045], rifle: [0.42, 0.6, 0.06], shotgun: [0.5, 0.5, 0.06], launcher: [0.5, 0.3, 0.05], crossbow: [0.42, 0.18, 0.05], needles: [0.24, 0.1, 0.05], sewn: [0.36, 0.1, 0.06], snap: [0.14, 0.05, 0.08], flamer: [0.17, 0.08, 0.09], coil: [0.24, 0.25, 0.06], fists: [0.2, 0, 0.05], thud: [0.42, 0.12, 0.04],
  hit: [0.15, 0.03, 0.035], kill: [0.27, 0.1, 0.04], killbig: [0.5, 0.25, 0.08], blast: [0.55, 0.45, 0.06], boom: [0.85, 0.7, 0.1], bite: [0.42, 0.1, 0.08], heart: [0.7, 0, 0.4],
  item: [0.13, 0.06, 0.03], cash: [0.26, 0.1, 0.1], card: [0.3, 0.05, 0.03], crate: [0.5, 0.35, 0.2], wood: [0.45, 0.2, 0.1], splash: [0.11, 0.03, 0.07],
  stepdirt: [0.07, 0, 0.12], steproad: [0.055, 0.02, 0.12], stepsand: [0.075, 0, 0.12], stepsnow: [0.09, 0, 0.12],
  horn: [0.34, 0.7, 0.5], brake: [0.22, 0.15, 0.5], door: [0.34, 0.1, 0.5], bump: [0.6, 0.45, 0.2], airhorn: [0.34, 0.9, 0.5], icecrack: [0.5, 0.8, 0.5], call: [0.17, 0.7, 0.4],
  birdmeadow: [0.05, 0.9, 2], birdshore: [0.06, 0.7, 2], birdsnow: [0.055, 1, 2],
  'groan-walker': [0.17, 0.2, 0.12], 'groan-turned': [0.26, 0.45, 0.12], 'groan-crawler': [0.15, 0.12, 0.12], 'groan-runner': [0.2, 0.25, 0.12], 'groan-bloat': [0.24, 0.2, 0.12], 'groan-stilt': [0.17, 0.7, 0.12], 'groan-surfer': [0.17, 0.2, 0.12], 'groan-diver': [0.28, 0.25, 0.12], 'groan-skier': [0.18, 0.3, 0.12], 'groan-climber': [0.27, 0.35, 0.12],
  'groan-heap': [0.55, 0.7, 0.4], 'groan-hull': [0.55, 0.7, 0.4], 'groan-snowball': [0.55, 0.7, 0.4],
}
export const GUNS: Record<Cls, string> = { pistol: 'pistol', crossbow: 'crossbow', fists: 'fists', smg: 'smg', flamer: 'flamer', rifle: 'rifle', coil: 'coil', shotgun: 'shotgun', launcher: 'launcher', medic: 'pistol', needles: 'needles' }
export type { Mod }
export { half }
