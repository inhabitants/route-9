// The pause: three cards, one choice. Gun cards carry a portrait of whoever holds that gun, taken in the game.
import * as THREE from 'three'
import { Body } from './bodies'
import { CAST } from './cast'
import { Glass } from './glass'
import { AIR } from './look'
import { model } from './models'
import type { Perk, PerkId, Taken } from './perks'
import type { Cls } from './sim'
import { skyAt } from './stage'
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
  private faces = new Map<string, string>()
  /** The same portraits, the size of a stamp: for the end of a stop and for the board. */
  readonly small: Partial<Record<Cls, string>> = {}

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
      b.innerHTML = `<span class="art${mate ? ' two' : ''}">${p.cls ? [p.cls, p.mate].map(c => c ? `<img alt="" src="${this.face(c)}">` : '').join('') : `<svg viewBox="0 0 100 100" aria-hidden="true">${ICON[p.id] ?? ''}</svg>`}</span>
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

  /** Head and shoulders in the light of the first minute. Taken once per person. */
  face(cls: Cls): string {
    const seen = this.faces.get(cls)
    if (seen) return seen
    const W = 520, H = 440, r = this.renderer, top = model(CAST[cls].body).hi[1], glass = new Glass()
    glass.resize(W, H)
    const keep = { haze: AIR.uHaze.value.clone(), tint: AIR.uSunTint.value.clone(), view: AIR.uSunView.value.clone(), late: AIR.uLate.value,  far: AIR.uFar.value }
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, W / H, 0.5, 60), body = new Body('person', cls, 0), sun = new THREE.DirectionalLight(), hemi = new THREE.HemisphereLight()
    for (let i = 0; i < 30; i++) body.pose(0, { speed: 0, aim: 0.55 })
    body.root.rotation.y = -0.5
    skyAt(30, sun, hemi, 'meadow')
    const from = new THREE.Vector3(2.4, 2.6, 1.4), fill = new THREE.DirectionalLight(0xffe9cf, 1.5)
    sun.position.copy(from)
    fill.position.set(-2, 1.4, 4)
    // Late sky behind them, brightest where the sun is.
    const back = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 vUv; void main(){ vec2 p=(vUv-.5)*vec2(3.2,1.8)*1.6; vec3 c=mix(vec3(1.,.60,.34),vec3(.42,.62,.86),smoothstep(-.9,.9,p.y-p.x*.25)); c+=vec3(1.,.72,.38)*.75*exp(-3.*distance(p,vec2(.75,.35))); gl_FragColor=vec4(c*.82,1.); }' }))
    back.position.set(0, top - 0.3, -8)
    scene.add(back, body.root, sun, hemi, fill)
    cam.position.set(0, top + 0.1, 3.15)
    cam.lookAt(0, top - 0.34, 0)
    cam.updateMatrixWorld()
    AIR.uSunView.value.copy(from).normalize().transformDirection(cam.matrixWorldInverse)
    AIR.uFar.value = 99
    const out = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false }), px = new Uint8Array(W * H * 4)
    r.setRenderTarget(glass.scenery)
    r.clear()
    r.render(scene, cam)
    glass.finish(r, out)
    r.readRenderTargetPixels(out, 0, 0, W, H, px)
    r.setRenderTarget(null)
    AIR.uHaze.value.copy(keep.haze); AIR.uSunTint.value.copy(keep.tint); AIR.uSunView.value.copy(keep.view); AIR.uLate.value = keep.late; AIR.uFar.value = keep.far
    const can = document.createElement('canvas')
    can.width = W; can.height = H
    const g = can.getContext('2d')!, im = g.createImageData(W, H)
    for (let y = 0; y < H; y++) im.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4)
    g.putImageData(im, 0, 0)
    out.dispose()
    glass.dispose()
    body.dispose()
    back.geometry.dispose()
    back.material.dispose()
    const url = can.toDataURL('image/webp', 0.9)
    this.faces.set(cls, url)
    const tiny = document.createElement('canvas')
    tiny.width = tiny.height = 132
    const t = tiny.getContext('2d')!
    t.imageSmoothingQuality = 'high'
    t.drawImage(can, (W - H * 0.8) / 2, H * 0.17, H * 0.8, H * 0.8, 0, 0, 132, 132)
    this.small[cls] = tiny.toDataURL('image/webp', 0.86)
    return url
  }
}
