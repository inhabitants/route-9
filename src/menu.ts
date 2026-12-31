// The pause: a road sign with everything there is to change, how two people play, and the scores.
// Nobody meets it on the way in. Esc or P, the button in the corner, or Start on a gamepad.
import type { Account } from './account'
import * as board from './board'
import { badgesHtml, count } from './book'
import { elsewhere, filmHtml, hasFilm } from './film'
import { type Want, WANTS } from './quality'
import type { Cls } from './sim'
import type { Level, Sound } from './sound'
import { type Lang, lang, LANGS, speak, t, type Word } from './words'

type Way = 'up' | 'down' | 'left' | 'right' | 'take' | 'back' | 'menu'
const KEYS: Record<string, Way> = {
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  Enter: 'take', NumpadEnter: 'take', Space: 'take', Escape: 'back', KeyP: 'menu',
}
/** What each picture is called. */
const PICTURE: Record<Want, Word> = { auto: 'Auto', low: 'Low', medium: 'Medium', high: 'High' }
const LEVELS: [Level, Word][] = [['all', 'Volume'], ['song', 'Music'], ['fx', 'Effects']]
/** Seconds without a touch before an event floor gets its opening screen back. */
const ALONE = 45

interface Host {
  sound: Sound
  account: Account
  /** Can the road stop right now. */
  ready: () => boolean
  /** Is somebody playing, or is this the opening screen. */
  playing: () => boolean
  /** Nobody is watching over this machine. */
  event: boolean
  face: (c: Cls) => string
  /** How much gets drawn: what was asked for, and where it stands. */
  picture: { readonly want: Want; readonly level: Want; choose: (w: Want) => void }
  opened: () => void
  /** `gone`: how many seconds the road was standing still. */
  closed: (gone: number) => void
  leave: () => void
  /** Two people want to start. */
  pair: () => void
  /** Another language: whatever is written behind the menu has to be written again. */
  spoke: () => void
}

const arrow = (turn: number) => `<svg viewBox="0 0 20 20" aria-hidden="true"><path transform="rotate(${turn} 10 10)" d="M10 2 17 10H12.5V18H7.5V10H3Z"/></svg>`
const caps = (up: string, row: string[]) => `<span class="keys"><span class="caps"><kbd>${up}</kbd>${row.map(k => `<kbd>${k}</kbd>`).join('')}</span></span><span class="touch"><span class="ring"><i></i></span></span>`
/** What each of the two drives with. */
export const HANDS = [caps('W', ['A', 'S', 'D']), caps(arrow(0), [arrow(-90), arrow(180), arrow(90)])] as const

export class Menu {
  private view: 'list' | 'two' | 'best' | 'badges' | 'film' = 'list'
  private on: HTMLElement | null = null
  private at = 0
  private touched = 0
  private pads = new Map<number, Record<Way, boolean>>()

  constructor(private el: HTMLElement, private host: Host) {
    // Ahead of everybody else: while the sign is up, no key drives and no key picks a card.
    addEventListener('keydown', e => {
      if (e.target instanceof HTMLTextAreaElement) return // somebody is writing, not driving
      const way = KEYS[e.code]
      if (!this.open) { if ((way === 'back' || way === 'menu') && !e.repeat && !e.ctrlKey && !e.metaKey) this.show(); return }
      this.touched = performance.now()
      if (e.code === 'KeyM' || e.code === 'Tab' || e.ctrlKey || e.metaKey || e.altKey || /^F\d/.test(e.code)) return
      e.stopImmediatePropagation()
      if (!way) return
      e.preventDefault()
      if (!e.repeat || way === 'left' || way === 'right' || this.view === 'best' && (way === 'up' || way === 'down')) this.go(way)
    }, true)
    el.addEventListener('pointerdown', () => { this.touched = performance.now() })
    el.addEventListener('pointerover', e => { const row = (e.target as HTMLElement).closest<HTMLElement>('[data-do]'); if (row && e.pointerType === 'mouse' && !e.buttons) this.mark(row) })
    el.addEventListener('focusin', e => { const row = (e.target as HTMLElement).closest<HTMLElement>('[data-do]'); if (row && row !== this.on) this.mark(row) })
    el.addEventListener('click', e => { const row = (e.target as HTMLElement).closest<HTMLElement>('button[data-do]'); if (row) this.take(row.dataset['do']!) })
    el.addEventListener('input', e => { const r = e.target as HTMLInputElement; this.level(r.dataset['do'] as Level, Number(r.value)) })
  }

  get open(): boolean { return !this.el.hidden }
  /** The film brings its own music. */
  get film(): boolean { return this.open && this.view === 'film' }

