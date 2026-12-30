// The light of the day and every surface it falls on. One set of uniforms, so the whole world agrees.
import * as THREE from 'three'
import { rng } from './map'
import { model, type ModelName } from './models'
import type { Place } from './places'

/** Smooth noise that repeats every 256 texels. r: soft lumps, g: drifting cloud, b: fine grain. */
function noiseTexture(): THREE.DataTexture {
  const N = 256, px = new Uint8Array(N * N * 4), r = rng(77)
  const layer = (cells: number): ((x: number, y: number) => number) => {
    const v = Float32Array.from({ length: cells * cells }, () => r())
    return (x, y) => {
      const u = x / N * cells, w = y / N * cells, i = Math.floor(u), j = Math.floor(w), f = u - i, g = w - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g)
      const at = (p: number, q: number) => v[(q % cells) * cells + (p % cells)]!
      return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b
    }
  }
  const sum = (from: number, n: number) => { const l = Array.from({ length: n }, (_, k) => layer(from << k)); return (x: number, y: number) => l.reduce((s, q, k) => s + q(x, y) * 0.5 ** (k + 1), 0) / (1 - 0.5 ** n) }
  const a = sum(8, 5), b = sum(5, 4), c = sum(64, 3)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; px[i] = a(x, y) * 255; px[i + 1] = b(x, y) * 255; px[i + 2] = c(x, y) * 255; px[i + 3] = r() * 255 }
  const t = new THREE.DataTexture(px, N, N)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter
  t.generateMipmaps = true; t.needsUpdate = true
  return t
}

export const TEAM = 6, WHO = 14
/** Shared by every material. */
export const AIR = {
  tNoise: { value: noiseTexture() },
  uTime: { value: 0 },
  uHaze: { value: new THREE.Color() },
  uSunView: { value: new THREE.Vector3() },
  uSunTint: { value: new THREE.Color() },
  uLate: { value: 0 },
  /** 0 the meadow, 1 the shore, 2 the pass. */
  uPlace: { value: 0 },
  /** How far the camera stands: the air only thickens past that. */
  uFar: { value: 32 },
  /** The squad on screen: x, y in pixels, distance from the camera, radius in pixels. Scenery in front of them dissolves. */
  uSee: { value: Array.from({ length: TEAM }, () => new THREE.Vector4(0, 0, 0, 0)) },
  /** Everyone who walks through the grass: x, z, radius. */
  uWho: { value: Array.from({ length: WHO }, () => new THREE.Vector4(0, 0, 0, 0)) },
}

export interface Sky { at: number; sun: THREE.Color; power: number; high: number; sky: THREE.Color; land: THREE.Color; fill: number; haze: THREE.Color }
const sky = (at: number, sun: number, power: number, high: number, s: number, land: number, fill: number, haze: number): Sky =>
  ({ at, sun: new THREE.Color(sun), power, high, sky: new THREE.Color(s), land: new THREE.Color(land), fill, haze: new THREE.Color(haze) })
/** A run goes from a warm afternoon to sunset, wherever it is. It never gets dark: the shadows grow long and lilac instead. */
export const SKY: Record<Place, Sky[]> = {
  meadow: [
    sky(0, 0xfff2da, 3.9, 0.84, 0xcfe0ff, 0xf0e4c4, 2.6, 0xf3e8d0), sky(50, 0xffe4b6, 4.8, 0.62, 0xd2dcff, 0xf8e2bc, 2.8, 0xffe2b8),
    sky(100, 0xffcf94, 6.0, 0.47, 0xdcd4ff, 0xffdcb4, 3.2, 0xffd3a4), sky(400, 0xffcf94, 6.0, 0.47, 0xdcd4ff, 0xffdcb4, 3.2, 0xffd3a4),
  ],
  shore: [
    sky(0, 0xfff4e0, 4.0, 0.86, 0xc6e4ff, 0xf4e6c8, 2.5, 0xdcecee), sky(50, 0xffe0b0, 4.8, 0.62, 0xcfe0ff, 0xfae4c0, 2.7, 0xfbe4c8),
    sky(100, 0xffc48a, 6.0, 0.46, 0xe0d0ff, 0xffdcb8, 3.1, 0xffcba8), sky(400, 0xffc48a, 6.0, 0.46, 0xe0d0ff, 0xffdcb8, 3.1, 0xffcba8),
  ],
  snow: [
    sky(0, 0xfff0da, 3.7, 0.74, 0xd4e2fb, 0xe8ecf6, 1.9, 0xe8eef8), sky(50, 0xffdcb4, 4.4, 0.56, 0xcfd6fb, 0xf0e6f2, 2.0, 0xf8e4e2),
    sky(100, 0xffb890, 5.2, 0.42, 0xc8beff, 0xf4d6e6, 2.4, 0xffcabe), sky(400, 0xffb890, 5.2, 0.42, 0xc8beff, 0xf4d6e6, 2.4, 0xffcabe),
  ],
}

