// The pause: three cards, one choice. Gun cards carry a painted portrait of whoever holds that gun.
import * as THREE from 'three'
import { ART, artNow } from './art'
import { Body } from './bodies'
import { CAST } from './cast'
import { groundMaterial } from './geo'
import type { Perk, PerkId, Taken } from './perks'
import { Painter } from './post'
import type { Cls } from './sim'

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
  magnet: '<path d="M10 10h24v40a16 16 0 0 0 32 0V10h24v40a40 40 0 0 1-80 0ZM10 10h24v14H10Z"/>',
}

export class Cards {
  choice = 1
  /** Wall-clock second the cards went up: the wait must not stretch on a slow machine. */
  private since = 0
  private faces = new Map<string, string>()
  private painter: Painter | null = null

  constructor(private el: HTMLElement, private renderer: THREE.WebGLRenderer, private done: (i: number) => void) {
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

  show(offer: Perk[], taken: Taken): void {
    this.since = performance.now() / 1000
    this.el.innerHTML = '<h2>Pick one</h2><div class="hand"></div>'
    offer.forEach((p, i) => {
      const b = document.createElement('button'), had = taken[p.id] ?? 0, who = p.cls ? CAST[p.cls] : null
      b.innerHTML = `<span class="art">${p.cls ? `<img alt="" src="${this.face(p.cls)}">` : `<svg viewBox="0 0 100 100" aria-hidden="true">${ICON[p.id] ?? ''}</svg>`}</span>
        <small>${who ? `${who.name}, ${who.gun}` : 'Everyone'}</small><strong>${p.name}</strong><em>${p.text}</em>
        <span class="had">${p.max < 9 ? Array.from({ length: p.max }, (_, k) => `<i class="${k < had ? 'in' : k === had ? 'next' : ''}"></i>`).join('') : ''}</span><span class="wait"></span>`
      b.addEventListener('click', () => this.take(i))
      b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') this.mark(i) })
      this.el.lastElementChild!.append(b)
    })
    this.el.hidden = false
    this.mark(1)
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

  /** A head and shoulders in whatever the game is painted with. Made once per person per art. */
  face(cls: Cls): string {
    const art = artNow(), key = art + cls, seen = this.faces.get(key)
    if (seen) return seen
    const W = 480, H = 400, r = this.renderer, c = CAST[cls], top = c.shape.leg + c.shape.torso + c.shape.neck
    if (!this.painter) { this.painter = new Painter(20); this.painter.resize(W, H, 0.62) }
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, W / H, 0.5, 20), body = new Body('person', cls, 0)
    body.pose(0, { speed: 0, aim: 0.35, kick: 0, cower: 0, fall: 0 })
    body.root.rotation.y = -0.42
    const key1 = new THREE.DirectionalLight(art === 'oil' ? 0xffb070 : 0xffffff, art === 'ink' ? 3.4 : 4.4)
    key1.position.set(-3, 3, 3)
    // Behind them, the same ground they walk on, tipped up like a painted backdrop.
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 14).rotateX(-0.6), groundMaterial())
    back.position.set(9 + top * 7, top, 19)
    const at = back.position.x
    body.root.position.x = cam.position.x = at
    body.root.position.z = 22 // well off the road
    key1.target.position.set(at, top, 22)
    key1.position.z += 22
    key1.position.x += at
    key1.position.y += top
    scene.add(back, key1.target, body.root, key1, new THREE.HemisphereLight(art === 'oil' ? 0x7f86d8 : 0xffffff, 0x6a4a3a, art === 'ink' ? 1 : 1.7))
    cam.position.set(at, top + 0.5, 26.3)
    cam.lookAt(at, top + 0.02, 22)
    const out = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false })
    const was = r.getClearColor(new THREE.Color()), wasA = r.getClearAlpha()
    const night = ART.uNight.value
    ART.uNight.value = 0
    r.setRenderTarget(this.painter.scenery)
    r.setClearColor(0x000000, 0)
    r.clear()
    r.render(scene, cam)
    this.painter.paintOver(r, out)
    ART.uNight.value = night
    const px = new Uint8Array(W * H * 4)
    r.readRenderTargetPixels(out, 0, 0, W, H, px)
    r.setClearColor(was, wasA)
    r.setRenderTarget(null)
    const can = document.createElement('canvas')
    can.width = W; can.height = H
    const g = can.getContext('2d')!, im = g.createImageData(W, H)
    for (let y = 0; y < H; y++) im.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4)
    g.putImageData(im, 0, 0)
    out.dispose()
    body.dispose()
    back.geometry.dispose()
    back.material.dispose()
    const url = can.toDataURL('image/webp', 0.9)
    this.faces.set(key, url)
    return url
  }
}
