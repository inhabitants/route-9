// Camera, light and ground. The colours of the day live in look.ts.
import * as THREE from 'three'
import { Glass } from './glass'
import { Grass } from './grass'
import { AIR, GROUND, groundMaterial, paintMaterial, SKY, TEAM, WHO } from './look'
import { chunkAt, chunkOf, type Chunk } from './map'
import { type Place, PLACES } from './places'
import { model, type ModelName, texture } from './models'
import { chunkGeometry, type Eye, Scenery } from './props'
import { type Look, RUNGS } from './quality'
import { Ranks } from './ranks'

const AZ = 0.52, EL = 0.70 // an uneven, three-quarter view: 30 degrees one way, 60 the other
const LENS = 24 // a long lens: nearly a map, but near things still pass faster than far ones
export const SUN = AZ + 2.05 // ahead and to one side: everyone gets a bright edge and a long shadow towards you
export const VIEW = { height: 12.8, minWidth: 11 }

const FRUSTUM = new THREE.Frustum(), MAT = new THREE.Matrix4()
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const ease = (v: number) => { const k = clamp01(v); return k * k * (3 - 2 * k) }

/** What the sky is doing at second `t`. */
export function skyAt(t: number, sun: THREE.DirectionalLight, hemi: THREE.HemisphereLight, place: Place): number {
  const day = SKY[place]
  let i = 0
  while (i < day.length - 2 && t > day[i + 1]!.at) i++
  const a = day[i]!, b = day[i + 1]!, k = ease((t - a.at) / (b.at - a.at))
  sun.color.lerpColors(a.sun, b.sun, k)
  sun.intensity = lerp(a.power, b.power, k)
  hemi.color.lerpColors(a.sky, b.sky, k)
  hemi.groundColor.lerpColors(a.land, b.land, k)
  hemi.intensity = lerp(a.fill, b.fill, k)
  AIR.uHaze.value.lerpColors(a.haze, b.haze, k)
  AIR.uSunTint.value.copy(sun.color).multiplyScalar(sun.intensity * 0.5)
  AIR.uLate.value = ease((t - 40) / 60)
  return lerp(a.high, b.high, k)
}