const HEAD = /* glsl */`
uniform sampler2D tNoise; uniform float uTime, uLate, uFar, uPlace; uniform vec3 uHaze, uSunView, uSunTint; varying vec3 vAt;
float ns(vec2 p){ return texture2D(tNoise,p/256.).r; }
/** Shade of a cloud passing over, and the warm air between here and there. */
vec3 air(vec3 c, float far){
  float k=smoothstep(.50,.66,texture2D(tNoise,(vAt.xz+uTime*vec2(1.5,.6))/120.).g);
  c*=mix(vec3(1.),vec3(.70,.74,.86),k*.75);
  return mix(c,uHaze*1.05,smoothstep(4.,46.,far-uFar)*.6);
}
`
const AT = /* glsl */`#include <project_vertex>
  vec4 atW=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    atW=instanceMatrix*atW;
  #endif
  vAt=(modelMatrix*atW).xyz;`

type Shader = Parameters<THREE.Material['onBeforeCompile']>[0]
interface Patch { key: string; uniforms?: Record<string, THREE.IUniform>; vertHead?: string; vert?: string; head?: string; color?: string; emit?: string; light?: string }
/** Every surface goes through here: the same air for all, and whatever is special about this one. */
export function patch<T extends THREE.Material>(m: T, p: Patch): T {
  m.onBeforeCompile = (sh: Shader) => {
    Object.assign(sh.uniforms, AIR, p.uniforms)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${p.vertHead ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${p.vert ?? ''}`)
      .replace('#include <project_vertex>', AT)
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${HEAD}${p.head ?? ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${p.color ?? ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${p.emit ?? ''}`)
      .replace('#include <opaque_fragment>', `${p.light ?? ''}\noutgoingLight=air(outgoingLight,length(vViewPosition));\n#include <opaque_fragment>`)
  }
  m.customProgramCacheKey = () => p.key
  return m
}

const HUE = /* glsl */`
vec3 turn(vec3 c, float a){ // spin the colour, keep the light
  float Y=dot(c,vec3(.299,.587,.114)), I=dot(c,vec3(.596,-.274,-.322)), Q=dot(c,vec3(.211,-.523,.312)), s=sin(a), k=cos(a);
  float i=I*k-Q*s, q=I*s+Q*k; return max(vec3(Y+.956*i+.621*q,Y-.272*i-.647*q,Y-1.106*i+1.703*q),0.); }
`

export interface BodyLook { flash: { value: number }; dead: { value: number }; rot: { value: number }; glow: { value: number }; tint: { value: THREE.Vector3 }; sway: { value: THREE.Vector4 } }
export const bodyLook = (): BodyLook => ({ flash: { value: 0 }, dead: { value: 0 }, rot: { value: 0 }, glow: { value: 0 }, tint: { value: new THREE.Vector3(0, 1, 1) }, sway: { value: new THREE.Vector4() } })

