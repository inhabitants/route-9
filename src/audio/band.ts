// The band: every instrument, one recipe each, cooked once while the title is on screen.
import { add, bell, buf, type Buf, drive, fall, filt, finish, hit, hz, line, noise, pluck, rand, ring, saw, scatter, shape, sine, sum, weigh } from './dsp'

export interface Sample { data: Buf; rate: number }
/** An instrument that plays notes: which ones get cooked, and how. The ones in between are bent from the nearest. */
interface Player { from: number; to: number; step: number; low?: boolean; cook: (m: number) => Buf }
/** What makes it a guitar and not a marimba: how long the high notes inside the note last, and how hard the valves work. */
export const TONE = { damp: 0.07, side: 0.35, flat: 1.6, drive: 2.4, lean: 0.25, scrape: 0.32, pull: 0.6, hear: 0.23, pick: 0.13, open: 0.62, cab: 5000, mid: 0.2, peak: 0.6, weigh: 0.75, stiff: 0.5, vib: 4 }
const guitar = (m: number, len: number, mute: boolean): Buf => {
  const f = hz(m), x = buf(len), damp = mute ? 0.5 : Math.min(0.42, TONE.damp + f / 4200), wob = mute ? undefined : (t: number) => 10 * Math.exp(-t / 0.03) + TONE.vib * Math.sin(t * 34) * Math.min(1, Math.max(0, t - 0.2) * 4)
  // A string swings up and down, and also sideways: a little flat, and gone sooner. That is why a real note blooms and then sings.
  for (const [d, k, rg] of [[0, 1, 1], [-TONE.flat, 0.7, TONE.side]] as const) add(x, pluck(len, f * 2 ** (d / 1200), { bright: mute ? 0.34 : TONE.open, damp, ring: (mute ? 0.4 : Math.max(2.6, 8 - f / 130)) * rg, pick: TONE.pick, hear: TONE.hear, seed: m, pull: TONE.pull, stiff: TONE.stiff, bend: wob }), 0, k)
  finish(weigh(x, f * TONE.weigh))
  add(x, filt(hit(noise(0.03, m + 300), 0.0028), 'bp', 3100, 0.8), 0, mute ? 0.3 : TONE.scrape)
  filt(x, 'hp', 120)
  bell(x, 620, 0.9, -0.2); bell(x, 1700, 0.9, TONE.mid); finish(x)
  for (let i = 0; i < x.length; i++) { const v = x[i]! * (mute ? 1.6 : TONE.drive); x[i] = Math.tanh(v + TONE.lean * v * v * Math.exp(-v * v)) } // a warm valve leans to one side
  bell(x, 2600, 1.2, TONE.peak); bell(x, 115, 1.4, 0.4)
  return finish(filt(filt(filt(x, 'hp', 85), 'lp', TONE.cab, 0.9), 'lp', TONE.cab * 1.25, 0.6), 0.9, 0.1)
}
export const PLAYERS = {
  /** A long-necked twanging guitar: the voice of the road. */
  gtr: { from: 40, to: 82, step: 3, cook: m => guitar(m, 2.2, false) },
  /** The same one under the palm of the hand. */
  chug: { from: 40, to: 70, step: 3, cook: m => guitar(m, 0.45, true) },
  bass: { from: 28, to: 52, step: 3, low: true, cook: m => { const f = hz(m), x = pluck(1.1, f, { bright: 0.42, damp: 0.36, ring: 1.9, pick: 0.17, hear: 0.3, seed: m, pull: 0.6, stiff: 0.6 }); finish(weigh(x, f * 1.5)); add(x, hit(sine(1.1, f), 0.42, 0.006), 0, 0.12); bell(x, 750, 1, 0.9); drive(x, 2.2); return finish(filt(filt(x, 'hp', 48), 'lp', 3200), 0.95, 0.06) } },
  /** Wood and gut, for the cold. */
  upright: { from: 28, to: 52, step: 3, low: true, cook: m => { const f = hz(m), x = pluck(1.2, f, { bright: 0.14, damp: 0.5, ring: 1.5, pick: 0.3, seed: m + 1, pull: 0.5, stiff: 0.6, bend: t => 26 * Math.exp(-t / 0.04) }); finish(weigh(x, f * 1.5)); add(x, hit(sine(1.2, f), 0.5, 0.01), 0, 0.2); bell(x, 480, 1, 0.8); drive(x, 1.6); add(x, filt(hit(noise(0.05, m), 0.012), 'bp', 900, 1.5), 0, 0.4); return finish(filt(filt(x, 'hp', 48), 'lp', 2200), 0.95, 0.06) } },
  /** The small red organ that lived in every garage in 1965. */
  organ: { from: 48, to: 84, step: 4, low: true, cook: m => { const vib = (t: number) => hz(m) * 2 ** (11 * Math.sin(t * 41) / 1200), x = saw(1.5, vib, 0.5); add(x, saw(1.5, t => vib(t) * 2, 0.25), 0, 0.5); add(x, sine(1.5, t => vib(t) * 4), 0, 0.25); filt(filt(x, 'hp', 260), 'lp', 3800); bell(x, 1400, 1.5, 0.8); return finish(shape(x, line([0, 0], [0.008, 1], [1.38, 0.92], [1.5, 0])), 0.6) } },
  /** Somebody walking alone. Mostly pure tone, a little breath, and the note arrives from below. */
  whistle: { from: 74, to: 94, step: 4, cook: m => {
    const f = hz(m), r = rand(m), drift = Array.from({ length: 12 }, () => r(-7, 7)), wob = line(...drift.map((v, i): [number, number] => [i * 0.2, v]))
    const p = (t: number) => f * 2 ** ((-140 * Math.exp(-t / 0.035) + wob(t) + 24 * Math.sin(t * 35) * Math.min(1, Math.max(0, t - 0.18) * 3)) / 1200)
    const env = line([0, 0], [0.05, 0.85], [0.25, 1], [1.7, 0.8], [2.1, 0]), x = sine(2.1, p)
    add(x, sine(2.1, t => p(t) * 2), 0, 0.055); add(x, sine(2.1, t => p(t) * 3), 0, 0.012)
    add(x, filt(noise(2.1, m), 'bp', p, 9), 0, 0.30); add(x, filt(noise(2.1, m + 1), 'bp', 5200, 0.8), 0, 0.018)
    return finish(shape(x, env), 0.8)
  } },
  /** Two trumpets that never quite agree. */
  brass: { from: 57, to: 81, step: 4, cook: m => {
    const f = hz(m), x = buf(1.5)
    ;[[1, -6, 0], [0.85, 7, 0.013], [0.6, 1, 0.024]].forEach(([k, d, late], n) => {
      const r = rand(m * 3 + n), drift = line(...Array.from({ length: 10 }, (_, i): [number, number] => [i * 0.17, r(-6, 6)])), w = r(31, 36)
      const one = saw(1.45, t => f * 2 ** ((d! + drift(t) - 75 * Math.exp(-t / 0.022) + 15 * Math.sin(t * w) * Math.min(1, Math.max(0, t - 0.3) * 3)) / 1200), 0, n / 3)
      // The harder they blow the brighter it gets: the brightness opens after the sound does, and wavers.
      filt(one, 'lp', t => f * 1.2 + line([0, 200], [0.045, 3300], [0.16, 2000], [1.05, 1700], [1.4, 300])(t) * (1 + 0.13 * Math.sin(t * w + 1)), 0.75)
      add(one, filt(noise(1.45, m + n), 'bp', 2100, 0.8), 0, 0.035)
      add(x, shape(one, line([0, 0], [0.034, 1], [0.13, 0.76], [1.02, 0.7], [1.42, 0])), late!, k!)
    })
    filt(x, 'hp', 210); bell(x, 1180, 1.8, 0.8); bell(x, 2400, 2, 0.4)
    return finish(x, 0.8)
  } },
  /** Ice you can play. */
  glock: { from: 72, to: 96, step: 4, cook: m => { const f = hz(m); return finish(sum(1.7, [ring(1.7, [[f, 1.9, 1], [f * 2.756, 0.75, 0.42], [f * 5.404, 0.3, 0.2], [f * 8.93, 0.12, 0.1]])], [filt(hit(noise(0.01, m), 0.0015), 'hp', 3000), 0.3]), 0.8, 0.2) } },
  /** Far-off strings, as wide as the valley. */
  pad: { from: 48, to: 76, step: 4, low: true, cook: m => {
    const x = buf(4.2), r = rand(m)
    for (let i = 0; i < 5; i++) { const d = (i - 2) * 6, w = r(3.8, 5.6), a = r(0, 6); add(x, saw(4.2, t => hz(m) * 2 ** ((d + 6 * Math.sin(t * w + a)) / 1200), 0, r()), 0, 0.3) }
    filt(filt(x, 'lp', line([0, 500], [1.6, 1700], [4.2, 700])), 'hp', 180); bell(x, 900, 1.2, 0.5)
    return finish(shape(x, line([0, 0], [0.5, 0.8], [1.6, 1], [3.1, 0.9], [4.2, 0])), 0.7)
  } },
} satisfies Record<string, Player>
export type Pitched = keyof typeof PLAYERS

