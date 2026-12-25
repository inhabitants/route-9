// The three great disasters, drawn. The rules (peril.ts) say where the front is; this only follows it.
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Fx } from './fx'
import { AIR, patch } from './look'
import { rng } from './map'
import { front, type Peril } from './peril'
import { tankerModel } from './props'

/** Red chevrons on the ground, running the way it will come. They go out as it passes. */
function lane(half: number, len: number): THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial> {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: AIR.uTime, uSize: { value: new THREE.Vector2(half, len) }, uFront: { value: 0 }, uOn: { value: 0 } },
    vertexShader: 'varying vec2 vP; uniform vec2 uSize; void main(){ vP=vec2(position.x*2.*uSize.x,(position.z+.5)*uSize.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(vP.x,0.,vP.y,1.); }',
    fragmentShader: `varying vec2 vP; uniform vec2 uSize; uniform float uTime,uFront,uOn; void main(){
      float w=min(1.,uSize.x*.34), s=abs(abs(vP.x)-uSize.x+w*1.5), v=vP.y*.62-s*0.-abs(mod(vP.x+uSize.x,3.8)-1.9)*.62-uTime*2.4;
      float ch=smoothstep(.0,.07,fract(v))*(1.-smoothstep(.40,.47,fract(v)));
      float edge=smoothstep(uSize.x-.22,uSize.x-.14,abs(vP.x));
      float a=max(edge*.95,ch*.62+.16)*smoothstep(0.,3.,vP.y)*smoothstep(uSize.y,uSize.y-1.6,vP.y)*smoothstep(uFront-1.,uFront+1.5,vP.y);
      gl_FragColor=vec4(vec3(1.,.13,.035)*1.15,a*uOn*(.80+.20*sin(uTime*9.))); }`,
  }))
  m.frustumCulled = false
  m.renderOrder = 2
  return m
}

/** One long breaking wave: a sheet of water behind, a wall, and a lip that is already falling. */
function wave(rise: { value: number }): THREE.Mesh {
  const N = 56, side: [number, number][] = [[-13, 0.06], [-10, 0.13], [-7.4, 0.30], [-5.2, 0.72], [-3.6, 1.30], [-2.4, 1.92], [-1.5, 2.38], [-0.7, 2.60], [0.05, 2.52], [0.62, 2.16], [0.78, 1.74], [0.42, 1.5], [-0.05, 1.18], [-0.2, 0.7], [0.1, 0.3], [0.7, 0.02]]
  const pos: number[] = [], uv: number[] = [], ix: number[] = []
  for (let i = 0; i <= N; i++) for (let k = 0; k < side.length; k++) { pos.push(i / N - 0.5, side[k]![1], side[k]![0]); uv.push(i / N, k / (side.length - 1)) }
  for (let i = 0; i < N; i++) for (let k = 0; k < side.length - 1; k++) { const a = i * side.length + k, b = a + side.length; ix.push(a, a + 1, b, b, a + 1, b + 1) }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)).setIndex(ix)
  g.computeVertexNormals()
  const m = new THREE.Mesh(g, patch(new THREE.MeshStandardMaterial({ roughness: 0.28, side: THREE.DoubleSide, transparent: true }), {
    key: 'wave', uniforms: { uRise: rise },
    vertHead: 'uniform float uRise,uTime; varying vec2 vW;',
    vert: `vW=uv; float e=smoothstep(0.,.2,uv.x)*smoothstep(1.,.8,uv.x);
      transformed.y*=max(.02,uRise*(.22+.78*e)*(1.+.13*sin(uv.x*17.+uTime*2.6)+.07*sin(uv.x*41.-uTime*3.7)));
      transformed.z+=(sin(uv.x*9.+uTime*1.3)*.4+sin(uv.x*23.-uTime*2.)*.16)*smoothstep(.1,.6,uv.y)-(1.-e)*2.6;`,
    head: 'varying vec2 vW; uniform float uRise;',
    color: `float n=ns(vec2(vW.x*210.,vW.y*46.-uTime*13.)), q=ns(vec2(vW.x*60.+uTime*3.,vW.y*22.-uTime*7.));
      float foam=smoothstep(.50,.72,vW.y*.62+(n-.5)*.75+(q-.5)*.4+.12)+smoothstep(.62,.70,q)*.45*smoothstep(.0,.25,vW.y); foam=clamp(foam,0.,1.);
      float ends=smoothstep(0.,.07,vW.x+(q-.5)*.08)*smoothstep(1.,.93,vW.x+(q-.5)*.08);
      diffuseColor=vec4(mix(mix(vec3(.10,.46,.47),vec3(.02,.24,.33),smoothstep(.2,.55,vW.y)),vec3(.95,.98,.96),foam),ends*smoothstep(0.,.22,vW.y+(n-.5)*.25)*smoothstep(0.,.35,uRise));`,
    emit: 'totalEmissiveRadiance+=vec3(.05,.30,.28)*smoothstep(.45,.7,vW.y)*(1.-smoothstep(.7,.95,vW.y));',
  }))
  m.castShadow = true
  m.frustumCulled = false
  m.renderOrder = 3
  return m
}

