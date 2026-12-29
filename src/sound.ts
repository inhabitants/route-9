// The ears of the game. The band and the effects are cooked from arithmetic in src/audio; this only plays them:
// who is where, how far, what goes first when everything happens at once, and how the music follows the trouble.
import { find, type Inst, LEAVE, ROOM, SEATS } from './audio/band'
import { bar, FIVE, type Mood, type Note, SONGS, sting, type Sting } from './audio/score'
import { GUNS, MIX } from './audio/sfx'
import type { Dish, Order } from './audio/worker'
import Kitchen from './audio/worker?worker&inline'
import { read, write } from './keep'
import type { Place } from './places'
import type { PerilKind } from './peril'
import { type Cls, isBoss, type ZKind } from './sim'

const LOUD = 0.9
/** How loud the band plays in each place, so that a shot is always on top of it. */
const BANDSTAND: Record<Place, number> = { meadow: 0.38, shore: 0.33, snow: 0.43 }
/** What the menu can turn up and down, from 0 to 10: everything, the band, and all the rest. */
export type Level = 'all' | 'song' | 'fx'
const LEVELS = 'route9.sound'
/** Ears count in steps, not in volts. */
const knob = (v: number) => (v / 10) ** 2
interface Voice { src: AudioBufferSourceNode; g: GainNode; end: number }
interface Loop { src: AudioBufferSourceNode; g: GainNode; f: BiquadFilterNode; p: StereoPannerNode }

export class Sound {
  private ac: AudioContext | null = null
  private out!: GainNode
  /** The last thing before the speakers: nothing gets past it hard. */
  private lid!: WaveShaperNode
  private fx!: GainNode
  /** The short tunes that say something happened: as loud as the effects, in the room of the band. */
  private cue!: GainNode
  /** Everything that holds a note out there: the wind, the engine, the wave. Shut while the road waits. */
  private world!: GainNode
  private band!: GainNode
  private song!: GainNode
  private veil!: BiquadFilterNode
  private hills!: ConvolverNode
  private wood!: ConvolverNode
  private drip!: ConvolverNode
  /** Sounds by name: every take there is of each. */
  private pots = new Map<string, AudioBuffer[]>()
  private raw: Dish[] = []
  private seats = new Map<string, GainNode>()
  private playing: Voice[] = []
  private lastAt = new Map<string, number>()
  private lastTake = new Map<string, number>()
  private busy = 0
  private where: Place = 'meadow'
  private ear: AnalyserNode | null = null
  muted = false
  readonly levels: Record<Level, number> = { all: 10, song: 10, fx: 10, ...read<Partial<Record<Level, number>>>(LEVELS, {}) }
  private frozen = false

  constructor() {
    // Two cooks, from the moment the page opens. By the time somebody touches the screen most of it is ready.
    for (const what of ['effects', 'band'] as const) {
      let w: Worker
      try { w = new Kitchen() } catch { return } // no kitchen, no sound: the game goes on
      w.onmessage = ({ data }: MessageEvent<Dish>) => { if (this.ac) this.shelve(data); else this.raw.push(data) }
      setTimeout(() => w.postMessage({ what, place: this.where } satisfies Order), 0)
    }
  }

  private shelve(d: Dish): void {
    // An echo has to run at the pace of the machine it is on. Everything else gets bent on the way out.
    const own = this.ac!.sampleRate, k = d.rate / own
    if (d.r && k !== 1) { const fit = (x: Float32Array) => Float32Array.from({ length: Math.floor(x.length / k) }, (_, i) => { const w = i * k, j = Math.floor(w); return (x[j]! + ((x[j + 1] ?? 0) - x[j]!) * (w - j)) * k }); d = { ...d, l: fit(d.l), r: fit(d.r), rate: own } }
    const b = this.ac!.createBuffer(d.r ? 2 : 1, d.l.length, d.rate)
    b.copyToChannel(d.l as Float32Array<ArrayBuffer>, 0)
    if (d.r) b.copyToChannel(d.r as Float32Array<ArrayBuffer>, 1)
    if (d.name === 'valley') this.hills.buffer = b
    else if (d.name === 'room') this.wood.buffer = b
    else if (d.name === 'springs') this.drip.buffer = b
    else { const l = this.pots.get(d.name); if (l) l[d.take] = b; else { const n: AudioBuffer[] = []; n[d.take] = b; this.pots.set(d.name, n) } }
  }

