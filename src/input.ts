// One thing to learn: move. Keys, a finger or mouse drag anywhere, or a gamepad stick.
// Each of those is somebody's hand, so two people can drive at once: whoever moves first, and whoever moves next.
type Dir = { x: number; y: number }
/** One set of controls: half of the keyboard, a gamepad, a finger or the mouse. */
type Source = 'wasd' | 'arrows' | 'finger0' | 'finger1' | 'mouse' | `pad${number}`
type Drag = { id: number; ox: number; oy: number; dx: number; dy: number; /** It has left the dead zone, so it is not a resting palm. */ meant: boolean; mouse: boolean }

const KEYS: Record<string, [Source, number, number]> = {
  KeyW: ['wasd', 0, 1], KeyS: ['wasd', 0, -1], KeyA: ['wasd', -1, 0], KeyD: ['wasd', 1, 0],
  ArrowUp: ['arrows', 0, 1], ArrowDown: ['arrows', 0, -1], ArrowLeft: ['arrows', -1, 0], ArrowRight: ['arrows', 1, 0],
}
const FINGERS = ['finger0', 'finger1'] as const
const STILL: Dir = { x: 0, y: 0 }
/** How far a drag goes before it counts, out of 1, and how many pixels a full one is. */
const DEAD = 0.16, REACH = 56

export class Hands {
  private seats: [Source | null, Source | null] = [null, null]
  /** Whose seat each one is, when two people start together and the screen has told them which keys are theirs. */
  private kept: [Source | null, Source | null] = [null, null]
  private held = new Set<string>()
  private drags = new Map<Source, Drag>()
  /** Fingers on the glass that are nobody's hand yet. */
  private resting: Drag[] = []
  /** Where each finger was last put down: two people on one tablet keep to their own side of it. */
  private home = new Map<Source, Dir>()
  private sticks = new Map<Source, HTMLElement>()
  private pads = new Map<number, { x: number; button: boolean; live: boolean; held: boolean }>()
  private now = new Map<Source, Dir>()
  private moved = new Map<Source, number>()
  private t = 0

  /** `press` runs once for each fresh gesture: a new key, a new drag, a stick leaving its rest. */
  constructor(surface: HTMLElement, stick: HTMLElement, private press: () => void) {
    for (const s of [...FINGERS, 'mouse'] as const) {
      const el = stick.cloneNode(true) as HTMLElement
      stick.after(el)
      this.sticks.set(s, el)
    }
    stick.remove()
    addEventListener('keydown', e => {
      const k = KEYS[e.code]
      if (!k) return
      e.preventDefault()
      if (e.repeat) return
      this.held.add(e.code)
      this.moved.set(k[0], this.t)
      press()
    })
    addEventListener('keyup', e => this.held.delete(e.code))
    addEventListener('blur', () => { this.held.clear(); this.drop() })
    surface.addEventListener('pointerdown', e => {
      if (this.find(e.pointerId)) return
      const d: Drag = { id: e.pointerId, ox: e.clientX, oy: e.clientY, dx: 0, dy: 0, meant: false, mouse: e.pointerType === 'mouse' }
      try { surface.setPointerCapture(d.id) } catch { /* synthetic pointer */ }
      const s = this.whose(d)
      if (s) this.take(s, d); else this.resting.push(d)
      press()
    })
    surface.addEventListener('pointermove', e => {
      const d = this.find(e.pointerId)
      if (!d) return
      const x = e.clientX - d.ox, y = e.clientY - d.oy, far = Math.hypot(x, y), k = far > REACH ? REACH / far : 1
      d.dx = x * k / REACH; d.dy = -y * k / REACH
      if (Math.hypot(d.dx, d.dy) >= DEAD) d.meant = true
      if (d.meant && this.resting.includes(d)) {
        // A second hand takes the stick under a finger that never meant anything, or the free one.
        // When two people started together it is the other way round: a still finger is somebody who has not moved yet.
        const still = FINGERS.find(f => this.drags.get(f)?.meant === false), free = FINGERS.find(f => !this.drags.has(f))
        const s = this.kept[0] ? free ?? still : still ?? free
        if (s) this.take(s, d)
      }
      for (const [s, q] of this.drags) if (q === d) this.knob(s)
    })
    for (const t of ['pointerup', 'pointercancel'] as const) surface.addEventListener(t, e => {
      this.resting = this.resting.filter(d => d.id !== e.pointerId)
      for (const [s, d] of this.drags) if (d.id === e.pointerId) { this.drags.delete(s); this.sticks.get(s)!.hidden = true }
    })
    addEventListener('contextmenu', e => e.preventDefault())
  }

