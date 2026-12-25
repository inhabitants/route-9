// The score. One band, three roads: a trail song, a surf song and a winter song, written for this game.
// Nothing here makes a sound: it hands over notes, one bar at a time, and the bar knows how bad things are.
import type { Place } from '../places'
import type { Inst } from './band'
import { rand } from './dsp'

/** `at` and `len` in sixteenths, `m` a midi note. */
export interface Note { at: number; i: Inst; v: number; m?: number; len?: number; /** Starts this many semitones off and slides in. */ slide?: number }
/** `heat` 0 to 1 over a trip. `danger`: a boss is up or something huge is coming. `soft`: nobody is playing. */
export interface Mood { place: Place; heat: number; danger: boolean; soft: boolean }

const PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const pitch = (s: string): number => { const q = /^([A-G])([#b]?)(\d)$/.exec(s)!; return PC[q[1]!]! + (q[2] === '#' ? 1 : q[2] === 'b' ? -1 : 0) + 12 * (Number(q[3]) + 1) }
interface Chord { root: number; tones: number[] }
const chord = (s: string): Chord => {
  const q = /^([A-G])([#b]?)(.*)$/.exec(s)!, root = (PC[q[1]!]! + (q[2] === '#' ? 1 : q[2] === 'b' ? 11 : 0)) % 12, k = q[3]!
  return { root, tones: k === 'm' ? [0, 3, 7] : k === '7' ? [0, 4, 7, 10] : k === 'm7b5' ? [0, 3, 6, 10] : [0, 4, 7] }
}
/** One tune, eight bars, in eighths: "B4:3 D5:1 ..." */
type Tune = { at: number; m: number; len: number }[][]
const tune = (s: string): Tune => s.split('|').map(b => { let at = 0; return b.trim().split(/\s+/).flatMap(w => { const [n, l] = w.split(':') as [string, string], len = Number(l) * 2, o = { at, m: n === 'r' ? 0 : pitch(n), len }; at += len; return n === 'r' ? [] : [o] }) })
const chords = (s: string): Chord[] => s.split(' ').map(chord)

interface Song { bpm: number; key: number; a: Tune; b: Tune; ca: Chord[]; cb: Chord[] }
export const SONGS: Record<Place, Song> = {
  meadow: {
    bpm: 118, key: 40, ca: chords('Em D C D Em G C B7'), cb: chords('Am Em Am Em C G Am B7'),
    a: tune('B4:3 D5:1 E5:4 | D5:2 B4:2 A4:4 | G4:3 A4:1 B4:4 | A4:2 G4:2 D4:4 | B4:3 D5:1 E5:4 | G5:3 F#5:1 D5:4 | E5:3 D5:1 C5:2 B4:2 | B4:6 r:2'),
    b: tune('C5:2 B4:1 A4:1 E5:4 | B4:6 G4:2 | C5:2 D5:1 C5:1 A4:4 | G4:2 F#4:2 E4:4 | E5:3 E5:1 D5:2 C5:2 | D5:3 B4:1 G4:4 | A4:2 B4:2 C5:2 E5:2 | D#5:6 r:2'),
  },
  shore: {
    bpm: 148, key: 45, ca: chords('Am G F E Am G F E'), cb: chords('Dm Am Dm Am F C Dm E'),
    a: tune('E4:3 F4:1 E4:2 C4:2 | D4:3 E4:1 D4:2 B3:2 | C4:3 D4:1 C4:2 A3:2 | B3:2 C4:1 B3:1 G#3:4 | A4:3 B4:1 C5:2 A4:2 | B4:3 A4:1 G4:2 D4:2 | A4:2 G4:1 F4:1 E4:2 F4:2 | E4:6 r:2'),
    b: tune('D4:2 F4:2 A4:4 | G4:2 F4:1 E4:1 C4:4 | D4:2 F4:2 A4:2 B4:2 | C5:4 A4:4 | A4:3 G4:1 F4:4 | G4:3 F4:1 E4:4 | F4:2 E4:2 D4:2 C4:2 | B3:4 E4:2 G#4:2'),
  },
  snow: {
    bpm: 114, key: 38, ca: chords('Dm Bb Gm A Dm F Gm A7'), cb: chords('Bb F Gm Dm Bb F Em7b5 A7'),
    a: tune('D5:2 A4:2 F5:3 E5:1 | D5:4 Bb4:4 | G4:2 Bb4:2 D5:3 C5:1 | C#5:6 A4:2 | D5:2 A4:2 F5:3 G5:1 | A5:4 F5:2 C5:2 | Bb4:2 D5:2 G5:3 F5:1 | E5:4 C#5:4'),
    b: tune('D5:3 C5:1 Bb4:4 | C5:3 A4:1 F4:4 | Bb4:2 A4:2 G4:2 D5:2 | A4:6 r:2 | D5:3 E5:1 F5:4 | C5:3 D5:1 A4:4 | G4:2 Bb4:2 E5:2 D5:2 | C#5:4 E5:4'),
  },
}

/** Chord notes from `low` up, close together. */
const close = (c: Chord, low: number): number[] => c.tones.slice(0, 3).map(t => { let m = c.root + t; while (m < low) m += 12; while (m >= low + 12) m -= 12; return m }).sort((a, b) => a - b)
/** The chord note right under a melody note. */
const under = (c: Chord, m: number): number => { for (let k = m - 3; k > m - 12; k--) if (c.tones.some(t => (c.root + t - k) % 12 === 0)) return k; return m - 12 }
const bassOf = (c: Chord): number => { let m = c.root; while (m < 28) m += 12; return m }

export function bar(n: number, mood: Mood): Note[] {
  const song = SONGS[mood.place], out: Note[] = [], r = rand(n * 7 + 3), h = mood.heat, sec = Math.floor(n / 8) % 4, k = n % 8
  // Nobody plays exactly on the line: the snare leans back, the singer takes his time, and no two strokes weigh the same.
  const lazy: Partial<Record<Inst, number>> = { snare: 0.07, brush: 0.04, whistle: 0.12, brass: 0.05, glock: 0.05, clap: 0.06 }
  const put = (i: Inst, at: number, v: number, m?: number, len?: number, slide?: number) => { if (v > 0) out.push({ at: Math.max(0, at + (lazy[i] ?? 0) + r(-0.045, 0.06)), i, v: v * r(0.8, 1.08), ...(m === undefined ? {} : { m: m + r(-0.03, 0.03) }), ...(len === undefined ? {} : { len }), ...(slide ? { slide } : {}) }) }
  /** Sixteen steps, a digit each: how hard. */
  const beat = (i: Inst, p: string, v = 1) => { for (let s = 0; s < 16; s++) { const c = p[s % p.length]!; if (c !== '-') put(i, s, Number(c) / 9 * v) } }
  const second = sec === 2, c = (second ? song.cb : song.ca)[k]!, next = (second ? song.cb : song.ca)[(k + 1) % 8]!, lead = (second ? song.b : song.a)[k]!
  const root = bassOf(c), to = bassOf(next)

  if (mood.danger) {
    // Everybody on the same low riff, half a step from comfort.
    const base = song.key + (song.key < 40 ? 12 : 0), riff = k % 4 === 3 ? [0, 0, 1, 0, 6, 5, 3, 1] : [0, 0, 1, 0, 3, 1, 0, -2], low = base - 12 < 28 ? base : base - 12
    riff.forEach((d, i) => { const m = base + d; put(i % 2 ? 'chug' : 'gtr', i * 2, i % 2 ? 0.9 : 0.8, m < 40 ? m + 12 : m, 2); put('chug', i * 2 + 1, 0.4, base, 1); put('bass', i * 2, 0.85, low + d, 1.8) })
    beat('kick', '9---9---9---9---'); beat('snare', k % 2 ? '----9-----4-9-56' : '----9-------9---', 0.95)
    beat('tomlow', '9--6--7---6--7--', 0.75); beat('tommid', '--5-----6-5---6-', 0.6)
    beat(mood.place === 'snow' ? 'sleigh' : 'tamb', '--7---7---7---7-', 0.9)
    if (k % 4 === 0) { put('crash', 0, 0.8); put('timp', 0, 0.9) }
    if (k % 2 === 0) for (const d of [12, 13 + (k % 4 ? 5 : 0), 19]) put('brass', 0, 0.75, base + 12 + d - (base > 45 ? 12 : 0), 7)
    if (k % 2 === 1) for (const d of [12, 18]) put('organ', 0, 0.7, base + 12 + d - 12, 15)
    return out
  }

  // Lead: who sings this time round. The guitar opens, somebody answers, the middle, then everyone.
  const sing = (i: Inst, up: number, v: number, w = 1) => { for (const x of lead) put(i, x.at, v * (x.at % 8 ? 0.8 : 1) * (0.86 + 0.14 * Math.sin((k * 16 + x.at) / 128 * Math.PI)) * (x.len > 5 ? 1 : 0.9), x.m + up, x.len * w, i === 'gtr' && x.len > 5 ? r() > 0.4 ? -1 : -2 : i === 'brass' && x.len > 6 ? -0.6 : 0) } // a phrase swells, and lands
  if (mood.place === 'meadow') {
    if (mood.soft) { sing(sec % 2 ? 'whistle' : 'gtr', sec % 2 ? 12 : -12, 0.7); beat('hoofa', '7--5----7--5----', 0.7); beat('hoofb', '----7--5----7--5', 0.7); close(c, 52).forEach((m, i) => put('gtr', 4 + i * 0.3, 0.28, m, 5)); return out }
    if (sec === 0) sing('gtr', -12, 0.95)
    else if (sec === 1) { sing('whistle', 12, 0.95); if (k % 2) close(c, 50).forEach((m, i) => put('gtr', 10 + i * 2, 0.42, m, 5)) }
    else if (sec === 2) { sing('gtr', 0, 0.8); if (h > 0.4) for (const x of lead) if (x.len > 3) put('brass', x.at, 0.6, under(c, x.m), x.len) }
    else { sing('gtr', -12, 0.95); sing('whistle', 12, 0.7); if (h > 0.4) for (const x of lead) put('brass', x.at, 0.55, under(c, x.m), x.len * 0.9) }
    // A horse, then a train.
    const five = root + 7 > 45 ? root - 5 : root + 7
    if (h < 0.55) { put('bass', 0, 0.95, root, 5); put('bass', 8, 0.85, five, 5); if (k % 4 === 3) { put('bass', 12, 0.7, root + (to > root ? 2 : -1), 2); put('bass', 14, 0.75, to - (to > root ? 1 : -2), 2) } }
    else for (let i = 0; i < 8; i++) put('bass', i * 2, i % 4 ? 0.72 : 0.95, i % 4 === 2 ? five : root, 1.7)
    if (h < 0.16) { beat('hoofa', '8--66---8--66---', 0.95); beat('hoofb', '----7--66---7--6', 0.95); beat('kick', '7-------7-------', 0.8) }
    else { beat('brush', '3373337333733373', 1.1); beat('kick', h > 0.6 ? '9---8---9---8---' : '9-------9--5----', 0.95); if (h < 0.5) beat('hoofa', '--5---5---5---5-', 0.7) }
    if (h > 0.1) for (const s of [4, 12]) close(c, 52).forEach((m, i) => put('chug', s + i * 0.12, 0.62, m, 2))
    if (h > 0.34) { beat('snare', '----8-------8---', 0.8); beat('shaker', '5-7-5-7-5-7-5-7-') }
    if (h > 0.5) { beat('tamb', '--6---8---6---8-'); if (k % 2 === 0) close(c, 60).forEach(m => put('organ', 0, 0.6, m, 14)) }
    if (h > 0.68) for (let s = 0; s < 16; s++) if (s % 4 !== 1) put('chug', s, s % 4 ? 0.42 : 0.66, root + 12, 1)
  } else if (mood.place === 'shore') {
    const pick = (up: number, v: number) => { for (const x of lead) for (let s = 0; s < x.len; s++) put('gtr', x.at + s, v * (s ? s % 2 ? 0.5 : 0.7 : 1) * (0.88 + 0.12 * Math.sin((x.at + s) / 5)), x.m + up, s === x.len - 1 ? 1.8 : 1.3, s === 0 && x.len > 7 ? -1 : 0) } // up and down on one string, as fast as it goes
    if (mood.soft) { sing('gtr', 0, 0.6); beat('bongohi', '7--5--6-7--5--6-', 0.7); beat('bongolow', '--6---7---6-7---', 0.7); beat('shaker', '4-6-4-6-4-6-4-6-', 0.7); return out }
    if (sec === 0) pick(0, 0.92)
    else if (sec === 1) { sing('organ', 12, 1.15, 0.9); for (const s of [2, 6, 10, 14]) close(c, 57).forEach((m, i) => put('gtr', s + i * 0.15, 0.3, m, 1.6)) }
    else if (sec === 2) { sing('gtr', 0, 0.95); if (h > 0.4) for (const x of lead) if (x.len > 3) put('brass', x.at, 0.55, under(c, x.m) + 12, x.len) }
    else { pick(0, 0.9); sing('organ', 12, 0.7, 0.85); if (h > 0.4 && k % 2 === 0) close(c, 64).forEach(m => put('brass', 0, 0.55, m, 6)) }
    if (k === 0 && sec !== 2) [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach(i => put('chug', i * 0.5, 0.5 - i * 0.02, 64 - i * 2, 0.7)) // the drop
    const five = root + 7 > 47 ? root - 5 : root + 7
    ;[root, root, root, root, five, five, root + 12, five].forEach((m, i) => put('bass', i * 2, i % 4 ? 0.74 : 0.95, m > 52 ? m - 12 : m, 1.8))
    beat('bongohi', h < 0.3 ? '8--6--7-8--6-67-' : '--6---6---6---6-', h < 0.3 ? 1 : 0.7); if (h < 0.3) beat('bongolow', '--7-7---7-7-7---')
    beat('kick', h > 0.55 ? '9-----7-9-9-----' : '9-------9-------', 0.95)
    if (h < 0.12) beat('rim', '----8-------8---')
    else beat('snare', '----9-8-----9---', 0.88)
    beat(h > 0.45 ? 'ride' : 'hat', '8-5-7-5-8-5-7-5-', 1)
    if (h > 0.3) for (const s of [4, 12]) close(c, 57).forEach((m, i) => put('chug', s + i * 0.12, 0.6, m, 1.5))
    if (h > 0.5) { beat('tamb', '--6---8---6---8-'); if (sec % 2 === 0) for (const s of [2, 6, 10, 14]) close(c, 60).forEach(m => put('organ', s, 0.6, m, 1.4)) }
    if (h > 0.72) beat('tomlow', '9--9--9---9--9--', 0.55)
  } else {
    if (k % 2 === 0) close(c, 55).forEach(m => put('pad', 0, mood.soft ? 0.9 : 0.8, m)); else close(c, 55).forEach(m => put('pad', 0, 0.6, m))
    if (mood.soft) { sing('glock', 12, 0.7); beat('sleigh', '6---4---6---4---', 0.7); return out }
    if (sec === 0) sing('glock', 12, 1)
    else if (sec === 1) { sing('whistle', 12, 0.85); for (const x of lead) if (x.len > 2) put('glock', x.at + 2, 0.4, x.m + 12) }
    else if (sec === 2) { sing('gtr', -12, 1); if (h > 0.45) for (const x of lead) if (x.len > 3) put('brass', x.at, 0.5, under(c, x.m), x.len) }
    else { sing('glock', 12, 0.95); sing('gtr', 0, 0.7); if (h > 0.4) for (const x of lead) put('brass', x.at, 0.5, under(c, x.m), x.len * 0.9) }
    const v = close(c, 50), five = root + 7 > 45 ? root - 5 : root + 7
    ;[0, 1, 2, 1, 0, 2, 1, 2].forEach((d, i) => { if (h > 0.08 || i % 2 === 0) put('gtr', i * 2 + (i % 2 ? 0.22 : 0), i % 4 ? 0.3 : 0.4, v[d]!, 3) })
    if (h < 0.4) { put('upright', 0, 0.95, root, 6); put('upright', 8, 0.8, five, 6) }
    else [root, five, root + (c.tones[1] ?? 3), to > root ? to - 1 : to + 1].forEach((m, i) => put('upright', i * 4, i ? 0.8 : 0.95, m, 3.6))
    beat('sleigh', h > 0.3 ? '8-4-6-4-8-4-6-4-' : '8---5---8---5---')
    beat('kick', h > 0.6 ? '9---7---9---7---' : '9-------8-------', 0.8)
    if (h > 0.1) { beat('brush', '----8--4----8--4', 1.2); if (h < 0.6) { put('sweep', 0, 0.8); put('sweep', 8, 0.7) } }
    if (h > 0.45) beat('snare', '----7-------7---', 0.7)
    if (h > 0.6) { beat('tomlow', '9-----6-8-----6-', 0.6); beat('timp', '9---------------', 0.7); if (k % 2 === 0) close(c, 62).forEach(m => put('organ', 0, 0.45, m, 14)) }
    if (h > 0.75) for (let s = 0; s < 16; s += 2) put('chug', s, s % 4 ? 0.45 : 0.7, root + 12 < 40 ? root + 24 : root + 12, 1.4)
  }
  // Round the corner.
  if (k === 7 && h > 0.12) { const f = ['tomhi', 'tomhi', 'tommid', 'tommid', 'tommid', 'tomlow', 'tomlow', 'tomlow'] as const; f.forEach((i, s) => put(i, 8 + s, 0.55 + s * 0.05)) }
  if (k === 0 && n && h > 0.2) put('crash', 0, 0.7)
  return out
}

export type Sting = 'win' | 'lose' | 'rescue' | 'pass' | 'rest' | 'cards' | 'pick' | 'arrive' | 'boss' | 'heal' | 'bank' | 'broken' | 'down'
/** Minor pentatonic: any two of these get along. */
export const FIVE = [0, 3, 5, 7, 10]
export const step5 = (n: number): number => FIVE[((n % 5) + 5) % 5]! + 12 * Math.floor(n / 5)
/** Short answers from the same band, in the key of the place. `n` lifts it. Sixteenths of a tenth of a second. */
export function sting(kind: Sting, place: Place, n = 0): Note[] {
  const K = SONGS[place].key + (SONGS[place].key < 40 ? 12 : 0), o: Note[] = [], p = (i: Inst, at: number, v: number, m?: number, len?: number) => { o.push({ at, i, v, ...(m === undefined ? {} : { m }), ...(len === undefined ? {} : { len }) }) }
  const strum = (at: number, v: number, l: number[], len = 14) => l.forEach((d, i) => p('gtr', at + i * 0.22, v * (1 - i * 0.05), K + d, len))
  switch (kind) {
    case 'win': // flat six, flat seven, and home in the major: everybody on the bus
      ;[[0, 8, [8, 12, 15]], [5, 10, [10, 14, 17]], [10, 12, [12, 16, 19]]].forEach(([at, b, l]) => { for (const d of l as number[]) { p('brass', at as number, 0.95, K + d + 12 - (K > 45 ? 12 : 0), at === 10 ? 13 : 4); p('organ', at as number, 0.7, K + d, at === 10 ? 14 : 4) } p('bass', at as number, 1, K - 12 + (b as number) - 12 < 28 ? K - 12 + (b as number) : K - 24 + (b as number), 6); p('kick', at as number, 1); p('timp', at as number, 0.8) })
      strum(10, 0.8, [0, 7, 12, 16, 19, 24], 24); p('crash', 10, 1); for (let i = 0; i < 9; i++) p('snare', 1 + i, 0.25 + i * 0.05)
      ;[24, 28, 31, 36, 40].forEach((d, i) => p('glock', 11 + i * 1.5, 0.8, K + d)); break
    case 'lose': // everybody knows this walk: Chopin, 1839
      ;[[0, 0], [5, 0], [8.6, 0], [10, 0], [15, 3], [18.6, 2], [20, 2], [23.6, 0], [25, 0], [28.6, -1], [30, 0]].forEach(([at, d]) => {
        const long = at! % 5 === 0
        p('gtr', at!, long ? 1 : 0.75, K + d!, at === 30 ? 18 : long ? 4 : 1.3)
        p('gtr', at!, 0.6, K + d! + (d === 3 ? 4 : d === 2 ? 5 : d === -1 ? 8 : 7), at === 30 ? 18 : long ? 4 : 1.3)
        p('timp', at!, long ? 1 : 0.5)
      })
      p('bass', 0, 0.9, K - 12 < 28 ? K : K - 12, 14); p('bass', 30, 1, K - 12 < 28 ? K : K - 12, 18); p('sweep', 29.5, 0.7); break
    case 'down': [7, 6, 3].forEach((d, i) => p('gtr', i * 1.7, 0.95, K + d, 9)); p('timp', 0, 1); p('timp', 3.4, 0.7); break
    case 'rescue': { const u = step5(n) + 12; p('brass', 0, 0.9, K + u + 7, 1.4); p('brass', 1.5, 0.95, K + u + 12, 6); p('brass', 1.5, 0.7, K + u + 7, 6); p('gtr', 0, 0.8, K + 7, 6); p('gtr', 1.5, 0.95, K + 12, 9); p('tamb', 1.5, 1); p('clap', 1.5, 0.9); p('clap', 3, 0.7); break }
    case 'pass': p('gtr', 0, 0.8, K + 7, 4); p('gtr', 2, 0.95, K + 12, 12); p('rim', 0, 0.8); break
    case 'rest': [12, 19, 24, 28, 31, 36].forEach((d, i) => p('glock', i * 1.6, 0.85, K + d + 12)); for (const d of [12, 16, 19]) p('pad', 0, 1, K + d); break
    case 'cards': strum(0, 0.7, [0, 7, 12, 15, 19]); [24, 27, 31, 34, 36].forEach((d, i) => p('glock', 0.6 + i * 0.7, 0.7, K + d)); p('tamb', 0, 1); p('sweep', 0, 0.8); break
    case 'pick': strum(0, 0.75, [12, 19, 24], 8); p('clap', 0, 0.9); p('glock', 0.8, 0.8, K + 36); p('glock', 1.8, 0.8, K + 43); break
    case 'arrive': p('gtr', 0, 0.9, K, 3); p('gtr', 2, 0.8, K + 7, 3); strum(4, 0.85, [0, 7, 12, 19], 16); p('timp', 4, 0.8); p('crash', 4, 0.55); break
    case 'boss': for (let i = 0; i < 8; i++) p('timp', i, 0.3 + i * 0.09); for (const d of [0, 1, 7]) p('brass', 8, 1, K + 12 + d, 11); p('gtr', 8, 1, K, 14); p('gtr', 8, 0.8, K + 1, 14); p('crash', 8, 0.9); break
    case 'heal': p('glock', 0, 0.7, K + 31); p('glock', 0.8, 0.8, K + 36); break
    case 'bank': { const b = Math.min(10, Math.floor(n / 3)); [0, 2, 3, 5].forEach((d, i) => p('glock', i * 0.6, 0.75, K + 24 + step5(b + d))); if (n > 11) { p('brass', 1.8, 0.7, K + 24 + step5(b) - 12, 4); p('clap', 1.8, 0.8) } break }
    case 'broken': [6, 3, 1].forEach((d, i) => p('chug', i * 1.1, 0.9 - i * 0.1, K + d + 12, 2)); break
  }
  return o
}
