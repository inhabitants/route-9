// Everything on screen is built here from lumps, limbs and slabs: no model or texture is downloaded.
import * as THREE from 'three'
import { ART } from './art'
import { rng } from './map'

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1)

export interface Opt { rx?: number; ry?: number; rz?: number; glow?: number; bone?: number; jit?: number; sx?: number; sy?: number; sz?: number }

/** A slab that turns into a pebble as `k` goes from 0 to 1, with its top another size than its base. */
function lump(w: number, d: number, w2: number, d2: number, h: number, k: number): THREE.BufferGeometry {
  const n = Math.max(w, d, w2, d2, h) < 0.2 ? 1 + Math.ceil(k) : 3, g = new THREE.BoxGeometry(2, 2, 2, n, n, n), p = g.getAttribute('position') as THREE.BufferAttribute, big = 1 + 0.13 * k
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), xx = x * x, yy = y * y, zz = z * z
    const X = x + (x * Math.sqrt(1 - yy / 2 - zz / 2 + yy * zz / 3) - x) * k, Y = y + (y * Math.sqrt(1 - zz / 2 - xx / 2 + zz * xx / 3) - y) * k, Z = z + (z * Math.sqrt(1 - xx / 2 - yy / 2 + xx * yy / 3) - z) * k
    const t = (Y + 1) / 2
    p.setXYZ(i, X * (w + (w2 - w) * t) / 2 * big, Y * h / 2 * (1 + 0.06 * k), Z * (d + (d2 - d) * t) / 2 * big)
  }
  return g
}

/** Collects parts into one geometry: one draw call per character, one per map chunk. */
export class Build {
  private pos: number[] = []
  private nor: number[] = []
  private col: number[] = []
  private glo: number[] = []
  private bon: number[] = []
  base: THREE.Matrix4 | null = null
  private r: () => number
  /** 0 keeps slabs square (walls, guns); towards 1 they become flesh and cloth. */
  constructor(seed = 1, public soft = 0) { this.r = rng(seed) }

  rnd(a = 0, b = 1): number { return a + this.r() * (b - a) }

  add(src: THREE.BufferGeometry, color: THREE.ColorRepresentation, x: number, y: number, z: number, o: Opt = {}, smooth = false): this {
    const g = src.index ? src.toNonIndexed() : src
    const p = g.getAttribute('position') as THREE.BufferAttribute
    if (o.jit) {
      // The same corner always moves the same way, so the surface stays closed.
      const moved = new Map<string, [number, number, number]>()
      for (let i = 0; i < p.count; i++) {
        const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`
        let d = moved.get(k)
        if (!d) { d = [this.rnd(-o.jit, o.jit), this.rnd(-o.jit, o.jit), this.rnd(-o.jit, o.jit)]; moved.set(k, d) }
        p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2])
      }
    }
    M.compose(P.set(x, y, z), Q.setFromEuler(E.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0)), S.set(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1))
    if (this.base) M.premultiply(this.base)
    g.applyMatrix4(M)
    g.computeVertexNormals()
    const n = g.getAttribute('normal') as THREE.BufferAttribute
    const c = new THREE.Color(color)
    if (smooth) {
      // Faces that meet at a shallow angle share a normal; real corners stay sharp.
      const at = new Map<string, number[]>(), raw = Float32Array.from(n.array)
      for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`, l = at.get(k); if (l) l.push(i); else at.set(k, [i]) }
      for (const l of at.values()) for (const i of l) {
        let a = 0, b = 0, d = 0
        const X = raw[i * 3]!, Y = raw[i * 3 + 1]!, Z = raw[i * 3 + 2]!
        for (const j of l) { const u = raw[j * 3]!, v = raw[j * 3 + 1]!, w = raw[j * 3 + 2]!; if (u * X + v * Y + w * Z > 0.3) { a += u; b += v; d += w } }
        const q = Math.hypot(a, b, d) || 1
        n.setXYZ(i, a / q, b / q, d / q)
      }
    }
    const shade = this.rnd(0.9, 1.08)
    for (let i = 0; i < p.count; i++) {
      this.pos.push(p.getX(i), p.getY(i), p.getZ(i))
      this.nor.push(n.getX(i), n.getY(i), n.getZ(i))
      this.col.push(c.r * shade, c.g * shade, c.b * shade)
      this.glo.push(o.glow ?? 0)
      this.bon.push(o.bone ?? 0)
    }
    S.set(1, 1, 1)
    return this
  }

