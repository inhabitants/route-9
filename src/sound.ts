// Every sound is synthesised on the spot. Nothing to download, nothing to license.
import type { Place } from './places'
import type { PerilKind } from './peril'
import { type Cls, isBoss, type ZKind } from './sim'

const ROOTS: Record<Place, number[]> = { meadow: [41.2, 41.2, 49, 38.9], shore: [43.7, 43.7, 52, 58.3], snow: [36.7, 36.7, 43.7, 34.6] }

export class Sound {
  private ac: AudioContext | null = null
  private out!: GainNode
  private wet!: GainNode
  private noise!: AudioBuffer
  private beat = 0
  private bar = 0
  private busy = 0
  muted = false
  private ear: AnalyserNode | null = null

  /** Browsers only allow sound after a touch or a key. */
  wake(): void {
    if (this.ac) { void this.ac.resume(); return }
    const ac = new AudioContext()
    this.ac = ac
    const comp = ac.createDynamicsCompressor()
    comp.threshold.value = -16
    comp.ratio.value = 5
    this.out = ac.createGain()
    this.out.gain.value = this.muted ? 0 : 0.8
    this.out.connect(comp).connect(ac.destination)
    this.noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate)
    const d = this.noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    // A wide, empty valley: a short dark tail behind the loud things.
    const ir = ac.createBuffer(2, ac.sampleRate * 1.3, ac.sampleRate)
    for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); let lp = 0; for (let i = 0; i < q.length; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.25; q[i] = lp * Math.pow(1 - i / q.length, 3.2) } }
    const rev = ac.createConvolver()
    rev.buffer = ir
    this.wet = ac.createGain()
    this.wet.gain.value = 0.55
    this.wet.connect(rev).connect(this.out)
    this.beat = ac.currentTime + 0.1
    this.wind()
  }

  /** For checking by numbers: peak and average level of the last instant, and the context state. */
  meter(): { state: string; peak: number; rms: number } {
    if (!this.ac) return { state: 'asleep', peak: 0, rms: 0 }
    if (!this.ear) { this.ear = this.ac.createAnalyser(); this.ear.fftSize = 32768; this.out.connect(this.ear) }
    const d = new Float32Array(this.ear.fftSize)
    this.ear.getFloatTimeDomainData(d)
    return { state: this.ac.state, peak: d.reduce((a, v) => Math.max(a, Math.abs(v)), 0), rms: Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length) }
  }

  toggle(): boolean { this.muted = !this.muted; if (this.ac) this.out.gain.value = this.muted ? 0 : 0.8; return this.muted }

  private air: { f: BiquadFilterNode; g: GainNode; l: OscillatorNode; lg: GainNode; surf: GainNode } | null = null
  private where: Place = 'meadow'
  /** What the place sounds like when nobody is shooting: grass, the sea coming and going, or a thin cold wind. */
  place(p: Place): void {
    this.where = p
    const a = this.air, t = this.ac?.currentTime ?? 0
    if (!a) return
    a.f.frequency.setTargetAtTime(p === 'snow' ? 760 : p === 'shore' ? 340 : 420, t, 0.6)
    a.f.Q.setTargetAtTime(p === 'snow' ? 3.2 : 0.8, t, 0.6)
    a.g.gain.setTargetAtTime(p === 'snow' ? 0.075 : p === 'shore' ? 0.025 : 0.045, t, 0.6)
    a.lg.gain.setTargetAtTime(p === 'snow' ? 380 : 240, t, 0.6)
    a.surf.gain.setTargetAtTime(p === 'shore' ? 0.06 : 0, t, 0.6)
  }
  private wind(): void {
    const ac = this.ac!, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain()
    s.buffer = this.noise; s.loop = true
    f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.8
    g.gain.value = 0.045
    l.frequency.value = 0.11; lg.gain.value = 240
    l.connect(lg).connect(f.frequency)
    s.connect(f).connect(g).connect(this.out)
    s.start(); l.start()
    // The sea: the same noise, breathing every nine seconds.
    const w = ac.createBufferSource(), wf = ac.createBiquadFilter(), wg = ac.createGain(), surf = ac.createGain(), wl = ac.createOscillator(), wd = ac.createGain()
    w.buffer = this.noise; w.loop = true; w.playbackRate.value = 0.8
    wf.type = 'lowpass'; wf.frequency.value = 1500
    wg.gain.value = 0.55; wl.frequency.value = 0.11; wd.gain.value = 0.45; surf.gain.value = 0
    wl.connect(wd).connect(wg.gain)
    w.connect(wf).connect(wg).connect(surf).connect(this.out)
    w.start(); wl.start()
    this.air = { f, g, l, lg, surf }
    this.place(this.where)
  }

  private hiss(t: number, len: number, vol: number, type: BiquadFilterType, from: number, to: number, pan = 0, wet = 0.4): void {
    const ac = this.ac!, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner()
    s.buffer = this.noise
    f.type = type
    f.frequency.setValueAtTime(from, t)
    f.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + len)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(vol, t + 0.002)
    g.gain.exponentialRampToValueAtTime(0.0008, t + len)
    p.pan.value = pan
    s.connect(f).connect(g).connect(p).connect(this.out)
    if (wet) { const w = ac.createGain(); w.gain.value = wet; p.connect(w).connect(this.wet) }
    s.start(t, Math.random() * 1.5, len + 0.05)
  }

  private tone(t: number, len: number, vol: number, type: OscillatorType, from: number, to: number, pan = 0, wet = 0.2, cut = 6000): void {
    const ac = this.ac!, o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner(), f = ac.createBiquadFilter()
    o.type = type
    o.frequency.setValueAtTime(from, t)
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len)
    f.type = 'lowpass'; f.frequency.value = cut
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(vol, t + 0.004)
    g.gain.exponentialRampToValueAtTime(0.0008, t + len)
    p.pan.value = pan
    o.connect(f).connect(g).connect(p).connect(this.out)
    if (wet) { const w = ac.createGain(); w.gain.value = wet; p.connect(w).connect(this.wet) }
    o.start(t); o.stop(t + len + 0.02)
  }

  shot(c: Cls, pan: number): void {
    if (!this.ac) return
    const t = this.ac.currentTime, k = 0.94 + Math.random() * 0.12
    if (t < this.busy) return
    this.busy = t + 0.018
    if (c === 'shotgun') { this.hiss(t, 0.34, 0.75, 'lowpass', 5200 * k, 180, pan, 0.9); this.tone(t, 0.22, 0.7, 'sine', 150 * k, 38, pan, 0.4); this.hiss(t + 0.33, 0.05, 0.12, 'highpass', 2600, 2000, pan, 0); this.hiss(t + 0.45, 0.05, 0.14, 'highpass', 1900, 1500, pan, 0) }
    else if (c === 'rifle') { this.hiss(t, 0.26, 0.62, 'lowpass', 8200 * k, 300, pan, 1.2); this.tone(t, 0.16, 0.5, 'triangle', 240 * k, 46, pan, 0.6); this.hiss(t, 0.02, 0.5, 'highpass', 4200, 3600, pan, 0.3) }
    else if (c === 'smg') { this.hiss(t, 0.09, 0.24, 'bandpass', 2300 * k, 700, pan, 0.35); this.tone(t, 0.05, 0.2, 'triangle', 190 * k, 70, pan, 0) }
    else if (c === 'crossbow') { this.tone(t, 0.13, 0.34, 'triangle', 330 * k, 120, pan, 0.3); this.hiss(t, 0.05, 0.3, 'bandpass', 3400, 900, pan, 0.2); this.hiss(t + 0.03, 0.16, 0.1, 'highpass', 3000, 6000, pan, 0.2) }
    else if (c === 'launcher') { this.tone(t, 0.2, 0.75, 'sine', 190 * k, 52, pan, 0.4); this.hiss(t, 0.12, 0.3, 'lowpass', 1500, 200, pan, 0.4); this.hiss(t + 0.3, 0.04, 0.1, 'highpass', 2200, 1800, pan, 0) }
    else if (c === 'flamer') { this.hiss(t, 0.26, 0.2, 'bandpass', 900 * k, 420, pan, 0.2); this.hiss(t, 0.2, 0.1, 'lowpass', 260, 90, pan, 0) }
    else if (c === 'coil') { this.tone(t, 0.12, 0.22, 'square', 1900 * k, 140, pan, 0.4, 4200); this.hiss(t, 0.1, 0.34, 'highpass', 5200, 2200, pan, 0.4); this.tone(t, 0.2, 0.2, 'sawtooth', 110, 98, pan, 0.2, 900) }
    else if (c === 'fists') { this.hiss(t, 0.11, 0.2, 'bandpass', 500, 1500 * k, pan, 0) }
    else { this.hiss(t, 0.15, 0.4, 'lowpass', 6000 * k, 320, pan, 0.6); this.tone(t, 0.09, 0.38, 'triangle', 210 * k, 58, pan, 0.2) }
  }

  /** A fist that landed. */
  thud(pan: number): void { if (this.ac) { const t = this.ac.currentTime; this.tone(t, 0.12, 0.7, 'sine', 170, 48, pan, 0.2); this.hiss(t, 0.05, 0.4, 'lowpass', 2600, 500, pan, 0.2) } }
  /** A crate on its way down, and the thump one second later. */
  crate(pan: number): void { if (this.ac) { const t = this.ac.currentTime; this.tone(t, 1, 0.1, 'sine', 1500, 420, pan, 0.8, 5000); this.hiss(t + 0.98, 0.3, 0.5, 'lowpass', 1200, 90, pan, 0.5); this.tone(t + 0.98, 0.25, 0.6, 'sine', 110, 40, pan, 0.3) } }
  splash(pan: number): void { if (this.ac) this.hiss(this.ac.currentTime, 0.16, 0.07, 'bandpass', 1400, 500, pan, 0.2) }
  blast(pan: number): void { if (this.ac) { const t = this.ac.currentTime; this.hiss(t, 0.55, 0.75, 'lowpass', 2600, 60, pan, 0.8); this.tone(t, 0.4, 0.8, 'sine', 120, 30, pan, 0.3) } }
  /** The boat on its back still has a horn. A snowball only has weight. */
  charge(pan: number): void { if (this.ac) { const t = this.ac.currentTime; for (const f of [87, 130.8, 174.6]) this.tone(t, 0.95, 0.24, 'sawtooth', f, f * 0.97, pan, 1, 900) } }
  /** The longer the streak, the higher it pays. */
  bank(n: number, broken: boolean): void {
    if (!this.ac) return
    const t = this.ac.currentTime
    if (broken) { this.tone(t, 0.35, 0.16, 'triangle', 392, 196, 0, 0.4, 2400); return }
    const up = 2 ** (Math.min(12, Math.floor(n / 5) * 2) / 12)
    ;[392, 494, 587, 784].forEach((f, i) => this.tone(t + i * 0.05, 0.35, 0.13, 'triangle', f * up, f * up, (i - 1.5) * 0.2, 0.5, 5200))
  }

  /** A sound that holds, and then goes: `up` seconds to swell, `len` in all. */
  private hold(t: number, len: number, up: number, vol: number, src: 'noise' | OscillatorType, from: number, to: number, cut = 1700): void {
    const ac = this.ac!, g = ac.createGain(), f = ac.createBiquadFilter()
    f.type = 'lowpass'
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(vol, t + up)
    g.gain.setValueAtTime(vol, t + Math.max(up, len - 0.35))
    g.gain.exponentialRampToValueAtTime(0.0006, t + len)
    if (src === 'noise') {
      const s = ac.createBufferSource()
      s.buffer = this.noise; s.loop = true
      f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len)
      s.connect(f); s.start(t); s.stop(t + len)
    } else {
      const o = ac.createOscillator()
      o.type = src
      f.frequency.value = cut
      o.frequency.setValueAtTime(from, t); o.frequency.setValueAtTime(from, t + len * 0.7); o.frequency.exponentialRampToValueAtTime(to, t + len)
      o.connect(f); o.start(t); o.stop(t + len)
    }
    f.connect(g).connect(this.out)
    const w = ac.createGain(); w.gain.value = 0.5; g.connect(w).connect(this.wet)
  }
  /** You hear it well before it is there. `len`: seconds until it has gone by. */
  peril(kind: PerilKind, len: number): void {
    if (!this.ac) return
    const t = this.ac.currentTime
    if (kind === 'truck') { for (const f of [277, 349]) this.hold(t, len, len * 0.55, 0.13, 'sawtooth', f, f * 0.97); this.hold(t, len, len * 0.8, 0.34, 'sawtooth', 48, 62, 300); this.hold(t, len, len * 0.8, 0.3, 'noise', 160, 700) }
    else if (kind === 'wave') { this.hold(t, len + 1, len * 0.7, 0.62, 'noise', 130, 2600); this.hold(t, len, len * 0.7, 0.4, 'sine', 38, 46, 200) }
    else { this.hold(t, len + 0.6, len * 0.6, 0.85, 'noise', 70, 620); this.hold(t, len, len * 0.6, 0.5, 'triangle', 31, 43, 160); this.hiss(t, 0.5, 0.5, 'highpass', 900, 3200, 0, 1) }
  }
  /** The bus against a wreck. */
  bump(): void { if (this.ac) { const t = this.ac.currentTime; this.hiss(t, 0.4, 0.7, 'lowpass', 3400, 120, 0, 0.5); this.tone(t, 0.3, 0.8, 'sine', 96, 34, 0, 0.3); for (const f of [523, 811]) this.tone(t + 0.02, 0.35, 0.08, 'square', f, f * 0.8, 0, 0.5, 3000) } }
  /** Someone gets to rest. */
  rest(): void { if (this.ac) { const t = this.ac.currentTime; [220, 277.2, 329.6, 440, 554.4].forEach((f, i) => this.tone(t + i * 0.13, 1.5, 0.14, 'sine', f, f, (i - 2) * 0.2, 0.9)) } }
  /** Your turn. */
  pass(): void { if (this.ac) { const t = this.ac.currentTime; [330, 440].forEach((f, i) => this.tone(t + i * 0.16, 0.5, 0.17, 'triangle', f, f, 0, 0.6, 3600)) } }

  hit(pan: number): void { if (this.ac) this.hiss(this.ac.currentTime, 0.07, 0.17, 'lowpass', 1100 + Math.random() * 500, 180, pan, 0) }

  groan(k: ZKind, pan: number, vol = 1): void {
    if (!this.ac) return
    const ac = this.ac, t = ac.currentTime, base = { walker: 92, turned: 120, crawler: 150, runner: 210, bloat: 58, stilt: 320, heap: 44, surfer: 98, diver: 60, hull: 40, skier: 196, climber: 68, snowball: 50 }[k] * (0.85 + Math.random() * 0.3)
    const len = k === 'stilt' ? 1.1 : isBoss(k) ? 1.7 : 0.55 + Math.random() * 0.5
    const o = ac.createOscillator(), v = ac.createOscillator(), vg = ac.createGain(), g = ac.createGain(), p = ac.createStereoPanner()
    o.type = 'sawtooth'
    o.frequency.setValueAtTime(base * 0.9, t)
    o.frequency.linearRampToValueAtTime(base * (k === 'stilt' ? 1.6 : 1.14), t + len * 0.35)
    o.frequency.linearRampToValueAtTime(base * 0.7, t + len)
    v.frequency.value = 23 + Math.random() * 14 // the rattle in the throat
    vg.gain.value = base * 0.18
    v.connect(vg).connect(o.frequency)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime((isBoss(k) ? 0.5 : 0.2) * vol, t + len * 0.25)
    g.gain.linearRampToValueAtTime(0, t + len)
    p.pan.value = pan
    for (const [f, q, a] of [[430, 5, 1], [980, 7, 0.5], [2300, 8, 0.16]] as const) {
      const b = ac.createBiquadFilter(), bg = ac.createGain()
      b.type = 'bandpass'; b.frequency.value = f * (0.9 + Math.random() * 0.2); b.Q.value = q; bg.gain.value = a
      o.connect(b).connect(bg).connect(g)
    }
    g.connect(p).connect(this.out)
    p.connect(this.wet)
    o.start(t); v.start(t); o.stop(t + len); v.stop(t + len)
  }

  kill(k: ZKind, pan: number): void {
    if (!this.ac) return
    const t = this.ac.currentTime, big = isBoss(k) || k === 'stilt' || k === 'bloat' || k === 'diver' || k === 'climber'
    this.hiss(t, big ? 0.5 : 0.2, big ? 0.6 : 0.3, 'lowpass', 900, 90, pan, 0.4)
    this.tone(t + 0.12, 0.18, big ? 0.6 : 0.3, 'sine', big ? 80 : 110, 34, pan, 0.1)
    if (isBoss(k)) this.groan(k, pan, 1.4)
  }

  boom(pan: number): void {
    if (!this.ac) return
    const t = this.ac.currentTime
    this.hiss(t, 1.1, 1, 'lowpass', 3200, 45, pan, 1); this.tone(t, 0.8, 1, 'sine', 105, 24, pan, 0.4); this.hiss(t + 0.08, 0.6, 0.35, 'bandpass', 700, 200, pan, 0.4)
  }

  bite(leader: boolean): void {
    if (!this.ac) return
    const t = this.ac.currentTime
    this.hiss(t, 0.16, 0.5, 'bandpass', 1500, 300, 0, 0.2)
    if (leader) { this.tone(t, 0.3, 0.6, 'square', 130, 52, 0, 0.2, 700) }
  }

  down(last: boolean): void {
    if (!this.ac) return
    const t = this.ac.currentTime
    ;[220, 207.6, 155.6].forEach((f, i) => this.tone(t + i * 0.16, last ? 1.6 : 0.8, 0.24, 'sawtooth', f, f * 0.94, 0, 0.8, 900))
  }

  rescue(n: number): void {
    if (!this.ac) return
    const t = this.ac.currentTime, up = Math.pow(2, (n - 2) / 12)
    ;[293.7, 370, 440, 587.3].forEach((f, i) => this.tone(t + i * 0.07, 0.7, 0.2, 'triangle', f * up, f * up, (i - 1.5) * 0.25, 0.7, 4200))
  }

  item(): void { if (this.ac) { const t = this.ac.currentTime, f = 880 + Math.random() * 160; this.tone(t, 0.09, 0.09, 'sine', f, f * 1.5, 0, 0.1) } }
  heal(): void { if (this.ac) { const t = this.ac.currentTime; [523, 659, 784].forEach((f, i) => this.tone(t + i * 0.06, 0.4, 0.14, 'sine', f, f, 0, 0.5)) } }
  level(): void { if (this.ac) { const t = this.ac.currentTime; [220, 330, 440, 660].forEach((f, i) => this.tone(t + i * 0.045, 0.6, 0.18, 'sawtooth', f, f * 1.01, 0, 0.6, 2200)); this.hiss(t, 0.35, 0.18, 'highpass', 2500, 7000, 0, 0.4) } }
  horn(): void { if (this.ac) { const t = this.ac.currentTime; for (const d of [0, 0.42]) for (const f of [233, 294, 349]) this.tone(t + d, d ? 1.1 : 0.3, 0.2, 'sawtooth', f, f * 0.985, 0, 1, 1700) } }

  /** A pulse that gains a voice each time things get worse. `heat` goes from 0 to 1. */
  music(heat: number, on: boolean): void {
    const ac = this.ac
    if (!ac) return
    if (this.beat < ac.currentTime - 0.3) this.beat = ac.currentTime + 0.05
    while (this.beat < ac.currentTime + 0.15) {
      const t = this.beat, i = this.bar % 16, step = 60 / (92 + heat * 34) / 4
      if (on) {
        const root = ROOTS[this.where][Math.floor(this.bar / 32) % 4]!
        if (i % 8 === 0) { this.tone(t, 0.26, 0.5, 'sine', 118, 36, 0, 0.1); this.hiss(t, 0.03, 0.12, 'lowpass', 2400, 400, 0, 0) }
        if ([0, 3, 6, 8, 11, 14].includes(i)) this.tone(t, step * 1.7, 0.2, 'sawtooth', root * (i === 11 ? 1.5 : 1), root, 0, 0.1, 260 + heat * 620)
        if (heat > 0.22 && i % 4 === 2) this.hiss(t, 0.05, 0.07, 'highpass', 6500, 7500, 0.3, 0.1)
        if (this.where === 'snow' && i % 8 === 4) this.tone(t, 0.9, 0.05, 'sine', root * [24, 28.5, 36, 32][(this.bar >> 3) % 4]!, root * 24, 0.4, 1.2, 9000) // ice, far off
        if (this.where === 'shore' && i % 8 === 6) this.tone(t, 0.22, 0.09, 'triangle', root * [12, 13.5, 16, 10.7][(this.bar >> 3) % 4]!, root * 12, -0.35, 0.8, 2600)
        if (heat > 0.42 && (i === 4 || i === 12)) this.hiss(t, 0.16, 0.24, 'bandpass', 1500, 700, 0, 0.6)
        if (heat > 0.6 && i % 2 === 0) this.tone(t, 0.12, 0.05, 'square', root * [8, 9.5, 12, 9][(this.bar >> 1) % 4]!, root * 8, Math.sin(this.bar) * 0.6, 0.6, 1800)
        if (heat > 0.8 && i === 0) for (const k of [4, 4.76, 6]) this.tone(t, step * 15, 0.05, 'sawtooth', root * k, root * k, (k - 5) * 0.5, 1, 900)
      }
      this.beat += step
      this.bar++
    }
  }
}
