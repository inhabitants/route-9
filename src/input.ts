// One thing to learn: move. Keys, a finger or mouse drag anywhere, or a gamepad stick.
const KEYS: Record<string, [number, number]> = {
  KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0],
}
export class Hands {
  x = 0
  y = 0
  private held = new Set<string>()
  private id = -1
  private ox = 0
  private oy = 0
  private dx = 0
  private dy = 0
  /** Gamepad: is the stick away from its rest, and is the main button down. */
  pad = false
  button = false
  /** `press` runs once for each fresh gesture: a new key, a new drag, the stick leaving its rest. */
  constructor(surface: HTMLElement, private stick: HTMLElement, private press: () => void) {
    addEventListener('keydown', e => {
      if (!KEYS[e.code]) return
      e.preventDefault()
      if (e.repeat) return
      this.held.add(e.code)
      press()
    })
    addEventListener('keyup', e => this.held.delete(e.code))
    addEventListener('blur', () => { this.held.clear(); this.drop() })
    surface.addEventListener('pointerdown', e => {
      if (this.id >= 0) return
      this.id = e.pointerId
      this.ox = e.clientX; this.oy = e.clientY; this.dx = this.dy = 0
      try { surface.setPointerCapture(e.pointerId) } catch { /* synthetic pointer */ }
      stick.style.left = `${this.ox}px`; stick.style.top = `${this.oy}px`
      stick.hidden = false
      this.knob()
      press()
    })
    surface.addEventListener('pointermove', e => {
      if (e.pointerId !== this.id) return
      const x = e.clientX - this.ox, y = e.clientY - this.oy, d = Math.hypot(x, y), k = d > 56 ? 56 / d : 1
      this.dx = x * k / 56; this.dy = -y * k / 56
      this.knob()
    })
    for (const t of ['pointerup', 'pointercancel'] as const) surface.addEventListener(t, e => { if (e.pointerId === this.id) this.drop() })
    addEventListener('contextmenu', e => e.preventDefault())
  }
  private knob(): void { (this.stick.firstElementChild as HTMLElement).style.transform = `translate(${this.dx * 44}px,${-this.dy * 44}px)` }
  drop(): void { this.id = -1; this.dx = this.dy = 0; this.stick.hidden = true }
  read(): void {
    let x = this.dx, y = this.dy
    if (Math.hypot(x, y) < 0.16) x = y = 0
    for (const k of this.held) { x += KEYS[k]![0]; y += KEYS[k]![1] }
    let live = false
    this.button = false
    for (const g of navigator.getGamepads?.() ?? []) if (g) {
      const a = g.axes[0] ?? 0, b = g.axes[1] ?? 0
      if (g.buttons[0]?.pressed) this.button = true
      if (Math.hypot(a, b) > 0.28) { x += a; y -= b; live = true }
    }
    if (live && !this.pad) this.press()
    this.pad = live
    const m = Math.hypot(x, y)
    this.x = m > 1 ? x / m : x
    this.y = m > 1 ? y / m : y
  }
}
