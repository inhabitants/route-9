// The last touch before the screen: light that spills a little, and film that never clips.
import * as THREE from 'three'

const VERT = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }'
const HEAD = 'varying vec2 vUv; uniform sampler2D tSrc,tGlow,tWide; uniform vec2 uStep; uniform float uHurt,uFlat,uTime,uLate,uCut;\n'
/** Halve, keeping only what is bright. */
const DOWN = HEAD + /* glsl */`
void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*uStep; vec3 s=min(texture2D(tSrc,vUv+o).rgb,vec3(12.)); c+=s/(1.+max(s.r,max(s.g,s.b))*.25); }
  c*=.25; float m=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(uCut,uCut+.9,m),1.); }`
const BLUR = HEAD + /* glsl */`
void main(){ vec3 c=texture2D(tSrc,vUv).rgb*.1964; float w[4]; w[0]=.1748; w[1]=.1210; w[2]=.0655; w[3]=.0405; for(int i=0;i<4;i++){ vec2 o=uStep*(float(i)+1.)*1.35; c+=(texture2D(tSrc,vUv+o).rgb+texture2D(tSrc,vUv-o).rgb)*w[i]; } gl_FragColor=vec4(c,1.); }`
const LAST = HEAD + /* glsl */`
vec3 film(vec3 c){ // colours keep their hue up to the shoulder, then roll off to white
  float x=min(c.r,min(c.g,c.b)), o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)), s=.72; if(p<s) return c;
  float d=1.-s, n=1.-d*d/(p+d-s); c*=n/p; float g=1.-1./(.12*(p-n)+1.); return mix(c,vec3(n),g); }
void main(){
  vec3 c=texture2D(tSrc,vUv).rgb+texture2D(tGlow,vUv).rgb*.30+texture2D(tWide,vUv).rgb*.42;
  vec2 q=vUv-.5; float edge=dot(q,q);
  // The sun comes in from one corner, as if it hit the lens.
  c+=vec3(1.,.62,.30)*(.020+.050*uLate)*pow(clamp(1.-distance(vUv,vec2(.02,1.06))*.85,0.,1.),2.);
  c*=1.-edge*.34;
  c=film(c*1.0);
  float L=dot(c,vec3(.3,.59,.11));
  c=mix(vec3(L),c,1.04); c=mix(c,c*c*(3.-2.*c),.22); // a little more of everything
  c+=(vec3(.030,.012,.050))*(1.-smoothstep(0.,.35,L)); // shadows lean to violet, never to black
  c=mix(c,vec3(.86,.12,.10)*(L*.8+.25),uHurt*smoothstep(.06,.42,edge)*.85);
  c=mix(c,vec3(L)*vec3(1.04,.97,.92),uFlat*.8);
  c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
  gl_FragColor=vec4(c,1.);
}`

export class Glass {
  private scene = new THREE.Scene()
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
  readonly u: Record<string, THREE.IUniform> = { tSrc: { value: null }, tGlow: { value: null }, tWide: { value: null }, uStep: { value: new THREE.Vector2() }, uHurt: { value: 0 }, uFlat: { value: 0 }, uTime: { value: 0 }, uLate: { value: 0 }, uCut: { value: 0 } }
  private mats: Record<'down' | 'blur' | 'last', THREE.ShaderMaterial>
  scenery!: THREE.WebGLRenderTarget
  private a!: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget]
  private b!: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget]

  constructor() {
    const m = (fragmentShader: string) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms: this.u, depthTest: false, depthWrite: false })
    this.mats = { down: m(DOWN), blur: m(BLUR), last: m(LAST) }
    this.quad.frustumCulled = false
    this.scene.add(this.quad)
  }
  dispose(): void { for (const t of [this.scenery, ...(this.a ?? []), ...(this.b ?? [])]) t?.dispose() }
  /** `samples`: how many looks at every edge. */
  resize(w: number, h: number, samples = 4): void {
    this.dispose()
    const rt = (k: number, o: THREE.RenderTargetOptions = {}) => new THREE.WebGLRenderTarget(Math.max(1, Math.round(w / k)), Math.max(1, Math.round(h / k)), { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o })
    this.scenery = rt(1, { depthBuffer: true, samples })
    this.a = [rt(4), rt(4)]
    this.b = [rt(14), rt(14)]
  }
  private pass(r: THREE.WebGLRenderer, m: THREE.ShaderMaterial, src: THREE.Texture, to: THREE.WebGLRenderTarget | null, sx = 0, sy = 0): void {
    this.u['tSrc']!.value = src
    ;(this.u['uStep']!.value as THREE.Vector2).set(sx, sy)
    this.quad.material = m
    m.uniformsNeedUpdate = true
    r.setRenderTarget(to)
    r.render(this.scene, this.cam)
  }
  finish(r: THREE.WebGLRenderer, to: THREE.WebGLRenderTarget | null = null): void {
    const s = this.scenery, soft = ([p, q]: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget], src: THREE.WebGLRenderTarget, cut: number) => {
      this.u['uCut']!.value = cut
      this.pass(r, this.mats.down, src.texture, p, 1 / src.width, 1 / src.height)
      this.pass(r, this.mats.blur, p.texture, q, 1 / p.width, 0)
      this.pass(r, this.mats.blur, q.texture, p, 0, 1 / p.height)
    }
    soft(this.a, s, 0.75)
    soft(this.b, this.a[0], -1)
    this.u['tGlow']!.value = this.a[0].texture
    this.u['tWide']!.value = this.b[0].texture
    this.pass(r, this.mats.last, s.texture, to)
  }
}
