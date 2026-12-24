// Camera, light and ground. What the picture is made of (oil, ink, gold leaf) lives in post.ts and art.ts.
import * as THREE from 'three'
import { ART, artNow, SKIES } from './art'
import { groundMaterial, skinMaterial } from './geo'
import { chunkAt, chunkOf } from './map'
import { Painter } from './post'
import { chunkGeometry } from './props'

const AZ = 0.52, EL = 0.66 // an uneven, three-quarter view: 30 degrees one way, 60 the other
const FAR = 150, DIST = 70
export const VIEW = { height: 13.5, minWidth: 11.5 }

const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const ease = (v: number) => { const k = clamp01(v); return k * k * (3 - 2 * k) }

export class Stage {
  readonly scene = new THREE.Scene()
  readonly renderer: THREE.WebGLRenderer
  readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, FAR)
  readonly eye = new THREE.Vector3()
  readonly right = new THREE.Vector3(Math.cos(AZ), 0, -Math.sin(AZ))
  readonly ahead = new THREE.Vector3(-Math.sin(AZ), 0, -Math.cos(AZ))
  private back = new THREE.Vector3(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), Math.cos(AZ) * Math.cos(EL))
  private sun = new THREE.DirectionalLight(0xffffff, 3)
  private hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1)
  readonly torch = new THREE.SpotLight(0xffe2b0, 0, 17, 0.52, 0.55, 1.1)
  readonly flashes: THREE.PointLight[] = []
  private ground: THREE.Mesh
  private chunks = new Map<string, THREE.Mesh | null>()
  private chunkMat = skinMaterial()
  readonly painter = new Painter(FAR - 1)
  /** How many rows of pixels get painted; a weak machine paints fewer. */
  lines = 900
  shake = 0
  hurt = 0
  flat = 0
  night = 0
  w = 1
  h = 1
  private texel = 0.03

  constructor(readonly canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
    this.renderer.info.autoReset = false
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.renderer.toneMapping = THREE.NoToneMapping
    const s = this.sun
    s.castShadow = true
    s.shadow.mapSize.set(2048, 2048)
    Object.assign(s.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 110 })
    s.shadow.bias = -0.0006
    s.shadow.normalBias = 0.03
    this.torch.castShadow = true
    this.torch.shadow.mapSize.set(512, 512)
    this.torch.shadow.camera.near = 0.4
    this.torch.shadow.bias = -0.002
    this.scene.add(s, s.target, this.hemi, this.torch, this.torch.target)
    for (let i = 0; i < 3; i++) { const p = new THREE.PointLight(0xffb45e, 0, 9, 1.4); this.flashes.push(p); this.scene.add(p) }
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), groundMaterial())
    this.ground.receiveShadow = true
    this.ground.frustumCulled = false
    this.scene.add(this.ground)
    this.resize()
  }

  resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 3), W = Math.max(1, innerWidth * dpr), H = Math.max(1, innerHeight * dpr)
    const aspect = W / H, high = Math.max(VIEW.height, VIEW.minWidth / aspect)
    // Taller screens see more ground, so they get more rows. Never more than the screen has.
    const k = Math.min(1, this.lines * high / VIEW.height / H)
    this.w = Math.round(W * k)
    this.h = Math.round(H * k)
    this.renderer.setPixelRatio(1)
    this.renderer.setSize(this.w, this.h, false)
    this.canvas.style.width = `${innerWidth}px`
    this.canvas.style.height = `${innerHeight}px`
    this.painter.resize(this.w, this.h, this.h * VIEW.height / high / 860)
    this.texel = high / this.h
    Object.assign(this.camera, { top: high / 2, bottom: -high / 2, left: -high * aspect / 2, right: high * aspect / 2 })
    this.camera.updateProjectionMatrix()
  }

  /** Screen direction (x right, y up) to ground direction. */
  toGround(x: number, y: number): { x: number; z: number } {
    return { x: this.right.x * x + this.ahead.x * y, z: this.right.z * x + this.ahead.z * y }
  }

  /** Ground point to CSS pixels. */
  toScreen(x: number, y: number, z: number): { x: number; y: number } {
    const v = new THREE.Vector3(x, y, z).project(this.camera)
    return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight }
  }

  private light(t: number): void {
    const S = SKIES[artNow()]
    let i = 0
    while (i < S.length - 2 && t > S[i + 1]!.at) i++
    const a = S[i]!, b = S[i + 1]!, k = ease((t - a.at) / (b.at - a.at)), moon = i === 2 ? k : i > 2 ? 1 : 0
    this.sun.color.lerpColors(a.sun, b.sun, k)
    // Between sunset and moonrise the light dips almost to nothing, and that hides the shadows changing sides.
    const dip = i === 2 ? Math.abs(1 - 2 * k) : 1
    this.sun.intensity = lerp(a.power, b.power, k) * dip
    const az = AZ + (moon > 0.5 ? -0.9 : 1.95), el = moon > 0.5 ? 0.62 : lerp(a.high, Math.min(b.high, a.high), k)
    const dx = Math.sin(az) * Math.cos(el), dy = Math.sin(el), dz = Math.cos(az) * Math.cos(el)
    // Steps of whole shadow texels, or the shadows would crawl as the camera moves.
    const q = 38 / 2048, cx = Math.round(this.eye.x / q) * q, cz = Math.round(this.eye.z / q) * q
    this.sun.target.position.set(cx, 0, cz)
    this.sun.position.set(cx + dx * 50, dy * 50, cz + dz * 50)
    this.hemi.color.lerpColors(a.sky, b.sky, k)
    this.hemi.groundColor.lerpColors(a.land, b.land, k)
    this.hemi.intensity = lerp(a.fill, b.fill, k)
    this.night = ease((t - 52) / 32)
    ART.uNight.value = this.night
    ;(this.painter.u['uTint']!.value as THREE.Color).lerpColors(a.tint, b.tint, k)
  }

  private world(): void {
    const cx = chunkOf(this.eye.x), cz = chunkOf(this.eye.z), R = 2
    const seen = new Set<string>()
    for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) {
      const key = `${cx + i},${cz + j}`
      seen.add(key)
      if (this.chunks.has(key)) continue
      const g = chunkGeometry(chunkAt(cx + i, cz + j))
      if (!g) { this.chunks.set(key, null); continue }
      const m = new THREE.Mesh(g, this.chunkMat)
      m.castShadow = m.receiveShadow = true
      this.chunks.set(key, m)
      this.scene.add(m)
    }
    for (const [key, m] of this.chunks) if (!seen.has(key)) { if (m) { m.removeFromParent(); m.geometry.dispose() } this.chunks.delete(key) }
  }

  render(t: number, dt: number): void {
    this.light(t)
    this.world()
    this.shake = Math.max(0, this.shake - dt * 2.6)
    this.hurt = Math.max(0, this.hurt - dt * 1.6)
    const now = performance.now() / 1000, sh = this.shake * this.shake * 0.55
    // Snap to whole pixels on screen, so the picture does not shimmer while walking.
    const u = this.eye.dot(this.right), up = new THREE.Vector3().crossVectors(this.back, this.right), v = this.eye.dot(up)
    const su = Math.round(u / this.texel) * this.texel - u + Math.sin(now * 61) * sh, sv = Math.round(v / this.texel) * this.texel - v + Math.cos(now * 47) * sh
    const at = this.eye.clone().addScaledVector(this.right, su).addScaledVector(up, sv)
    this.camera.position.copy(at).addScaledVector(this.back, DIST)
    this.camera.up.set(0, 1, 0)
    this.camera.lookAt(at)
    this.ground.position.set(Math.round(this.eye.x), 0, Math.round(this.eye.z))
    this.renderer.info.reset()
    this.renderer.setRenderTarget(this.painter.scenery)
    this.renderer.setClearColor(0x000000, 0)
    this.renderer.render(this.scene, this.camera)
    const q = this.painter.u
    // Where the ground sits under the glass: paper, leaf and brush marks travel with it.
    ;(q['uPan']!.value as THREE.Vector2).set(Math.round((u + su) / this.texel), Math.round((v + sv) / this.texel))
    q['uHurt']!.value = this.hurt
    q['uTime']!.value = now
    q['uFlat']!.value = this.flat
    this.painter.paintOver(this.renderer)
  }
}