  show(view: typeof this.view = 'list'): void {
    if (this.open || !this.host.ready()) return
    this.at = this.touched = performance.now()
    this.el.hidden = false
    this.host.opened()
    this.turn(view)
  }
  close(): void {
    if (!this.open) return
    this.el.hidden = true
    this.el.replaceChildren() // a film left running would go on talking behind the game
    ;(document.activeElement as HTMLElement | null)?.blur()
    this.host.closed((performance.now() - this.at) / 1000)
  }

  /** The board or the account has news. */
  fresh(): void { if (this.open && (this.view === 'best' || this.view === 'badges')) { const at = () => [this.el.firstElementChild!, this.scores].map(e => e?.scrollTop ?? 0), [top, row] = at(); this.turn(this.view, this.on?.dataset['do']); this.el.firstElementChild!.scrollTop = top!; if (this.scores) this.scores.scrollTop = row! } }

  /** A gamepad has no keydown, so it is looked at every frame. */
  step(): void {
    for (const g of navigator.getGamepads?.() ?? []) if (g) {
      const b = (i: number) => !!g.buttons[i]?.pressed, x = g.axes[0] ?? 0, y = g.axes[1] ?? 0
      const now: Record<Way, boolean> = { menu: b(9), take: b(0), back: b(1), up: b(12) || y < -0.55, down: b(13) || y > 0.55, left: b(14) || x < -0.55, right: b(15) || x > 0.55 }
      const was = this.pads.get(g.index)
      this.pads.set(g.index, now)
      if (!was) continue
      for (const way of Object.keys(now) as Way[]) if (now[way] && !was[way]) {
        if (this.open) { this.touched = performance.now(); this.go(way) } else if (way === 'menu') this.show()
      }
    }
    if (this.open && this.host.event && performance.now() - this.touched > ALONE * 1000) { if (this.host.playing()) this.host.leave(); else this.close() }
  }

  /** The line in hand. It has the focus too, but a page that nobody clicked on yet does not show it. */
  private mark(row: HTMLElement): void {
    this.el.querySelector('.pick')?.classList.remove('pick')
    this.on = row
    ;(row.closest('label') ?? row).classList.add('pick')
    row.focus()
  }
  /** The list of scores, which is longer than the sign. */
  private get scores(): HTMLElement | null { return this.el.querySelector('.everybody ol') }
  private get rows(): HTMLElement[] { return [...this.el.querySelectorAll<HTMLElement>('[data-do]')] }
  private go(way: Way): void {
    const rows = this.rows, i = rows.indexOf(this.on!), row = rows[i]!
    if (way === 'menu') this.close()
    else if (way === 'back') this.back()
    else if (this.view === 'best' && (way === 'up' || way === 'down')) this.scores?.scrollBy({ top: way === 'up' ? -120 : 120 })
    else if (way === 'up' || way === 'down') { this.mark(rows[(i + (way === 'up' ? rows.length - 1 : 1)) % rows.length]!); this.host.sound.tick() }
    else if (row instanceof HTMLInputElement) { if (way !== 'take') this.level(row.dataset['do'] as Level, Number(row.value) + (way === 'left' ? -1 : 1)) }
    else if (row.dataset['do'] === 'look' && way !== 'take') { const { picture } = this.host; picture.choose(WANTS[(WANTS.indexOf(picture.want) + (way === 'left' ? WANTS.length - 1 : 1)) % WANTS.length]!) }
    else if (way === 'take' || row.dataset['do'] === 'lang') this.take(row.dataset['do']!)
  }
  private take(what: string): void {
    const { host } = this
    host.sound.wake()
    if (what === 'close') this.close()
    else if (what === 'back') this.back()
    else if (what === 'two' || what === 'best' || what === 'badges') { this.turn(what); if (what === 'best') void this.host.account.look() }
    else if (what === 'join') void host.account.join('badges')
    else if (what === 'film') { if (!elsewhere()) this.turn('film') }
    else if (what === 'leave') host.leave()
    else if (what === 'pair') host.pair()
    else if (what === 'look') { const { picture } = host; picture.choose(WANTS[(WANTS.indexOf(picture.want) + 1) % WANTS.length]!) }
    else if (what === 'lang') { const all = Object.keys(LANGS) as Lang[]; speak(all[(all.indexOf(lang()) + 1) % all.length]!); host.spoke(); this.turn('list', 'lang') }
  }
  private back(): void { if (this.view === 'list') this.close(); else this.turn('list', this.view) }