/** What moves without bones: x, y are clocks, z is the attack, w is how dead it is. */
const MOVE: Record<'body' | 'cape' | 'heap' | 'hull' | 'snowball', string> = {
  body: '',
  // A cape has its own mind: x is how fast he runs, y a clock.
  cape: /* glsl */`
      { float k=smoothstep(-.143,-.172,position.z)*max(0.,1.64-position.y); transformed.z-=k*(uSway.x*.62+sin(uSway.y*2.3+position.y*3.2)*.05*(1.+uSway.x*2.));
      transformed.y+=k*k*uSway.x*.24; transformed.x+=k*sin(uSway.y*1.9+position.y*2.6)*.05; }`,
  heap: /* glsl */`
      vec3 h=position-vec3(0.,1.35,0.); float out1=smoothstep(.9,2.1,length(h)), a=atan(h.x,h.z);
      float up1=smoothstep(.4,1.2,position.y), q=floor((a+3.1416)*1.6)+floor(position.y*1.3)*3.;
      transformed+=(vec3(sin(uSway.x*2.6+q*1.9),sin(uSway.x*2.1+q*2.7)*1.3,cos(uSway.x*1.9+q*1.3))*.17*out1+normalize(h)*uSway.z*.5*out1)*up1;
      transformed*=1.+sin(uSway.x*2.2)*.012;
      transformed.y+=(1.-smoothstep(.0,.8,position.y))*max(0.,sin(uSway.y*1.7+floor((a+3.1416)*1.3)*2.1))*.22; // so many feet
      transformed.y*=1.-uSway.w*.62; transformed.xz*=1.+uSway.w*.25;`,
  // Six fat legs and two arms like anchors.
  hull: /* glsl */`
      float low1=1.-smoothstep(.35,1.35,position.y), sd=sign(position.x), beat=uSway.y*1.5;
      transformed.y+=low1*max(0.,sin(beat+sd*1.57+position.z*1.7))*.38;
      float arm1=smoothstep(1.05,1.55,abs(position.x))*(1.-smoothstep(2.0,2.5,position.y));
      transformed.z+=arm1*(sin(beat+sd*1.57)*.38+uSway.z*1.1); transformed.y+=arm1*uSway.z*1.1;
      transformed*=1.+sin(uSway.x*1.9)*.008; transformed.y*=1.-uSway.w*.62; transformed.xz*=1.+uSway.w*.25;`,
  snowball: '',
}

/** What flesh, cloth and whatever they carry look like, one by one or in the ranks. */
const FLESH = {
  color: /* glsl */`
      vec3 raw=diffuseColor.rgb;
      diffuseColor.rgb=turn(diffuseColor.rgb,uTint.x); { float L=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(L),diffuseColor.rgb,uTint.y)*uTint.z;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.74,.42)*(L*1.15+.02)+diffuseColor.rgb*.22,uRot*.8*(1.-.7*smoothstep(.38,.18,max(raw.g,raw.b)/max(raw.r,.04))*smoothstep(.05,.14,raw.r))); // red hair stays red
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(L*.6)+vec3(.13,.10,.12),uDead*.62); }`,
  emit: /* glsl */`
      totalEmissiveRadiance+=vec3(1.,.72,.45)*uFlash*.9;
      totalEmissiveRadiance+=vec3(1.,.42,.06)*smoothstep(.30,.62,raw.r-raw.b*1.4)*smoothstep(.02,.2,raw.g)*uGlow*(1.-uDead);`,
  light: /* glsl */`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6)*smoothstep(-.25,.75,dot(normal,uSunView));
      outgoingLight+=uSunTint*edge*.60*(1.-uDead)*(.35+diffuseColor.rgb);`,
}
/** One of a kind. They have no bones: they squirm in the shader. */
export function bodyMaterial(map: THREE.Texture, l: BodyLook, how: 'heap' | 'hull' | 'snowball'): THREE.MeshStandardMaterial {
  return patch(new THREE.MeshStandardMaterial({ map, roughness: 0.82, metalness: 0 }), {
    key: how,
    uniforms: { uFlash: l.flash, uDead: l.dead, uRot: l.rot, uGlow: l.glow, uTint: l.tint, uSway: l.sway },
    vertHead: 'uniform vec4 uSway;',
    vert: MOVE[how],
    head: `uniform float uFlash,uDead,uRot,uGlow; uniform vec3 uTint;${HUE}`,
    ...FLESH,
  })
}

