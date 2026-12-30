// How much this machine can draw. Every visit opens light, so that anybody gets on the road at once. Then the road is timed,
// and whatever the machine has to spare goes into the picture, step by step, while people are already playing.
import { read, write } from './keep'

/** `lines`: rows of pixels. `samples`: looks at every edge. `every`: frames between two drawings of the shadows, 0 for none. `fallen`: how many of the dead stay on the ground. `full`: the models with everything they have. */
export interface Look { lines: number; samples: number; shadow: number; every: number; grass: number; motes: boolean; fallen: number; full: boolean }
export const RUNGS: readonly Look[] = [
  { lines: 360, samples: 0, shadow: 1024, every: 0, grass: 0, motes: false, fallen: 5, full: false },
  { lines: 480, samples: 0, shadow: 1024, every: 3, grass: 0.15, motes: false, fallen: 8, full: false },
  { lines: 600, samples: 2, shadow: 1024, every: 2, grass: 0.35, motes: false, fallen: 12, full: false },
  { lines: 810, samples: 4, shadow: 1536, every: 1, grass: 0.65, motes: true, fallen: 22, full: true },
  { lines: 1080, samples: 4, shadow: 2048, every: 1, grass: 1, motes: true, fallen: 22, full: true },
]
/** What it is called on the menu. Under low there are two more steps, for the machines that need them. */
export type Level = 'low' | 'medium' | 'high'
export type Want = 'auto' | Level
export const WANTS: readonly Want[] = ['auto', 'low', 'medium', 'high']
const RUNG: Record<Level, number> = { low: 2, medium: 3, high: 4 }
export const START = RUNG.low

const KEY = 'route9.picture'
interface Kept { want: Want; rung: number }

/** How much of the time between two frames goes into drawing one: to try the next step, to keep it, and when it is too much. */
const SPARE = 0.7, FITS = 0.85, HEAVY = 0.95
/** Sixty a second is enough, however fast the screen is. A browser that saves battery gives thirty, and then thirty is the measure. */
const BEAT = 1000 / 60, REST = 1000 / 29
/** Frames in one look at how the road is running, and how much longer they may take before anybody worries. */
const WINDOW = 60, SLOW = 1.25
/** A graphics card with little to do goes to sleep, and looks slow. It gets this many frames of real work to wake up before anybody times it. */
const WAKE = 45
/** And a no is asked again, once. */
const AGAIN = 25_000

/** A telephone, or something held like one. */
export const HELD = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600

/** What can be known without trying: where it is no use to climb. */
function ceiling(gl: WebGLRenderingContext | WebGL2RenderingContext): number {
  let card = String(gl.getParameter(gl.RENDERER))
  if (/^webkit/i.test(card)) { const more = gl.getExtension('WEBGL_debug_renderer_info'); if (more) card = String(gl.getParameter(more.UNMASKED_RENDERER_WEBGL)) } // some browsers only tell when asked twice
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(card)) return RUNG.low // no graphics card at all
  if ((nav.deviceMemory ?? 8) <= 2 || nav.connection?.saveData) return RUNG.low
  return HELD ? RUNG.medium : RUNG.high
}

interface Easel { dress: (l: Look) => void; wait: () => void }

export class Tuner {
  want: Want
  rung = START
  private top: number
  private readonly reach: number
  private next: number | null = null
  private on = false
  /** Frames left to let go by, and frames left to time. */
  private rest = 0
  private left = 0
  private why: 'up' | 'stay' | 'slow' = 'stay'
  private best = 0
  /** Milliseconds between two frames when nothing holds them back. */
  private beat = BEAT
  private sum = 0
  private n = 0
  private slow = 0
  private calm = 0
  private refused = 0
  private askAt = Infinity
  private readonly kept: Kept

  /** `asked`: ?quality=low, for looking at one of them. It is not kept. */
  constructor(private easel: Easel, gl: WebGLRenderingContext | WebGL2RenderingContext, private asked: string | null, private changed: () => void) {
    this.kept = read<Kept>(KEY, { want: 'auto', rung: START })
    this.want = WANTS.find(w => w === asked) ?? WANTS.find(w => w === this.kept.want) ?? 'auto'
    this.reach = ceiling(gl)
    this.top = this.want === 'auto' ? this.reach : RUNG[this.want]
  }

