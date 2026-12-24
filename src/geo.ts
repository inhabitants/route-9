// Everything on screen is built here from lumps, limbs and slabs: no model or texture is downloaded.
import * as THREE from 'three'
import { TONE } from './tones'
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
// There is no black on this palette: the darkest pigment is a plum, a red earth or a bottle green.
vec3 pigment(vec3 c, float body, vec3 p, float grime){
  float L=dot(c,vec3(.3,.59,.11));
  vec3 low=uTone<.5?vec3(.150,.105,.235):uTone<1.5?vec3(.215,.095,.125):vec3(.075,.135,.170);
  vec3 air=uTone<.5?vec3(.80,.62,.60):uTone<1.5?vec3(.86,.52,.30):vec3(.62,.60,.42);
  c=mix(vec3(L),c,1.25);
  c+=low*smoothstep(.22,.0,L)*mix(1.,.5,body);
  c=mix(c,air*(.35+L*1.6),(1.-body)*.38); // things sit back in the colour of the day, people do not
  vec3 j=vec3(vn(p.xz*3.1+p.y*4.),vn(p.xz*3.7+p.y*5.+9.),vn(p.xy*4.3+p.z*2.+21.))-.5; // broken colour
  return max(c*(.80+.42*grime)+j*(L*.36+.02),0.);
}
`

/** Vertex-coloured, repainted in the tone of the day, with a glow channel, a flash for when it gets hit, and a fade for the dead. `body` marks the living and the dead apart from the scenery. */
export function skinMaterial(flash = { value: 0 }, dead = { value: 0 }, body = 0): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true })
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, TONE, { uFlash: flash, uDead: dead, uBody: { value: body } })
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float glow; varying float vGlow; varying vec3 vL;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = glow; vL = position;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uFlash, uDead, uBody, uTone, uLate; varying float vGlow; varying vec3 vL;' + NOISE + HUE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float grime = fbm(vL.xy*3.3+vL.z*2.7);
        diffuseColor.rgb = mix(pigment(diffuseColor.rgb, uBody, vL, grime), diffuseColor.rgb, clamp(vGlow,0.,1.));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*.55+vec3(.20,.15,.22), uDead*.7); // the fallen pale into the ground`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb*vGlow*(1.-uDead) + vec3(1.,.82,.62)*uFlash;`)
      .replace('#include <opaque_fragment>', `
        float rim = pow(1.-clamp(abs(normal.z),0.,1.),2.2)*clamp(normal.y*.7+.5,0.,1.);
        outgoingLight += rim*uBody*(1.-uDead)*mix(vec3(1.,.92,.78),vec3(1.,.66,.44),uLate)*.5; // sun behind the shoulders
        // Whoever stands next to a muzzle flash keeps their colours.
        float hotL = max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)); outgoingLight /= 1.+max(0.,hotL-.7)*uBody*(1.-clamp(vGlow,0.,1.))*.95;
        gl_FragColor = vec4(outgoingLight, .5+.4*uBody); // alpha says what this is: 0 ground, .5 thing, .9 someone, 1 fire`)
  }
  m.customProgramCacheKey = () => 'skin' + body
  return m
}