  /** Browsers only allow sound after a touch or a key. */
  wake(): void {
    if (this.ac) { void this.ac.resume(); return }
    const ac = new AudioContext({ latencyHint: 'interactive' })
    this.ac = ac
    const gain = (v: number, to: AudioNode) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g }
    const comp = ac.createDynamicsCompressor()
    comp.threshold.value = -13; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.16; comp.knee.value = 10
    this.lid = ac.createWaveShaper()
    this.lid.curve = Float32Array.from({ length: 2049 }, (_, i) => { const x = (i / 1024 - 1) * 2, a = Math.abs(x); return Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.36 * Math.tanh((a - 0.6) / 0.36)) })
    const trim = gain(0.5, this.lid) // the curve reads from -2 to 2
    comp.connect(trim)
    this.lid.connect(ac.destination)
    this.out = gain(this.loud, comp)
    this.fx = gain(1.28 * knob(this.levels.fx), this.out)
    this.cue = gain(1.28, this.out)
    this.world = gain(this.frozen ? 0 : 1, this.fx)
    this.band = gain(knob(this.levels.song), this.out)
    this.veil = ac.createBiquadFilter()
    this.veil.type = 'lowpass'; this.veil.frequency.value = 16000; this.veil.Q.value = 0.5
    this.veil.connect(this.band)
    this.song = gain(BANDSTAND[this.where], this.veil)
    const echo = (to: AudioNode) => { const c = ac.createConvolver(); c.normalize = false; c.connect(to); return c }
    this.hills = echo(this.fx); this.world.connect(gain(0.2, this.hills)); this.wood = echo(this.veil); this.drip = echo(this.veil)
    for (const d of this.raw.splice(0)) this.shelve(d)
    this.next = ac.currentTime + 0.08
    this.birdAt = ac.currentTime + 6
  }

  /** For checking by numbers: peak and average level of the last instant, the context state, and how much is cooked. */
  meter(): { state: string; peak: number; rms: number; pots: number; voices: number } {
    if (!this.ac) return { state: 'asleep', peak: 0, rms: 0, pots: this.raw.length, voices: 0 }
    if (!this.ear) { this.ear = this.ac.createAnalyser(); this.ear.fftSize = 32768; this.lid.connect(this.ear) }
    const d = new Float32Array(this.ear.fftSize)
    this.ear.getFloatTimeDomainData(d)
    return { state: this.ac.state, peak: d.reduce((a, v) => Math.max(a, Math.abs(v)), 0), rms: Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length), pots: [...this.pots.values()].reduce((a, l) => a + l.filter(Boolean).length, 0), voices: this.playing.length }
  }

  private get loud(): number { return this.muted ? 0 : LOUD * knob(this.levels.all) }
  toggle(): boolean { this.muted = !this.muted; this.mix(); return this.muted }
  set(k: Level, v: number): void { this.levels[k] = v; if (k === 'all') this.muted = false; write(LEVELS, this.levels); this.mix() }
  private mix(): void {
    const t = this.ac?.currentTime
    if (t === undefined) return
    const to = (g: GainNode, v: number) => g.gain.setTargetAtTime(v, t, 0.02)
    to(this.out, this.loud); to(this.fx, 1.28 * knob(this.levels.fx)); to(this.band, knob(this.levels.song))
    for (const [key, g] of this.seats) if (key.startsWith('sting')) to(g, SEATS[key.slice(5) as Inst][0] * knob(this.levels.fx))
  }
  /** The road stands still: the band goes on behind the wall, and whatever is out there holds its breath. */
  freeze(on: boolean): void { this.frozen = on; if (this.ac) this.world.gain.setTargetAtTime(on ? 0 : 1, this.ac.currentTime, 0.06) }
  /** Two sounds for the menu: a step from line to line, and one shot to set the effects by. */
  tick(): void { this.play('card', 0, 0.6, { here: true }) }
  sample(): void { this.play(GUNS.pistol, 0, 1, { here: true }) }

  // ---------- effects ----------
  /** One of the takes, never the same twice in a row, a little higher or lower each time. */
  private play(name: string, pan = 0, vol = 1, o: { rate?: number; at?: number; wide?: number; /** Even while the road stands still. */ here?: true } = {}): void {
    const ac = this.ac, l = this.pots.get(name), m = MIX[name]
    if (!ac || !l || !m || this.muted || this.frozen && !o.here) return
    const t = ac.currentTime + (o.at ?? 0), [g0, hills, again] = m, v = g0 * vol
    if (t - (this.lastAt.get(name) ?? -9) < again) return
    this.playing = this.playing.filter(q => q.end > ac.currentTime)
    if (this.playing.length > 34 && v < 0.2) return
    this.lastAt.set(name, t)
    const ready = l.map((b, i) => b ? i : -1).filter(i => i >= 0), not = this.lastTake.get(name), pick = ready.length > 1 ? ready.filter(i => i !== not) : ready, i = pick[Math.floor(Math.random() * pick.length)]!
    this.lastTake.set(name, i)
    const src = ac.createBufferSource(), g = ac.createGain(), p = ac.createStereoPanner(), wide = o.wide ?? 0.05
    src.buffer = l[i]!
    src.playbackRate.value = (o.rate ?? 1) * (1 + (Math.random() * 2 - 1) * wide)
    g.gain.value = v * (0.88 + Math.random() * 0.2)
    p.pan.value = Math.max(-1, Math.min(1, pan))
    src.connect(g).connect(p).connect(this.fx)
    if (hills) { const w = ac.createGain(); w.gain.value = hills; p.connect(w).connect(this.hills) }
    src.start(t)
    this.playing.push({ src, g, end: t + src.buffer!.duration / src.playbackRate.value })
  }
  /** The band steps back for a moment when something huge happens. */
  private duck(to: number, back: number): void { const ac = this.ac; if (!ac) return; const g = this.song.gain; g.cancelScheduledValues(ac.currentTime); g.setTargetAtTime(BANDSTAND[this.where] * to, ac.currentTime, 0.015); g.setTargetAtTime(BANDSTAND[this.where], ac.currentTime + 0.12, back) }

  shot(c: Cls, pan: number): void {
    if (!this.ac || this.ac.currentTime < this.busy) return
    this.busy = this.ac.currentTime + 0.016
    this.play(GUNS[c], pan, c === 'medic' ? 0.7 : 1, c === 'medic' ? { rate: 1.2 } : {})
  }
  /** A fist that landed. */
  thud(pan: number): void { this.play('thud', pan) }
  /** A crate on its way down, and the thump one second later. */
  crate(pan: number): void { this.play('crate', pan) }
  opened(): void { this.play('wood', 0) }
  splash(pan: number): void { this.play('splash', pan) }
  blast(pan: number): void { this.play('blast', pan); this.duck(0.6, 0.25) }
  /** The boat on its back still has a horn. A snowball only has weight. */
  charge(kind: ZKind, pan: number): void { if (kind === 'hull') this.play('horn', pan, 1.1, { rate: 0.52, wide: 0 }); this.play(`groan-${kind}`, pan, 1.2, { rate: 1.12 }) }
  boom(pan: number): void { this.play('boom', pan); this.duck(0.35, 0.5) }
  bump(): void { this.play('bump'); this.duck(0.6, 0.3) }
  hit(pan: number): void { this.play('hit', pan) }
  sewn(pan: number): void { this.play('sewn', pan) }
  snap(pan: number): void { this.play('snap', pan) }
  groan(k: ZKind, pan: number, vol = 1): void { this.play(`groan-${k}`, pan, vol, { wide: 0.08 }) }
  kill(k: ZKind, pan: number): void {
    const big = isBoss(k) || k === 'stilt' || k === 'bloat' || k === 'diver' || k === 'climber'
    this.play(big ? 'killbig' : 'kill', pan, isBoss(k) ? 1.4 : 1, { wide: 0.1 })
    if (isBoss(k)) { this.play(`groan-${k}`, pan, 1.3, { rate: 0.8 }); this.play('boom', pan, 0.6, { at: 0.25 }) }
  }
  bite(leader: boolean): void { this.play('bite', 0, leader ? 1 : 0.6); if (leader) { this.play('heart'); this.duck(0.5, 0.6) } }
  /** Notes climb while you keep picking things up, always in the key of the song. */
  private climb = 0
  private climbAt = 0
  item(): void {
    if (!this.ac) return
    const t = this.ac.currentTime
    this.climb = t - this.climbAt < 0.9 ? Math.min(14, this.climb + 1) : 0
    this.climbAt = t
    this.play('item', 0, 1, { rate: 2 ** ((SONGS[this.where].key % 12 + 72 + FIVE[this.climb % 5]! + 12 * Math.floor(this.climb / 5) - 84) / 12), wide: 0 })
  }
  heal(): void { this.sting('heal') }
  level(): void { this.sting('cards'); for (let i = 0; i < 3; i++) this.play('card', (i - 1) * 0.4, 1, { at: 0.06 + i * 0.09 }) }
  pick(): void { this.play('card', 0, 1.2); this.sting('pick') }
  rescue(n: number): void { this.sting('rescue', n) }
  /** The longer the streak, the higher it pays. */
  bank(n: number, broken: boolean): void { if (broken) this.sting('broken'); else { this.play('cash', 0, Math.min(1.2, 0.6 + n / 40)); this.sting('bank', n) } }
  /** Someone gets to rest. */
  rest(): void { this.sting('rest') }
  /** Your turn. */
  pass(): void { this.sting('pass') }
  arrive(): void { this.sting('arrive'); this.play('door') }
  boss(): void { this.sting('boss') }
  horn(): void { this.play('horn', 0, 1, { wide: 0 }) }
  stopped(): void { this.play('brake'); this.play('door', 0, 1, { at: 0.9 }) }
  /** Somebody out there has two fingers in the mouth. The nearer, the louder. */
  call(pan: number, far: number): void { this.play('call', pan, Math.max(0.15, 1.1 - far / 34), { wide: 0.02 }) }
  step(on: 'dirt' | 'road' | 'sand' | 'snow', pan: number, vol = 1): void { this.play(`step${on}`, pan, vol, { wide: 0.1 }) }
  down(last: boolean): void { if (last) { this.stopTape(); this.sting('lose', 0, 0.75) } else { this.sting('down'); this.duck(0.5, 0.7) } }
  /** Everybody on board. */
  win(): void { this.hushSong(0.25); this.sting('win') }

  // ---------- things that hold ----------
  private loops = new Map<string, Loop>()
  private hold(name: string): Loop | null {
    const was = this.loops.get(name), ac = this.ac, b = this.pots.get(name)?.[0]
    if (was || !ac || !b) return was ?? null
    const src = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(), p = ac.createStereoPanner()
    src.buffer = b; src.loop = true; g.gain.value = 0; f.type = 'lowpass'; f.frequency.value = 12000
    src.connect(f).connect(g).connect(p).connect(this.world)
    src.start(0, Math.random() * b.duration)
    const l = { src, g, f, p }
    this.loops.set(name, l)
    return l
  }
  /** The engine of the bus: how far, which side, how fast. `null` when there is no bus. */
  bus(far: number | null, pan = 0, speed = 0): void {
    const l = this.hold('engine'), t = this.ac?.currentTime
    if (!l || t === undefined) return
    const near = far === null ? 0 : Math.max(0, 1 - far / 62) ** 2
    l.g.gain.setTargetAtTime(near * (0.2 + Math.min(1, speed / 14) * 0.16), t, 0.12)
    l.src.playbackRate.setTargetAtTime(0.78 + Math.min(16, speed) * 0.055, t, 0.25)
    l.f.frequency.setTargetAtTime(700 + 5200 * near, t, 0.15)
    l.p.pan.setTargetAtTime(pan, t, 0.1)
  }
  /** You hear it well before it is there. `len`: seconds until it has gone by. */
  peril(kind: PerilKind, len: number): void {
    const l = this.hold(kind === 'truck' ? 'truck' : kind === 'wave' ? 'water' : 'slide'), ac = this.ac
    if (!l || !ac) return
    const t = ac.currentTime, top = kind === 'truck' ? 0.5 : kind === 'wave' ? 0.62 : 0.75, near = t + len * 0.72
    for (const p of [l.g.gain, l.f.frequency, l.src.playbackRate]) p.cancelScheduledValues(t)
    l.g.gain.setValueAtTime(0.0001, t); l.g.gain.exponentialRampToValueAtTime(0.06, t + 0.4); l.g.gain.exponentialRampToValueAtTime(top, near); l.g.gain.setValueAtTime(top, near + 0.1); l.g.gain.setTargetAtTime(0, near + 0.35, kind === 'truck' ? 0.35 : 0.8)
    l.f.frequency.setValueAtTime(220, t); l.f.frequency.exponentialRampToValueAtTime(9000, near); l.f.frequency.setTargetAtTime(400, near + 0.3, 0.5)
    if (kind === 'truck') { // comes at one note, leaves at another
      l.src.playbackRate.setValueAtTime(1.12, t); l.src.playbackRate.setTargetAtTime(0.84, near, 0.18)
      this.play('airhorn', 0, 0.55, { at: 0.25, rate: 1.06, wide: 0 })
      const again = Math.max(0.9, len * 0.5); setTimeout(() => this.play('airhorn', 0, 1.1, { rate: 1.05, wide: 0 }), again * 1000)
    }
    if (kind !== 'truck' && kind !== 'wave') this.play('icecrack', 0, 1.2)
    this.duck(0.7, 1)
  }
  private birdAt = 0
  /** What the place sounds like when nobody is shooting. */
  place(p: Place): void { this.where = p; this.air(); if (this.ac) this.song.gain.setTargetAtTime(BANDSTAND[p], this.ac.currentTime, 0.1) }
  private air(): void {
    const t = this.ac?.currentTime
    if (t === undefined) return
    for (const [p, v] of [['meadow', 0.055], ['shore', 0.13], ['snow', 0.085]] as const) { const l = p === this.where || this.loops.has(`air${p}`) ? this.hold(`air${p}`) : null; l?.g.gain.setTargetAtTime(p === this.where ? v : 0, t, 0.8) }
    if (t > this.birdAt) { this.birdAt = t + 7 + Math.random() * 11; this.play(`bird${this.where}`, Math.random() * 1.6 - 0.8, 0.6 + Math.random() * 0.6) }
  }

  // ---------- the band ----------
  private next = 0
  private count = 0
  private queue: { n: Note; t: number; step: number }[] = []
  private notes: Voice[] = []
  /** The chair of one instrument: how loud, which side, how much room and how much spring. */
  private seat(i: Inst, set: 'song' | 'sting'): GainNode {
    const key = set + i, was = this.seats.get(key)
    if (was) return was
    const ac = this.ac!, [v, pan, wet] = SEATS[i], g = ac.createGain(), p = ac.createStereoPanner(), to = set === 'song' ? this.song : this.cue
    g.gain.value = set === 'song' ? v : v * knob(this.levels.fx); p.pan.value = pan
    g.connect(p).connect(to)
    for (const [k, c] of [[ROOM, this.wood], [wet, this.drip]] as const) if (k) { const w = ac.createGain(); w.gain.value = k * (set === 'song' ? 0.44 : 0.9); g.connect(w).connect(c) }
    this.seats.set(key, g)
    return g
  }
  private note(n: Note, t: number, step: number, set: 'song' | 'sting', vol = 1): void {
    const ac = this.ac!, f = find(n.i, n.m), b = this.pots.get(f.name)?.[0]
    if (!b) return
    const src = ac.createBufferSource(), g = ac.createGain(), at = Math.max(ac.currentTime, t), off = n.len === undefined ? Infinity : at + n.len * step
    src.buffer = b
    src.playbackRate.value = f.rate
    if (n.slide) { src.playbackRate.setValueAtTime(f.rate * 2 ** (n.slide / 12), at); src.playbackRate.exponentialRampToValueAtTime(f.rate, at + 0.075) }
    g.gain.setValueAtTime(n.v * vol, at)
    src.connect(g).connect(this.seat(n.i, set))
    src.start(at)
    const natural = at + b.duration / f.rate
    if (off < natural) { const k = (LEAVE[n.i] ?? 0.05) / 2; g.gain.setTargetAtTime(0, off, k); src.stop(Math.min(natural, off + k * 7)) }
    if (set === 'song') this.notes.push({ src, g, end: Math.min(natural, off + 0.5) })
  }
  private sting(kind: Sting, n = 0, wait = 0): void {
    if (!this.ac || this.muted) return
    const t = this.ac.currentTime + 0.01 + wait
    for (const x of sting(kind, this.where, n)) this.note(x, t + x.at * 0.1, 0.1, 'sting', 0.95)
  }
  private hushSong(over: number): void {
    const t = this.ac?.currentTime
    if (t === undefined) return
    this.queue = []
    for (const v of this.notes) if (v.end > t) { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, over) }
  }
  /** Somebody pulls the plug: the reels slow down and the song sinks. */
  private stopTape(): void {
    const t = this.ac?.currentTime
    if (t === undefined) return
    for (const v of this.notes) if (v.end > t) { const r = v.src.playbackRate; r.cancelScheduledValues(t); r.setTargetAtTime(r.value * 0.3, t, 0.32) }
    this.hushSong(0.3)
  }
  /** Called every frame. `heat` from 0 to 1; `danger` when a boss is up or something huge is coming; `hush` while the cards are out; `soft` when nobody is playing. */
  music(o: { heat: number; danger: boolean; hush: boolean; soft: boolean; on: boolean; missed: number }): void {
    const ac = this.ac
    if (!ac) return
    const t = ac.currentTime
    this.air()
    this.veil.frequency.setTargetAtTime(o.hush ? 620 : 16000, t, o.hush ? 0.12 : 0.25)
    if (!o.on) { this.next = t + 1.2; this.count = 0; this.queue = []; return }
    if (this.next < t - 0.25) this.next = t + 0.05 // the tab was asleep: pick it up from here
    const song = SONGS[this.where]
    while (this.next < t + 0.4) {
      const mood: Mood = { place: this.where, heat: o.heat, danger: o.danger, soft: o.soft }, step = 60 / (song.bpm * (1 + o.heat * 0.06 + Math.min(4, o.missed) * 0.035)) / 4
      for (const n of bar(this.count, mood)) this.queue.push({ n, t: this.next + n.at * step, step })
      this.next += step * 16
      this.count++
    }
    this.notes = this.notes.filter(v => v.end > t)
    const later: typeof this.queue = []
    for (const q of this.queue) if (q.t < t + 0.16) { if (q.t > t - 0.06) this.note(q.n, q.t, q.step, 'song') } else later.push(q)
    this.queue = later
  }
  /** A new trip starts at the top of the song. */
  fresh(): void { this.count = 0; this.queue = []; if (this.ac) { this.hushSong(0.12); this.next = this.ac.currentTime + 0.12 } }
}
