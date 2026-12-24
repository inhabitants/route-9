// Everything on screen is built here from boxes, cones and lumps: no model or texture is downloaded.
import * as THREE from 'three'
import { rng } from './map'

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1)

export interface Opt { rx?: number; ry?: number; rz?: number; glow?: number; bone?: number; jit?: number; sx?: number; sy?: number; sz?: number }

/** Collects flat-shaded parts into one geometry: one draw call per character, one per map chunk. */
export class Build {
  private pos: number[] = []
  private nor: number[] = []
  private col: number[] = []
  private glo: number[] = []
  private bon: number[] = []
  base: THREE.Matrix4 | null = null
  private r: () => number
  constructor(seed = 1) { this.r = rng(seed) }

  rnd(a = 0, b = 1): number { return a + this.r() * (b - a) }

  add(src: THREE.BufferGeometry, color: THREE.ColorRepresentation, x: number, y: number, z: number, o: Opt = {}): this {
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
    let shade = 1
    for (let i = 0; i < p.count; i++) {
      if (i % 6 === 0) shade = this.rnd(0.86, 1.1)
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
    return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, o)
  }

  /** A box whose top has another size than its base. */
  wedge(w: number, d: number, w2: number, d2: number, h: number, color: THREE.ColorRepresentation, x: number, y: number, z: number, o?: Opt): this {
    const g = new THREE.BoxGeometry(1, h, 1), p = g.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) { const up = p.getY(i) > 0; p.setX(i, p.getX(i) * (up ? w2 : w)); p.setZ(i, p.getZ(i) * (up ? d2 : d)) }
    return this.add(g, color, x, y, z, o)
  }

  cyl(rt: number, rb: number, h: number, color: THREE.ColorRepresentation, x: number, y: number, z: number, o?: Opt, seg = 6): this {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), color, x, y, z, o)
  }

  ball(r: number, color: THREE.ColorRepresentation, x: number, y: number, z: number, o?: Opt, detail = 0): this {
    return this.add(new THREE.IcosahedronGeometry(r, detail), color, x, y, z, o)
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

/** Vertex-coloured, with grime worn into it, a glow channel, a flash for when it gets hit, and a fade for the dead: eyes out, colours down. */
export function skinMaterial(flash = { value: 0 }, dead = { value: 0 }): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true })
  m.onBeforeCompile = sh => {
    sh.uniforms['uFlash'] = flash
    sh.uniforms['uDead'] = dead
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float glow; varying float vGlow; varying vec3 vL;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = glow; vL = position;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uFlash, uDead; varying float vGlow; varying vec3 vL;' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float grime = fbm(vL.xy*5.3+vL.z*4.1), speck = h21(floor((vL.xz+vL.y)*26.));
        diffuseColor.rgb *= mix(.62+.7*grime, 1., clamp(vGlow,0.,1.)) * (.93+.14*speck);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11)))*vec3(.62,.5,.46), uDead*.72);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb*vGlow*(1.-uDead) + vec3(1.,.82,.62)*uFlash;')
  }
  m.customProgramCacheKey = () => 'skin9'
  return m
}

/** Dirt, cracked hardpan, and the road, painted from world coordinates so it never repeats or ends. */
export function groundMaterial(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff })
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix*vec4(position,1.)).xz;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vW;' + NOISE + /* glsl */`
      float crack(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g),h21(i+g+31.7)); float d=length(g+o-f); if(d<a){b=a;a=d;}else if(d<b)b=d; }
        return b-a; }
      vec3 ground(vec2 p){
        float n=fbm(p*.16), m=fbm(p*.85+7.), g=h21(floor(p*24.));
        vec3 c=mix(vec3(.215,.118,.062),vec3(.40,.255,.135),smoothstep(.25,.75,n));
        c=mix(c,vec3(.17,.125,.085),smoothstep(.55,.75,fbm(p*.3+40.))*.7);
        c*=.72+.55*m; c*=.92+.16*g;
        float hard=smoothstep(.46,.6,fbm(p*.12+3.));
        c*=1.-.5*hard*(1.-smoothstep(.02,.09,crack(p*.62+m*.5)));
        float peb=step(.985,h21(floor(p*7.))); c=mix(c,vec3(.33,.27,.21),peb*.6);
        float rz=p.y-floor(p.y/80.+.5)*80.;
        float rim=abs(rz)+(fbm(p*1.1+5.)-.5)*1.5;
        float road=1.-smoothstep(4.35,4.75,rim);
        vec3 a=vec3(.074,.07,.074)*(.62+.8*m)*(.88+.24*g);
        a*=1.-.55*(1.-smoothstep(.015,.06,crack(p*.42+fbm(p)*.6)));
        a=mix(a,vec3(.035,.033,.036),smoothstep(.6,.64,fbm(p*.33+70.))*.8);
        float worn=smoothstep(.34,.56,fbm(p*2.1+3.));
        a=mix(a,vec3(.52,.33,.045),step(abs(rz),.11)*step(fract(p.x/5.),.56)*worn);
        a=mix(a,vec3(.40,.37,.32),step(abs(abs(rz)-3.95),.075)*worn);
        float drift=smoothstep(.5,.68,fbm(p*vec2(.22,.5)+11.));
        return mix(c,a,road*(1.-drift*.82));
      }`)
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = ground(vW);')
  }
  m.customProgramCacheKey = () => 'ground9'
  return m
}