const drum = (len: number, from: number, to: number, bendT: number, tau: number, skin: number, seed: number, tone = 1): Buf => {
  const x = hit(sine(len, fall(from, to, bendT)), tau, 0.0012)
  add(x, hit(sine(len, fall(from * 1.62, to * 1.59, bendT)), tau * 0.6), 0, 0.6 * tone)
  add(x, filt(hit(noise(len, seed), 0.02), 'lp', 3800), 0, skin)
  return finish(drive(x, 1.6), 0.95, 0.04)
}
/** A cymbal is a hundred wrong notes at once: the low ones stay, the high ones leave first. */
const plate = (len: number, tau: number, seed: number, low: number, air: number): Buf => {
  const r = rand(seed * 31), modes = Array.from({ length: len > 1 ? 110 : 60 }, (): [number, number, number] => { const f = low * (15500 / low) ** (r() ** 0.8); return [f, tau * 7 * (low / f) ** 0.55 * r(0.6, 1.3), r(0.3, 1) * Math.min(1, (f / (low * 1.8)) ** 1.2)] })
  const x = ring(len, modes, seed)
  finish(x)
  add(x, hit(filt(filt(noise(len, seed), 'hp', low * 1.4), 'lp', 13500), tau * 0.55), 0, air * 0.32)
  return shape(x, t => Math.min(1, t / 0.0012))
}
const wood = (f: number, len: number, seed: number): Buf => finish(sum(len, [ring(len, [[f, len * 0.9, 1], [f * 2.42, len * 0.4, 0.5], [f * 4.1, len * 0.2, 0.25]])], [filt(hit(noise(0.01, seed), 0.002), 'bp', f * 2, 1), 0.6]), 0.9)
const jingle = (len: number, n: number, spread: number, tau: number, seed: number, lo = 5200, hi = 10500): Buf => finish(filt(scatter(len, n, 0, spread, seed, r => hit(ring(tau * 5, [[r(lo, hi), tau * 6, 1], [r(lo, hi) * 1.31, tau * 4, 0.6]], Math.floor(r(1, 999))), tau), 1.4), 'hp', 3500), 0.9)