export class Stage {
  readonly scene = new THREE.Scene()
  private ranks = new Ranks(this.scene)
  readonly renderer: THREE.WebGLRenderer
  readonly camera = new THREE.PerspectiveCamera(LENS, 1, 4, 220)
  readonly eye = new THREE.Vector3()
  /** How many steps back the camera takes: on a narrow screen the whole bus has to fit. */
  wide = 1
  readonly right = new THREE.Vector3(Math.cos(AZ), 0, -Math.sin(AZ))
  readonly ahead = new THREE.Vector3(-Math.sin(AZ), 0, -Math.cos(AZ))
  private back = new THREE.Vector3(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), Math.cos(AZ) * Math.cos(EL))
  private sun = new THREE.DirectionalLight(0xffffff, 3)
  private hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1)
  /** What the bright ground throws back at whoever faces us. */
  private fill = new THREE.DirectionalLight(0xffecd8, 1.5)
  readonly flashes: THREE.PointLight[] = []
  private ground: THREE.Mesh
  private grass = new Grass()
  readonly scenery = new Scenery()
  private chunks = new Map<string, { c: Chunk; mesh: THREE.Mesh | null }>()
  private chunkMat = paintMaterial()
  private motes: THREE.Points
  readonly glass = new Glass()
  /** How much gets drawn. The first picture is always a light one. */
  look: Look = RUNGS[2]!
  shake = 0
  hurt = 0
  flat = 0
  w = 1
  h = 1
  private far = 32
  private place!: Place
  private frames = 0
  /** The four sides of the picture, and where the camera stood when they were last used to leave things out. */
  private sides = Array.from({ length: 4 }, () => new THREE.Plane())
  private sifted = { x: NaN, z: NaN, wide: 0 }
  /** Towards the sun. */
  private rays = new THREE.Vector3(0, 1, 0)

  constructor(readonly canvas: HTMLCanvasElement, place: Place) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
    this.renderer.info.autoReset = false
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.toneMapping = THREE.NoToneMapping
    const s = this.sun
    s.castShadow = true
    Object.assign(s.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 140 })
    s.shadow.bias = -0.0005
    s.shadow.normalBias = 0.035
    this.fill.position.copy(this.back).setY(0.45)
    this.scene.add(s, s.target, this.hemi, this.fill)
    for (let i = 0; i < 3; i++) { const p = new THREE.PointLight(0xffffff, 0, 9, 1.4); this.flashes.push(p); this.scene.add(p) }
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(190, 190).rotateX(-Math.PI / 2), groundMaterial())
    this.ground.receiveShadow = true
    this.ground.frustumCulled = false
    this.motes = motes()
    this.scene.add(this.ground, this.grass.group, this.scenery.group, this.motes)
    this.go(place)
    this.dress(this.look)
  }

  /** Another stop on the road: another sky, another ground, and nothing left of the last one. */
  go(p: Place): void {
    this.place = p
    AIR.uPlace.value = PLACES.indexOf(p)
    GROUND.tSoil.value = texture(p === 'shore' ? 'ground-shore' : p === 'snow' ? 'ground-snow' : 'ground-soil')
    GROUND.tMeadow.value = texture(p === 'shore' ? 'ground-turf' : 'ground-meadow')
    GROUND.tRoad.value = texture('ground-asphalt')
    this.grass.group.visible = p !== 'snow'
    MOTES.uSnow.value = p === 'snow' ? 1 : 0
    for (const m of this.chunks.values()) if (m.mesh) { m.mesh.removeFromParent(); m.mesh.geometry.dispose() }
    this.chunks.clear()
    this.sifted.x = NaN
  }

  /** Send the pictures of whoever is about to show up to the graphics card now, not in the middle of a fight. */
  ready(names: ModelName[]): void { for (const n of names) this.renderer.initTexture(model(n).map) }

  /** Let the graphics card read every shader on its own time. Left to the first frame, they hold the page for seconds. */
  async study(): Promise<void> {
    this.ranks.gather() // so that they are there to be read
    this.renderer.setRenderTarget(this.glass.scenery) // the shaders differ by where they draw
    const done = this.renderer.compileAsync(this.scene, this.camera)
    this.renderer.setRenderTarget(null)
    await done
  }

  /** More to draw, or less. Nothing here makes the graphics card read a shader again, so it can happen in the middle of a fight. */
  dress(look: Look): void {
    this.look = look
    const s = this.sun.shadow
    if (s.mapSize.x !== look.shadow) { s.mapSize.set(look.shadow, look.shadow); s.map?.dispose(); s.map = null }
    s.radius = 2.5 * look.shadow / 2048
    s.intensity = look.every ? 1 : 0
    this.renderer.shadowMap.needsUpdate = true
    this.grass.thin(look.grass)
    this.motes.visible = look.motes
    this.sifted.x = NaN
    this.resize()
  }

  /** Hold everything until the graphics card has really finished. Only for measuring: it costs a frame. */
  wait(): void { const gl = this.renderer.getContext(); this.renderer.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)) }

  /** Is this in the picture (2), only its shadow (1), or neither (0). `spare`: metres of doubt. */
  sees(x: number, z: number, high: number, wide: number, y = 0, spare = 0.8): 0 | 1 | 2 {
    // A ball around it, and a smaller one where the tip of its shadow lands.
    const mid = high / 2, r = Math.hypot(mid, wide) + spare, far = (high + y) / Math.max(0.2, this.rays.y), tx = x - this.rays.x * far, tz = z - this.rays.z * far, tip = wide + spare
    let seen = true
    for (const { normal: n, constant: c } of this.sides) {
      const a = n.x * x + n.y * (y + mid) + n.z * z + c + r
      if (a >= 0) continue
      seen = false
      if (n.x * tx + n.z * tz + c + tip < 0) return 0
    }
    return seen ? 2 : 1
  }
  private readonly eyes: Eye = (x, z, high, wide) => this.sees(x, z, high, wide, 0, 2)

  resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 3), W = Math.max(1, innerWidth * dpr), H = Math.max(1, innerHeight * dpr)
    const aspect = W / H, high = Math.max(VIEW.height, VIEW.minWidth / aspect)
    // Taller screens see more ground, so they get more rows. Never more than the screen has.
    const k = Math.min(1, this.look.lines * high / VIEW.height / H)
    this.w = Math.round(W * k)
    this.h = Math.round(H * k)
    this.renderer.setPixelRatio(1)
    this.renderer.setSize(this.w, this.h, false)
    this.canvas.style.width = `${innerWidth}px`
    this.canvas.style.height = `${innerHeight}px`
    this.glass.resize(this.w, this.h, this.look.samples)
    this.far = high / 2 / Math.tan(LENS / 2 * Math.PI / 180)
    this.camera.aspect = aspect
    this.camera.far = this.far + 150
    this.camera.updateProjectionMatrix()
    AIR.uFar.value = this.far
    this.sifted.x = NaN
  }

  /** Screen direction (x right, y up) to ground direction. */
  toGround(x: number, y: number): { x: number; z: number } {
    return { x: this.right.x * x + this.ahead.x * y, z: this.right.z * x + this.ahead.z * y }
  }

  /** Metres of road on each side of the middle of the screen. */
  get across(): number { return Math.tan(LENS / 2 * Math.PI / 180) * this.far * this.camera.aspect / this.right.x }

  /** How many steps back the camera takes to keep all of these in the picture, clear of its edges. */
  fit(who: { x: number; z: number }[]): number {
    const high = Math.tan(LENS / 2 * Math.PI / 180) * this.far, wide = high * this.camera.aspect
    return Math.min(1.45, who.reduce((k, p) => {
      const x = p.x - this.eye.x, z = p.z - this.eye.z
      return Math.max(k, (Math.abs(x * this.right.x + z * this.right.z) + 1.1) / wide, (Math.abs(x * this.ahead.x + z * this.ahead.z) * Math.sin(EL) + 1.6) / (high * 0.75))
    }, 1))
  }

  /** Ground point to CSS pixels. */
  toScreen(x: number, y: number, z: number): { x: number; y: number } {
    const v = new THREE.Vector3(x, y, z).project(this.camera)
    return { x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight }
  }

  /** Who the grass bends for, and who the trees get out of the way for. `up`: how high they stand, on the roof of the bus. `lead`: how many of them, from the first, are driving. */
  crowd(team: { x: number; z: number }[], others: { x: number; z: number; r: number }[], up = 0, lead = 1): void {
    const v = new THREE.Vector3(), px = this.h / (2 * Math.tan(LENS / 2 * Math.PI / 180))
    AIR.uSee.value.forEach((s, i) => {
      const p = team[i]
      if (!p || i >= TEAM) { s.set(0, 0, 0, 0); return }
      v.set(p.x, 1 + up, p.z)
      const d = v.distanceTo(this.camera.position)
      v.project(this.camera)
      s.set((v.x + 1) / 2 * this.w, (v.y + 1) / 2 * this.h, d, (i < lead ? 2 : 1.25) * px / d)
    })
    const near = [...team.map(p => ({ x: p.x, z: p.z, r: 0.75 })), ...others.map(o => ({ ...o, d: Math.hypot(o.x - this.eye.x, o.z - this.eye.z) })).sort((a, b) => a.d - b.d)]
    AIR.uWho.value.forEach((s, i) => { const o = near[i]; if (o && i < WHO) s.set(o.x, o.z, o.r, 0); else s.set(0, 0, 0, 0) })
  }

  private light(t: number): void {
    const el = skyAt(t, this.sun, this.hemi, this.place)
    const dx = Math.sin(SUN) * Math.cos(el), dy = Math.sin(el), dz = Math.cos(SUN) * Math.cos(el)
    // Steps of whole shadow texels, or the shadows would crawl as the camera moves.
    const q = 48 / this.look.shadow * 4, cx = Math.round(this.eye.x / q) * q, cz = Math.round(this.eye.z / q) * q
    this.sun.target.position.set(cx, 0, cz)
    this.sun.position.set(cx + dx * 70, dy * 70, cz + dz * 70)
    AIR.uSunView.value.copy(this.rays.set(dx, dy, dz))
  }

  private world(): void {
    const cx = chunkOf(this.eye.x), cz = chunkOf(this.eye.z), R = 2
    const missing: [number, number][] = []
    let now = false
    const seen = new Set<string>()
    for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) {
      const key = `${cx + i},${cz + j}`
      seen.add(key)
      if (this.chunks.has(key)) continue
      missing.push([cx + i, cz + j])
      if (Math.abs(i) < R && Math.abs(j) < R) now = true
    }
    if (!missing.length) return
    // The outer ring is far out of the picture: one square per frame is soon enough, and nobody feels it.
    for (const [x, z] of now ? missing : missing.slice(0, 1)) {
      const c = chunkAt(x, z), g = chunkGeometry(c), mesh = g ? new THREE.Mesh(g, this.chunkMat) : null
      if (mesh) { mesh.castShadow = mesh.receiveShadow = true; this.scene.add(mesh) }
      this.chunks.set(`${x},${z}`, { c, mesh })
    }
    if (!now && missing.length > 1) return
    for (const [key, m] of this.chunks) if (!seen.has(key)) { if (m.mesh) { m.mesh.removeFromParent(); m.mesh.geometry.dispose() } this.chunks.delete(key) }
    this.scenery.show([...this.chunks.values()].map(m => m.c))
    this.sifted.x = NaN
  }

  /** Stand where the camera is about to stand, without the shaking: whoever asks what is in the picture asks about now. */
  aim(): void {
    AIR.uFar.value = this.far * this.wide
    this.camera.position.copy(this.eye).addScaledVector(this.back, this.far * this.wide)
    this.camera.up.set(0, 1, 0)
    this.camera.lookAt(this.eye)
    this.camera.updateMatrixWorld()
    const f = FRUSTUM.setFromProjectionMatrix(MAT.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse))
    for (let i = 0; i < 4; i++) this.sides[i]!.copy(f.planes[i]!)
  }

  /** What is out of the picture is not worth drawing. Looked at again every metre, with two to spare. */
  private sift(): void {
    const { x, z } = this.eye, w = this.sifted
    if (Math.hypot(x - w.x, z - w.z) < 1 && Math.abs(this.wide - w.wide) < 0.03) return
    this.sifted = { x, z, wide: this.wide }
    this.scenery.sift(this.eyes)
    if (this.grass.group.visible) this.grass.sift(x, z, (a, b) => { for (const { normal: n, constant: c } of this.sides) if (n.x * a + n.z * b + c < -2.4) return false; return true })
  }

  render(t: number, dt: number): void {
    this.light(t)
    this.world()
    this.aim()
    this.sift()
    if (this.look.every && this.frames++ % this.look.every === 0) this.renderer.shadowMap.needsUpdate = true
    this.shake = Math.max(0, this.shake - dt * 2.6)
    this.hurt = Math.max(0, this.hurt - dt * 1.6)
    const now = performance.now() / 1000, sh = this.shake * this.shake * 0.5, up = new THREE.Vector3().crossVectors(this.back, this.right)
    const at = this.eye.clone().addScaledVector(this.right, Math.sin(now * 61) * sh).addScaledVector(up, Math.cos(now * 47) * sh)
    this.camera.position.copy(at).addScaledVector(this.back, this.far * this.wide)
    this.camera.lookAt(at)
    this.camera.updateMatrixWorld()
    AIR.uSunView.value.transformDirection(this.camera.matrixWorldInverse)
    AIR.uTime.value = now % 3600
    this.ground.position.set(this.eye.x, 0, this.eye.z)
    this.grass.follow(this.eye.x, this.eye.z)
    this.motes.position.set(this.eye.x, 0, this.eye.z)
    this.renderer.info.reset()
    this.renderer.setRenderTarget(this.glass.scenery)
    this.renderer.setClearColor(AIR.uHaze.value, 1)
    this.renderer.render(this.scene, this.camera)
    const q = this.glass.u
    q['uHurt']!.value = this.hurt
    q['uFlat']!.value = this.flat
    q['uLate']!.value = AIR.uLate.value
    this.glass.finish(this.renderer)
  }
}

