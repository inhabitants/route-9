// The hand that paints. The scene comes in as light; it leaves as ink on cotton paper.
import * as THREE from 'three'
import { NIGHT } from './dusk'
import { rng } from './map'

const VERT = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }'
const HEAD = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene, tSoft, tPaint, tFlow, tNoise;
uniform vec2 uPx, uPan; uniform float uK, uNight, uHurt, uFlat;
float ns(vec2 p){ return texture2D(tNoise,p/256.).r; }
float fb(vec2 p){ return ns(p)*.5+ns(p*2.03+17.)*.27+ns(p*4.1+31.)*.15+ns(p*8.3+5.)*.08; }
float lum(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
`

const BLUR = HEAD + /* glsl */`
uniform vec2 uDir;
void main(){ vec4 a=texture2D(tScene,vUv)*.2270270; vec2 d=uDir;
  a+=(texture2D(tScene,vUv+d*1.3846)+texture2D(tScene,vUv-d*1.3846))*.3162162+(texture2D(tScene,vUv+d*3.2308)+texture2D(tScene,vUv-d*3.2308))*.0702703;
  gl_FragColor=a; }`

/** Which way the brush should go: along edges, not across them. */
const FLOW = HEAD + /* glsl */`
vec3 T(float x,float y){ return texture2D(tScene,vUv+vec2(x,y)*uPx*1.5).rgb; }
void main(){
  vec3 a=T(-1.,-1.),b=T(0.,-1.),c=T(1.,-1.),d=T(-1.,0.),e=T(1.,0.),f=T(-1.,1.),g=T(0.,1.),h=T(1.,1.);
  vec3 x=(c+2.*e+h-a-2.*d-f)*.25, y=(f+2.*g+h-a-2.*b-c)*.25;
  // Where nothing guides it, the brush follows a slow drift anchored to the ground.
  float w=(ns((vUv/uPx+uPan)*.05/uK)-.5)*2.6+.35; vec2 q=vec2(cos(w),sin(w))*.045;
  gl_FragColor=vec4(dot(x,x)+q.x*q.x,dot(x,y)+q.x*q.y,dot(y,y)+q.y*q.y,1.);
}`

/** Each pixel takes the calmest eighth of an ellipse laid along the flow (anisotropic Kuwahara), so colour gathers into strokes. Alpha carries bristle height. */
const STROKE = HEAD + /* glsl */`
uniform float uR;
void main(){
  vec4 t=texture2D(tFlow,vUv); float E=t.x,F=t.y,G=t.z, Q=sqrt(max((E-G)*(E-G)+4.*F*F,0.));
  vec2 v=vec2(F,.5*(G-E+Q)); v=length(v)>1e-7?normalize(v):vec2(1.,0.); vec2 dir=vec2(-v.y,v.x);
  float A=Q/(E+G+1e-6), a=uR*clamp(1.+A,.1,2.), b=uR*clamp(1./(1.+A),.1,2.);
  float kind=texture2D(tScene,vUv).a, fine=mix(1.,.6,smoothstep(.55,.95,kind)); // a smaller brush for people
  a*=fine; b*=fine;
  mat2 SR=mat2(.5/a,0.,0.,.5/b)*mat2(dir.x,-dir.y,dir.y,dir.x);
  vec4 m[8]; vec3 s[8]; for(int i=0;i<8;i++){ m[i]=vec4(0.); s[i]=vec3(0.); }
  float zeta=.34, eta=(zeta+.836)/.3; float R=a+1.;
  for(float y=-6.;y<=6.;y+=1.)for(float x=-6.;x<=6.;x+=1.){
    vec2 o=vec2(x,y)*R/6.; vec2 p=SR*o; float d=dot(p,p); if(d>.25) continue;
    vec3 c=texture2D(tScene,vUv+o*uPx).rgb; float w[8]; float sum=0.,z; vec2 r=p*2.;
    float vx=zeta-eta*r.x*r.x*.5, vy=zeta-eta*r.y*r.y*.5;
    z=max(0.,r.y+vx); w[0]=z*z; z=max(0.,-r.x+vy); w[2]=z*z; z=max(0.,-r.y+vx); w[4]=z*z; z=max(0.,r.x+vy); w[6]=z*z;
    r=.70710678*vec2(r.x-r.y,r.x+r.y); vx=zeta-eta*r.x*r.x*.5; vy=zeta-eta*r.y*r.y*.5;
    z=max(0.,r.y+vx); w[1]=z*z; z=max(0.,-r.x+vy); w[3]=z*z; z=max(0.,-r.y+vx); w[5]=z*z; z=max(0.,r.x+vy); w[7]=z*z;
    for(int k=0;k<8;k++) sum+=w[k];
    float g=exp(-5.*d)/max(sum,1e-5);
    for(int k=0;k<8;k++){ float q=w[k]*g; m[k]+=vec4(c*q,q); s[k]+=c*c*q; }
  }
  vec4 o=vec4(0.);
  for(int k=0;k<8;k++){ vec3 c=m[k].rgb/max(m[k].w,1e-5); vec3 e=abs(s[k]/max(m[k].w,1e-5)-c*c); float w=1./(1.+pow(900.*(e.r+e.g+e.b),4.)); o+=vec4(c*w,w); }
  // Bristles: noise dragged along the stroke.
  vec2 P=vUv/uPx+uPan; float h=0.; for(float i=-6.;i<=6.;i+=1.) h+=ns((P+dir*i*2.6*uK)*.62/uK); h/=13.;
  gl_FragColor=vec4(o.rgb/max(o.w,1e-24),h); // the weights get tiny where everything around is busy
}`

/** Last touch: the brush leaves a faint grain, and the wash settles in the pits of the paper. */
const FINISH = HEAD + /* glsl */`
void main(){
  vec4 c=texture2D(tPaint,vUv); vec2 e=uPx*uK; float L=lum(c.rgb);
  float lit=(texture2D(tPaint,vUv-vec2(e.x,0.)).a-texture2D(tPaint,vUv+vec2(e.x,0.)).a)*.5+(texture2D(tPaint,vUv+vec2(0.,e.y)).a-texture2D(tPaint,vUv-vec2(0.,e.y)).a)*-.6;
  vec3 o=c.rgb*(1.+lit*.28+(c.a-.5)*.05);
  vec2 P=vUv/uPx+uPan; float rag=ns(P*.55/uK)*.55+ns(P*1.7/uK+33.)*.45;
  o*=1.-(rag-.42)*.22*(1.2-L*.6);
  o=mix(o,vec3(lum(o))*vec3(.95,.82,.72)*.7,uFlat);
  gl_FragColor=vec4(o,1.);
}`

/** Ink the boneless way: no contour at all, only how much water and how much soot was in the brush. */
const INK = HEAD + /* glsl */`
float tone(vec3 c){ return 1.-clamp(pow(max(lum(c),0.),.55),0.,1.); }
void main(){
  vec2 P=vUv/uPx+uPan; vec2 w=vec2(fb(P*.011/uK),fb(P*.011/uK+71.))-.5;
  vec4 s=texture2D(tScene,vUv+w*8.*uK*uPx); vec3 soft=texture2D(tSoft,vUv+w*24.*uK*uPx).rgb; float fig=smoothstep(.6,.9,s.a), thing=smoothstep(.2,.45,s.a);
  float pool=fb(P*.022/uK+5.), grain=fb(P*.10/uK);
  vec3 paper=mix(vec3(.965,.94,.885),vec3(.93,.90,.84),pool);
  float d=tone(s.rgb), ds=tone(soft), wet=mix(mix(ds,d,.6),d,thing);
  // Three loads of the brush, each with its own edge.
  float a=smoothstep(.12,.26,wet)*mix(.20,.34,pool)+smoothstep(.36,.54,wet+(pool-.5)*.16)*.62+smoothstep(.56,.74,wet)*1.25*mix(.55,1.,max(thing,fig));
  a*=mix(1.,1.18,fig);
  float dry=smoothstep(.03,.12,abs(d-ds))*smoothstep(.1,.3,d)*(1.-smoothstep(.5,.8,d))*.2*(1.-thing); // pigment gathers where a wash dries
  float ink=mix(a+dry,min(a,.5+.5*d),fig*uNight*.85); // after dark, bodies are what the brush left pale
  ink+=uNight*(1.-fig)*(.42+.16*pool)*smoothstep(.04,.3,d); // moonlight: one thin indigo wash over everything that is not alive or was
  float r=length((vUv-.5)*vec2(uPx.y/uPx.x,1.)); ink+=smoothstep(.42,1.05,r+(grain-.5)*.3)*.8*uNight; // night is poured in from the edges
  vec3 c=s.rgb; float mx=max(c.r,max(c.g,c.b));
  float blue=smoothstep(.025,.14,c.b-max(c.r,c.g*.92)), red=smoothstep(.03,.14,c.r-max(c.g,c.b)*1.35), hot=smoothstep(1.,1.6,mx)*smoothstep(.93,.98,s.a)*(1.-uFlat);
  vec3 o=paper*exp(-ink*mix(vec3(1.42,1.38,1.26),vec3(1.95,1.72,1.35),uNight));
  vec3 az=paper*exp(-(.25+ink*.6)*mix(.45,1.,max(thing,fig))*vec3(3.4,1.2,.2)), ver=paper*exp(-(.5+ink*.5)*vec3(.16,2.4,3.));
  o=mix(o,az,blue); o=mix(o,ver,red*.95);
  o=mix(o,mix(vec3(.88,.2,.08),vec3(1.,.93,.78),smoothstep(1.9,2.8,mx)*uNight),hot*.92*(1.-blue));
  o=mix(o,vec3(.72,.1,.06)*paper,uHurt*smoothstep(.3,.8,r+(grain-.5)*.35)*.85);
  gl_FragColor=vec4(clamp(o,0.,1.),s.a);
}`

/** How wide the brush is, in pixels at the usual size. */
const WIDE = 6.5

export class Painter {
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
  private scene = new THREE.Scene()
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  readonly u: Record<string, THREE.IUniform>
  private mats: Record<'blur' | 'flow' | 'stroke' | 'finish' | 'ink', THREE.ShaderMaterial>
  scenery!: THREE.WebGLRenderTarget
  private ldr!: THREE.WebGLRenderTarget
  private paint!: THREE.WebGLRenderTarget
  private small!: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget]
  private flow!: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget]

  constructor() {
    const r = rng(77), px = new Uint8Array(256 * 256 * 4)
    for (let i = 0; i < px.length; i++) px[i] = Math.floor(r() * 256)
    const noise = new THREE.DataTexture(px, 256, 256)
    noise.wrapS = noise.wrapT = THREE.RepeatWrapping
    noise.minFilter = THREE.LinearMipmapLinearFilter; noise.magFilter = THREE.LinearFilter
    noise.generateMipmaps = true; noise.needsUpdate = true
    this.u = {
      tScene: { value: null }, tSoft: { value: null }, tPaint: { value: null }, tFlow: { value: null }, tNoise: { value: noise },
      uPx: { value: new THREE.Vector2() }, uPan: { value: new THREE.Vector2() }, uK: { value: 1 }, uNight: NIGHT,
      uHurt: { value: 0 }, uFlat: { value: 0 }, uDir: { value: new THREE.Vector2() }, uR: { value: WIDE },
    }
    const m = (fragmentShader: string) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms: this.u, depthTest: false, depthWrite: false })
    this.mats = { blur: m(BLUR), flow: m(FLOW), stroke: m(STROKE), finish: m(FINISH), ink: m(INK) }
    this.quad.frustumCulled = false
    this.scene.add(this.quad)
  }

  /** `k` is how big the world sits on screen; the brush keeps its size against the people, not against the glass. */
  resize(w: number, h: number, k = h / 860): void {
    for (const t of [this.scenery, this.ldr, this.paint, ...(this.small ?? []), ...(this.flow ?? [])]) t?.dispose()
    const rt = (a: number, b: number, type: THREE.TextureDataType, o: THREE.RenderTargetOptions = {}) => new THREE.WebGLRenderTarget(Math.max(1, Math.round(a)), Math.max(1, Math.round(b)), { type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o })
    this.scenery = rt(w, h, THREE.HalfFloatType, { depthBuffer: true, stencilBuffer: true, samples: 4 })
    this.ldr = rt(w, h, THREE.UnsignedByteType)
    this.paint = rt(w, h, THREE.UnsignedByteType)
    this.small = [rt(w / 5, h / 5, THREE.HalfFloatType), rt(w / 5, h / 5, THREE.HalfFloatType)]
    this.flow = [rt(w / 2, h / 2, THREE.HalfFloatType), rt(w / 2, h / 2, THREE.HalfFloatType)]
    ;(this.u['uPx']!.value as THREE.Vector2).set(1 / w, 1 / h)
    this.u['uK']!.value = k
    this.u['uR']!.value = WIDE * k
  }

  private pass(r: THREE.WebGLRenderer, m: THREE.ShaderMaterial, src: THREE.Texture, to: THREE.WebGLRenderTarget | null): void {
    this.u['tScene']!.value = src
    this.quad.material = m
    m.uniformsNeedUpdate = true
    r.setRenderTarget(to)
    r.render(this.scene, this.cam)
  }

  private blur(r: THREE.WebGLRenderer, [a, b]: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget], src: THREE.Texture, wide: number): void {
    const d = this.u['uDir']!.value as THREE.Vector2
    d.set(wide / a.width, 0); this.pass(r, this.mats.blur, src, b)
    d.set(0, wide / a.height); this.pass(r, this.mats.blur, b.texture, a)
  }

  paintOver(r: THREE.WebGLRenderer, to: THREE.WebGLRenderTarget | null = null): void {
    const u = this.u, s = this.scenery.texture
    this.blur(r, this.small, s, 1)
    this.blur(r, this.small, this.small[0].texture, 1.6)
    u['tSoft']!.value = this.small[0].texture
    this.pass(r, this.mats.ink, s, this.ldr)
    this.pass(r, this.mats.flow, this.ldr.texture, this.flow[0])
    this.blur(r, this.flow, this.flow[0].texture, 1.3)
    u['tFlow']!.value = this.flow[0].texture
    this.pass(r, this.mats.stroke, this.ldr.texture, this.paint)
    u['tPaint']!.value = this.paint.texture
    this.pass(r, this.mats.finish, this.ldr.texture, to)
  }
}
