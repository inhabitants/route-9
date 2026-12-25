// The kitchen. It runs beside the game, so the picture never waits for the sound.
import { BAND, type Inst } from './band'
import { type Buf, half, room, SR, springs, valley } from './dsp'
import { SFX } from './sfx'
import type { Place } from '../places'

export interface Dish { name: string; take: number; rate: number; l: Buf; r?: Buf }
export interface Order { what: 'band' | 'effects'; place: Place }

/** Who plays where: that place's band is cooked first. */
const HOUSE: Record<Place, Inst[]> = { meadow: ['gtr', 'bass', 'chug', 'whistle', 'brass', 'organ'], shore: ['gtr', 'bass', 'chug', 'organ', 'brass'], snow: ['gtr', 'upright', 'glock', 'pad', 'chug', 'whistle', 'brass'] }
const send = (d: Dish) => (postMessage as (m: Dish, t: Transferable[]) => void)(d, d.r ? [d.l.buffer as ArrayBuffer, d.r.buffer as ArrayBuffer] : [d.l.buffer as ArrayBuffer])
const plate = (name: string, take: number, x: Buf, low: boolean) => send({ name, take, rate: low ? SR / 2 : SR, l: low ? half(x) : x })

onmessage = ({ data }: MessageEvent<Order>) => {
  if (data.what === 'band') {
    for (const [name, make, s] of [['room', room, 0.5], ['springs', springs, 1.6]] as const) { const [l, r] = make(s); send({ name, take: 0, rate: SR, l, r }) }
    const first = HOUSE[data.place], rank = (n: string) => { const i = first.indexOf(n.replace(/\d+$/, '') as Inst); return /\d$/.test(n) ? i < 0 ? 50 : i + 1 : 0 }
    for (const b of [...BAND].sort((a, b) => rank(a.name) - rank(b.name))) plate(b.name, 0, b.cook(), b.low)
  } else {
    const [l, r] = valley(1.5)
    send({ name: 'valley', take: 0, rate: SR, l, r })
    // One take of everything, then the second take of everything: nobody waits for variety.
    const here = (k: string) => k.startsWith('air') || k.startsWith('bird') ? !k.endsWith(data.place) : false
    const names = Object.keys(SFX).sort((a, b) => Number(here(a)) - Number(here(b)))
    for (let t = 0; t < 6; t++) for (const k of names) { const s = SFX[k]!; if (s.cook[t]) plate(k, t, s.cook[t]!(), !!s.low) }
  }
  close()
}