const LUMPS = 54
interface Lump { lane: number; back: number; side: number; size: number; spin: number; hop: number }
/** Snow with a whole mountainside behind it. */
function lumps(lanes: number): { mesh: THREE.InstancedMesh; list: Lump[] } {
  const ball = new THREE.IcosahedronGeometry(1, 5)
  for (const a of ['normal', 'uv']) ball.deleteAttribute(a)
  const g = mergeVertices(ball, 1e-3), p = g.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.10 * Math.sin(x * 3.1 + z * 2.2) + 0.08 * Math.sin(y * 4.3 - x * 2.7) + 0.035 * Math.sin(z * 9 + y * 6) + 0.025 * Math.sin(x * 13 - y * 11); p.setXYZ(i, x * k, y * k, z * k) }
  g.computeVertexNormals()
  const mesh = new THREE.InstancedMesh(g, patch(new THREE.MeshStandardMaterial({ color: 0xf6f9ff, roughness: 0.95 }), {
    key: 'lump', color: `float n=ns(vAt.xz*31.+vAt.y*23.); diffuseColor.rgb*=.88+.20*n; diffuseColor.rgb=mix(vec3(.62,.72,.92),diffuseColor.rgb,smoothstep(.0,1.25,vAt.y+n*.5));`,
  }), LUMPS * lanes), r = rng(31)
  mesh.castShadow = mesh.receiveShadow = true
  mesh.frustumCulled = false
  const list = Array.from({ length: LUMPS * lanes }, (_, i) => { const back = r() ** 1.3 * 8; return { lane: i % lanes, back, side: (r() * 2 - 1) * 0.8, size: 0.26 + r() * r() * 0.8 + (back > 1.6 && back < 5 ? 0.34 : 0), spin: 2 + r() * 5, hop: r() * 6.28 } })
  return { mesh, list }
}

export class Storm {
  private root = new THREE.Group()
  private now: Peril | null = null
  private marks: ReturnType<typeof lane>[] = []
  private ring: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial> | null = null
  private truck: THREE.Mesh | null = null
  private sea: THREE.Mesh | null = null
  private snow: ReturnType<typeof lumps> | null = null
  private rise = { value: 0 }
  private feed = 0
  /** How hard the ground shakes right now. */
  shake = 0

  constructor(private scene: THREE.Scene, private fx: Fx) { scene.add(this.root) }

  /** Build the heavy parts once, out of sight, so that nothing stutters when it comes. */
  warm(): void {
    this.truck ??= tankerModel(); this.sea ??= wave(this.rise); this.snow ??= lumps(3)
    for (const m of [this.truck, this.sea, this.snow.mesh]) { m.visible = false; this.scene.add(m) }
  }
  /** For the very first frame: everything drawn, far below the ground. */
  peek(on: boolean): void { for (const m of [this.truck, this.sea, this.snow?.mesh]) if (m) { m.visible = on; m.position.y = on ? -30 : 0 } }

