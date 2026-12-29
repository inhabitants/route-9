// The end of the line. The road has three stops, and this is what is left when they are behind you: the trip, how far
// everybody else got, and the four things there are to do next. Nothing here happens by moving: somebody has to choose.
import { type Account, type Pick, PICKS } from './account'
import { badgeHtml, type Line, roadHtml, rowsHtml, type Run } from './board'
import { type BadgeId, newHtml } from './book'
import { ECO, elsewhere, opens } from './others'
import type { Cls } from './sim'
import { lang, num, t, type Word } from './words'

export interface End { run: Run; crew: Cls[]; rows: () => { rows: Line[]; me: string; rank: number }; earned: BadgeId[] }
interface Host {
  account: Account
  face: (c: Cls) => string
  tick: () => void
  /** A stick pushed sideways, or its button. */
  nudge: () => -1 | 0 | 1 | 'take'
  again: () => void
}
/** Nobody chooses with the key they were still driving with. */
const GUARD = 0.7
const ASK: Record<Pick, Word> = { stops: 'More stops', dead: 'New enemies', cards: 'New cards', line: 'A line of my own' }

export class Finale {
  private end: End | null = null
  private view: 'end' | 'wish' = 'end'
  private on = 'again'
  private since = 0
  private picks = new Set<Pick>()
  private text = ''
  private wish: 'no' | 'going' | 'failed' | 'sent' = 'no'
  private copied = false

  constructor(private el: HTMLElement, private host: Host) {
    addEventListener('keydown', e => {
      if (!this.open || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof HTMLTextAreaElement) return
      const back = e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'ArrowLeft' || e.code === 'KeyA', on = e.code === 'ArrowDown' || e.code === 'KeyS' || e.code === 'ArrowRight' || e.code === 'KeyD'
      if (back || on) this.move(on ? 1 : -1)
      else if ((e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space') && !e.repeat) this.take(this.on)
      else return
      e.preventDefault()
    })
    // Whoever is writing is writing: no letter drives, turns the music off or opens the menu.
    el.addEventListener('keydown', e => {
      if (!(e.target instanceof HTMLTextAreaElement)) return
      e.stopPropagation()
      if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); e.target.blur(); this.move(e.key === 'Tab' && e.shiftKey ? -1 : 1) }
    })
    el.addEventListener('input', e => { if (e.target instanceof HTMLTextAreaElement) { this.text = e.target.value; this.ready() } })
    el.addEventListener('pointerover', e => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-do]'); if (b && e.pointerType === 'mouse' && this.open) this.mark(b.dataset['do']!) })
    el.addEventListener('focusin', e => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-do]'); if (b && this.open) this.mark(b.dataset['do']!) })
    el.addEventListener('click', e => { const b = (e.target as HTMLElement).closest<HTMLElement>('button[data-do]'); if (b && this.open) this.take(b.dataset['do']!) })
  }

  get open(): boolean { return !!this.end }
  show(end: End): void {
    this.end = end
    this.view = 'end'; this.on = 'again'; this.wish = 'no'; this.copied = false; this.text = ''
    this.picks.clear()
    this.since = performance.now()
    this.el.className = 'final'
    this.el.hidden = false
    this.draw()
    this.el.scrollTop = 0
  }
  close(): void { this.end = null; this.el.className = ''; this.el.hidden = true }
  /** The same screen, said again: another language, or news from the board. */
  again(): void { if (this.open) this.draw() }
  /** A gamepad has no keydown, so it is looked at every frame. */
  step(): void {
    if (!this.open) return
    const n = this.host.nudge()
    if (n === 'take') this.take(this.on); else if (n) this.move(n)
  }