  private find(id: number): Drag | undefined { return [...this.drags.values(), ...this.resting].find(d => d.id === id) }
  /** Whose finger this is. Nobody's yet, if somebody is already driving with another one. */
  private whose(d: Drag): Source | null {
    if (d.mouse) return 'mouse'
    const far = (s: Source) => { const h = this.home.get(s)!; return Math.hypot(h.x - d.ox, h.y - d.oy) }
    const known = FINGERS.filter(s => this.home.has(s) && !this.drags.has(s)).sort((a, b) => far(a) - far(b))
    return known[0] ?? (FINGERS.some(s => this.drags.has(s)) ? null : 'finger0')
  }
  private take(s: Source, d: Drag): void {
    this.resting = this.resting.filter(q => q !== d)
    this.drags.set(s, d)
    if (!d.mouse) this.home.set(s, { x: d.ox, y: d.oy })
    const el = this.sticks.get(s)!
    el.style.left = `${d.ox}px`; el.style.top = `${d.oy}px`
    el.hidden = false
    this.knob(s)
  }
  private knob(s: Source): void { const d = this.drags.get(s)!; (this.sticks.get(s)!.firstElementChild as HTMLElement).style.transform = `translate(${d.dx * 44}px,${-d.dy * 44}px)` }
  private drop(): void { this.drags.clear(); this.resting = []; for (const el of this.sticks.values()) el.hidden = true }

  /** What everybody's hands are doing. `dt`: how long the road has been moving since the last look, 0 while it waits. */
  read(dt: number): void {
    this.t += dt
    this.now.clear()
    const add = (s: Source, x: number, y: number) => { const q = this.now.get(s) ?? STILL; this.now.set(s, { x: q.x + x, y: q.y + y }) }
    for (const [s, d] of this.drags) if (Math.hypot(d.dx, d.dy) >= DEAD) add(s, d.dx, d.dy)
    for (const k of this.held) add(...KEYS[k]!)
    let fresh = false
    for (const g of navigator.getGamepads?.() ?? []) if (g) {
      const x = g.axes[0] ?? 0, y = g.axes[1] ?? 0, live = Math.hypot(x, y) > 0.28, was = this.pads.get(g.index)
      if (live) add(`pad${g.index}`, x, -y)
      if (live && !was?.live) fresh = true
      this.pads.set(g.index, { x: live ? x : 0, button: !!g.buttons[0]?.pressed, live, held: was?.held ?? true })
    }
    for (const [s, d] of this.now) {
      const m = Math.hypot(d.x, d.y)
      if (!m) { this.now.delete(s); continue } // two keys against each other
      if (m > 1) this.now.set(s, { x: d.x / m, y: d.y / m })
      this.moved.set(s, this.t)
    }
    if (fresh) this.press()
    for (const s of this.now.keys()) {
      if (this.seats.includes(s)) continue
      const own = this.kept.indexOf(s), free = own >= 0 && !this.seats[own] ? own : this.seats.indexOf(null)
      if (free >= 0) this.seats[free] = s
    }
  }

  /** The first hand, still or not. */
  get one(): Dir { return this.now.get(this.seats[0]!) ?? STILL }
  /** The second one, if there is somebody there. */
  get two(): Dir | null { return this.seats[1] && (this.now.get(this.seats[1]) ?? STILL) }
  /** Is anybody moving anything. */
  get busy(): boolean { return this.now.size > 0 }

  /** Nobody is driving yet. */
  clear(): void { this.seats = [null, null]; this.kept = [null, null]; this.home.clear() }
  /** Nobody is driving yet, and two people are about to. */
  pair(): void { this.clear(); this.kept = ['wasd', 'arrows'] }
  /** Has that one moved. */
  sits(i: number): boolean { return !!this.seats[i] }
  /** Are there enough gamepads for both. */
  get padded(): boolean { return this.pads.size > 1 }
  /** That hand has gone, and its place is open. */
  free(i: 0 | 1): void { const s = this.seats[i]; if (s) this.home.delete(s); this.seats[i] = null }
  /** For one person driving: a hand that stopped `after` seconds ago while the other went on has left, and the one that stays comes first. */
  settle(after: number): void {
    const [a, b] = this.seats, at = (s: Source) => this.moved.get(s) ?? 0
    if (a && b && at(a) !== at(b)) { const i = at(a) < at(b) ? 0 : 1; if (this.t - at(i ? b : a) >= after) this.free(i) }
    if (!this.seats[0]) this.seats = [this.seats[1], null]
  }
  /** The next road starts with seat one in the first hand again. */
  turn(): void { this.seats.reverse() }

  /** Let go of the sticks: nobody chooses with the push they were already driving with. */
  rest(): void { this.drop(); for (const p of this.pads.values()) p.held = true }
  /** On a gamepad: a push sideways is -1 or 1, the main button takes it. Each pad once per push. */
  nudge(): -1 | 0 | 1 | 'take' {
    let out: -1 | 0 | 1 | 'take' = 0
    for (const p of this.pads.values()) {
      const on = Math.abs(p.x) > 0.5 || p.button
      if (on && !p.held) out = p.button ? 'take' : p.x < 0 ? -1 : 1
      p.held = on
    }
    return out
  }
  /** Each stick on the glass wears the colour of its seat; with one person driving, none. */
  dress(seats: readonly [string, string] | null): void {
    for (const [s, el] of this.sticks) { const c = `stick ${seats?.[this.seats.indexOf(s)] ?? ''}`; if (el.className !== c) el.className = c }
  }
}