/** Things you hit: one sound each. */
export const DRUMS = {
  kick: () => { const x = hit(sine(0.32, fall(210, 58, 0.022)), 0.085, 0.001); add(x, filt(hit(noise(0.03, 1), 0.006), 'bp', 2900, 0.7), 0, 1.1); add(x, hit(sine(0.32, fall(420, 160, 0.01)), 0.03), 0, 0.5); return finish(filt(drive(x, 2.4), 'hp', 45), 1, 0.05) },
  snare: () => {
    const shell = ring(0.4, [[186, 0.22, 1], [278, 0.16, 0.5], [331, 0.17, 0.75], [418, 0.12, 0.4], [502, 0.1, 0.4], [637, 0.08, 0.3], [840, 0.06, 0.25]], 2)
    const wires = filt(filt(noise(0.4, 2), 'hp', 1300, 0.8), 'lp', fall(9500, 4200, 0.07)); bell(wires, 2100, 1.4, 0.7); bell(wires, 4700, 1.6, 0.6)
    shape(wires, t => t < 0.0025 ? 0.25 : Math.exp(-(t - 0.0025) / 0.042) + 0.28 * Math.exp(-t / 0.11)) // the wires answer a moment after the stick
    return finish(drive(sum(0.4, [finish(shell), 0.62], [finish(wires), 0.62], [filt(hit(noise(0.02, 3), 0.0018), 'bp', 2900, 0.6), 0.9]), 1.35), 0.95, 0.06)
  },
  /** A wire brush on the same drum. */
  brush: () => finish(shape(filt(filt(noise(0.17, 4), 'hp', 1900), 'lp', 7400), line([0, 0], [0.012, 1], [0.05, 0.45], [0.17, 0])), 0.8),
  sweep: () => finish(shape(filt(filt(noise(0.62, 5), 'bp', line([0, 2300], [0.3, 4300], [0.62, 2600]), 0.7), 'hp', 1300), line([0, 0], [0.24, 1], [0.62, 0])), 0.7),
  rim: () => wood(1720, 0.07, 6),
  hat: () => finish(plate(0.12, 0.022, 7, 3400, 0.9), 0.7),
  open: () => finish(plate(0.6, 0.12, 8, 3000, 0.9), 0.7, 0.08),
  ride: () => { const x = plate(1.6, 0.36, 9, 900, 0.18); add(x, ring(1.6, [[2470, 1.3, 0.4], [3390, 1, 0.3], [4610, 0.8, 0.25]], 3), 0, 0.3); add(x, filt(hit(noise(0.02, 10), 0.0015), 'bp', 5200, 0.7), 0, 0.9); return finish(filt(x, 'hp', 700), 0.7, 0.3) },
  crash: () => finish(shape(filt(plate(2.2, 0.55, 11, 480, 1.5), 'hp', 420), t => 0.55 + 0.45 * Math.min(1, t / 0.03)), 0.8, 0.5),
  tomhi: () => drum(0.4, 260, 178, 0.03, 0.11, 0.3, 12),
  tommid: () => drum(0.5, 190, 124, 0.035, 0.15, 0.28, 13),
  tomlow: () => drum(0.65, 140, 84, 0.04, 0.2, 0.26, 14),
  timp: () => { const x = hit(ring(1.6, [[73.4, 1.7, 1], [110, 1.3, 0.6], [146, 1, 0.4], [183, 0.7, 0.25]]), 0.5, 0.004); add(x, filt(hit(noise(0.08, 15), 0.02), 'lp', 900), 0, 0.8); return finish(drive(x, 1.4), 0.95, 0.1) },
  bongohi: () => drum(0.2, 520, 412, 0.012, 0.045, 0.35, 16, 0.7),
  bongolow: () => drum(0.28, 370, 292, 0.014, 0.07, 0.3, 17, 0.7),
  /** Hooves, or two halves of a coconut. */
  hoofa: () => wood(920, 0.11, 18),
  hoofb: () => wood(690, 0.13, 19),
  tamb: () => jingle(0.22, 16, 0.05, 0.022, 20),
  shaker: () => finish(shape(filt(filt(noise(0.09, 21), 'bp', 6800, 1.1), 'hp', 3600), line([0, 0], [0.03, 1], [0.09, 0])), 0.6),
  sleigh: () => jingle(0.42, 26, 0.09, 0.045, 22, 3900, 7800),
  clap: () => { const x = buf(0.24); [0, 0.011, 0.021].forEach((d, i) => add(x, hit(noise(0.2, 23 + i), i === 2 ? 0.05 : 0.006), d, i === 2 ? 0.9 : 0.7)); return finish(filt(filt(x, 'bp', 1450, 1), 'hp', 700), 0.9) },
} satisfies Record<string, () => Buf>
export type Drum = keyof typeof DRUMS
export type Inst = Pitched | Drum