  private get doors(): HTMLElement[] { return [...this.el.querySelectorAll<HTMLElement>('[data-do]')] }
  private mark(what: string): void {
    this.on = what
    for (const b of this.doors) b.classList.toggle('pick', b.dataset['do'] === what)
  }
  private move(by: number): void {
    const all = this.doors, i = all.findIndex(b => b.dataset['do'] === this.on), next = all[(i + by + all.length) % all.length]!
    this.mark(next.dataset['do']!)
    next.focus({ preventScroll: true })
    next.scrollIntoView({ block: 'nearest' })
    this.host.tick()
  }
  private take(what: string): void {
    if (performance.now() - this.since < GUARD * 1000) return
    const { account } = this.host
    if (what === 'again') this.host.again()
    else if (what === 'join') void account.join('trip_end')
    else if (what === 'wish') { if (this.wish !== 'sent') this.turn('wish', 'stops') }
    else if (what === 'end') this.turn('end', 'wish')
    else if (what === 'text') this.el.querySelector('textarea')?.focus()
    else if (what === 'send') void this.send()
    else if (what === 'eco') {
      account.track('other_game', { game: 'eco' })
      if (!elsewhere(ECO.url)) void navigator.clipboard?.writeText(ECO.url).then(() => { this.copied = true; this.draw() }, () => {})
    }
    else if (PICKS.includes(what as Pick)) { const p = what as Pick; if (!this.picks.delete(p)) this.picks.add(p); this.draw() }
  }
  private turn(view: typeof this.view, on: string): void { this.view = view; this.on = on; this.draw(); this.el.scrollTop = 0 }
  private get said(): boolean { return this.picks.size > 0 || !!this.text.trim() }
  private ready(): void { this.el.querySelector<HTMLButtonElement>('[data-do=send]')!.disabled = !this.said || this.wish === 'going' }
  private async send(): Promise<void> {
    if (!this.said || this.wish === 'going') return
    const end = this.end
    this.wish = 'going'
    this.draw()
    const sent = await this.host.account.wish([...this.picks], this.text.trim(), { lang: lang(), score: end!.run.score })
    if (this.end !== end) return // they are already on another trip
    this.wish = sent ? 'sent' : 'failed'
    if (sent) this.turn('end', 'again'); else this.draw()
  }

  private draw(): void {
    const box = this.el.querySelector('textarea'), writing = document.activeElement === box, at = box?.selectionStart ?? 0
    this.el.innerHTML = this.view === 'end' ? this.last() : this.ask()
    this.mark(this.doors.some(b => b.dataset['do'] === this.on) ? this.on : 'again')
    if (this.view === 'wish') this.ready()
    const now = this.el.querySelector('textarea')
    if (now && writing) { now.focus(); now.setSelectionRange(at, at) }
  }

  private last(): string {
    const { run, crew, rows, earned } = this.end!, { account, face } = this.host, b = rows(), shared = account.open && !!account.world
    const all = crew.map(c => `<img alt="" src="${face(c)}">`).join('')
    return `<div class="trip">
        <h2>${t('End of the line')}</h2>
        <div class="big">${num(run.score)}</div>
        ${badgeHtml(run, b.rank ? t(run.day ? 'Number {n} today' : 'Number {n} on the board', { n: num(b.rank) }) : t('Not on the board'))}
        ${roadHtml(run.road)}
        <div class="crew all">${all}</div>
        ${newHtml(earned)}
      </div>
      <div class="next">
        <div class="records"><h3>${t(run.day ? 'Today\'s road' : 'How far everybody got')}${shared ? '' : `<small>${t('On this browser')}</small>`}</h3>${rowsHtml(b.rows, face, 5, b.me)}</div>
        <button data-do="again" class="main">${t('Play again')}</button>
        ${account.open && !account.known ? `<button data-do="join">${t('Sign in to keep your badges')}</button>` : ''}
        ${account.open ? `<button data-do="wish">${t(this.wish === 'sent' ? 'Got it. Thank you!' : 'What do you want in the game?')}</button>` : ''}
        ${opens() || account.open ? `<button data-do="eco" class="eco">${ECO.art}<span><small>${t('Another game by {who}', { who: 'Sint.fyi' })}</small><b>${ECO.name}</b>${t('One in 250 million')}${opens() ? '' : `<em>${this.copied ? t('Address copied') : ECO.url.replace('https://', '')}</em>`}</span></button>` : ''}
        ${account.known ? `<p class="kept">${account.name ? t('Kept in your account, {name}', { name: account.name }) : t('Kept in your account')}</p>` : ''}
      </div>`
  }

  private ask(): string {
    return `<div class="wish"><h2>${t('What do you want in the game?')}</h2>
      <div class="picks">${PICKS.map(p => `<button data-do="${p}" aria-pressed="${this.picks.has(p)}">${t(ASK[p])}</button>`).join('')}</div>
      <textarea data-do="text" rows="3" maxlength="400" placeholder="${t(this.picks.has('line') ? 'Write the line, and who says it' : 'Write it here, if you like')}">${this.text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</textarea>
      ${this.wish === 'failed' ? `<p class="bad">${t('It did not go through. Try again')}</p>` : ''}
      <button data-do="send" class="main">${t(this.wish === 'going' ? 'Sending' : 'Send')}</button>
      <button data-do="end">${t('Back')}</button></div>`
  }
}