/** For whoever stands in the ranks: `who` is their row in the picture, and everything about them is written there (ranks.ts). */
const FOLK = /* glsl */`
attribute vec4 skinIndex, skinWeight; attribute float who; uniform highp sampler2D tFolk;
vec4 folk(int i){ return texelFetch(tFolk,ivec2(i,int(who)),0); }
mat4 lines(int i){ return transpose(mat4(folk(i),folk(i+1),folk(i+2),vec4(0.,0.,0.,1.))); }
`
const inRanks = (vertex: string, look = ''): string => vertex
  .replace('#include <skinbase_vertex>', `mat4 stand=lines(33), skin=lines(int(skinIndex.x)*3)*skinWeight.x+lines(int(skinIndex.y)*3)*skinWeight.y+lines(int(skinIndex.z)*3)*skinWeight.z+lines(int(skinIndex.w)*3)*skinWeight.w;\n${look}`)
  .replace('#include <skinnormal_vertex>', 'objectNormal=mat3(stand)*(mat3(skin)*objectNormal);')
  .replace('#include <skinning_vertex>', 'transformed=(stand*vec4((skin*vec4(transformed,1.)).xyz,1.)).xyz;')
type Folk = Record<'tFolk', THREE.IUniform>
/** Flesh and cloth for everybody with this body at once. */
export function folkMaterial(name: ModelName, uniforms: Folk): THREE.MeshStandardMaterial {
  const how = name === 'azul' ? 'cape' : 'body', look = 'flat varying vec4 vLook; flat varying vec3 vShirt;'
  const m = patch(new THREE.MeshStandardMaterial({ map: model(name).map, roughness: 0.82, metalness: 0 }), {
    key: `${how} in ranks`, uniforms, vertHead: `${FOLK}${look} vec4 uSway;`, vert: MOVE[how],
    head: `${look}\n#define uFlash vLook.x\n#define uDead vLook.y\n#define uRot vLook.z\n#define uGlow vLook.w\n#define uTint vShirt\n${HUE}`,
    ...FLESH,
  })
  const was = m.onBeforeCompile
  m.onBeforeCompile = (sh: Shader, r: THREE.WebGLRenderer) => { was(sh, r); sh.vertexShader = inRanks(sh.vertexShader, 'vLook=folk(36); vShirt=folk(37).xyz; uSway=folk(38);') }
  return m
}
export function folkShadow(uniforms: Folk): THREE.MeshDepthMaterial {
  const m = new THREE.MeshDepthMaterial()
  m.onBeforeCompile = (sh: Shader) => { Object.assign(sh.uniforms, uniforms); sh.vertexShader = inRanks(sh.vertexShader.replace('#include <common>', `#include <common>\n${FOLK}`)) }
  m.customProgramCacheKey = () => 'ranks'
  return m
}

const SEE = /* glsl */`
uniform vec4 uSee[${TEAM}];
/** Nobody of ours is ever lost behind a tree: what stands in the way turns to a screen of dots. */
void window1(float far){
  float open=0.; for(int i=0;i<${TEAM};i++){ vec4 s=uSee[i]; if(s.w<=0.||far>s.z-.9) continue; open=max(open,1.-smoothstep(s.w*.72,s.w*1.08,distance(gl_FragCoord.xy,s.xy))); }
  if(open>0.){ float n=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(n<open*.94) discard; }
}
`
/** Wrecks, walls, trees. Instanced: `tint` turns, fades and dims each one on its own. */
export function thingMaterial(map: THREE.Texture, o: { rough?: number; metal?: number; leaf?: number; solid?: boolean } = {}): THREE.MeshStandardMaterial {
  const leaf = o.leaf ?? 0
  return patch(new THREE.MeshStandardMaterial({ map, roughness: o.rough ?? 0.85, metalness: o.metal ?? 0 }), {
    key: `thing${leaf}${o.solid ? 's' : ''}`,
    vertHead: `attribute vec3 tint; varying vec3 vTint; ${leaf ? 'uniform float uTime;' : ''}`,
    vert: `vTint=tint;${leaf ? `transformed+=vec3(sin(uTime*1.3+position.y*1.7+position.x),0.,cos(uTime*1.1+position.x*1.9))*.035*smoothstep(${leaf.toFixed(1)},${(leaf + 2).toFixed(1)},position.y);` : ''}`,
    head: `varying vec3 vTint;${HUE}${SEE}`,
    color: `${o.solid ? '' : 'window1(length(vViewPosition));'}
      diffuseColor.rgb=turn(diffuseColor.rgb,vTint.x); { float L=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(L),diffuseColor.rgb,vTint.y)*vTint.z; }`,
    light: leaf ? 'outgoingLight+=diffuseColor.rgb*uSunTint*.30*smoothstep(-.4,.9,dot(normal,uSunView));' : '',
  })
}