  get level(): Level { return this.rung >= RUNG.high ? 'high' : this.rung === RUNG.medium ? 'medium' : 'low' }
  /** Is there any use for the full models. */
  get full(): boolean { return RUNGS[this.next ?? this.rung]!.full }

  /** The road can be drawn: from now on it is timed. Last time's answer is where to begin. */
  begin(): void {
    this.on = true
    if (this.want === 'auto') this.go(Math.max(0, Math.min(this.top, Number(this.kept.rung) || START)))
    else this.go(RUNG[this.want])
    this.time('stay', WAKE)
  }

  /** Somebody picked one on the menu. What they pick is what they get. */
  choose(want: Want): void {
    this.want = want
    this.top = want === 'auto' ? this.reach : RUNG[want]
    this.refused = 0
    this.askAt = Infinity
    this.go(want === 'auto' ? Math.min(this.rung, this.top) : RUNG[want])
    this.time('stay')
    this.keep()
    this.changed()
  }

  /** Before a frame is drawn: a new size cannot wait until after it, or the screen goes blank for a moment. */
  before(): void {
    if (this.next === null) return
    this.rung = this.next
    this.next = null
    this.easel.dress(RUNGS[this.rung]!)
    this.rest = Math.max(this.rest, 3)
    this.changed()
  }
  /** This frame had other work to do, and says nothing about the picture. */
  skip(): void { this.rest = Math.max(this.rest, 2); this.sum = this.n = 0 }

  /** After a frame is drawn. `ms` since the last one, `from`: when this one was begun. */
  after(ms: number, from: number): void {
    if (!this.on) return
    if (this.rest > 0) { this.rest--; if (ms < 250) { this.sum += ms; this.n++ } return }
    if (this.left > 0) {
      this.easel.wait()
      this.best = Math.min(this.best, performance.now() - from)
      if (--this.left > 3 || this.left && this.best < 60) return // one bad frame is nobody's fault, three are
      this.left = 0
      this.answer()
      return
    }
    if (this.want === 'auto' && performance.now() > this.askAt) { this.askAt = Infinity; this.top = this.reach; this.time('stay'); return }
    if (ms > 250) return // somebody was looking at another page
    this.sum += ms
    if (++this.n < WINDOW) return
    const slow = this.sum / this.n > SLOW * this.beat
    this.sum = this.n = 0
    if (this.calm > 0) { this.calm--; return }
    this.slow = slow ? this.slow + 1 : 0
    if (this.slow >= 2 && this.lowest < this.rung) this.time('slow')
  }

  /** Whoever chose medium or high keeps it. Low still has somewhere to go. */
  private get lowest(): number { return this.want === 'auto' || this.want === 'low' ? 0 : this.rung }
  private go(rung: number): void { if (rung !== (this.next ?? this.rung)) this.next = rung }
  private time(why: typeof this.why, wake = 3): void { this.why = why; this.left = 6; this.best = Infinity; this.sum = this.n = this.slow = 0; this.rest = wake }
  private answer(): void {
    // Not held back by the drawing: this is how often the screen, or the browser, wants a frame.
    const pace = this.n > 9 ? this.sum / this.n : BEAT
    if (this.why === 'stay') this.beat = this.best < SPARE * pace ? Math.max(BEAT, Math.min(REST, pace)) : BEAT
    this.sum = this.n = 0
    const cost = this.best / this.beat
    if (this.why === 'slow') {
      // Slow, but not because of what is drawn: the browser is holding back, and a worse picture would help nobody.
      if (cost < FITS) { this.calm = 10; return }
      this.top = this.rung - 1
      this.go(this.top)
      this.askAt = Infinity
      this.keep(this.top)
    } else if (this.why === 'up' && cost > FITS) {
      this.top = this.rung - 1
      this.go(this.top)
      if (!this.refused++) this.askAt = performance.now() + AGAIN
      this.keep(this.top)
    } else if (this.why === 'stay' && cost > HEAVY && this.lowest < this.rung) {
      this.top = this.rung - 1
      this.go(this.top)
      this.time('stay', 12)
      this.keep(this.top)
    } else {
      this.keep()
      if (this.want !== 'auto' || this.rung >= this.top) return
      if (cost > SPARE) { if (!this.refused++) this.askAt = performance.now() + AGAIN; return }
      this.go(this.rung + 1)
      this.time('up', WAKE)
    }
  }
  private keep(rung = this.next ?? this.rung): void { if (!this.asked) write(KEY, { want: this.want, rung }) }
}
