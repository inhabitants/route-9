// Where the portraits are taken, by hand and only on the machine of whoever changes a body: npm run faces, then open the address with ?faces.
// It writes them to src/pack/faces. The game never loads this file.
import * as THREE from 'three'
import { Body } from './bodies'
import { CAST } from './cast'
import { Glass } from './glass'
import { AIR } from './look'
import { enrich, load, model } from './models'
import { Ranks } from './ranks'
import { type Cls, LEADS } from './sim'
import { skyAt, Stage } from './stage'

/** Head and shoulders in the light of the first minute. */
function shoot(r: THREE.WebGLRenderer, cls: Cls): HTMLCanvasElement {
  const W = 520, H = 440, top = model(CAST[cls].body).hi[1], glass = new Glass()
  glass.resize(W, H)
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, W / H, 0.5, 60), body = new Body('person', cls, 0), sun = new THREE.DirectionalLight(), hemi = new THREE.HemisphereLight()
  for (let i = 0; i < 30; i++) body.pose(0, { speed: 0, aim: 0.55 })
  body.root.rotation.y = -0.5
  skyAt(30, sun, hemi, 'meadow')
  const from = new THREE.Vector3(2.4, 2.6, 1.4), fill = new THREE.DirectionalLight(0xffe9cf, 1.5)
  sun.position.copy(from)
  fill.position.set(-2, 1.4, 4)
  // Late sky behind them, brightest where the sun is.
  const back = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 vUv; void main(){ vec2 p=(vUv-.5)*vec2(3.2,1.8)*1.6; vec3 c=mix(vec3(1.,.60,.34),vec3(.42,.62,.86),smoothstep(-.9,.9,p.y-p.x*.25)); c+=vec3(1.,.72,.38)*.75*exp(-3.*distance(p,vec2(.75,.35))); gl_FragColor=vec4(c*.82,1.); }' }))
  back.position.set(0, top - 0.3, -8)
  scene.add(back, body.root, sun, hemi, fill)
  const ranks = new Ranks(scene)
  cam.position.set(0, top + 0.1, 3.15)
  cam.lookAt(0, top - 0.34, 0)
  cam.updateMatrixWorld()
  AIR.uSunView.value.copy(from).normalize().transformDirection(cam.matrixWorldInverse)
  AIR.uFar.value = 99
  const out = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false }), px = new Uint8Array(W * H * 4)
  r.setRenderTarget(glass.scenery)
  r.clear()
  r.render(scene, cam)
  glass.finish(r, out)
  r.readRenderTargetPixels(out, 0, 0, W, H, px)
  r.setRenderTarget(null)
  const can = document.createElement('canvas')
  can.width = W; can.height = H
  const g = can.getContext('2d')!, im = g.createImageData(W, H)
  for (let y = 0; y < H; y++) im.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4)
  g.putImageData(im, 0, 0)
  out.dispose()
  glass.dispose()
  body.dispose()
  ranks.dispose()
  back.geometry.dispose()
  back.material.dispose()
  return can
}
const print = (c: HTMLCanvasElement, fine: number) => new Promise<Blob>(ok => c.toBlob(b => ok(b!), 'image/webp', fine))

export async function darkroom(): Promise<void> {
  await Promise.all([load('core'), load('meadow')])
  const { renderer } = new Stage(document.createElement('canvas'), 'meadow')
  await enrich('core', d => d.put(t => renderer.initTexture(t)))
  document.body.replaceChildren()
  for (const c of LEADS) {
    const big = shoot(renderer, c), { width: W, height: H } = big, tiny = document.createElement('canvas')
    tiny.width = tiny.height = 132
    const g = tiny.getContext('2d')!
    g.imageSmoothingQuality = 'high'
    g.drawImage(big, (W - H * 0.8) / 2, H * 0.17, H * 0.8, H * 0.8, 0, 0, 132, 132)
    await fetch(`/darkroom/${c}.webp`, { method: 'POST', body: await print(big, 0.9) })
    await fetch(`/darkroom/${c}-small.webp`, { method: 'POST', body: await print(tiny, 0.86) })
    document.body.append(big, tiny)
  }
  document.title = 'Done'
}
