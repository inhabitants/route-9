import '@fontsource/barlow-condensed/latin-500.css'
import '@fontsource/barlow-condensed/latin-600.css'
import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/barlow-condensed/latin-800.css'
import './style.css'
import * as THREE from 'three'
import * as board from './board'
import { Body } from './bodies'
import { Cards } from './cards'
import { CAST } from './cast'
import { Fx } from './fx'
import { paintMaterial } from './look'
import { loadModels } from './models'
import { Hands } from './input'
import { busModel, campModel, cellGeometry, medMesh, shadeMaterial } from './props'
import { angle, pilot, RULES, Sim, type Cls, type Ev, type Input, ZED, type Zed } from './sim'
import { Sound } from './sound'
import { Stage, VIEW } from './stage'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const COUNT = ['Nobody', 'You', 'Two', 'Three', 'Four', 'All five']
const STEP = 1 / 60

if (new URLSearchParams(location.search).has('board')) board.showBoard($('board'))
else void loadModels().then(play)

function play(): void {
  const stage = new Stage($<HTMLCanvasElement>('view'))
  const fx = new Fx(stage.scene, stage.flashes)
  const sound = new Sound()
  const props = paintMaterial()

  // ---------- things that are always there ----------
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.62, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4fb2ff, transparent: true, opacity: 0.85, depthWrite: false }))
  // A dimmer disc under each of the others: in a crowd you can still count who is yours.
  const discs = new THREE.InstancedMesh(new THREE.RingGeometry(0.4, 0.45, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4fb2ff, transparent: true, opacity: 0.5, depthWrite: false }), RULES.teamMax)
  discs.frustumCulled = false
  const bus = busModel(), busMesh = bus.root
  const doors = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x3aa6ff, transparent: true, opacity: 0.3, depthWrite: false })); m.userData['s'] = s; return m })
  const campMesh = campModel()
  const cells = new THREE.InstancedMesh(cellGeometry(), props, 160), meds = medMesh(16)
  cells.frustumCulled = false
  // Everybody presses on the ground a little.
  const feet = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), shadeMaterial(0.42), 90)
  feet.frustumCulled = false
  feet.renderOrder = 1
  ring.renderOrder = discs.renderOrder = 2
  const flareLight = new THREE.PointLight(0x3aa6ff, 0, 8, 1.2), busLight = new THREE.PointLight(0xfff0d0, 0, 12, 1.2)
  stage.scene.add(ring, discs, busMesh, ...doors, campMesh, cells, meds, feet, flareLight, busLight)

  // ---------- the run ----------
  let sim = new Sim(9), demo = true, plate = '', endAt = 0, clock = 0, acc = 0, stop = 0, slow = 0, groanAt = 0, liveAt = 0, busted = false
  const people = new Map<number, Body>(), zeds = new Map<number, Body>(), klass = new Map<number, Cls>(), rise = new Map<number, number>(), kick = new Map<number, number>(), swing = new Map<number, number>()
  let corpses: { body: Body; t: number; side: number; vx: number; vz: number }[] = []
  const told = new Set<string>()

  function start(asDemo: boolean): void {
    for (const b of [...people.values(), ...zeds.values(), ...corpses.map(c => c.body)]) b.dispose()
    people.clear(); zeds.clear(); klass.clear(); rise.clear(); kick.clear(); swing.clear(); told.clear()
    corpses = []
    fx.clear()
    demo = asDemo
    const camp = asDemo ? null : board.camp()
    sim = new Sim(Math.floor(Math.random() * 1e9), camp?.n ?? 0)
    plate = board.newPlate()
    endAt = 0; acc = 0; stop = 0; slow = 0; busted = false
    stage.flat = 0; stage.hurt = 0; stage.shake = 0
    stage.eye.set(sim.leader.x, 0.9, sim.leader.z)
    $('intro').hidden = !asDemo
    $('end').hidden = true
    cards.hide()
    $('hud').hidden = asDemo
    $('note').className = ''
    campMark.hidden = true
    if (camp && !asDemo) campMark.textContent = `${camp.plate} fell here`
    if (asDemo) $('top3').innerHTML = board.top().slice(0, 3).map(r => `<li>${board.plateHtml(r)}</li>`).join('')
    else note('They shoot on their own', 2.2)
    slots()
  }

  const hands = new Hands(stage.canvas, $('stick'), () => {
    sound.wake()
    if (demo || (endAt && clock - endAt > 1.3)) start(false)
  })
  addEventListener('keydown', e => { if (e.code === 'KeyM') sound.toggle() })
  addEventListener('resize', () => stage.resize())

  // ---------- three cards ----------
  let padHeld = true
  const cards = new Cards($('cards'), stage.renderer, i => {
    const p = sim.pick(i)
    if (p) note(p.name, 1.2)
  })
  function choosing(): void {
    cards.step()
    // On a gamepad: a push sideways moves the mark, the main button takes it.
    const push = hands.pad && Math.abs(hands.x) > 0.5
    if ((push || hands.button) && !padHeld) { if (hands.button) cards.take(cards.choice); else cards.mark(cards.choice + Math.sign(hands.x)) }
    padHeld = push || hands.button
  }

  // ---------- words ----------
  let noteT = 0
  function note(text: string, t = 1.7, bad = false): void {
    if (demo) return
    const n = $('note')
    n.textContent = text
    n.className = bad ? 'on bad' : 'on'
    noteT = t
  }
  /** Someone talking: who in small, what they say in big. */
  function say(who: string, text: string, t = 2, bad = false): void {
    note(text, t, bad)
    if (demo) return
    const s = document.createElement('small')
    s.textContent = who
    $('note').prepend(s)
  }
  const once = (key: string, text: string, t = 2.2) => { if (!told.has(key)) { told.add(key); note(text, t) } }

  const squad = $('squad')
  const slot = Array.from({ length: RULES.teamMax }, () => { const d = document.createElement('div'); d.innerHTML = '<span></span>' + '<i></i>'.repeat(5); squad.append(d); return d })
  function slots(): void {
    slot.forEach((d, i) => {
      const p = sim.team[i]
      d.style.setProperty('--n', `${sim.life}`)
      d.className = p ? `slot${i ? '' : ' lead'}${p.safe > 0.85 && p.hp < sim.life ? ' hit' : ''}` : 'slot none'
      d.querySelector('span')!.textContent = p ? CAST[p.cls].name : '\u00a0'
      d.querySelectorAll('i').forEach((q, h) => { q.className = p && h < p.hp ? '' : 'off'; q.hidden = h >= sim.life })
    })
  }

  // ---------- signs at the edge of the screen ----------
  const mark = (html: string, cls = '') => { const d = document.createElement('div'); d.className = 'mark ' + cls; d.innerHTML = html; d.hidden = true; $('marks').append(d); return d }
  const ARROW = '<svg viewBox="0 0 30 30"><path d="M29 15 2 25l6-10L2 5Z" fill="#4fb2ff" stroke="#f2f5f7" stroke-width="2"/></svg><span></span>'
  const lostMark = mark(ARROW), busMark = mark(ARROW), campMark = mark('', 'camp')
  function point(d: HTMLElement, x: number, z: number, text: string): void {
    const s = stage.toScreen(x, 1, z), W = innerWidth, H = innerHeight, m = 54, bottom = H - 120
    const off = s.x < m || s.x > W - m || s.y < 80 || s.y > bottom
    d.hidden = !off || demo || !!endAt
    if (!off) return
    const cx = W / 2, cy = H / 2, dx = s.x - cx, dy = s.y - cy
    const k = Math.min((W / 2 - m) / Math.max(1, Math.abs(dx)), (dy < 0 ? cy - 80 : bottom - cy) / Math.max(1, Math.abs(dy)))
    const px = cx + dx * k, py = cy + dy * k
    d.querySelector('svg')!.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`
    d.querySelector('span')!.textContent = text
    d.style.flexDirection = px > cx ? 'row-reverse' : 'row'
    d.style.transform = `translate(${px}px,${py}px) translate(${px > cx ? '-100%' : '0'},-50%)`
  }

  // ---------- what happened this step ----------
  const mouth = new THREE.Vector3()
  let hand = false
  /** The bullet leaves the gun you can see, and with two guns they take turns. */
  function shooter(e: Extract<Ev, { type: 'shot' }>): void {
    const b = people.get(e.id)
    hand = !hand
    if (b) b.muzzle(mouth, hand); else mouth.set(e.x, 1.3, e.z)
  }
  const pan = (x: number, z: number) => Math.max(-0.8, Math.min(0.8, ((x - stage.eye.x) * stage.right.x + (z - stage.eye.z) * stage.right.z) / 11))
  function react(e: Ev): void {
    const quiet = demo
    switch (e.type) {
      case 'spawn': {
        const z = sim.zeds.find(q => q.id === e.id)
        const cls = klass.get(z?.from ?? 0) ?? (['smg', 'rifle', 'shotgun'] as const)[e.id % 3]!
        const b = new Body(e.kind, cls, e.id)
        if (z) b.root.position.set(z.x, 0, z.z)
        zeds.set(e.id, b)
        stage.scene.add(b.root)
        if (e.kind === 'turned') rise.set(e.id, 1)
        if (!quiet && (e.kind === 'stilt' || e.kind === 'heap') && z) { sound.groan(e.kind, pan(z.x, z.z), 1.3); if (e.kind === 'heap') stage.shake = Math.max(stage.shake, 0.5) }
        break
      }
      case 'shot':
        shooter(e)
        fx.shot(mouth, e.tx, e.tz, e.cls === 'shotgun' || e.cls === 'rifle' ? 1.35 : e.cls === 'smg' ? 0.75 : 1)
        kick.set(e.id, 1)
        if (!quiet) sound.shot(e.cls, pan(e.x, e.z))
        if (e.cls === 'shotgun') stage.shake = Math.max(stage.shake, 0.2)
        break
      case 'hit': {
        const b = zeds.get(e.id)
        if (b) b.flash.value = 0.55
        fx.blood(e.x, e.z, e.dx, e.dz, 2 + Math.floor(e.power))
        if (!quiet) sound.hit(pan(e.x, e.z))
        break
      }
      case 'kill': {
        const b = zeds.get(e.id), big = e.kind === 'heap' || e.kind === 'stilt'
        if (b) {
          zeds.delete(e.id)
          if (e.kind === 'bloat') b.dispose()
          else corpses.push({ body: b, t: 0, side: Math.random() < 0.5 ? -1 : 1, vx: e.dx * 2.6, vz: e.dz * 2.6 })
        }
        fx.blood(e.x, e.z, e.dx, e.dz, big ? 26 : 9)
        fx.stain(e.x + e.dx * 0.6, e.z + e.dz * 0.6, big ? 1.5 : 0.55)
        if (big) { stop = 0.09; stage.shake = Math.max(stage.shake, 0.8) } else stop = Math.max(stop, 0.022)
        if (!quiet) sound.kill(e.kind, pan(e.x, e.z))
        break
      }
      case 'boom': fx.boom(e.x, e.z); stage.shake = 1; stop = 0.06; if (!quiet) sound.boom(pan(e.x, e.z)); break
      case 'swing': swing.set(e.id, 0.0001); break
      case 'bite':
        fx.blood(e.x, e.z, Math.random() - 0.5, Math.random() - 0.5, 6)
        people.get(e.id)!.flash.value = 0.8
        if (e.leader) { stage.hurt = 1; stage.shake = Math.max(stage.shake, 0.7); stop = 0.07 }
        if (!quiet) sound.bite(e.leader)
        break
      case 'down':
        fx.stain(e.x, e.z, 0.9)
        slow = Math.max(slow, e.leader ? 0.9 : 0.35)
        if (!quiet) sound.down(!e.left)
        if (e.left) {
          const who = CAST[klass.get(e.id) ?? 'pistol'].name, now = CAST[sim.leader.cls]
          if (e.alone) note(`Too late for ${who}`, 1.8, true)
          else say(`${who} is down`, e.leader ? `You are ${now.name} now` : now.loses[0]!, 2.2, true)
        }
        break
      case 'turn': { const b = people.get(e.person); if (b) { b.dispose(); people.delete(e.person) } once('turn', 'The bitten get back up', 2); break }
      case 'lost': once('lost', 'Blue smoke: someone is alive', 2.4); break
      case 'rescue': { const p = sim.team.find(q => q.id === e.id); if (p) { fx.ring(p.x, p.z, 0x4fb2ff, 2.2); fx.spark(p.x, 1, p.z, 0x8fd0ff, 14) } say(`${CAST[e.cls].name}, ${CAST[e.cls].gun.toLowerCase()}`, CAST[e.cls].joins[e.id % CAST[e.cls].joins.length]!, 2.4); if (!quiet) sound.rescue(e.n); break }
      case 'item': { const L = sim.leader; fx.spark(L.x, 0.8, L.z, e.kind === 'med' ? 0xffffff : 0x4fc3ff, e.kind === 'med' ? 12 : 3); if (!quiet) { if (e.kind === 'med') sound.heal(); else sound.item() } if (e.kind === 'med') note('Everyone patched up', 1.2); break }
      case 'level': { const L = sim.leader; fx.ring(L.x, L.z, 0x9fdcff, 3.2); if (quiet) sim.pick(e.level % 3); else { sound.level(); hands.drop(); padHeld = true; cards.show(sim.offer!, sim.taken) } break }
      case 'perk': for (const p of sim.team) { fx.ring(p.x, p.z, 0x9fdcff, 1.6); fx.spark(p.x, 1, p.z, 0x9fdcff, 6) } if (!quiet) sound.heal(); break
      case 'heal': { const p = sim.team.find(q => q.id === e.id); if (p) fx.spark(p.x, 1.4, p.z, 0xffffff, 6); if (!quiet) sound.heal(); break }
      case 'bus': if (!quiet) sound.horn(); note(e.state === 'coming' ? 'The bus is coming' : e.state === 'waiting' ? 'Get to the bus' : 'The bus is gone', 2.4, e.state === 'leaving'); break
      case 'end': finish(e.out); break
    }
  }

  function finish(out: boolean): void {
    endAt = clock
    if (demo) return
    const saved = out ? sim.team.length : 0
    const place = board.save({ plate, score: sim.score, saved, t: Math.floor(sim.t), at: Date.now() })
    board.setCamp(out ? null : { plate, n: Math.max(1, sim.rescued) })
    if (out) sound.rescue(5)
    const el = $('end')
    el.innerHTML = `<h2>${COUNT[saved]} made the bus</h2><div class="big">${sim.score.toLocaleString('en-US')}</div>${board.plateHtml({ plate }, place ? `Number ${place} on the board` : 'Not on the board')}
      <p class="sum"><span><b>${sim.kills}</b> put down</span><span><b>${sim.rescued}</b> found</span><span><b>${Math.floor(sim.t / 60)}:${String(Math.floor(sim.t % 60)).padStart(2, '0')}</b> on the road</span></p>
      ${out ? '' : '<p class="camp">Your camp stays on the road. The next player will find it, and whoever is left of you.</p>'}<p class="again">Move to play again</p>`
    setTimeout(() => { if (endAt && !demo) { el.hidden = false; $('hud').hidden = true } }, out ? 350 : 1100)
  }

  // ---------- one frame ----------
  function place(dt: number): void {
    const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), big = new THREE.Vector3(1.5, 1.5, 1.5), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0)
    for (const p of [...sim.team, ...sim.lost, ...sim.fallen]) {
      let b = people.get(p.id)
      if (!b) { b = new Body('person', p.cls, 0); people.set(p.id, b); klass.set(p.id, p.cls); stage.scene.add(b.root); b.root.rotation.y = p.face }
      b.root.position.set(p.x, 0, p.z)
      b.root.rotation.y += angle(p.face - b.root.rotation.y) * (1 - Math.exp(-dt * 20))
      const k = Math.max(0, (kick.get(p.id) ?? 0) - dt * 9)
      kick.set(p.id, k)
      b.flash.value = Math.max(0, b.flash.value - dt * 6)
      b.twin = p.cls === 'pistol' && !!sim.taken.both
      b.pose(dt, { speed: p.state === 'team' ? Math.hypot(p.vx, p.vz) : 0, aim: p.state === 'team' ? Math.min(1, p.aim * 5) : 0, kick: k, cower: p.state === 'lost' ? 1 : 0, fall: p.state === 'down' ? Math.min(1, p.t * 2.4) : 0 })
      if (p.state === 'team' && Math.hypot(p.vx, p.vz) > 2 && Math.random() < dt * 5) fx.dust(p.x, p.z)
    }
    const known = new Set([...sim.team, ...sim.lost, ...sim.fallen].map(p => p.id))
    for (const [id, b] of people) if (!known.has(id)) { b.dispose(); people.delete(id) }
    for (const z of sim.zeds) {
      const b = zeds.get(z.id)
      if (!b) continue
      b.root.position.set(z.x, 0, z.z)
      b.root.rotation.y = z.face
      b.flash.value = Math.max(0, b.flash.value - dt * 7)
      const up1 = Math.max(0, (rise.get(z.id) ?? 0) - dt * 1.3)
      rise.set(z.id, up1)
      b.pose(dt, { speed: Math.hypot(z.vx, z.vz), swing: strike(z, dt), fall: up1 })
    }
    for (const c of corpses) {
      c.t += dt
      const e = Math.exp(-c.t * 5)
      c.body.root.position.x += c.vx * dt * e
      c.body.root.position.z += c.vz * dt * e
      c.body.flash.value = Math.max(0, c.body.flash.value - dt * 7)
      c.body.dead.value = Math.min(1, c.t * 1.6)
      if (c.t < 0.8) c.body.pose(dt, { speed: 0, fall: Math.min(1, c.t * 2.2), side: c.side })
      if (c.t > 14) c.body.root.position.y = -(c.t - 14) * 0.35
    }
    while (corpses.length > 22 || (corpses[0] && corpses[0].t > 16)) corpses.shift()!.body.dispose()

    let nc = 0, nm = 0
    for (const it of sim.items) {
      const t = clock * 2.4 + it.id
      M4.compose(v.set(it.x, 0.42 + Math.sin(t) * 0.08, it.z), q.setFromAxisAngle(up, t), it.kind === 'cell' ? big : one)
      if (it.kind === 'cell') { if (nc < 160) cells.setMatrixAt(nc++, M4) } else if (nm < 16) meds.setMatrixAt(nm++, M4)
    }
    cells.count = nc; meds.count = nm
    cells.instanceMatrix.needsUpdate = meds.instanceMatrix.needsUpdate = true

    const L = sim.leader
    ring.visible = discs.visible = sim.team.length > 0 && !(endAt && sim.over === 'out')
    ring.position.set(L.x, 0.04, L.z)
    discs.count = Math.max(0, sim.team.length - 1)
    for (let i = 1; i < sim.team.length; i++) discs.setMatrixAt(i - 1, M4.makeTranslation(sim.team[i]!.x, 0.035, sim.team[i]!.z))
    discs.instanceMatrix.needsUpdate = true

    let nf = 0
    const foot = (x: number, z: number, r: number) => { if (nf < 90) feet.setMatrixAt(nf++, M4.compose(v.set(x, 0.025, z), q.identity(), new THREE.Vector3(r, 1, r))) }
    for (const p of [...sim.team, ...sim.lost]) foot(p.x, p.z, p.cls === 'shotgun' ? 0.75 : 0.55)
    for (const z of sim.zeds) foot(z.x, z.z, z.kind === 'heap' ? 2 : z.kind === 'bloat' ? 0.95 : z.kind === 'stilt' ? 0.8 : 0.55)
    feet.count = nf
    feet.instanceMatrix.needsUpdate = true
    stage.crowd(endAt && sim.over === 'out' ? [] : sim.team, sim.zeds.map(z => ({ x: z.x, z: z.z, r: z.kind === 'heap' ? 2.2 : 0.75 })))

    const lost = sim.lost[0]
    flareLight.intensity = lost ? 4.5 + Math.sin(clock * 23) * 1.2 : 0
    if (lost) { flareLight.position.set(lost.x + 0.4, 0.7, lost.z + 0.3); if (Math.random() < dt * 26) fx.flare(lost.x, lost.z); point(lostMark, lost.x, lost.z, `${Math.round(Math.hypot(lost.x - L.x, lost.z - L.z))} m`) } else lostMark.hidden = true

    const b = sim.bus
    busMesh.visible = !!b
    busLight.intensity = b ? 7 : 0
    doors.forEach(d => { d.visible = b?.state === 'waiting'; if (b) d.position.set(b.x, 0.03, b.z + (d.userData['s'] as number) * 2.2); (d.material as THREE.MeshBasicMaterial).opacity = 0.22 + Math.sin(clock * 6) * 0.12 })
    if (b) {
      bus.body.rotation.y = b.dir > 0 ? 0 : Math.PI
      busMesh.position.set(b.x, b.state === 'waiting' ? Math.sin(clock * 30) * 0.006 : Math.abs(Math.sin(clock * 11)) * 0.05, b.z)
      busLight.position.set(b.x - b.dir * -5.6, 1.4, b.z)
      if (b.state !== 'leaving') point(busMark, b.x, b.z, 'Bus')
      else busMark.hidden = true
    } else busMark.hidden = true

    campMesh.visible = !!sim.camp
    if (sim.camp) {
      campMesh.position.set(sim.camp.x, 0, sim.camp.z)
      const s = stage.toScreen(sim.camp.x, 3.4, sim.camp.z)
      campMark.hidden = !!endAt || s.x < 0 || s.x > innerWidth || s.y < 60
      campMark.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-100%)`
    } else campMark.hidden = true
  }

  function strike(z: Zed, dt: number): number {
    let k = swing.get(z.id) ?? 0
    if (k > 0) { k += dt / (z.wind > 0 ? ZED[z.kind].windup : 0.25); if (z.wind <= 0 && k > 1.6) k = 0; swing.set(z.id, k) }
    return k > 1 ? Math.max(0, 1.6 - k) / 0.6 : k
  }

  function hud(dt: number): void {
    if (demo) return
    $('score').textContent = sim.score.toLocaleString('en-US')
    ;($('power').firstElementChild as HTMLElement).style.width = `${sim.levelProgress * 100}%`
    const b = sim.bus, left = b?.state === 'waiting' ? RULES.busLeaves - sim.t : RULES.busStop - sim.t, el = $('bus')
    el.classList.toggle('now', b?.state === 'waiting')
    el.firstElementChild!.textContent = b?.state === 'waiting' ? 'Bus leaves in' : b?.state === 'leaving' ? 'Bus' : 'Team bus in'
    el.lastElementChild!.textContent = b?.state === 'leaving' ? 'gone' : `${Math.floor(Math.max(0, left) / 60)}:${String(Math.floor(Math.max(0, left) % 60)).padStart(2, '0')}`
    slots()
    noteT -= dt
    if (noteT <= 0) $('note').className = ''
    if (sim.t > 7 && sim.zeds.length > 1) once('stop', 'Stand still and they fire faster', 2.6)
  }

  function advance(dt: number): void {
    clock += dt
    stop = Math.max(0, stop - dt)
    slow = Math.max(0, slow - dt)
    const speed = stop > 0 ? 0.04 : slow > 0 ? 0.35 : 1
    acc += Math.min(dt, 0.1) * speed
    hands.read()
    if (sim.offer) { acc = 0; choosing(); return }
    while (acc >= STEP && !sim.offer) {
      acc -= STEP
      const g = stage.toGround(hands.x, hands.y)
      const input: Input = demo ? pilot(sim, 0.75, clock) : g
      sim.step(STEP, input)
      for (const e of sim.events) react(e)
      sim.events.length = 0
    }
    const L = sim.leader, lead = demo ? 0 : 0.28, k = 1 - Math.exp(-dt * 5)
    stage.eye.x += (L.x + L.vx * lead - stage.eye.x) * k
    stage.eye.z += (L.z + L.vz * lead - stage.eye.z) * k
    place(dt * (stop > 0 ? 0.1 : speed))
    fx.step(dt * (stop > 0 ? 0.25 : speed))
    if (endAt) {
      const want = sim.over === 'dead' ? 0.75 : 0
      stage.flat += (want - stage.flat) * (1 - Math.exp(-dt * 2))
      if (sim.over === 'out' && !busted) { busted = true; for (const p of sim.team) people.get(p.id)?.root.removeFromParent(); ring.visible = discs.visible = false }
      if (sim.over === 'out' && sim.bus && clock - endAt > 0.5) sim.bus.x += sim.bus.dir * Math.min(14, (clock - endAt) * 6) * dt
      if (clock - endAt > (demo ? 2.5 : 14)) start(true)
    }
    if (!demo) {
      sound.music(Math.min(1, sim.t / 100), !endAt)
      if (clock > groanAt && sim.zeds.length) { const z = sim.zeds[Math.floor(Math.random() * sim.zeds.length)]!; sound.groan(z.kind, pan(z.x, z.z), Math.max(0.25, 1 - Math.hypot(z.x - L.x, z.z - L.z) / 16)); groanAt = clock + 0.5 + Math.random() * 1.6 }
      if (clock > liveAt && !endAt) { liveAt = clock + 0.5; board.live(sim.score, sim.team.length, plate) }
    }
    hud(dt)
  }

  // ---------- keep it smooth on a weak machine ----------
  let last = 0, sum = 0, n = 0
  function pace(ms: number): void {
    if (ms > 250) return
    sum += ms; n++
    if (n < 90) return
    const avg = sum / n
    sum = n = 0
    if (avg > 24) stage.ease()
  }
  function frame(now: number): void {
    requestAnimationFrame(frame)
    const ms = last ? now - last : 16
    last = now
    pace(ms)
    const dt = Math.min(0.1, ms / 1000)
    advance(dt)
    stage.render(sim.t, dt)
  }

  // Everything that would stutter the first time it shows up shows up once, before anyone is looking.
  start(true)
  const warm = (['heap', 'bloat', 'person'] as const).map((k, i) => { const b = new Body(k, 'pistol', i); b.root.position.set(i * 3, 0, 3); stage.scene.add(b.root); return b })
  busMesh.visible = campMesh.visible = true
  stage.render(0, 0)
  for (const b of warm) b.root.visible = false // kept, so their shaders stay
  for (const c of Object.keys(CAST) as Cls[]) cards.face(c)
  requestAnimationFrame(frame)

  // For checking the game by hand: jump ahead, with or without the autopilot, and look at the frame.
  Object.assign(window, { r9: {
    stage, fx, sound, people, zeds, VIEW, get sim() { return sim }, start,
    cards,
    skip(seconds: number, drive = true) {
      const was = demo
      for (let i = 0; i < seconds * 60 && sim.over === 'no'; i++) {
        clock += STEP
        if (sim.offer) { sim.pick(i % 3); cards.hide() }
        sim.step(STEP, drive ? pilot(sim, 0.75, clock) : { x: 0, z: 0 })
        for (const e of sim.events) react(e)
        sim.events.length = 0
        stage.eye.set(sim.leader.x, 0.9, sim.leader.z)
        place(STEP); fx.step(STEP)
      }
      demo = was
      hud(STEP)
      stage.render(sim.t, STEP)
      return { t: sim.t, team: sim.team.length, zeds: sim.zeds.map(z => z.kind), over: sim.over, draws: stage.renderer.info.render.calls }
    },
  } })
}