  clear(): void {
    this.now = null
    this.shake = 0
    for (const m of this.marks) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose() }
    this.marks = []
    if (this.ring) { this.ring.removeFromParent(); this.ring.geometry.dispose(); this.ring.material.dispose(); this.ring = null }
    for (const m of [this.truck, this.sea, this.snow?.mesh]) if (m) m.visible = false
  }

  step(p: Peril | null, dt: number): void {
    if (!p) { if (this.now) this.clear(); return }
    if (p !== this.now) this.begin(p)
    const f = front(p), far = p.from + p.to, past = p.t - p.warn - far / p.speed, face = Math.atan2(p.dx, p.dz)
    const on = Math.min(1, p.t * 4) * Math.max(0, Math.min(1, 1 - past * 3))
    for (const m of this.marks) { m.material.uniforms['uFront']!.value = f + p.from - (p.t < p.warn ? 9 : 0); m.material.uniforms['uOn']!.value = on; m.visible = on > 0 }
    if (this.ring) { this.ring.visible = on > 0; this.ring.material.opacity = on * (0.4 + 0.25 * Math.sin(p.t * 9)) }
    this.shake = p.t < p.warn ? 0.1 + 0.22 * p.t / p.warn : past < 0 ? 0.42 : 0
    const at = (a: number, s: number): [number, number] => [p.x + p.dx * a + p.dz * s, p.z + p.dz * a - p.dx * s]
    this.feed += dt
    if (p.kind === 'truck' && this.truck) {
      // It has been driving all along: you hear it before you see it.
      const a = -p.from + (p.t - p.warn) * p.speed - 2.9, [x, z] = at(a, Math.sin(p.t * 3.1) * 0.12)
      this.truck.visible = !p.done
      this.truck.position.set(x, Math.abs(Math.sin(p.t * 17)) * 0.07, z)
      this.truck.rotation.set(Math.sin(p.t * 11) * 0.015, face + Math.sin(p.t * 3.1 + 1.2) * 0.03, Math.sin(p.t * 7) * 0.02)
      while (this.feed > 0.03) {
        this.feed -= 0.03
        if (!p.done) { const [bx, bz] = at(a - 2.6, (Math.random() - 0.5) * 1.6); this.fx.cloud(bx, 0.3, bz, 0xd9c29a, 0.42, 0.7, 1.6, 0.9) }
        else if (past < 7) { const [bx, bz] = at(p.to, 0), q = Math.random() * 6.28, r = Math.random() * 1.7; this.fx.burn(bx + Math.sin(q) * r, bz + Math.cos(q) * r, 1.4); if (Math.random() < 0.3) this.fx.cloud(bx, 1.6, bz, 0x4a4244, 0.42, 0.9, 1.4, 2, 1.7) }
      }
    }
    if (p.kind === 'wave' && this.sea) {
      this.sea.visible = p.t > p.warn - 0.4 && past < 1.8
      this.rise.value = past > 0 ? Math.max(0, 1 - past / 1.5) : Math.max(0, Math.min(1, (p.t - p.warn + 0.4) / 0.9))
      const a = past > 0 ? p.to + 2.4 * (1 - Math.exp(-past * 2)) : f, [x, z] = at(a, 0)
      this.sea.position.set(x, 0.01, z)
      this.sea.rotation.y = face
      this.sea.scale.set(p.half * 2 + 2.4, 1, 1)
      while (this.feed > 0.022) {
        this.feed -= 0.022
        if (this.rise.value > 0.3 && past < 0.7) { const s = (Math.random() * 2 - 1) * p.half, [bx, bz] = at(a + 0.6, s); this.fx.spray(bx, 0.4 + Math.random() * 2 * this.rise.value, bz, p.dx * 5, p.dz * 5) }
      }
    }
    if (p.kind === 'slide' && this.snow) {
      const { mesh, list } = this.snow, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), k = new THREE.Vector3()
      mesh.visible = p.t > p.warn - 0.3 && past < 2.6
      const down = Math.max(0, past - 0.5) * 0.9
      list.forEach((l, i) => {
        const run = Math.min(f, p.to) - l.back, roll = run / Math.max(0.5, l.size) * 0.8, [x, z] = at(run, p.lanes[l.lane]! + l.side * p.half * (0.72 + 0.28 * Math.min(1, l.back)))
        const up = Math.max(0, 1 - Math.abs(l.back - 2.6) / 5) * (1 - Math.abs(l.side) * 0.8) * 0.95, live = past > 0 ? 0 : 1
        m.compose(v.set(x, l.size * 0.45 + up + Math.abs(Math.sin(p.t * l.spin + l.hop)) * 0.45 * live - down, z), q.setFromEuler(e.set(roll, face + l.hop, l.hop * 2, 'YXZ')), k.setScalar(l.size))
        mesh.setMatrixAt(i, m)
      })
      mesh.instanceMatrix.needsUpdate = true
      while (this.feed > 0.008) {
        this.feed -= 0.008
        if (mesh.visible && past < 0.5) { const L = p.lanes[Math.floor(Math.random() * p.lanes.length)]!, [bx, bz] = at(f + 1 - Math.random() ** 1.6 * 8, L + (Math.random() * 2 - 1) * p.half); this.fx.cloud(bx, 0.2 + Math.random() * 1.6, bz, Math.random() < 0.3 ? 0xd6e2f6 : 0xf8fbff, 0.75, 1.3, 2.2, 0.8, 0.9, p.dx * 3, p.dz * 3) }
      }
    }
  }

  private begin(p: Peril): void {
    this.clear()
    this.warm()
    this.now = p
    const len = p.from + p.to, face = Math.atan2(p.dx, p.dz)
    for (const l of p.lanes) {
      const m = lane(p.half, len)
      // Its own length starts where the thing starts.
      m.position.set(p.x - p.dx * p.from + p.dz * l, 0.035, p.z - p.dz * p.from - p.dx * l)
      m.rotation.y = face
      this.root.add(m)
      this.marks.push(m)
    }
    if (p.blast) {
      this.ring = new THREE.Mesh(new THREE.RingGeometry(p.blast - 0.16, p.blast, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 0.14, 0.04), transparent: true, depthWrite: false }))
      this.ring.position.set(p.x + p.dx * p.to, 0.04, p.z + p.dz * p.to)
      this.ring.renderOrder = 2
      this.root.add(this.ring)
    }
  }
}