  box(w: number, h: number, d: number, color: THREE.ColorRepresentation, x: number, y: number, z: number, o?: Opt): this {
    if (this.soft) return this.add(lump(w, d, w, d, h, this.soft), color, x, y, z, o, true)
    return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, o)
  }

  /** A box whose top has another size than its base. */
  wedge(w: number, d: number, w2: number, d2: number, h: number, color: THREE.ColorRepresentation, x: number, y: number, z: number, o?: Opt): this {
    if (this.soft) return this.add(lump(w, d, w2, d2, h, this.soft), color, x, y, z, o, true)
    const g = new THREE.BoxGeometry(1, h, 1), p = g.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) { const up = p.getY(i) > 0; p.setX(i, p.getX(i) * (up ? w2 : w)); p.setZ(i, p.getZ(i) * (up ? d2 : d)) }
    return this.add(g, color, x, y, z, o)
  }

  cyl(rt: number, rb: number, h: number, color: THREE.ColorRepresentation, x: number, y: number, z: number, o?: Opt, seg = 6): this {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg > 5 ? seg + 4 : seg), color, x, y, z, o, true)
  }

  ball(r: number, color: THREE.ColorRepresentation, x: number, y: number, z: number, o?: Opt, detail = 0): this {
    return this.add(new THREE.IcosahedronGeometry(r, r > 0.24 ? detail + 2 : detail + 1), color, x, y, z, o, true)
  }

  /** A blocky 9, drawn on the xy plane, `s` tall. */
  nine(s: number, color: THREE.ColorRepresentation, x: number, y: number, z: number, o: Opt = {}): this {
    const u = s / 4.6, keep = this.base
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0)), new THREE.Vector3(1, 1, 1))
    this.base = keep ? keep.clone().multiply(m) : m
    const g = { glow: o.glow ?? 0 }
    this.box(u * 3, u, 0.04, color, 0, u * 2, 0, g).box(u, u, 0.04, color, -u, u, 0, g).box(u * 3, u, 0.04, color, 0, 0, 0, g)
    this.box(u, u * 4, 0.04, color, u, -u * 0.5, 0.005, g).box(u * 2, u, 0.04, color, -u * 0.5, -u * 2, 0, g)
    this.base = keep
    return this
  }

  geometry(skinned = false): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3))
    g.setAttribute('glow', new THREE.Float32BufferAttribute(this.glo, 1))
    if (skinned) {
      const idx = new Uint16Array(this.bon.length * 4), w = new Float32Array(this.bon.length * 4)
      this.bon.forEach((b, i) => { idx[i * 4] = b; w[i * 4] = 1 })
      g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(idx, 4))
      g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(w, 4))
    }
    return g
  }
}

const NOISE = /* glsl */`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
`

const HUE = /* glsl */`
vec3 pigment(vec3 c, float body, vec3 wp, float grime){
  float L=dot(c,vec3(.3,.59,.11)), blue=smoothstep(.02,.16,c.b-max(c.r,c.g*.85));
  if(uStyle<.5){ // oil: broken colour, every patch leans a little warm or cool
    vec3 j=vec3(vn(wp.xz*3.1+wp.y*4.),vn(wp.xz*3.7+wp.y*5.+9.),vn(wp.xy*4.3+wp.z*2.+21.))-.5;
    return max(c*(.62+.76*grime)+j*(L*.42+.012),0.);
  }
  if(uStyle<1.5){ // ink: greys, except for the living. After dark the dead are what the brush left white.
    float g=mix(mix(.34,.95,sqrt(L)),mix(.16,.95,sqrt(L)*1.15),body);
    g=mix(g,mix(.42,.95,sqrt(L)),body*uNight);
    return mix(vec3(g)*(.88+.24*grime),c*vec3(.8,1.05,1.35),blue);
  }
  // gold: flat mineral colours, ground from stone
  vec3 m=mix(vec3(L),c,1.18)*(.88+.24*grime);
  return mix(m,vec3(.012,.105,.52)*(.6+L*2.2),blue*.85);
}
`