/** The tint of something there is only one of: the same for every point of it. */
export const evenly = (k: number) => (geo: THREE.BufferGeometry, points: number): void => { geo.setAttribute('tint', new THREE.BufferAttribute(new Float32Array(points * 3).map((_, i) => i % 3 ? k : 0), 3)) }

/** Small things built from code: road signs, poles, canisters. Vertex colours, and a glow channel. */
export function paintMaterial(): THREE.MeshStandardMaterial {
  return patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), {
    key: 'paint', vertHead: 'attribute float glow; varying float vGlow;', vert: 'vGlow=glow;', head: `varying float vGlow;${SEE}`,
    color: 'window1(length(vViewPosition));', emit: 'totalEmissiveRadiance+=diffuseColor.rgb*vGlow;',
  })
}

/** Where things are on the ground. The grass and the ground read the same map, so blades only grow on green. */
const LAND = /* glsl */`
float fb(vec2 p){ return texture2D(tNoise,p/256.).r; }
float lane(vec2 p, out float rz){ rz=p.y-floor(p.y/80.+.5)*80.; return 1.-smoothstep(4.25,4.85,abs(rz)+(fb(p*9.)-.5)*1.5+(fb(p*31.)-.5)*.5); }
/** Metres past the edge of the water or the ice. The same line as wet() in places.ts. */
float wet(vec2 p){ if(uPlace<.5) return -9.; float rz=p.y-floor(p.y/80.+.5)*80., w=sin(p.x*.11)*1.1+sin(p.x*.31+2.)*.5, s=min(-rz-(10.6+w),rz+34.+w); return uPlace>1.5?min(s,5.5*sin(p.x*.085+.9)+3.):s; }
float green(vec2 p){ if(uPlace>1.5) return 0.; float rz=p.y-floor(p.y/80.+.5)*80.; float n=fb(p*1.7+20.)*.75+fb(p*7.)*.25;
  float g=smoothstep(.40,.50,n+(fb(p*26.)-.5)*.10)*smoothstep(5.0,7.4,abs(rz)+(fb(p*8.+60.)-.5)*3.5);
  return uPlace>.5 ? smoothstep(.52,.62,n+(fb(p*26.)-.5)*.10)*smoothstep(5.6,8.,abs(rz))*smoothstep(-1.6,-3.4,wet(p)+(fb(p*9.)-.5)*2.) : g; }
/** Dry gold to fresh green, in big soft patches. By the sea it is all straw. */
vec3 field(vec2 p){ float d=smoothstep(.34,.64,fb(p*2.6+90.)); return uPlace>.5 ? mix(vec3(1.30,1.12,1.10),vec3(1.62,1.30,1.45),d) : mix(vec3(.84,1.02,.72),vec3(1.22,1.12,.80),d); }
`
/** The three pictures of the ground. The stage swaps them when the place changes. */
export const GROUND = { tSoil: { value: null as THREE.Texture | null }, tMeadow: { value: null as THREE.Texture | null }, tRoad: { value: null as THREE.Texture | null } }
export function groundMaterial(): THREE.MeshLambertMaterial {
  return patch(new THREE.MeshLambertMaterial(), {
    key: 'ground', uniforms: GROUND,
    head: /* glsl */`uniform sampler2D tSoil,tMeadow,tRoad;${LAND}
      // Two turns of the same picture, swapped by noise: the eye finds no grid.
      vec3 cover(sampler2D t, vec2 p, float s){ vec2 q=mat2(.8,.6,-.6,.8)*p; return mix(texture2D(t,p/s).rgb,texture2D(t,q/(s*1.23)+.37).rgb,smoothstep(.42,.58,fb(p*5.+11.))); }`,
    color: /* glsl */`
      vec2 p=vAt.xz; float rz, r=lane(p,rz), g=green(p), w=wet(p), shine=0., soak=0.;
      vec3 s=cover(tSoil,p,uPlace>1.5?6.5:5.5);
      vec3 a=cover(tRoad,p,7.); a*=mix(vec3(.62,.60,.66),vec3(.86,.82,.82),fb(p*4.+7.)); a=mix(a,a*vec3(.72,.70,.74),smoothstep(1.1,.2,abs(abs(rz)-2.1))*.35); // two darker tracks
      float worn=smoothstep(.34,.52,fb(p*14.+3.)), mid=(1.-smoothstep(.07,.11,abs(rz)))*step(fract(p.x/5.),.55), side=1.-smoothstep(.05,.085,abs(abs(rz)-3.95));
      a=mix(a,vec3(.93,.60,.14),mid*worn*.9); a=mix(a,vec3(.88,.86,.80),side*worn*.85);
      if(uPlace<.5){ // the meadow
        s=mix(vec3(dot(s,vec3(.3,.59,.11))),s,.64)*mix(vec3(.88,.84,.84),vec3(1.06,1.03,1.),fb(p*3.1+40.));
      } else if(uPlace<1.5){ // the shore: pale sand, ribbed by the wind, dark where the sea has just been
        s*=vec3(.83,.66,.48)*mix(vec3(.84,.82,.84),vec3(1.10,1.06,1.),fb(p*3.1+40.));
        s*=1.-.10*smoothstep(.35,.65,sin(p.y*5.2+p.x*1.3+fb(p*6.)*9.)*.5+.5)*smoothstep(.45,.6,fb(p*2.3+200.));
      } else { // the pass: snow in soft drifts, blue in the hollows
        float drift=fb(p*3.1+40.)*.7+fb(p*9.+15.)*.3; s*=mix(vec3(.80,.84,.92),vec3(1.10,1.05,.99),smoothstep(.34,.62,drift));
      }
      vec3 m=cover(tMeadow,p,4.6)*field(p)*(uPlace>.5?.82:1.22);
      if(uPlace>1.5){ float heap=fb(p*11.+70.); a*=.82; // ploughed once, snowed on since
        a=mix(a,s*.93,max(smoothstep(.40,.60,heap)*smoothstep(1.4,3.7,abs(rz)),smoothstep(.52,.66,heap)*.8*smoothstep(1.3,.5,abs(rz)))); }
      else a=mix(a,s,smoothstep(.55,.72,fb(p*11.+70.))*smoothstep(2.4,4.4,abs(rz))*.85); // sand blown over the edge
      vec3 c=mix(s,m,g); c=mix(c,a,r);
      if(uPlace>.5&&uPlace<1.5&&w>-4.){
        // The sea breathes: the edge slides up the sand and back, and leaves it dark and shiny.
        float swell=sin(uTime*.62+p.x*.21)*.42+sin(uTime*.37-p.x*.09)*.3+(fb(p*7.+uTime*.6)-.5)*1.1, d=w+swell;
        soak=smoothstep(-1.5,-.1,w+.55)*(1.-smoothstep(0.,.2,d)); c*=mix(vec3(1.),vec3(.60,.62,.68),soak);
        if(d>0.){
          vec2 q=p+vec2(fb(p*6.+uTime*1.1)-.5,fb(p*6.+40.-uTime*.9)-.5)*2.2;
          vec3 sea=mix(vec3(.24,.60,.56),vec3(.035,.27,.37),smoothstep(.4,9.,d+(fb(p*3.)-.5)*3.));
          sea*=.90+.22*smoothstep(.40,.62,fb(q*11.));
          float net=min(abs(fb(q*15.+uTime*.5)-.5),abs(fb(q*13.-uTime*.4+70.)-.5)); sea+=vec3(.16,.30,.27)*(1.-smoothstep(.004,.030,net))*smoothstep(.2,1.4,d)*(.70-smoothstep(1.5,10.,d)*.55); // light on the bottom, drawn by the waves
          c=mix(c*vec3(.72,.92,.90),sea,smoothstep(0.,1.9,d)*.92);
          float lip=(1.-smoothstep(.10,.42,d))*smoothstep(.30,.46,fb(p*19.+uTime*1.5)+.10), run=fract(d*.17+uTime*.075+(fb(p*2.)-.5)*.5);
          float roll=smoothstep(.70,.725,run)*(1.-smoothstep(.725,1.,run)); // sharp in front, lace behind
          float crest=roll*smoothstep(.62-.24*roll,.70-.20*roll,fb(q*vec2(46.,70.)+uTime*.5))*smoothstep(.44,.60,fb(q*9.+uTime*.6))*(1.-smoothstep(3.,13.,d));
          c=mix(c,vec3(.93,.95,.92),clamp(lip*.95+crest*.8,0.,1.)); shine=smoothstep(.1,1.6,d)*smoothstep(.62,.70,fb(q*vec2(74.,150.)+uTime*vec2(2.3,-1.6)))*smoothstep(.46,.60,fb(q*5.+uTime*.3))*.7;
        }
      }
      if(uPlace>1.5&&w>-.8){
        // A pond under ice: clean blue where the wind has swept it, cracks that run far.
        float d=w+(fb(p*8.)-.5)*.7, on=smoothstep(-.05,.18,d);
        float ka=abs(fb(p*4.+fb(p*17.)*1.2)-.5), kb=abs(fb(p*7.3+50.)-.5), crack=(1.-smoothstep(.0015,.007,ka))*.8+(1.-smoothstep(.001,.004,kb))*.5;
        vec3 ice=mix(vec3(.42,.68,.80),vec3(.16,.42,.60),smoothstep(0.,5.,d+(fb(p*5.+9.)-.5)*4.));
        ice=mix(ice,vec3(.86,.94,.98),crack*.65); ice=mix(ice,s,smoothstep(.54,.66,fb(p*6.+33.))*.85);
        c=mix(c,ice,on); c*=1.-.22*smoothstep(-.7,-.05,d)*(1.-on); shine=on*smoothstep(.50,.66,fb(p*3.+uTime*.05)+(fb(p*31.)-.5)*.14)*.38;
      }
      if(uPlace>1.5) shine+=(1.-r)*step(.93,texture2D(tNoise,p*.37).a)*step(.55,fract(texture2D(tNoise,p*.11).a*7.+uTime*.23))*.55; // a few grains catch the sun
      diffuseColor.rgb=c;`,
    light: 'outgoingLight+=uSunTint*(shine*.62+soak*.035)*(.35+.65*smoothstep(.02,.3,dot(outgoingLight,vec3(.33))));',
  })
}