  private level(k: Level, v: number): void {
    const { sound } = this.host
    sound.wake()
    sound.set(k, Math.max(0, Math.min(10, v)))
    if (k === 'fx') sound.sample()
    this.levels()
  }
  /** The bars, as they stand. M moves them too. */
  levels(): void {
    for (const r of this.el.querySelectorAll<HTMLInputElement>('input')) {
      const v = this.host.sound.levels[r.dataset['do'] as Level] * (this.host.sound.muted && r.dataset['do'] === 'all' ? 0 : 1)
      r.value = `${v}`
      r.style.setProperty('--v', `${v * 10}%`)
    }
  }

  /** Which picture, and on auto, which one that is right now. */
  picture(): void { const s = this.el.querySelector('[data-do=look] span'); if (s) s.innerHTML = this.looks() }
  private looks(): string { const { want, level } = this.host.picture; return WANTS.map(w => `<b class="${w === want ? 'now' : want === 'auto' && w === level ? 'is' : ''}">${t(PICTURE[w])}</b>`).join('') }

  private turn(view: typeof this.view, on?: string): void {
    this.view = view
    this.el.innerHTML = `<div class="sign ${view}">${view === 'list' ? this.list() : `${view === 'two' ? this.two() : view === 'best' ? this.best() : view === 'badges' ? this.badges() : `<h2>${t('The film')}</h2>${filmHtml(t('The film'))}`}<button data-do="back">${t('Back')}</button>`}</div>`
    this.levels()
    this.mark(this.rows.find(r => r.dataset['do'] === on) ?? this.rows[0]!)
    this.scores?.querySelector('.mine')?.scrollIntoView({ block: 'center' })
  }

  private list(): string {
    const playing = this.host.playing()
    return `<h2>${t(playing ? 'Paused' : 'Menu')}</h2>
      <div><button data-do="close">${t(playing ? 'Continue' : 'Back')}${arrow(0)}</button>
      <button data-do="two">${t('Two players')}<span class="pairs"><i></i><i></i></span></button>
      <button data-do="best">${t('Scoreboard')}${arrow(90)}</button>
      ${this.host.event ? '' : `<button data-do="badges">${t('Badges')}<span class="count">${count()}</span></button>`}
      ${hasFilm() && !this.host.event ? `<button data-do="film">${t('The film')}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2 18 10 5 18Z"/></svg></button>` : ''}
      <button data-do="lang">${t('Language')}<span>${(Object.keys(LANGS) as Lang[]).map(l => `<b class="${l === lang() ? 'now' : ''}">${LANGS[l]}</b>`).join('')}</span></button></div>
      <div><button data-do="look">${t('Picture')}<span class="looks">${this.looks()}</span></button>
      ${LEVELS.map(([k, w]) => `<label>${t(w)}<input type="range" min="0" max="10" step="1" data-do="${k}"></label>`).join('')}
      ${playing ? `<button data-do="leave" class="exit">${t('Exit')}${arrow(45)}</button>` : ''}</div>`
  }

  /** The keys, then the few rules nobody would guess. */
  private two(): string {
    const rules: Word[] = [
      'Start together, or step in later: the other pair of hands moves, and the squad splits in two.',
      'With one person in the squad, move at the same time and somebody walks in, once a trip.',
      'The two of you stay within eleven metres.',
      'Fall, and you go on as somebody else, or come back at the next rescue.',
      'Hands off for six seconds, and one person drives them all again.',
    ]
    return `<h2>${t('Two players, one screen')}</h2>
      <div class="hands"><p class="one">${t('One of you')}${HANDS[0]}</p><p class="two">${t('The other')}${HANDS[1]}</p></div>
      <p class="also"><span class="keys">${t('A gamepad each works too. So does a finger each, on the same glass.')}</span><span class="touch">${t('A finger each, on the same glass. Two gamepads work too.')}</span></p>
      <ul>${rules.map(r => `<li>${t(r)}</li>`).join('')}</ul>${this.host.playing() ? '' : `<button data-do="pair">${t('Start with two')}${arrow(90)}</button>`}`
  }

  private best(): string {
    const { account: a, event, face } = this.host, all = event ? null : a.world
    return `<h2>${t('Scoreboard')}</h2>
      <div class="everybody"><h3>${t(all ? 'How far everybody got' : 'Best trips')}</h3>${board.rowsHtml(all ?? board.top(), face, Infinity, a.me)}</div>`
  }

  /** What adds up from one trip to the next, and where it is kept. */
  private badges(): string {
    const { account: a } = this.host
    return `<h2>${t('Badges')} <small>${count()}</small></h2>${badgesHtml()}
      ${a.known ? `<p class="also">${a.name ? t('Kept in your account, {name}', { name: a.name }) : t('Kept in your account')}</p>` : a.open ? `<button data-do="join" class="exit">${t('Sign in to keep your badges')}</button>` : `<p class="also">${t('On this browser')}</p>`}`
  }
}