const MOTES = { uSnow: { value: 0 } }
/** Dust and seeds hanging in the light. Up in the pass, snow. */
function motes(): THREE.Points {
  const n = 420, p = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) p.set([Math.random() * 30, Math.random() * 8, Math.random() * 30], i * 3)
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: AIR.uTime, uTint: AIR.uSunTint, ...MOTES },
    vertexShader: `uniform float uTime,uSnow; varying float vA; void main(){
      vec3 q=position; vec2 c=modelMatrix[3].xz; q.xz=mod(q.xz+uTime*mix(vec2(.5,.2),vec2(1.9,.7),uSnow)+sin(uTime*.4+position.yx*3.)*.5-c,30.)-15.; q.y=mod(q.y+uTime*mix(.12,-1.15,uSnow),mix(5.,8.,uSnow))+.2;
      vA=(uSnow>.5?1.7:step(fract(position.z*37.),.31)*(.4+.6*sin(uTime*1.3+position.x*9.)))*smoothstep(15.,11.,max(abs(q.x),abs(q.z)))*(uSnow>.5?1.:smoothstep(5.2,4.,q.y)); vec4 v=modelViewMatrix*vec4(q,1.); gl_Position=projectionMatrix*v; gl_PointSize=${(1.7).toFixed(1)}*(1.+fract(position.x*7.)*(1.-uSnow*.55)+uSnow*.35)*projectionMatrix[1][1]*22./-v.z; }`,
    fragmentShader: 'uniform vec3 uTint; varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(mix(uTint*.30,vec3(.62,.60,.62),clamp(vA-.7,0.,1.))*max(vA,0.)*(1.-smoothstep(.2,1.,d)),1.); }',
  })
  const o = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)), m)
  o.frustumCulled = false
  o.renderOrder = 8
  return o
}