/** Metres of grass around the camera, from edge to edge. */
export const SPAN = 44
/** Where there are fewer tufts, each one opens wider. */
export const BROAD = { value: 1 }
/** Blades and flowers that follow the camera: each one has a fixed place in the world and steps in as you come near. */
export function grassMaterial(flower: boolean): THREE.MeshLambertMaterial {
  // Both sides in one go. Otherwise every blade is drawn twice, and nobody could tell.
  const m = patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, transparent: true, forceSinglePass: true }), {
    key: flower ? 'flower' : 'grass',
    uniforms: { uEye: { value: new THREE.Vector2() }, uSpan: { value: SPAN }, uBroad: BROAD },
    vertHead: /* glsl */`uniform sampler2D tNoise; uniform vec2 uEye; uniform float uSpan,uBroad,uTime,uPlace; uniform vec4 uWho[${WHO}]; attribute vec4 spot; varying vec3 vInk; varying float vTip;
      ${LAND}`,
    vert: /* glsl */`
      vec2 at=uEye+mod(spot.xy-uEye+uSpan*.5,uSpan)-uSpan*.5;
      float grow=green(at), thick=fb(at*13.+30.); ${flower
        ? 'grow*=smoothstep(.56,.68,fb(at*6.+130.))*(uPlace>.5?0.:1.);'
        : 'grow=smoothstep(.25,.95,grow+(spot.w-.5)*.5)*(.55+.75*thick);'}
      vec2 off=abs(at-uEye); grow*=1.-smoothstep(uSpan*.42,uSpan*.5,max(off.x,off.y));
      float tall=position.y*(.7+.6*spot.w)*grow, a=spot.z*6.283, k=clamp(position.y/${flower ? '.42' : '.36'},0.,1.);
      vec2 b=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xz*(.5+.5*grow)*uBroad;
      float gust=fb(at*3.+uTime*vec2(9.,4.)*3.)-.42, wave=sin(uTime*2.2+at.x*.9+at.y*.7+spot.w*3.);
      vec2 lean=vec2(.8,.35)*(gust*1.1+wave*.10)*k*k*.42;
      for(int i=0;i<${WHO};i++){ vec4 w=uWho[i]; if(w.z<=0.) continue; vec2 d=at-w.xy; float q=length(d); float push=1.-smoothstep(w.z*.35,w.z,q); lean+=d/max(q,.05)*push*k*.42; tall*=1.-push*.55*k; }
      transformed=vec3(at.x+b.x+lean.x,tall-dot(lean,lean)*.5,at.y+b.y+lean.y);
      if(grow<.04) transformed=vec3(0.,-9.,0.);
      vTip=k; vInk=field(at);${flower ? 'float f=fract(spot.w*7.3); vInk=f<.40?vec3(1.,.97,.88):f<.72?vec3(1.,.74,.10):vec3(1.,.42,.46);' : ''}`,
    head: 'varying vec3 vInk; varying float vTip;',
    color: flower
      ? 'diffuseColor.rgb=mix(vec3(.20,.30,.07),vInk*.95,smoothstep(.70,.74,vTip));'
      : 'diffuseColor.rgb=mix(vec3(.150,.200,.040),vec3(.36,.42,.095),vTip*vTip)*vInk;',
    light: flower ? 'outgoingLight*=1.12;' : 'outgoingLight+=diffuseColor.rgb*uSunTint*.34*vTip*vTip;',
  })
  const was = m.onBeforeCompile
  m.onBeforeCompile = (sh: Shader, r: THREE.WebGLRenderer) => {
    was(sh, r)
    // A blade is lit like the ground it stands on, and darker from behind.
    sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection=gl_FrontFacing?1.:-1.; vec3 normal=normalize(vNormal)*faceDirection; vec3 nonPerturbedNormal=normal;')
    m.userData['u'] = sh.uniforms
  }
  return m
}

/** What throws the shadows of whatever comes in numbers. Sharing it with the rest made the renderer look for the right shader again at every single thing. */
export const SHADOW = new THREE.MeshDepthMaterial()

/** Blood on the ground: every patch has its own ragged edge. */
export function stainMaterial(): THREE.MeshLambertMaterial {
  return patch(new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), {
    key: 'stain', vertHead: 'varying vec2 vS,vO;', vert: 'vS=position.xz; vO=instanceMatrix[3].xz;', head: 'varying vec2 vS,vO;',
    color: `float d=length(vS); vec2 way=vS/max(d,.001), o=vO*.031; float arm=texture2D(tNoise,way*.045+o).r-.5, drop=texture2D(tNoise,vS*.14+o.yx).r;
      d+=-arm*1.15*smoothstep(.05,.55,d)+(texture2D(tNoise,vS*.05+o).r-.5)*.35; float k=1.-smoothstep(.44,.50,d);
      k=max(k,smoothstep(.735,.765,drop)*(1.-smoothstep(.7,.95,length(vS)))); if(k<.02) discard; // the pool, and the drops around it
      diffuseColor.a=k*.84; diffuseColor.rgb*=.72+.6*smoothstep(.0,.46,d);`,
  })
}
