// Camera, light, ground and the final pass. The world is drawn small, outlined, squeezed into few
// colours and blown up without smoothing: the look of a pre-rendered sprite, with live light on it.
import * as THREE from 'three'
import { groundMaterial, skinMaterial } from './geo'
import { chunkAt, chunkOf } from './map'
import { chunkGeometry } from './props'

const AZ = 0.52, EL = 0.66 // an uneven, three-quarter view: 30 degrees one way, 60 the other
const FAR = 150, DIST = 70
export const VIEW = { height: 13.5, minWidth: 11.5 }

const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const ease = (v: number) => { const k = clamp01(v); return k * k * (3 - 2 * k) }

interface Sky { at: number; sun: THREE.Color; power: number; high: number; sky: THREE.Color; land: THREE.Color; fill: number; tint: THREE.Color }
const sky = (at: number, sun: number, power: number, high: number, s: number, land: number, fill: number, tint: number): Sky =>
  ({ at, sun: new THREE.Color(sun), power, high, sky: new THREE.Color(s), land: new THREE.Color(land), fill, tint: new THREE.Color(tint) })
// The run is one dusk: gold, red, then dark by the time the bus is due.
const SKIES = [
  sky(0, 0xffc07a, 5.2, 0.52, 0x9fb4dc, 0x7a5030, 1.55, 0xfff2df),
  sky(38, 0xff9650, 4.8, 0.36, 0x8f94c4, 0x6b3f2a, 1.35, 0xffe6cd),
  sky(64, 0xff6a3c, 3.6, 0.24, 0x7f78b8, 0x5c3434, 1.75, 0xffdcd0),
  sky(84, 0xb9c8b6, 2.1, 0.6, 0x7a8b88, 0x383833, 1.75, 0xebf2ea),
  sky(400, 0xb9c8b6, 2.1, 0.6, 0x7a8b88, 0x383833, 1.75, 0xebf2ea),
]

const POST = /* glsl */`
precision highp float;
uniform sampler2D tColor, tDepth; uniform vec2 uPx; uniform float uFar, uNight, uHurt, uTime, uFlat; uniform vec3 uTint; uniform vec2 uEye;
varying vec2 vUv;
float D(vec2 o){ return texture2D(tDepth, vUv+o*uPx).x*uFar; }
float bayer(vec2 p){ vec2 a=floor(mod(p,4.)); float v=0.;
  vec2 b=floor(a/2.), c=mod(a,2.); v = mod(c.x*2.+c.y*3.,4.)*4. + mod(b.x*2.+b.y*3.,4.); return (v+.5)/16.-.5; }
vec3 toe(vec3 x){ x*=.92; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){
  vec3 c=texture2D(tColor,vUv).rgb;
  float d=D(vec2(0)), e=0., l=0.;
  float a1=D(vec2(1,0))-d, a2=D(vec2(-1,0))-d, a3=D(vec2(0,1))-d, a4=D(vec2(0,-1))-d;
  e=max(max(a1,a2),max(a3,a4));
  float line=smoothstep(.28,.5,e);
  vec3 g=vec3(0); // a little bloom, only from what really glows
  for(int i=0;i<8;i++){ float t=float(i)*.785+.3; vec2 o=vec2(cos(t),sin(t)); g+=max(texture2D(tColor,vUv+o*uPx*3.).rgb-1.05,0.)+max(texture2D(tColor,vUv+o*uPx*7.).rgb-1.05,0.)*.6; }
  c+=min(g*.11,vec3(.7));
  c*=mix(1.,.24,line);
  c*=uTint;
  float r=length((vUv-uEye)*vec2(uPx.y/uPx.x,1.));
  c*=1.-smoothstep(.32,.95,r)*mix(.34,.6,uNight);
  c=toe(c*1.18);
  c=pow(c,vec3(1./2.2));
  float lum=dot(c,vec3(.3,.59,.11)), blue=clamp((c.b-max(c.r,c.g*.92))*5.,0.,1.);
  c=mix(mix(vec3(lum),c,mix(.86,.7,uNight)),mix(vec3(lum),c,1.22),blue);
  c=mix(c,c*vec3(1.04,1.,.93)+vec3(.012,.0,.02)*(1.-lum),1.-uNight);
  c.r+=uHurt*smoothstep(.25,.8,r)*.6; c.gb*=1.-uHurt*smoothstep(.2,.8,r)*.7;
  float n=bayer(gl_FragCoord.xy);
  float q=18.; c=floor(c*q+n*.85+.5)/q;
  c=mix(c,vec3(lum*.55+.02,lum*.5+.02,lum*.52+.05),uFlat);
  gl_FragColor=vec4(c,1.);
}`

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
  private target!: THREE.WebGLRenderTarget
  private post: THREE.ShaderMaterial
  private postScene = new THREE.Scene()
  private postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  lines = 430
  shake = 0
  hurt = 0
  flat = 0
  night = 0
  w = 1
  h = 1
  private texel = 0.03

  constructor(readonly canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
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
    this.post = new THREE.ShaderMaterial({
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: POST, depthTest: false, depthWrite: false,
      uniforms: {
        tColor: { value: null }, tDepth: { value: null }, uPx: { value: new THREE.Vector2() }, uFar: { value: FAR - 1 }, uNight: { value: 0 },
        uHurt: { value: 0 }, uTime: { value: 0 }, uFlat: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uEye: { value: new THREE.Vector2(0.5, 0.5) },
      },
    })
    const tri = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.post)
    tri.frustumCulled = false
    this.postScene.add(tri)
    this.resize()
  }

  resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 3), W = Math.max(1, innerWidth * dpr), H = Math.max(1, innerHeight * dpr)
    const aspect = W / H, high = Math.max(VIEW.height, VIEW.minWidth / aspect)
    // Taller screens see more ground, so they get more lines; a pixel is always a whole number of screen pixels.
    const k = Math.max(1, Math.round(H / (this.lines * high / VIEW.height)))
    this.w = Math.ceil(W / k)
    this.h = Math.ceil(H / k)
    this.renderer.setPixelRatio(1)
    this.renderer.setSize(this.w, this.h, false)
    this.canvas.style.width = `${this.w * k / dpr}px`
    this.canvas.style.height = `${this.h * k / dpr}px`
    this.target?.dispose()
    this.target = new THREE.WebGLRenderTarget(this.w, this.h, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, stencilBuffer: true })
    this.target.depthTexture = new THREE.DepthTexture(this.w, this.h, THREE.UnsignedInt248Type, undefined, undefined, undefined, undefined, undefined, undefined, THREE.DepthStencilFormat)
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
    let i = 0
    while (i < SKIES.length - 2 && t > SKIES[i + 1]!.at) i++
    const a = SKIES[i]!, b = SKIES[i + 1]!, k = ease((t - a.at) / (b.at - a.at)), moon = i === 2 ? k : i > 2 ? 1 : 0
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
    ;(this.post.uniforms['uTint']!.value as THREE.Color).lerpColors(a.tint, b.tint, k)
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
    this.renderer.setRenderTarget(this.target)
    this.renderer.render(this.scene, this.camera)
    this.renderer.setRenderTarget(null)
    const q = this.post.uniforms
    q['tColor']!.value = this.target.texture
    q['tDepth']!.value = this.target.depthTexture
    ;(q['uPx']!.value as THREE.Vector2).set(1 / this.w, 1 / this.h)
    q['uNight']!.value = this.night
    q['uHurt']!.value = this.hurt
    q['uTime']!.value = now
    q['uFlat']!.value = this.flat
    this.renderer.render(this.postScene, this.postCam)
  }
}