/** Vertex-coloured, painted by the current art, with a glow channel, a flash for when it gets hit, and a fade for the dead. `body` marks the living and the dead apart from the scenery. */
export function skinMaterial(flash = { value: 0 }, dead = { value: 0 }, body = 0): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true })
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, ART, { uFlash: flash, uDead: dead, uBody: { value: body } })
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float glow; varying float vGlow; varying vec3 vL; varying vec3 vWp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = glow; vL = position;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWp = uBodyV>.5 ? position : (modelMatrix*vec4(transformed,1.)).xyz;')
      .replace('#include <common>', `#include <common>\n#define uBodyV ${body.toFixed(1)}`)
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uFlash, uDead, uBody, uStyle, uNight; varying float vGlow; varying vec3 vL, vWp;' + NOISE + HUE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float grime = fbm(vL.xy*3.3+vL.z*2.7);
        diffuseColor.rgb = mix(pigment(diffuseColor.rgb, uBody, vWp, grime), diffuseColor.rgb, clamp(vGlow,0.,1.));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)))*(uStyle<.5?vec3(.62,.5,.46):vec3(.8)), uDead*.7);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb*vGlow*(1.-uDead) + vec3(1.,.82,.62)*uFlash;`)
      .replace('#include <opaque_fragment>', `
        float rim = pow(1.-clamp(abs(normal.z),0.,1.),2.2)*clamp(normal.y*.7+.5,0.,1.);
        if(uStyle<.5) outgoingLight += rim*uBody*(1.-uDead)*mix(vec3(1.,.62,.3),vec3(.35,.62,.78),uNight)*.42;
        // Whoever steps in front of the torch keeps their colours.
        float hotL = max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)); outgoingLight /= 1.+max(0.,hotL-.7)*uBody*(1.-clamp(vGlow,0.,1.))*.95;
        gl_FragColor = vec4(outgoingLight, .5+.4*uBody); // alpha says what this is: 0 ground, .5 thing, .9 someone, 1 fire`)
  }
  m.customProgramCacheKey = () => 'skin' + body
  return m
}

