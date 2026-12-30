// The pause: three cards, one choice. Gun cards carry a portrait of whoever holds that gun, taken in the game.
import { CAST } from './cast'
import { face } from './faces'
import type { Perk, PerkId, Taken } from './perks'
import { gun, perk, spot, t } from './words'

/** Seconds before the marked card is taken for you: on an event floor people walk away. */
const PATIENCE = 10
/** Nobody chooses with the key they were already running with. */
const GUARD = 0.35

const ICON: Partial<Record<PerkId, string>> = {
  life: '<path d="M50 86C20 64 10 48 10 33c0-13 9-21 20-21 9 0 16 5 20 13 4-8 11-13 20-13 11 0 20 8 20 21 0 15-10 31-40 53Z"/>',
  patch: '<path d="M38 10h24v28h28v24H62v28H38V62H10V38h28Z"/>',
  rate: '<path d="M12 86V38c0-10 4-18 10-24 6 6 10 14 10 24v48ZM40 86V38c0-10 4-18 10-24 6 6 10 14 10 24v48ZM68 86V38c0-10 4-18 10-24 6 6 10 14 10 24v48Z"/>',
  range: '<path fill-rule="evenodd" d="M4 50c12-20 28-30 46-30s34 10 46 30C84 70 68 80 50 80S16 70 4 50Zm46 18a18 18 0 1 0 0-36 18 18 0 0 0 0 36Zm0-9a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z"/>',
  hard: '<path d="M52 6c4 18 28 28 28 54 0 20-13 34-30 34S20 80 20 61c0-13 7-20 12-29 3 7 6 10 10 12 1-14 2-26 10-38Z"/>',
  legs: '<path d="M30 8h26l2 40 30 14c5 3 6 8 6 16H22c0-20 8-40 8-70ZM22 84h72v8H22ZM4 30h16v7H4ZM0 46h18v7H0ZM4 62h12v7H4Z"/>',
  steady: '<path d="M46 4h8v18a29 29 0 0 1 24 24h18v8H78a29 29 0 0 1-24 24v18h-8V78a29 29 0 0 1-24-24H4v-8h18a29 29 0 0 1 24-24Zm4 27a19 19 0 1 0 0 38 19 19 0 0 0 0-38Z" fill-rule="evenodd"/>',
  streak: '<path d="M10 78 34 46 50 60 78 22l-14-2 6-12 30 6-6 30-12-5-30 42-16-14-16 22Z"/>',
  second: '<path d="M50 90a40 40 0 1 1 34-61l10-8v32H62l11-11a27 27 0 1 0 4 22h13a40 40 0 0 1-40 26Z"/>',
  magnet: '<path d="M10 10h24v40a16 16 0 0 0 32 0V10h24v40a40 40 0 0 1-80 0ZM10 10h24v14H10Z"/>',
}

export class Cards {
  choice = 1
  /** Wall-clock second the cards went up: the wait must not stretch on a slow machine. */
  private since = 0

  constructor(private el: HTMLElement, private done: (i: number) => void) {
    addEventListener('keydown', e => {
      if (this.el.hidden || e.repeat) return
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.mark(this.choice - 1)
      else if (e.code === 'ArrowRight' || e.code === 'KeyD') this.mark(this.choice + 1)
      else if (e.code === 'Enter' || e.code === 'Space' || e.code === 'NumpadEnter') this.take(this.choice)
      else if (/^(Digit|Numpad)[123]$/.test(e.code)) this.take(Number(e.code.slice(-1)) - 1)
      else return
      e.preventDefault()
    })
  }

  show(offer: Perk[], taken: Taken, more = false): void {
    this.since = performance.now() / 1000
    this.el.hidden = false
    this.write = () => this.draw(offer, taken, more)
    this.write()
    this.mark(1)
  }
  /** The same three, said again: somebody changed the language. */
  again(): void { if (!this.el.hidden) { this.write?.(); this.mark(this.choice) } }
  /** The road stood still for a while, and so did the wait. */
  wait(s: number): void { this.since += s }
  private write: (() => void) | null = null

  private draw(offer: Perk[], taken: Taken, more: boolean): void {
    this.el.innerHTML = `<h2>${t(more ? 'Supplies. Pick one more' : 'Pick one')}</h2><div class="hand"></div>`
    offer.forEach((p, i) => {
      const b = document.createElement('button'), had = taken[p.id] ?? 0, who = p.cls ? CAST[p.cls] : null, mate = p.mate ? CAST[p.mate] : null, { name, text } = perk(p)
      if (mate || p.place) b.className = 'rare'
      b.innerHTML = `<span class="art${mate ? ' two' : ''}">${p.cls ? [p.cls, p.mate].map(c => c ? `<img alt="" src="${face(c)}">` : '').join('') : `<svg viewBox="0 0 100 100" aria-hidden="true">${ICON[p.id] ?? ''}</svg>`}</span>
        <small>${who && mate ? t('{a} and {b}', { a: who.name, b: mate.name }) : who && p.place ? `${who.name}, ${spot(p.place).at}` : who ? `${who.name}, ${gun(p.cls!)}` : t('Everyone')}</small><strong>${name}</strong><em>${text}</em>
        <span class="had">${p.max < 9 ? Array.from({ length: p.max }, (_, k) => `<i class="${k < had ? 'in' : k === had ? 'next' : ''}"></i>`).join('') : ''}</span><span class="wait"></span>`
      b.addEventListener('click', () => this.take(i))
      b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') this.mark(i) })
      this.el.lastElementChild!.append(b)
    })
  }

  hide(): void { this.el.hidden = true }

  mark(i: number): void {
    this.choice = Math.max(0, Math.min(2, i))
    this.el.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === this.choice))
  }

  private get open(): number { return performance.now() / 1000 - this.since }

  take(i: number): void {
    if (this.el.hidden || this.open < GUARD) return
    this.hide()
    this.done(i)
  }

  step(): void {
    if (this.el.hidden) return
    const left = PATIENCE - this.open
    const w = this.el.querySelector<HTMLElement>('.on .wait')
    this.el.querySelectorAll<HTMLElement>('.wait').forEach(q => { q.style.transform = `scaleX(${q === w ? Math.max(0, left / PATIENCE) : 0})` })
    if (left <= 0) this.take(this.choice)
  }
}