const SOIL = /* glsl */`
float road(vec2 p, out float rz){ rz=p.y-floor(p.y/80.+.5)*80.; return 1.-smoothstep(4.2,4.9,abs(rz)+(fbm(p*1.1+5.)-.5)*1.7); }
float lanes(vec2 p, float rz){ float worn=smoothstep(.36,.56,fbm(p*1.7+3.));
  float mid=(1.-smoothstep(.08,.13,abs(rz)))*smoothstep(0.,.03,fract(p.x/5.))*(1.-smoothstep(.55,.58,fract(p.x/5.)));
  return max(mid,1.-smoothstep(.05,.09,abs(abs(rz)-3.95)))*worn; }
// Dabs of a loaded brush, ragged and of every size. x: how much paint, y: which colour.
vec2 dabs(vec2 p, float many, float r){ p+=(vec2(vn(p*3.1),vn(p*3.1+40.))-.5)*.55; vec2 i=floor(p),f=fract(p),o=vec2(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); float k=h21(i+g+9.1); if(k>many) continue;
    vec2 d=g+vec2(h21(i+g),h21(i+g+31.7))-f; float q=r*(.45+.75*h21(i+g+55.5));
    float m=1.-smoothstep(q*.75,q,length(d)); if(m>o.x) o=vec2(m,h21(i+g+77.7)); }
  return o; }
vec3 shore(vec2 p, float r, float rz){
  float n=fbm(p*.13), s=fbm(vec2(p.x*.55+p.y*.3,p.y*1.9-p.x*.3)), k=fbm(vec2(p.x*2.1-p.y*.8,p.y*5.2)+30.);
  vec3 c=mix(vec3(.80,.56,.35),vec3(.97,.81,.57),smoothstep(.28,.68,n));
  c=mix(c,vec3(.93,.55,.38),smoothstep(.52,.76,s)*.38);
  c=mix(c,vec3(.70,.60,.78),smoothstep(.56,.76,fbm(p*.11+40.))*.45);
  c=mix(c,vec3(1.,.93,.77),smoothstep(.54,.74,k)*.65);
  float reed=smoothstep(.52,.66,fbm(p*.17+80.))*smoothstep(.44,.60,fbm(vec2(p.x*3.2-p.y*1.1,p.y*1.3)+12.)); // beach grass, in strokes
  c=mix(c,mix(vec3(.22,.50,.44),vec3(.55,.66,.34),s),reed*.8);
  c*=.88+.26*s;
  vec3 a=mix(vec3(.42,.37,.50),vec3(.66,.58,.64),smoothstep(.3,.75,fbm(vec2(p.x*.4,p.y*1.6)+9.)));
  a=mix(a,vec3(.86,.68,.54),smoothstep(.56,.74,k)*.5);
  a=mix(a,mix(vec3(1.,.70,.22),vec3(1.,.95,.84),step(2.,abs(rz))),lanes(p,rz)*.9);
  return mix(c,a,r);
}
vec3 wheat(vec2 p, float r, float rz){
  float n=fbm(p*.13), s=fbm(vec2(p.x*.55+p.y*.3,p.y*1.9-p.x*.3)), k=fbm(vec2(p.x*1.7-p.y*.6,p.y*4.4)+30.);
  vec3 c=mix(vec3(.70,.36,.06),vec3(.95,.64,.14),smoothstep(.28,.70,n));
  c=mix(c,vec3(.86,.36,.22),smoothstep(.50,.72,s)*.5);
  c=mix(c,vec3(.42,.44,.13),smoothstep(.52,.70,fbm(p*.33+80.))*.6);
  c=mix(c,vec3(1.,.84,.38),smoothstep(.50,.72,k)*.75);
  c*=.82+.36*s;
  vec3 a=mix(vec3(.38,.27,.36),vec3(.62,.46,.48),smoothstep(.3,.75,fbm(vec2(p.x*.4,p.y*1.6)+9.)));
  a=mix(a,vec3(.88,.60,.28),smoothstep(.54,.72,k)*.55);
  a=mix(a,mix(vec3(1.,.72,.20),vec3(1.,.92,.76),step(2.,abs(rz))),lanes(p,rz)*.9);
  return mix(c,a,r);
}
vec3 meadow(vec2 p, float r, float rz){
  float n=fbm(p*.13), s=fbm(vec2(p.x*.55+p.y*.3,p.y*1.9-p.x*.3)), k=fbm(vec2(p.x*1.9-p.y*.7,p.y*4.6)+30.);
  vec3 c=mix(vec3(.17,.36,.10),vec3(.46,.60,.15),smoothstep(.28,.70,n));
  c=mix(c,vec3(.12,.38,.27),smoothstep(.50,.72,fbm(p*.27+40.))*.6);
  c=mix(c,vec3(.74,.72,.26),smoothstep(.52,.74,k)*.6);
  c*=.82+.36*s;
  // Flowers come in drifts of one or two colours, with clean grass between them.
  float bed=smoothstep(.50,.62,fbm(p*.21+61.)), kin=fbm(p*.09+5.); vec2 f=dabs(p*2.1,.05+.9*bed,.52);
  vec3 bloom=f.y<.45?vec3(1.,.95,.84):kin<.47?vec3(1.,.72,.12):vec3(1.,.40,.50);
  vec3 a=mix(vec3(.42,.40,.48),vec3(.66,.62,.62),smoothstep(.3,.75,fbm(vec2(p.x*.4,p.y*1.6)+9.)));
  a=mix(a,vec3(.40,.54,.24),smoothstep(.54,.68,fbm(p*.6+15.))*.7); // grass takes the road back
  a=mix(a,vec3(1.,.95,.84),lanes(p,rz)*.9);
  return mix(mix(c,bloom,f.x*.95),a,r);
}
vec3 soil(vec2 p){ float rz, r=road(p,rz); return uTone<.5?shore(p,r,rz):uTone<1.5?wheat(p,r,rz):meadow(p,r,rz); }
`

/** The ground, painted from world coordinates so it never repeats or ends. */
export function groundMaterial(): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff })
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, TONE)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix*vec4(position,1.)).xz;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uTone; varying vec2 vW;' + NOISE + SOIL)
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = soil(vW);')
      .replace('#include <opaque_fragment>', 'gl_FragColor = vec4(outgoingLight, 0.);')
  }
  m.customProgramCacheKey = () => 'ground'
  return m
}