/** How long a note takes to leave once the hand lets go. */
export const LEAVE: Partial<Record<Inst, number>> = { gtr: 0.16, chug: 0.05, bass: 0.05, upright: 0.09, organ: 0.035, whistle: 0.07, brass: 0.08, glock: 0.5, pad: 0.4 }
/** How much of the wooden room comes with everyone. */
export const ROOM = 0.34
/** Where each one stands, how loud, and how much of the springs it gets. */
export const SEATS: Record<Inst, [gain: number, pan: number, wet: number]> = {
  gtr: [0.66, -0.14, 0.42], chug: [0.5, -0.4, 0.2], bass: [0.26, 0, 0], upright: [0.27, 0, 0.03], organ: [0.15, 0.42, 0.16], whistle: [0.12, 0.12, 0.55], brass: [0.25, 0.3, 0.3], glock: [0.34, 0.22, 0.4], pad: [0.2, -0.1, 0.3],
  kick: [0.4, 0, 0], snare: [0.52, 0.05, 0.1], brush: [0.27, 0.08, 0.05], sweep: [0.09, 0.1, 0.05], rim: [0.26, 0.1, 0.2], hat: [0.17, 0.3, 0], open: [0.18, 0.3, 0.05], ride: [0.29, 0.35, 0.05], crash: [0.33, -0.3, 0.1],
  tomhi: [0.27, -0.25, 0.12], tommid: [0.28, 0.05, 0.12], tomlow: [0.28, 0.3, 0.12], timp: [0.32, 0, 0.2], bongohi: [0.2, 0.35, 0.12], bongolow: [0.24, 0.45, 0.12], hoofa: [0.17, -0.35, 0.16], hoofb: [0.19, -0.28, 0.16], tamb: [0.17, 0.4, 0.05], shaker: [0.14, -0.35, 0], sleigh: [0.15, -0.3, 0.1], clap: [0.2, 0, 0.15],
}

/** Every pot on the stove, in the order they are wanted. */
export const BAND: { name: string; low: boolean; cook: () => Buf }[] = [
  ...Object.entries(DRUMS).map(([n, cook]) => ({ name: n, low: false, cook })),
  ...(Object.entries(PLAYERS) as [string, Player][]).flatMap(([n, p]) => { const l = []; for (let m = p.from; m < p.to + p.step; m += p.step) l.push({ name: `${n}${m}`, low: !!p.low, cook: () => p.cook(m) }); return l }),
]
/** The nearest cooked note, and how far to bend it. */
export function find(i: Inst, m = 0): { name: string; rate: number } {
  const p = (PLAYERS as Record<string, Player>)[i]
  if (!p) return { name: i, rate: 2 ** (m / 12) }
  const top = p.from + Math.ceil((p.to - p.from) / p.step) * p.step, n = Math.max(p.from, Math.min(top, p.from + Math.round((m - p.from) / p.step) * p.step))
  return { name: `${i}${n}`, rate: 2 ** ((m - n) / 12) }
}