const SOIL = /* glsl */`
float crack(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g),h21(i+g+31.7)); float d=length(g+o-f); if(d<a){b=a;a=d;}else if(d<b)b=d; }
  return b-a; }
float road(vec2 p, out float rz){ rz=p.y-floor(p.y/80.+.5)*80.; return 1.-smoothstep(4.2,4.9,abs(rz)+(fbm(p*1.1+5.)-.5)*1.7); }
float lanes(vec2 p, float rz){ float worn=smoothstep(.36,.56,fbm(p*1.7+3.));
  float mid=(1.-smoothstep(.08,.13,abs(rz)))*smoothstep(0.,.03,fract(p.x/5.))*(1.-smoothstep(.55,.58,fract(p.x/5.)));
  return max(mid,1.-smoothstep(.05,.09,abs(abs(rz)-3.95)))*worn; }
vec3 oilSoil(vec2 p){
  float n=fbm(p*.13), s=fbm(vec2(p.x*.55+p.y*.3,p.y*1.9-p.x*.3)), k=fbm(vec2(p.x*2.1-p.y*.8,p.y*5.2)+30.);
  vec3 c=mix(vec3(.30,.165,.095),vec3(.58,.40,.20),smoothstep(.28,.72,n));
  c=mix(c,vec3(.50,.25,.15),smoothstep(.52,.74,s)*.5);
  c=mix(c,vec3(.19,.20,.25),smoothstep(.46,.72,fbm(p*.27+40.))*.72);
  c=mix(c,vec3(.80,.63,.36),smoothstep(.60,.78,k)*.5);
  c=mix(c,vec3(.17,.22,.11),smoothstep(.5,.7,fbm(p*.4+80.))*.62);
  c*=.72+.6*s;
  float rz, r=road(p,rz);
  vec3 a=mix(vec3(.085,.075,.105),vec3(.19,.155,.165),smoothstep(.3,.75,fbm(vec2(p.x*.4,p.y*1.6)+9.)));
  a=mix(a,vec3(.26,.17,.12),smoothstep(.58,.74,k)*.5);
  a*=1.-.4*(1.-smoothstep(.0,.07,crack(p*.36+fbm(p)*.8)));
  a=mix(a,mix(vec3(.72,.50,.12),vec3(.66,.60,.50),step(2.,abs(rz))),lanes(p,rz)*.85);
  return mix(c,a,r*(1.-smoothstep(.52,.7,fbm(p*vec2(.2,.5)+11.))*.85));
}
vec3 inkSoil(vec2 p){
  // Mostly paper. A few pale pools, and the road as one pull of a wide, half-dry brush.
  float g=.98-.13*smoothstep(.5,.64,fbm(p*.13+3.))-.10*smoothstep(.56,.62,fbm(p*.3+50.));
  float rz, r=road(p,rz), hair=fbm(vec2(p.x*.05,p.y*2.6)+8.), lift=smoothstep(.5,.66,fbm(vec2(p.x*.12,p.y*1.5)+11.));
  float a=mix(.62,.44,smoothstep(.35,.6,hair)); a=mix(a,.93,lift*.75); a=mix(a,.97,lanes(p,rz));
  return vec3(mix(g,a,r));
}
vec3 goldSoil(vec2 p){
  // Leaf laid by hand, then dunes raised on it in fine ridges, the way a screen painter draws wind.
  vec2 w=vec2(fbm(p*.09+2.),fbm(p*.09+19.));
  float f=fbm(p*.10+w*1.6)*15., d=max(fwidth(f),1e-4), ridge=abs(fract(f)-.5), band=floor(f);
  float line=1.-smoothstep(.0,.05+d,ridge), side=smoothstep(0.,.5,fract(f+.5));
  float here=smoothstep(.44,.58,fbm(p*.055+70.));
  float glint=sin(dot(vWv,vec2(.22,.16))+h21(vec2(band,3.))*6.)*.5+.5, leaf=fbm(p*.7+30.);
  vec3 c=mix(vec3(.50,.27,.055),vec3(.96,.62,.17),glint*.4+leaf*.62);
  c*=1.+here*(side-.5)*.34;
  c=mix(c,vec3(1.35,1.02,.45),line*here*.8);
  float worn=smoothstep(.6,.74,fbm(p*.8+20.)); c=mix(c,vec3(.36,.10,.045),worn*.55); // red clay under the leaf
  c*=.92+.16*fbm(p*4.);
  vec3 s=mix(vec3(.055,.085,.15),vec3(.22,.29,.41),glint*.35+leaf*.6); s*=1.+here*(side-.5)*.3; s=mix(s,vec3(.62,.72,.84),line*here*.55); s=mix(s,vec3(.03,.032,.055),worn*.6);
  c=mix(c,s,uNight*.9);
  float rz, r=road(p,rz);
  vec3 a=mix(vec3(.014,.018,.034),vec3(.045,.05,.08),fbm(p*.6)); // lacquer, dusted with gold
  float dust=smoothstep(.66,.8,vn(p*15.))*smoothstep(.4,.66,fbm(p*.4+60.)); a=mix(a,mix(vec3(.95,.66,.22),vec3(.4,.46,.55),uNight),dust*.75);
  a=mix(a,mix(vec3(.95,.70,.28),vec3(.62,.68,.74),uNight),lanes(p,rz)*.95);
  return mix(c,a,smoothstep(.35,.65,r));
}
`

/** The ground of the current art, painted from world coordinates so it never repeats or ends. */
export function groundMaterial(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff })
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, ART)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vW, vWv;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix*vec4(position,1.)).xz; vWv = vW-cameraPosition.xz;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uStyle, uNight; varying vec2 vW, vWv;' + NOISE + SOIL)
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = uStyle<.5 ? oilSoil(vW) : uStyle<1.5 ? inkSoil(vW) : goldSoil(vW);')
      .replace('#include <opaque_fragment>', 'gl_FragColor = vec4(outgoingLight, 0.);')
  }
  m.customProgramCacheKey = () => 'ground-art'
  return m
}
