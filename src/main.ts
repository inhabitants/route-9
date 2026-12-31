import '@fontsource/barlow-condensed/latin-500.css'
import '@fontsource/barlow-condensed/latin-600.css'
import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/barlow-condensed/latin-800.css'
import './style.css'
import * as THREE from 'three'
import { Account } from './account'
import * as board from './board'
import { Body } from './bodies'
import * as book from './book'
import { Cards } from './cards'
import { CAST } from './cast'
import { Finale } from './finale'
import { Fx } from './fx'
import { paintMaterial } from './look'
import { fetchFaces, stamp, face as portrait } from './faces'
import { enrich, load, loaded, type ModelName, type Pack } from './models'
import { Hands } from './input'
import { HANDS, Menu } from './menu'
import { after, type Place, PLACES, STOP, STOPS } from './places'
import { depth } from './map'
import { busModel, campModel, cellGeometry, medMesh, shadeMaterial, supplyModel, THINGS } from './props'
import { HELD, Tuner, type Want } from './quality'
import { angle, isBoss, LEADS, pair, pilot, RULES, Sim, streak, trip, type Cls, type Ev, type Input, type Trip, ZED, type Zed } from './sim'
import { Sound } from './sound'
import { Stage, VIEW } from './stage'
import { Storm } from './storm'
import { gun, joins, loses, num, perk, placeLine, spot, t, type Word } from './words'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
// Only when there is something new to say: the same word written again makes the browser lay out the whole page again.
const write = (el: Element, text: string) => { if (el.textContent !== text) el.textContent = text }
const wear = (el: Element, cls: string) => { if (el.className !== cls) el.className = cls }
const hide = (el: HTMLElement, on: boolean) => { if (el.hidden !== on) el.hidden = on }
const COUNT = ['Nobody made the bus', 'You made the bus', 'Two made the bus', 'Three made the bus', 'Four made the bus', 'All five made the bus'] as const satisfies readonly Word[]
const STEP = 1 / 60
/** Seconds the end of a stop waits for someone before the attract screen comes back. */
const LINGER = 16
/** When the driver falls, the road waits: a second for whoever keeps driving, longer for whoever hands it over. */
const PASS = { keep: 1.1, wait: 8 }
/** Seat one and seat two: on the ground, and as the names of their styles. */
const BLUE = 0x4fb2ff, PINK = 0xff7ac6, SEAT = ['one', 'two'] as const
/** Seconds with two people driving before the board says so. */
const PAIR = 30

/** ?booth: one stop per person, for an event floor. ?today: nothing but the road of the day. ?stop=shore and ?lead=coil: always there, always them. */
const ASK = new URLSearchParams(location.search), BOOTH = ASK.has('booth'), TODAY = ASK.has('today'), EVENT = BOOTH || TODAY
if (ASK.has('board')) board.showBoard($('board'))
else if (import.meta.env.DEV && ASK.has('faces')) void import('./darkroom').then(d => d.darkroom())
else void open()

/** Whose turn it is, and where. The attract screen plays exactly the trip you are about to take. */
function whose(daily: boolean): { place: Place; lead: Cls } {
  if (daily) return board.daily()
  const n = board.turn(), place = ASK.get('stop') as Place, lead = ASK.get('lead') as Cls
  return { place: PLACES.includes(place) ? place : PLACES[n % PLACES.length]!, lead: LEADS.includes(lead) ? lead : LEADS[n % LEADS.length]! }
}
const nap = (ms: number) => new Promise<void>(go => setTimeout(go, ms))
/** The light side of a pack, however many times it takes: on an event floor the Wi-Fi comes and goes. */
async function sure(p: Pack): Promise<void> { for (let i = 1; ; i++) try { return await load(p) } catch { await nap(Math.min(8, i) * 1000) } }
/** The road opens with one place and everybody light. The rest comes while people play. */
async function open(): Promise<void> {
  const first = whose(TODAY).place
  await Promise.all([sure('core'), sure(first)])
  await play(first)
}

async function play(first: Place): Promise<void> {
  const stage = new Stage($<HTMLCanvasElement>('view'), first)
  const fx = new Fx(stage.scene, stage.flashes)
  const storm = new Storm(stage.scene, fx)
  const sound = new Sound()
  const props = paintMaterial()

  // ---------- things that are always there ----------
  const rings = [BLUE, PINK].map(color => new THREE.Mesh(new THREE.RingGeometry(0.55, 0.62, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false })))
  // A dimmer disc under each of the others, in the colour of whoever they follow: in a crowd you can still count who is yours.
  const discs = new THREE.InstancedMesh(new THREE.RingGeometry(0.4, 0.45, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false }), RULES.teamMax)
  discs.frustumCulled = false
  const tint = [new THREE.Color(BLUE), new THREE.Color(PINK)] as const
  for (let i = 0; i < RULES.teamMax; i++) discs.setColorAt(i, tint[0])
  const bus = busModel(), busMesh = bus.root
  const doors = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x3aa6ff, transparent: true, opacity: 0.3, depthWrite: false })); m.userData['s'] = s; return m })
  const campMesh = campModel(), crate = supplyModel()
  const cells = new THREE.InstancedMesh(cellGeometry(), props, 160), meds = medMesh(16)
  cells.frustumCulled = false
  // Everybody presses on the ground a little.
  const feet = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), shadeMaterial(0.42), 90)
  feet.frustumCulled = false
  feet.renderOrder = 1
  for (const m of [...rings, discs]) m.renderOrder = 2
  const flareLight = new THREE.PointLight(0x3aa6ff, 0, 8, 1.2), busLight = new THREE.PointLight(0xfff0d0, 0, 12, 1.2)
  stage.scene.add(...rings, discs, busMesh, ...doors, campMesh, crate, cells, meds, feet, flareLight, busLight)

  // ---------- the run ----------
  let sim = new Sim(9), demo = true, name = '', run: board.Run | null = null, endAt = 0, clock = 0, acc = 0, stop = 0, slow = 0, groanAt = 0, liveAt = 0
  const people = new Map<number, Body>(), zeds = new Map<number, Body>(), klass = new Map<number, Cls>(), rise = new Map<number, number>(), kick = new Map<number, number>(), swing = new Map<number, number>(), steps = new Map<number, { x: number; z: number; side: number }>(), jets = new Map<number, { range: number; t: number }>()
  let corpses: { body: Body; t: number; side: number; vx: number; vz: number }[] = []
  /** Whoever Aria's needles were holding a moment ago, and where. */
  const sewn = new Map<number, { x: number; z: number }>()
  const told = new Set<string>()
  /** The road of the day, instead of the next one in line. */
  let daily = false
  /** Whoever fell here before, if they are still around. */
  let last: board.Camp | null = null
  /** The best run on the board when this one began, until it is beaten. */
  let beat = 0
  /** Someone else has the wheel: everything waits for them. */
  let pass: { at: number; from: number; held: boolean } | null = null

  /** Seconds of this trip with two people driving, and whether anybody has been told that two can. */
  let paired = 0, invited = false, inviteAt = 0
  /** Who was driving a moment ago, and whether somebody was waiting to: when that changes, someone needs to be told. */
  let wheel: { duo: boolean; asked: boolean; who: (number | null)[] } = { duo: false, asked: false, who: [] }
  /** Everyone with a hand on the controls. */
  const drivers = () => { const d = sim.seats.filter(p => p !== null); return d.length ? d : [sim.leader] }
  /** Where the game is happening: at the driver, or halfway between the two. */
  function heart(): { x: number; z: number; vx: number; vz: number } {
    const d = drivers(), mean = (k: 'x' | 'z' | 'vx' | 'vz') => d.reduce((n, p) => n + p[k], 0) / d.length
    return d.length > 1 ? { x: mean('x'), z: mean('z'), vx: mean('vx'), vz: mean('vz') } : d[0]!
  }

  /** Two people have started and at least one of them has not moved yet. */
  let hinting = false

  const turn = () => whose(daily)

  // ---------- what comes in while they play ----------
  const brought = new Map<Place, Promise<void>>()
  /** Each place brings somebody who is nowhere else, and they show up once before anyone is looking. */
  const OWN: Record<Place, Zed['kind'][]> = { meadow: ['heap'], shore: ['hull'], snow: ['snowball', 'skier'] }
  const warm = (kind: Body['kind'], i: number) => { const b = new Body(kind, kind === 'person' ? 'fists' : 'pistol', i); b.root.position.set(i * 3, 0, 3); stage.scene.add(b.root); return b }
  /** A place is here when everything that stands there can be drawn. */
  function bring(p: Place): Promise<void> {
    let job = brought.get(p)
    if (!job) {
      job = sure(p).then(() => { stage.scenery.stock(THINGS[p]); if (ready) { for (const k of OWN[p]) warm(k, 0).root.visible = false; void stage.study() } })
      brought.set(p, job)
    }
    return job
  }
  const tuner = new Tuner({ dress: l => stage.dress(l), wait: () => stage.wait() }, stage.renderer.getContext(), ASK.get('quality'), () => { menu.picture(); if (ready && tuner.full) void enriching() })
  /** The full models, one at a time and never two in a frame. */
  const wardrobe: (() => void)[] = []
  let rich = false
  async function enriching(): Promise<void> {
    if (rich) return
    rich = true
    const here = sim.place
    for (const p of ['core', here, ...PLACES.filter(p => p !== here)] as Pack[]) {
      if (p !== 'core') await bring(p)
      // Somebody on the train goes through a tunnel. The light ones are good enough until the other side.
      for (let i = 1; i < 6; i++) try {
        await enrich(p, d => new Promise<void>(done => wardrobe.push(() => { d.put(t => stage.renderer.initTexture(t)); done() })), HELD && tuner.want !== 'high' ? 512 : undefined)
        break
      } catch { await nap(i * 4000) }
    }
  }

  /** On the roof, the camera looks up the road, but never so far that it leaves the last of them out. */
  const TAIL = 3.6, rideLook = () => 5.8 + (sim.ride?.v ?? 0) / 9
  const rideBack = () => sim.ride ? Math.max(1, Math.min(1.45, (rideLook() + TAIL) / stage.across)) : 1
  const rideAhead = () => Math.min(rideLook(), stage.across * rideBack() - TAIL)

  function enter(how: Trip, asDemo: boolean): void {
    for (const b of [...people.values(), ...zeds.values(), ...corpses.map(c => c.body)]) b.dispose()
    for (const m of [people, zeds, klass, rise, kick, swing, steps, jets, told, sewn]) m.clear()
    corpses = []
    demo = asDemo
    const here = STOP[how.place]
    last = asDemo || how.seed !== null ? null : board.camp(how.place)
    sim = new Sim(how.seed ?? Math.floor(Math.random() * 1e9), { ...how, camp: last ? { n: last.n, lead: last.lead ?? how.squad[0]! } : null })
    stage.go(how.place)
    stage.ready([...new Set<ModelName>([...THINGS[how.place], ...here.crowd.map(c => c.kind), ...here.base, here.boss].filter((k): k is Exclude<typeof k, 'walker' | 'crawler' | 'turned'> => k !== 'walker' && k !== 'crawler' && k !== 'turned'))])
    sound.place(how.place)
    if (!asDemo) sound.fresh()
    fx.clear()
    storm.clear()
    pass = null
    ending = null
    hinting = false
    $('pass').hidden = true
    endAt = 0; acc = 0; stop = 0; slow = 0; noteT = 0; passAt = 0; inviteAt = 0
    wheel = { duo: sim.duo, asked: false, who: sim.seats.map(p => p?.id ?? null) }
    stage.flat = 0; stage.hurt = 0; stage.shake = 0
    stage.wide = rideBack()
    stage.eye.set(sim.ride ? sim.bus!.x + sim.bus!.dir * rideAhead() : sim.leader.x, 0.9, sim.leader.z)
    for (const d of pops) d.classList.remove('on')
    $('intro').hidden = !asDemo
    finale.close()
    cards.hide()
    $('hud').hidden = asDemo
    $('note').className = ''
    $('chain').className = ''
    campMark.hidden = true
    named()
    slots()
  }
  /** Who fell here, on the camp and over their head. */
  function named(): void {
    if (!last) return
    campMark.textContent = t('{name} fell here', { name: last.name })
    tag.innerHTML = board.badgeHtml({ name: last.name }, last.lead ? t('was {name}', { name: CAST[last.lead].name }) : '')
  }

  function attract(): void {
    settle()
    daily = TODAY
    hands.clear()
    const { place, lead } = turn()
    enter(trip(place, lead), true)
    opening()
  }
  /** What the opening screen says about the trip behind it. */
  function opening(): void {
    const { place, lead } = turn(), road = board.daily()
    $('daily').hidden = TODAY || BOOTH
    $('daily').innerHTML = `${board.sign(road.place)}<span><b>${t('Today\'s road')}</b>${t('The same for everyone, until midnight')}</span><kbd>T</kbd>`
    $('who').innerHTML = `<img alt="" src="${stamp(lead)}"><span>${spot(place).place}<b>${t('You are {name}, {gun}', { name: CAST[lead].name, gun: gun(lead).toLowerCase() })}</b></span>`
    $('top3').innerHTML = shared().slice(0, 3).map(r => `<li>${board.badgeHtml(r)}</li>`).join('')
  }

  /** Everybody's board where there is one, and this browser's where there is not. */
  const shared = (): board.Line[] => (EVENT ? null : account.world) ?? board.top()
  /** The trip as it stands: the stops behind them, and the one they are at, which no bus has taken them from yet. */
  function sofar(): board.Run | null {
    if (demo || !run) return null
    if (endAt || sim.over !== 'no' || sim.score <= run.score) return run.road.length ? run : null
    return { ...run, score: sim.score, at: Date.now(), road: [...run.road, { place: sim.place, score: sim.score - sim.before, out: false }], ...(paired >= PAIR || sim.guest ? { duo: true } : {}) }
  }
  /** Whoever closes the page does not say so first. What they have by now is written down every few seconds, and when they look away. */
  let noted = ''
  function jot(): void {
    const trip = sofar(), now = trip && `${trip.id} ${trip.score}`
    if (!trip || settled === trip.id || noted === now) return
    noted = now!
    board.keep(trip)
    if (!EVENT) void account.going(trip)
  }
  setInterval(jot, 5000)
  document.addEventListener('visibilitychange', () => { if (document.hidden) jot() })
  addEventListener('pagehide', jot)
  /** A trip is over, or left half way: it goes on everybody's board, once. */
  let settled = ''
  function settle(): void {
    const trip = sofar()
    if (!trip || settled === trip.id) return
    settled = trip.id
    if (trip !== run) board.keep(trip)
    if (EVENT) return
    account.track('trip_ended', { stops: run!.road.length, finished: trip.road[trip.road.length - 1]!.out && trip.road.length === STOPS, score: trip.score, lead: trip.lead, two: !!trip.duo, today: !!trip.day })
    void account.post(trip)
    void account.sync()
  }

  /** A new trip, for one or for two. */
  function start(two = false): void {
    settle()
    const { place, lead } = turn()
    if (!daily) board.nextTurn()
    name = account.name || board.newName(account.world ?? [])
    beat = shared()[0]?.score ?? 0
    run = { id: `${Date.now()}`, name, score: 0, saved: 0, t: 0, at: Date.now(), road: [], lead, streak: 0, ...(daily ? { day: board.daily().day } : {}) }
    const how = trip(place, lead, null, daily ? board.daily().seed : null)
    if (two) hands.pair(); else hands.clear()
    paired = 0; invited = two
    enter({ ...(two ? pair(how) : how), booth: BOOTH }, false)
    hinting = two
    if (two) hints.forEach((d, i) => { d.innerHTML = `<b>${CAST[sim.team[i]!.cls].name}</b>${HANDS[i]!}` })
    say(daily ? t('Today\'s road, {place}', spot(place)) : spot(place).place, t(daily ? 'The same for everyone, until midnight' : two && matchMedia('(hover:none)').matches ? 'A finger each' : 'They shoot on their own'), 2.4)
  }

  /** The bus stops again, somewhere else. */
  function ride(): void {
    const place = after(sim.place), how = sim.onward(place), up = how.squad.filter(c => !sim.team.some(p => p.cls === c)).map(c => CAST[c].name)
    if (sim.swapped) hands.turn()
    hands.settle(6)
    enter(how, false)
    say(up.length ? t(up.length > 1 ? '{names} take the empty places' : '{names} takes the empty place', { names: list(up) }) : t(sim.stop === STOPS - 1 ? 'Last stop: {the}' : 'On the way to {the}', spot(place)), t('Steer the bus'), 2.6)
    sound.horn()
  }

  /** Nothing starts before the road can be drawn. */
  let ready = false

  /** A blink of paper between two places. */
  let blink = 0
  function through(go: () => void, to = turn().place): void {
    if (blink) return
    $('veil').className = 'on'
    blink = window.setTimeout(async () => { await bring(to); go(); blink = 0; requestAnimationFrame(() => requestAnimationFrame(() => { $('veil').className = '' })) }, 230)
  }
  /** The third stop is the last one. */
  const done = () => sim.over === 'out' && sim.stop >= STOPS - 1
  const goesOn = () => sim.over === 'out' && !BOOTH && !done()
  /** The end of the line waits for somebody to choose. An event floor has nobody to wait for. */
  const chooses = () => !demo && done() && !EVENT
  /** Two people who have just played start the next one together too. */
  const again = () => start(!!run?.duo)

  const hands = new Hands(stage.canvas, document.querySelector<HTMLElement>('.stick')!, () => {
    if (!ready) return
    sound.wake()
    if (pass) { if (!pass.held && performance.now() / 1000 - pass.at > 0.35) go() }
    else if (demo) { if (blink) return; if (loaded(turn().place)) start(); else through(start) }
    else if (endAt && !chooses() && clock - endAt > 1.3) { if (goesOn()) through(ride, after(sim.place)); else through(again) }
  })
  /** Nothing to press but this: the same road as everyone else today. */
  const today = () => { if (!ready || !demo || $('daily').hidden || blink) return; sound.wake(); daily = true; through(start) }
  $('daily').addEventListener('click', today)
  addEventListener('keydown', e => { if (e.code === 'KeyM') { sound.toggle(); menu.levels() } if (e.code === 'KeyT') today() })

  // ---------- who is playing ----------
  const account = new Account(() => {
    if (demo) { if (ready) opening() } else if (endAt) ending?.()
    menu.fresh()
    welcome()
  })
  /** Back from signing in: the first thing they see is what was kept. */
  function welcome(): void {
    if (!account.returned || !ready || !demo || menu.open) return
    account.returned = false
    // The trip they made before they signed in goes into their account.
    const best = board.top()[0]
    if (account.claims && best) void account.post(best)
    menu.show('badges')
  }
  const finale = new Finale($('end'), { account, face: stamp, tick: () => sound.tick(), nudge: () => hands.nudge(), again: () => { sound.wake(); through(again) } })
  // On the screen that asks nothing, one button may still be worth it.
  $('end').addEventListener('click', e => { if (!finale.open && (e.target as HTMLElement).closest('[data-do=join]')) void account.join('new_badge') })

  // ---------- the pause ----------
  const menu = new Menu($('menu'), {
    sound, account, event: EVENT,
    ready: () => ready && !blink,
    playing: () => !demo,
    face: stamp,
    picture: { get want() { return tuner.want }, get level() { return tuner.level }, choose: (w: Want) => tuner.choose(w) },
    opened() { hands.rest(); sound.freeze(true); document.body.classList.add('paused') },
    closed(gone) {
      hands.rest() // whatever closed the menu is not a hand on the wheel
      sound.freeze(false)
      document.body.classList.remove('paused')
      cards.wait(gone)
      if (pass) { pass.at += gone; pass.from += gone }
      const p = sim.peril, left = p && !p.done ? p.warn + (p.from + p.to) / p.speed - p.t : 0
      if (p && !demo && left > 1) sound.peril(p.kind, left)
    },
    leave() { through(() => { attract(); menu.close() }, whose(TODAY).place) },
    pair() { through(() => { start(true); menu.close() }) },
    spoke() {
      if (demo) opening()
      named()
      cards.again()
      if (pass) { const wait = $('pass').lastElementChild!; handing(); $('pass').lastElementChild!.replaceWith(wait) }
      ending?.()
      noteT = paidT = 0 // what was being said was said in the other language
      $('note').className = ''
      hud(0)
    },
  })
  $('pause').addEventListener('click', () => menu.show())
  $('pair').addEventListener('click', () => { if (!ready || !demo || blink) return; sound.wake(); through(() => start(true)) })
  addEventListener('resize', () => stage.resize())

  // ---------- three cards ----------
  const cards = new Cards($('cards'), i => {
    const p = sim.pick(i)
    if (p) note(perk(p).name, 1.2)
  })
  function choosing(): void {
    cards.step()
    const n = hands.nudge()
    if (n === 'take') cards.take(cards.choice); else if (n) cards.mark(cards.choice + n)
  }

  // ---------- the wheel changes hands ----------
  function handOver(): void {
    hands.read(0)
    const now = performance.now() / 1000
    pass = { at: now, from: now, held: hands.busy }
    handing()
    $('pass').hidden = false
    $('note').className = ''
    noteT = 0
    sound.pass()
  }
  function handing(): void {
    const { cls } = sim.leader
    $('pass').innerHTML = `<img alt="" src="${portrait(cls)}"><p><small>${sim.team.length > 1 ? t('{n} of you left', { n: sim.team.length }) : t('The last one left')}</small><b>${t('You are {name} now', { name: CAST[cls].name })}</b><span>${t('Pass it on, or keep driving')}</span></p><i></i>`
  }
  function go(): void {
    pass = null
    $('pass').hidden = true
    fx.ring(sim.leader.x, sim.leader.z, BLUE, 3)
  }
  function waiting(): void {
    const t = performance.now() / 1000 - pass!.from, still = hands.busy
    // Never let go: the same person is driving, and does not want to wait. Let go: it is being handed over.
    if (pass!.held && !still) { pass!.held = false; pass!.at = performance.now() / 1000 }
    else if (!pass!.held && still && performance.now() / 1000 - pass!.at > 0.35) { go(); return }
    const all = pass!.held ? PASS.keep : PASS.wait
    ;($('pass').lastElementChild as HTMLElement).style.transform = `scaleX(${Math.max(0, 1 - t / all)})`
    if (t > all) go()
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
  /** A word for one of the two people driving, in the colour of their seat. */
  function tell(seat: number, text: string, who = '', t = 2.4): void {
    if (demo) return
    if (who) say(who, '', t); else note('', t)
    const b = document.createElement('b')
    b.className = SEAT[seat]!
    b.textContent = text
    $('note').append(b)
  }
  const list = (names: string[]) => names.length > 1 ? t('{a} and {b}', { a: names.slice(0, -1).join(', '), b: names[names.length - 1] }) : names[0] ?? ''
  /** Points, where they were earned. */
  const pops = Array.from({ length: 8 }, () => { const d = document.createElement('div'); d.className = 'pop'; $('marks').append(d); return d })
  let popped = 0
  function pop(gain: number, x: number, y: number, z: number): void {
    if (demo) return
    const d = pops[popped++ % pops.length]!, s = stage.toScreen(x, y, z)
    d.textContent = `+${num(gain)}`
    d.style.left = `${s.x}px`; d.style.top = `${s.y}px`
    d.classList.remove('on'); void d.offsetWidth; d.classList.add('on')
  }
  const once = (key: string, text: Word, s = 2.2) => { if (!told.has(key)) { told.add(key); note(t(text), s) } }

  const squad = $('squad')
  const slot = Array.from({ length: RULES.teamMax }, () => { const d = document.createElement('div'); d.innerHTML = '<span></span>' + '<i></i>'.repeat(5); squad.append(d); return d })
  /** What each slot looks like now. */
  const seen: string[] = []
  function slots(): void {
    const more = sim.inside.length + sim.ahead.length
    write($('inside'), more ? t('{n} more on the bus', { n: more }) : '')
    slot.forEach((d, i) => {
      const p = sim.team[i], seat = !p ? -1 : sim.duo ? sim.seats.indexOf(p) : i ? -1 : 0
      const cls = p ? `slot${['', ' lead', ' two'][seat + 1]}${p.state === 'aboard' ? ' aboard' : ''}${!sim.climb && p.safe > 0.85 && p.hp < sim.life ? ' hit' : ''}` : 'slot none', all = `${cls} ${p?.cls} ${p?.hp} ${sim.life}`
      if (seen[i] === all) return
      seen[i] = all
      d.style.setProperty('--n', `${sim.life}`)
      d.className = cls
      d.querySelector('span')!.textContent = p ? CAST[p.cls].name : '\u00a0'
      d.querySelectorAll('i').forEach((q, h) => { q.className = p && h < p.hp ? '' : 'off'; q.hidden = h >= sim.life })
    })
  }

  // ---------- signs at the edge of the screen ----------
  const mark = (html: string, cls = '') => { const d = document.createElement('div'); d.className = 'mark ' + cls; d.innerHTML = html; d.hidden = true; $('marks').append(d); return d }
  const ARROW = '<svg viewBox="0 0 30 30"><path d="M29 15 2 25l6-10L2 5Z" fill="#4fb2ff" stroke="#f2f5f7" stroke-width="2"/></svg><span></span>'
  const lostMark = mark(ARROW), busMark = mark(ARROW), crateMark = mark(ARROW.replace('#4fb2ff', '#ff8a1f'), 'crate'), campMark = mark('', 'camp'), tag = mark('', 'tag'), tagMark = mark(ARROW.replace('#4fb2ff', '#e2452f'), 'who')
  /** Two people start together: each has their keys at their feet until they move. */
  const hints = SEAT.map(c => mark('', `hint ${c}`))
  function point(d: HTMLElement, x: number, z: number, text: string): void {
    const s = stage.toScreen(x, 1, z), W = innerWidth, H = innerHeight, m = 54, bottom = H - 120
    const off = s.x < m || s.x > W - m || s.y < 80 || s.y > bottom
    hide(d, !off || demo || !!endAt)
    if (d.hidden) return
    const cx = W / 2, cy = H / 2, dx = s.x - cx, dy = s.y - cy
    const k = Math.min((W / 2 - m) / Math.max(1, Math.abs(dx)), (dy < 0 ? cy - 80 : bottom - cy) / Math.max(1, Math.abs(dy)))
    const px = cx + dx * k, py = cy + dy * k
    d.querySelector('svg')!.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`
    write(d.querySelector('span')!, text)
    d.style.flexDirection = px > cx ? 'row-reverse' : 'row'
    d.style.transform = `translate(${px}px,${py}px) translate(${px > cx ? '-100%' : '0'},-50%)`
  }

  // ---------- what happened this step ----------
  const mouth = new THREE.Vector3()
  let hand = false, landed: Sim['supply'] = null
  /** The bullet leaves the gun you can see, and with two guns they take turns. */
  function shooter(e: { id: number }): void {
    const b = people.get(e.id), p = sim.team.find(q => q.id === e.id) ?? sim.leader
    hand = !hand
    if (b) b.muzzle(mouth, hand); else mouth.set(p.x, 1.3, p.z)
  }
  const pan = (x: number, z: number) => Math.max(-0.8, Math.min(0.8, ((x - stage.eye.x) * stage.right.x + (z - stage.eye.z) * stage.right.z) / 11))
  function react(e: Ev): void {
    const quiet = demo
    switch (e.type) {
      case 'spawn': {
        const z = sim.zeds.find(q => q.id === e.id)
        // Nobody else out here looks like the one with the name.
        const others = LEADS.filter(c => c !== last?.lead), cls = z?.cls ?? klass.get(z?.from ?? 0) ?? others[e.id % others.length]!
        const b = new Body(e.kind, cls, e.id)
        if (z) b.root.position.set(z.x, 0, z.z)
        zeds.set(e.id, b)
        stage.scene.add(b.root)
        if (e.kind === 'turned') rise.set(e.id, 1)
        if (z?.named && last) b.wear(last.name)
        if (!quiet && (e.kind === 'stilt' || e.kind === 'climber' || isBoss(e.kind)) && z) { sound.groan(e.kind, pan(z.x, z.z), 1.3); if (isBoss(e.kind)) { sound.boss(); stage.shake = Math.max(stage.shake, 0.5) } }
        break
      }
      case 'shot':
        shooter(e)
        if (e.cls === 'crossbow') fx.bolt(mouth, e.tx, e.tz)
        else if (e.cls === 'needles') fx.bolt(mouth, e.tx, e.tz, 0.5)
        else fx.shot(mouth, e.tx, e.tz, e.cls === 'shotgun' || e.cls === 'rifle' ? 1.35 : e.cls === 'smg' ? 0.75 : 1)
        kick.set(e.id, 1)
        if (!quiet) sound.shot(e.cls, pan(e.x, e.z))
        if (e.cls === 'shotgun') stage.shake = Math.max(stage.shake, 0.2)
        break
      case 'lob': shooter(e); fx.lob(mouth, e.tx, e.tz, e.dur); kick.set(e.id, 1); if (!quiet) sound.shot('launcher', pan(mouth.x, mouth.z)); break
      case 'blast': fx.blast(e.x, e.z, e.r); stage.shake = Math.max(stage.shake, 0.45); if (!quiet) sound.blast(pan(e.x, e.z)); break
      case 'flame': shooter(e); jets.set(e.id, { range: e.range, t: 0.24 }); kick.set(e.id, 0.25); if (!quiet) sound.shot('flamer', pan(mouth.x, mouth.z)); break
      case 'arc': shooter(e); fx.arc(mouth, e.pts); kick.set(e.id, 0.8); if (!quiet) sound.shot('coil', pan(mouth.x, mouth.z)); break
      case 'punch': {
        const p = sim.team.find(q => q.id === e.id)
        kick.set(e.id, 1)
        if (p) { fx.punch(p.x, p.z, p.face, e.hits > 0); if (!quiet) { if (e.hits) sound.thud(pan(p.x, p.z)); else sound.shot('fists', pan(p.x, p.z)) } }
        if (e.hits) stop = Math.max(stop, 0.018)
        break
      }
      case 'sewn': {
        const z = sim.zeds.find(q => q.id === e.id)
        if (z) fx.nail(z.x, z.z, ZED[z.kind].r + 0.3)
        stop = Math.max(stop, 0.016)
        if (!quiet) sound.sewn(pan(e.x, e.z))
        break
      }
      case 'charge': { const z = sim.zeds.find(q => q.id === e.id); if (z && !quiet) { sound.charge(z.kind, pan(z.x, z.z)); once('charge', 'It charges. Step aside', 1.6) } stage.shake = Math.max(stage.shake, 0.35); break }
      case 'bank': if (!quiet) { sound.bank(e.n, e.broken); bank(e.n, e.mult, e.gain, e.broken) } break
      case 'supply': if (!quiet) sound.crate(pan(e.x, e.z)); once('supply', 'Supplies coming down', 2); break
      case 'opened': { for (const L of drivers()) { fx.ring(L.x, L.z, 0xffa23f, 3.2); fx.spark(L.x, 0.9, L.z, 0xffc27a, 16) } if (quiet) sim.pick(1); else { sound.opened(); sound.level(); hands.rest(); cards.show(sim.offer!, sim.taken, true) } break }
      case 'saved': { const p = sim.team.find(q => q.id === e.id); if (p) { fx.ring(p.x, p.z, 0xffffff, 2.6); say(CAST[p.cls].name, t('Not today'), 1.6) } slow = Math.max(slow, 0.4); if (!quiet) sound.heal(); break }
      case 'hit': {
        const b = zeds.get(e.id)
        if (b) b.flash.value = e.power < 0.35 ? 0.2 : 0.55
        if (e.power < 0.35) break // fire: no blood
        fx.blood(e.x, e.z, e.dx, e.dz, 2 + Math.floor(e.power))
        if (!quiet) sound.hit(pan(e.x, e.z))
        break
      }
      case 'kill': {
        const b = zeds.get(e.id), boss = isBoss(e.kind), big = boss || e.kind === 'stilt' || e.kind === 'climber'
        if (b) {
          zeds.delete(e.id)
          if (e.kind === 'bloat') b.dispose()
          else if (e.kind === 'snowball') { b.dispose(); fx.crumble(e.x, e.z) }
          else corpses.push({ body: b, t: 0, side: Math.random() < 0.5 ? -1 : 1, vx: e.dx * 2.6, vz: e.dz * 2.6 })
        }
        fx.blood(e.x, e.z, e.dx, e.dz, big ? 26 : 9)
        fx.stain(e.x + e.dx * 0.6, e.z + e.dz * 0.6, big ? 1.5 : 0.55)
        if (boss && !quiet) note(t('{place} is quieter now', spot(sim.place)), 1.8)
        if (big) { stop = boss ? 0.14 : 0.09; stage.shake = Math.max(stage.shake, 0.8) } else stop = Math.max(stop, 0.022)
        if (!quiet) sound.kill(e.kind, pan(e.x, e.z))
        break
      }
      case 'boom': fx.boom(e.x, e.z); stage.shake = 1; stop = 0.06; if (!quiet) sound.boom(pan(e.x, e.z)); break
      case 'peril': {
        const p = e.peril
        if (quiet) break
        sound.peril(p.kind, p.warn + (p.from + p.to) / p.speed)
        say(t(p.kind === 'truck' ? 'A truck with no driver' : p.kind === 'wave' ? 'The sea is coming in' : 'The mountain is coming down'), t('Get off the red'), p.warn + 0.6, true)
        break
      }
      case 'crash': fx.crash(e.x, e.z, e.r); stage.shake = 1.25; stop = 0.09; if (!quiet) sound.boom(pan(e.x, e.z)); break
      case 'swept': if (sim.place === 'shore') fx.splash(e.x, e.z, 3); else if (sim.place === 'snow') fx.crumb(e.x, e.z); break
      case 'shove': { const p = sim.team.find(q => q.id === e.id); if (p) { fx.ring(p.x, p.z, 0xffffff, e.r); stage.shake = Math.max(stage.shake, 0.2) } break }
      case 'wake': { const z = sim.zeds.find(q => q.id === e.id); if (z && last && !quiet) { say(last.name, t('{name} is still out here', { name: CAST[z.cls ?? 'pistol'].name }), 2.2, true); sound.groan('turned', pan(z.x, z.z), 1.6) } break }
      case 'rest': pop(e.gain, e.x, 2.2, e.z); fx.ring(e.x, e.z, 0x9fdcff, 4); fx.spark(e.x, 1, e.z, 0xbfe6ff, 26); slow = Math.max(slow, 0.5); if (!quiet) { say(`+${num(e.gain)}`, t('{name} can rest now', { name: last?.name ?? t('Someone') }), 2.6); sound.rest() } break
      case 'bump': fx.spark(e.x, 0.8, e.z, 0xffd070, 22); for (let i = 0; i < 6; i++) fx.dust(e.x, e.z); stage.shake = Math.max(stage.shake, 0.7); if (!quiet) sound.bump(); break
      case 'arrive': for (const p of sim.team) for (let i = 0; i < 3; i++) fx.dust(p.x, p.z); if (!quiet) { say(spot(sim.place).place, placeLine(sim.place), 2.6); sound.arrive() } break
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
        if (e.leader && e.left && !quiet) passAt = clock + 0.55
        if (!quiet) sound.down(!e.left)
        if (e.left) {
          const who = CAST[klass.get(e.id) ?? 'pistol'].name, now = loses(sim.leader.cls)
          if (e.alone) note(t('Too late for {name}', { name: who }), 1.8, true)
          else say(t('{name} is down', { name: who }), now[0]!, 2.2, true)
        }
        break
      case 'turn': { const b = people.get(e.person); if (b) { b.dispose(); people.delete(e.person) } once('turn', 'The bitten get back up', 2); break }
      case 'lost': once('lost', 'Blue smoke: someone is alive', 2.4); break
      case 'rescue': {
        const p = [...sim.team, ...sim.going].find(q => q.id === e.id)
        if (p) { fx.ring(p.x, p.z, 0x4fb2ff, 2.2); fx.spark(p.x, 1, p.z, 0x8fd0ff, 14); pop(e.gain, p.x, 2.2, p.z) }
        if (!quiet && !invited && !e.ahead) { invited = true; inviteAt = clock + 2.5 }
        say(`${CAST[e.cls].name}, ${gun(e.cls).toLowerCase()}`, e.ahead ? t('You are full. See you on the bus') : joins(e.cls)[e.id % joins(e.cls).length]!, 2.4)
        if (!quiet) sound.rescue(e.n)
        break
      }
      case 'aboard': {
        const p = sim.team.find(q => q.id === e.id), b = sim.bus!
        if (p) { fx.ring(p.x, p.z, 0x4fb2ff, 1.4); for (let i = 0; i < 3; i++) fx.dust(p.x, p.z) }
        pop(e.gain, p?.x ?? b.x, p ? 2.4 : 3.6, p?.z ?? b.z)
        if (!quiet) { sound.rescue(e.n); sound.item() }
        break
      }
      case 'item': { const L = drivers().sort((a, b) => Math.hypot(a.x - e.x, a.z - e.z) - Math.hypot(b.x - e.x, b.z - e.z))[0]!; fx.spark(L.x, 0.8, L.z, e.kind === 'med' ? 0xffffff : 0x4fc3ff, e.kind === 'med' ? 12 : 3); if (!quiet) { if (e.kind === 'med') sound.heal(); else sound.item() } if (e.kind === 'med') note(t('Everyone patched up'), 1.2); break }
      case 'level': { for (const L of drivers()) fx.ring(L.x, L.z, 0x9fdcff, 3.2); if (quiet) sim.pick(e.level % 3); else { sound.level(); hands.rest(); cards.show(sim.offer!, sim.taken) } break }
      case 'perk': for (const p of sim.team) { fx.ring(p.x, p.z, 0x9fdcff, 1.6); fx.spark(p.x, 1, p.z, 0x9fdcff, 6) } if (!quiet) sound.pick(); break
      case 'heal': { const p = sim.team.find(q => q.id === e.id); if (p) fx.spark(p.x, 1.4, p.z, 0xffffff, 6); if (!quiet) sound.heal(); break }
      case 'bus': if (!quiet) { if (e.state === 'waiting') sound.stopped(); else sound.horn() }
        if (e.state !== 'leaving') note(t(e.state === 'coming' ? sim.missed ? 'Another bus is coming' : 'The bus is coming' : 'Get to the bus'), 2.4)
        else if (sim.last) note(t('That was the last one'), 2.4, true)
        else say(t('You missed the bus'), t(sim.missed > 1 ? 'Another is coming. Points are cut in half again' : 'Another is coming. Points are worth half now'), 3, true)
        break
      case 'end': finish(e.out); break
    }
  }

  /** Somebody joined, somebody left, or somebody's driver fell: with two people in, nothing stops, so a word has to be enough. */
  function seats(): void {
    const who = sim.seats.map(p => p?.id ?? null), was = wheel
    wheel = { duo: sim.duo, asked: sim.pendingSecond, who }
    if (was.duo && !sim.duo) hands.free(sim.swapped ? 0 : 1)
    if (demo || sim.climb || sim.over !== 'no') return
    if (sim.pendingSecond && !was.asked) tell(1, t('Player two joins with the next rescue'))
    if (!sim.duo) return
    inviteAt = 0
    sim.seats.forEach((p, i) => {
      if (was.duo ? was.who[i] === who[i] : i === 0) return
      const old = was.duo && was.who[i] ? klass.get(was.who[i]!) : undefined, down = old ? t('{name} is down', { name: CAST[old].name }) : '', n = t(SEAT[i]!)
      if (!p) { tell(i, t('Player {n} is back with the next rescue', { n }), down, 3); return }
      tell(i, t('Player {n} is {name}', { n, name: CAST[p.cls].name }), down || (sim.ride ? t('You both steer the bus') : ''))
      if (sim.ride) return
      fx.ring(p.x, p.z, i ? PINK : BLUE, 3)
      if (down) sound.pass(); else sound.pick()
    })
  }

  let passAt = 0
  /** The stops between here and the end of the line. */
  const ahead = () => { const all: Place[] = []; for (let p = sim.place, n = sim.stop + 1; n < STOPS; n++) all.push(p = after(p)); return all }
  /** Writes the end of a stop, again if the language changes. */
  let ending: (() => void) | null = null
  function finish(out: boolean): void {
    endAt = clock
    passAt = 0
    if (demo || !run) return
    const saved = out ? sim.team.length : 0, here = sim.score - sim.before, inside = out ? [...sim.inside, ...sim.ahead] : sim.inside, got = sim.tally
    run.road.push({ place: sim.place, score: here, out })
    run.score = sim.score; run.t += Math.floor(sim.t); run.at = Date.now(); run.streak = Math.max(run.streak, sim.best)
    run.saved = out ? sim.fresh : 0
    const last3 = done()
    if (paired >= PAIR || sim.guest) run.duo = true
    const { rank, record } = board.save(run, sim.kills)
    // Whoever falls stays. Whoever was here before them only leaves once they have been laid to rest.
    if (!daily) board.setCamp(sim.place, out ? (sim.rested === false ? last : null) : { name, n: Math.max(1, sim.rescued), lead: sim.leader.cls })
    if (out) sound.win()
    const eleven = saved + inside.length === LEADS.length
    const earned = EVENT ? [] : book.add({
      trips: run.road.length === 1 ? 1 : 0, stops: out ? 1 : 0, ends: last3 ? 1 : 0, bus: run.saved, kills: sim.kills, rest: sim.rested ? 1 : 0, late: out && sim.missed ? 1 : 0,
      full: saved === RULES.teamMax ? 1 : 0, all: out && eleven ? 1 : 0, duo: last3 && run.duo ? 1 : 0, streak: sim.best, best: run.score, days: out && run.day ? [run.day] : [], leads: run.road.length === 1 ? [run.lead] : [], name: run.name,
    })
    if (last3 || !out) settle()
    const place = () => { const rows = shared(), mine = rows.some(r => r.id === run!.id); return { rows, me: mine ? run!.id : account.me, rank: mine ? rows.findIndex(r => r.id === run!.id) + 1 : account.world ? account.rank(rows, run!.score) : rank } }
    if (chooses()) {
      const crew = [...sim.team.map(p => p.cls), ...inside], end = { run, crew, rows: place, earned }
      ending = () => finale.again()
      setTimeout(() => { if (endAt && !demo) { hands.rest(); finale.show(end); $('hud').hidden = true } }, 1100)
      return
    }
    const el = $('end'), on = goesOn(), next = turn(), face = (c: Cls) => `<img alt="${CAST[c].name}" src="${stamp(c)}">`
    const line = (n: number, what: string) => n ? `<li><b>${num(n)}</b><span>${what}</span></li>` : ''
    ending = () => { el.innerHTML = `<h2>${t(last3 ? 'End of the line' : eleven ? 'All eleven made the bus' : COUNT[saved]!)}</h2>${saved + inside.length ? `<div class="crew">${sim.team.map(p => face(p.cls)).join('')}${inside.length ? `<div><span>${t(out ? 'Inside' : 'Safe on the bus')}</span>${inside.map(face).join('')}</div>` : ''}</div>` : ''}
      <div class="big">${num(run!.score)}</div>${(n => board.badgeHtml(run!, n ? t('Number {n} on the board', { n: num(n) }) : t('Not on the board')))(place().rank)}
      ${board.roadHtml(run!.road, on ? ahead() : [])}
      ${book.newHtml(earned)}${earned.length && account.open && !account.known ? `<button data-do="join">${t('Sign in to keep your badges')}</button>` : ''}
      ${record ? `<p class="record">${t('Best ever at {the}', spot(sim.place))}</p>` : ''}
      <ul class="sum">${line(got.bus, t('{n} got on the bus', { n: saved + sim.ahead.length }))}${line(got.full, t('nobody missing'))}${line(got.dead, t(sim.best >= 5 ? '{n} put down, {best} in a row' : '{n} put down', { n: sim.kills, best: sim.best }))}${line(got.rest, t('{name} at rest', { name: last?.name ?? t('Someone') }))}${line(got.found, t('{n} found', { n: sim.rescued }))}${line(got.road + Math.floor(sim.t), t('cans, crates and time'))}</ul>
      ${out ? '' : daily ? '' : `<p class="camp">${t('{name} gets back up. The next player at {the} meets them, wearing your name.', { name: CAST[sim.leader.cls].name, ...spot(sim.place) })}</p>`}
      <p class="again">${on ? t('Move to ride on') : daily ? t('Move to try it again') : t('Move to play: {place}, as {name}', { ...spot(next.place), name: list((run!.duo ? pair(trip(next.place, next.lead)).squad : [next.lead]).map(c => CAST[c].name)) })}<i style="animation-duration:${LINGER}s;animation-delay:${endAt - clock}s"></i></p>` }
    ending()
    setTimeout(() => { if (endAt && !demo) { el.hidden = false; $('hud').hidden = true } }, out ? 700 : 1100)
  }

  // ---------- one frame ----------
  /** How far somebody's feet are under the water. */
  const sunk = (x: number, z: number) => sim.place === 'shore' ? -Math.max(0, Math.min(0.55, depth(x, z) * 0.3)) : 0
  /** Footprints on sand and snow, splashes in the sea: one where every foot came down, or every so often for whoever has no feet to look at. */
  function tread(b: Body, id: number, x: number, z: number, face: number, stride: number, size: number, both = false): void {
    if (b.landed) { for (const f of b.landed) trace(f.x, f.z, f.face, 0, size); return }
    let s = steps.get(id)
    if (!s) { s = { x, z, side: 1 }; steps.set(id, s) }
    if (sim.place === 'meadow' || Math.hypot(x - s.x, z - s.z) < stride) return
    s.x = x; s.z = z; s.side = -s.side
    trace(x, z, face, both ? 1.5 : s.side, size)
    if (both) trace(x, z, face, -1.5, size)
  }
  function trace(x: number, z: number, face: number, side: number, size: number): void {
    if (sim.place === 'meadow') return
    if (sim.place === 'shore' && depth(x, z) > 0.15) { fx.splash(x, z, size > 1.5 ? 3 : 1); if (!demo && Math.random() < 0.3) sound.splash(pan(x, z)); return }
    if (Math.abs(z - Math.round(z / 80) * 80) < (sim.place === 'snow' ? 3.4 : 4.6)) return // asphalt remembers nobody
    fx.print(x, z, face, side, size)
  }

  let tilt = 0, busZ = 0
  function place(dt: number): void {
    stage.aim()
    const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), big = new THREE.Vector3(1.5, 1.5, 1.5), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0)
    for (const p of [...sim.team, ...sim.going, ...sim.lost, ...sim.fallen]) {
      let b = people.get(p.id)
      const roof = sim.ride && p.state === 'team' ? bus.top + busMesh.position.y : 0
      if (!b) { b = new Body('person', p.cls, 0); people.set(p.id, b); klass.set(p.id, p.cls); stage.scene.add(b.root); b.root.rotation.y = p.face }
      b.root.position.set(p.x, roof || sunk(p.x, p.z), p.z)
      b.root.visible = p.state !== 'aboard' && !!stage.sees(p.x, p.z, b.tall, b.wide, Math.max(0, roof))
      b.root.rotation.y += angle(p.face - b.root.rotation.y) * (1 - Math.exp(-dt * 20))
      const k = Math.max(0, (kick.get(p.id) ?? 0) - dt * 9)
      kick.set(p.id, k)
      b.flash.value = Math.max(0, b.flash.value - dt * 6)
      b.twin = p.cls === 'pistol' && !!sim.taken.both
      b.pose(dt, { speed: p.state === 'team' && !sim.ride ? Math.hypot(p.vx, p.vz) : 0, aim: p.state === 'team' ? Math.min(1, p.aim * 5) : 0, kick: k, cower: p.state === 'lost' ? 1 : 0, fall: p.state === 'down' ? Math.min(1, p.t * 2.4) : 0 })
      const jet = jets.get(p.id)
      if (jet && (jet.t -= dt) > 0 && p.state === 'team') { b.muzzle(mouth); fx.flame(mouth, b.root.rotation.y, jet.range, dt) }
      if (roof) continue
      if (p.state === 'team') tread(b, p.id, p.x, p.z, p.face, 0.62, 1)
      if (p.state === 'team' && Math.hypot(p.vx, p.vz) > 2 && depth(p.x, p.z) < 0 && Math.random() < dt * 5) fx.dust(p.x, p.z)
    }
    const known = new Set([...sim.team, ...sim.going, ...sim.lost, ...sim.fallen].map(p => p.id))
    for (const [id, b] of people) if (!known.has(id)) { b.dispose(); people.delete(id) }
    for (const z of sim.zeds) {
      const b = zeds.get(z.id)
      if (!b) continue
      b.root.position.set(z.x, sunk(z.x, z.z) * (isBoss(z.kind) ? 0.6 : 1), z.z)
      b.root.visible = !!stage.sees(z.x, z.z, b.tall, b.wide)
      if (z.burn > 0 && Math.random() < dt * 16) fx.burn(z.x, z.z, z.kind === 'crawler' ? 0.4 : isBoss(z.kind) ? 2.4 : 1.2)
      if (z.dash > 0 && Math.random() < dt * 40) fx.dust(z.x, z.z)
      b.root.rotation.y = z.kind === 'snowball' && Math.hypot(z.vx, z.vz) > 0.4 ? Math.atan2(z.vx, z.vz) : z.face
      b.flash.value = Math.max(0, b.flash.value - dt * 7)
      const up1 = z.named === 'waits' ? 1 : Math.max(0, (rise.get(z.id) ?? 0) - dt * 1.3)
      rise.set(z.id, up1)
      b.pose(dt, { speed: Math.hypot(z.vx, z.vz), swing: strike(z, dt), fall: up1, stuck: z.sewn ? Math.min(1, z.sewn * 12) : 0 })
      if (z.kind === 'skier') tread(b, z.id, z.x, z.z, z.face, 0.3, 0.8, true)
      else tread(b, z.id, z.x, z.z, z.face, isBoss(z.kind) ? 0.7 : 0.62, isBoss(z.kind) ? 4 : z.kind === 'climber' || z.kind === 'diver' ? 1.5 : 1)
    }
    // What Aria's needles hold, and whoever has just got loose or stopped needing it.
    const held = sim.zeds.filter(z => z.sewn > 0)
    fx.sew(held.map(z => ({ x: z.x, y: sunk(z.x, z.z), z: z.z, r: ZED[z.kind].r + 0.3, h: z.kind === 'crawler' ? 0.3 : z.kind === 'stilt' ? 1.7 : 1.05, face: z.face, age: z.sewn, left: z.pin })))
    for (const [id, s] of sewn) if (!held.some(z => z.id === id)) { sewn.delete(id); fx.snap(s.x, s.z, 0.6); if (!demo) sound.snap(pan(s.x, s.z)) }
    for (const z of held) sewn.set(z.id, { x: z.x, z: z.z })
    for (const c of corpses) {
      c.t += dt
      const e = Math.exp(-c.t * 5)
      c.body.root.position.x += c.vx * dt * e
      c.body.root.position.z += c.vz * dt * e
      c.body.root.visible = !!stage.sees(c.body.root.position.x, c.body.root.position.z, c.body.tall, c.body.tall)
      c.body.flash.value = Math.max(0, c.body.flash.value - dt * 7)
      c.body.dead.value = Math.min(1, c.t * 1.6)
      if (c.t < 0.8) c.body.pose(dt, { speed: 0, fall: Math.min(1, c.t * 2.2), side: c.side })
      if (c.t > 14) c.body.root.position.y = -(c.t - 14) * 0.35
    }
    while (corpses.length > stage.look.fallen || (corpses[0] && corpses[0].t > 16)) corpses.shift()!.body.dispose()

    let nc = 0, nm = 0
    for (const it of sim.items) {
      const t = clock * 2.4 + it.id
      M4.compose(v.set(it.x, 0.42 + Math.sin(t) * 0.08, it.z), q.setFromAxisAngle(up, t), it.kind === 'cell' ? big : one)
      if (it.kind === 'cell') { if (nc < 160) cells.setMatrixAt(nc++, M4) } else if (nm < 16) meds.setMatrixAt(nm++, M4)
    }
    cells.count = nc; meds.count = nm
    cells.visible = nc > 0; meds.visible = nm > 0
    cells.instanceMatrix.needsUpdate = meds.instanceMatrix.needsUpdate = true

    const L = heart(), lead = drivers(), rest = sim.team.filter(p => !lead.includes(p)), flat = sim.team.length > 0 && !sim.ride && !sim.climb
    rings.forEach((ring, i) => { const p = sim.duo ? sim.seats[i] : i ? null : sim.leader; ring.visible = flat && !!p; if (p) ring.position.set(p.x, 0.04, p.z) })
    discs.visible = flat && rest.length > 0
    discs.count = rest.length
    rest.forEach((p, i) => { discs.setMatrixAt(i, M4.makeTranslation(p.x, 0.035, p.z)); discs.setColorAt(i, tint[sim.duo ? sim.groupOf(p) : 0]) })
    discs.instanceMatrix.needsUpdate = discs.instanceColor!.needsUpdate = true

    let nf = 0
    const foot = (x: number, z: number, r: number) => { if (nf < 90) feet.setMatrixAt(nf++, M4.compose(v.set(x, 0.025, z), q.identity(), new THREE.Vector3(r, 1, r))) }
    for (const p of sim.ride ? [] : [...sim.team, ...sim.going, ...sim.lost]) if (p.state !== 'aboard') foot(p.x, p.z, p.cls === 'shotgun' || p.cls === 'fists' ? 0.75 : 0.55)
    for (const z of sim.zeds) foot(z.x, z.z, isBoss(z.kind) ? 2 : z.kind === 'bloat' || z.kind === 'diver' || z.kind === 'climber' ? 0.95 : z.kind === 'stilt' ? 0.8 : 0.55)
    feet.count = nf
    feet.instanceMatrix.needsUpdate = true
    stage.crowd([...lead, ...rest].filter(p => sim.team.includes(p) && !(sim.climb && p.state === 'aboard')), sim.zeds.map(z => ({ x: z.x, z: z.z, r: isBoss(z.kind) ? 2.2 : 0.75 })), sim.ride ? bus.top : 0, lead.length)

    const lost = sim.lost[0]
    flareLight.intensity = lost ? 4.5 + Math.sin(clock * 23) * 1.2 : 0
    if (lost) { flareLight.position.set(lost.x + 0.4, 0.7, lost.z + 0.3); if (Math.random() < dt * 26) fx.flare(lost.x, lost.z); point(lostMark, lost.x, lost.z, `${Math.round(Math.hypot(lost.x - L.x, lost.z - L.z))} m`) } else hide(lostMark, true)

    const s = sim.supply
    crate.visible = !!s
    if (s) {
      const k = Math.min(1, s.t), h = (1 - k * k) * 14
      crate.position.set(s.x, h + sunk(s.x, s.z), s.z)
      crate.rotation.set(0, 0.5 + (1 - k) * 3, (1 - k) * 0.2)
      if (k >= 1 && landed !== s) { landed = s; fx.ring(s.x, s.z, 0xffa23f, 3); for (let i = 0; i < 10; i++) fx.dust(s.x + Math.random() - 0.5, s.z + Math.random() - 0.5); stage.shake = Math.max(stage.shake, 0.35) }
      if (k >= 1 && Math.random() < dt * 24) fx.flare(s.x, s.z, 0xff8a1f, 0xffc27a)
      point(crateMark, s.x, s.z, `${Math.round(Math.hypot(s.x - L.x, s.z - L.z))} m`)
    } else hide(crateMark, true)

    const b = sim.bus
    busMesh.visible = !!b
    busLight.intensity = b ? 7 : 0
    doors.forEach(d => { d.visible = b?.state === 'waiting'; if (b) d.position.set(b.x, 0.03, b.z + (d.userData['s'] as number) * 2.2); (d.material as THREE.MeshBasicMaterial).opacity = 0.22 + Math.sin(clock * 6) * 0.12 })
    if (b) {
      bus.body.rotation.y = b.dir > 0 ? 0 : Math.PI
      busMesh.position.set(b.x, b.state === 'waiting' ? Math.sin(clock * 30) * 0.006 : Math.abs(Math.sin(clock * 11)) * 0.05, b.z)
      // It leans into every turn of the wheel.
      const v = dt > 0 ? Math.max(-7, Math.min(7, (b.z - busZ) / dt)) : 0
      busZ = b.z
      tilt += ((sim.ride ? v : 0) - tilt) * (1 - Math.exp(-dt * 7))
      busMesh.rotation.set(tilt * 0.006, -tilt * b.dir * 0.016, 0)
      if (sim.ride && Math.random() < dt * 40) fx.dust(b.x - b.dir * 4.6, b.z + (Math.random() - 0.5) * 2)
      busLight.position.set(b.x - b.dir * -5.6, 1.4, b.z)
      if (b.state === 'coming' || b.state === 'waiting') point(busMark, b.x, b.z, t('Bus'))
      else hide(busMark, true)
    } else hide(busMark, true)

    campMesh.visible = !!sim.camp
    if (sim.camp) {
      campMesh.position.set(sim.camp.x, 0, sim.camp.z)
      const s = stage.toScreen(sim.camp.x, 3.4, sim.camp.z)
      hide(campMark, !!endAt || sim.rested === true || s.x < 0 || s.x > innerWidth || s.y < 60)
      campMark.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-100%)`
    } else hide(campMark, true)
    // The name over the head of whoever wears it, or an arrow to where they are.
    const n = sim.zeds.find(z => z.named === 'up')
    if (!n || endAt || demo) { hide(tag, true); hide(tagMark, true) } else {
      const s = stage.toScreen(n.x, 2.35, n.z), on = s.x > 30 && s.x < innerWidth - 30 && s.y > 60 && s.y < innerHeight - 110
      hide(tag, !on)
      tag.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-100%)`
      if (on) hide(tagMark, true); else point(tagMark, n.x, n.z, last?.name ?? '')
      hide(campMark, true)
    }
    if (!sim.duo || hands.sits(0) && hands.sits(1)) hinting = false
    hints.forEach((d, i) => {
      const p = sim.seats[i]
      hide(d, !hinting || !p || hands.sits(i))
      if (!p || d.hidden) return
      const s = stage.toScreen(p.x, 0, p.z), foot = (s.y - stage.toScreen(p.x, 1, p.z).y) * 0.75
      d.classList.toggle('pads', hands.padded)
      d.style.transform = `translate(${s.x}px,${s.y + foot}px) translate(-50%,0)`
    })
    storm.step(sim.peril, dt)
    stage.shake = Math.max(stage.shake, storm.shake)
  }

  function strike(z: Zed, dt: number): number {
    let k = swing.get(z.id) ?? 0
    if (k > 0) { k += dt / (z.wind > 0 ? ZED[z.kind].windup : 0.25); if (z.wind <= 0 && k > 1.6) k = 0; swing.set(z.id, k) }
    return k > 1 ? Math.max(0, 1.6 - k) / 0.6 : k
  }

  /** What a streak just paid, next to the score. */
  let paidT = 0
  function bank(n: number, mult: number, gain: number, broken: boolean): void {
    const c = $('chain')
    c.className = broken ? 'on broken' : 'on paid'
    c.innerHTML = broken ? `<b>${t('Streak lost')}</b>` : `<b>+${num(gain)}</b><span>${t('{n} in a row, ×{mult}', { n, mult })}</span>`
    paidT = 1.6
  }

  let power = -1
  function hud(dt: number): void {
    if (demo) return
    write($('score'), num(sim.score))
    if (beat && sim.score > beat && !endAt) { beat = 0; say(t('On this board'), t('Nobody has scored more'), 2.4); sound.pick() }
    paidT -= dt
    const ch = sim.chain, box = $('chain')
    if (ch.n >= 3) {
      const mult = streak(ch.n)
      paidT = 0
      if (!box.classList.contains('live')) { box.className = 'on live'; box.innerHTML = '<b></b><span></span><i></i>' }
      const [m, w, bar] = [...box.children] as HTMLElement[]
      const label = mult > 1 ? `×${mult}` : ''
      if (m!.textContent !== label) { m!.textContent = label; m!.classList.add('up'); m!.style.animation = 'none'; void m!.offsetWidth; m!.style.animation = '' }
      write(w!, t('{n} in a row', { n: ch.n }))
      bar!.style.transform = `scaleX(${Math.max(0, Math.min(1, ch.t / (RULES.chain * (1 + (sim.taken.streak ?? 0) * 0.4))))})`
    } else if (paidT <= 0) wear(box, '')
    if (power !== sim.levelProgress) { power = sim.levelProgress; ($('power').firstElementChild as HTMLElement).style.width = `${power * 100}%` }
    const b = sim.bus?.state === 'leaving' ? null : sim.bus, left = b?.state === 'waiting' ? sim.bell.leaves - sim.t : sim.bell.stop - sim.t, el = $('bus')
    el.classList.toggle('now', b?.state === 'waiting')
    if (sim.climb) noteT = 0
    hide(el, !!sim.ride)
    write(el.firstElementChild!, t(sim.climb ? 'On the bus' : b?.state === 'waiting' ? 'Bus leaves in' : sim.last ? 'Last bus' : sim.missed ? 'Next bus in' : 'Team bus in'))
    write(el.lastElementChild!, sim.climb ? `${sim.climb.n + sim.inside.length + sim.ahead.length}` : sim.last && b?.state !== 'waiting' ? t('gone') : `${Math.floor(Math.max(0, left) / 60)}:${String(Math.floor(Math.max(0, left) % 60)).padStart(2, '0')}`)
    slots()
    noteT -= dt
    if (noteT <= 0) wear($('note'), '')
    if (inviteAt && clock > inviteAt && noteT <= 0) { inviteAt = 0; note(t('Somebody beside you? They can drive too'), 3) }
    if (sim.t > 7 && !sim.stop && sim.zeds.length > 1 && noteT <= 0) once('stop', 'Stand still and they fire faster', 2.6)
  }

  /** Both hands, for the rules. One person often starts with the arrows and goes on with WASD: until there is somebody else to drive, only two hands moving at once are two people. */
  function steer(): [Input, Input?] {
    const alone = !sim.duo && !sim.swapped && !sim.pendingSecond
    if (alone) hands.settle(sim.team.length > 1 ? 6 : 1)
    const one = stage.toGround(hands.one.x, hands.one.y), two = hands.two && stage.toGround(hands.two.x, hands.two.y)
    if (!two) return [one]
    const still = !one.x && !one.z
    return !alone || sim.team.length > 1 || !still && (two.x || two.z) ? [one, two] : [still ? two : one]
  }

  let frozen = false
  function advance(dt: number): void {
    if (frozen) return
    menu.step()
    if (menu.open) return
    if (chooses()) finale.step()
    clock += dt
    stop = Math.max(0, stop - dt)
    slow = Math.max(0, slow - dt)
    const speed = stop > 0 ? 0.04 : slow > 0 ? 0.35 : 1
    acc += Math.min(dt, 0.1) * speed
    hands.read(sim.offer || pass ? 0 : dt)
    hands.dress(sim.duo && !demo ? sim.swapped ? ['two', 'one'] : SEAT : null)
    if (sim.offer) { acc = 0; passAt = passAt && clock + 0.2; choosing(); return }
    if (passAt && clock > passAt && !endAt) { passAt = 0; if (!sim.duo) handOver() }
    if (pass) { acc = 0; waiting(); return }
    while (acc >= STEP && !sim.offer) {
      acc -= STEP
      const [one, two] = demo ? [pilot(sim, 0.75, clock)] : steer()
      sim.step(STEP, one, two)
      for (const e of sim.events) react(e)
      sim.events.length = 0
      seats()
      if (sim.duo && !demo) paired += STEP
    }
    const back = sim.duo && !sim.ride ? stage.fit(sim.team.filter(p => p.state === 'team')) : rideBack()
    stage.wide += (back - stage.wide) * (1 - Math.exp(-dt * 2.5))
    const L = sim.ride ? { x: sim.bus!.x + sim.bus!.dir * rideAhead(), z: sim.bus!.z * 0.5, vx: 0, vz: 0 } : heart(), lead = demo ? 0 : 0.28, k = 1 - Math.exp(-dt * (sim.ride ? 9 : 5))
    stage.eye.x += (L.x + L.vx * lead - stage.eye.x) * k
    stage.eye.z += (L.z + L.vz * lead - stage.eye.z) * k
    place(dt * (stop > 0 ? 0.1 : speed))
    fx.step(dt * (stop > 0 ? 0.25 : speed))
    if (endAt) {
      const want = sim.over === 'dead' ? 0.75 : 0
      stage.flat += (want - stage.flat) * (1 - Math.exp(-dt * 2))
      if (sim.over === 'out' && sim.bus && clock - endAt > 0.3) sim.bus.x += sim.bus.dir * Math.min(14, (clock - endAt - 0.2) * 7) * dt
      if (clock - endAt > (demo ? 2.5 : LINGER) && !blink && !chooses()) { through(attract, whose(TODAY).place) }
    }
    if (!demo) {
      if (clock > groanAt && sim.zeds.length && !sim.ride) { const z = sim.zeds[Math.floor(Math.random() * sim.zeds.length)]!; sound.groan(z.kind, pan(z.x, z.z), Math.max(0.25, 1 - Math.hypot(z.x - L.x, z.z - L.z) / 16)); groanAt = clock + 0.5 + Math.random() * 1.6 }
      if (clock > liveAt && !endAt) { liveAt = clock + 0.5; board.live(sim.score, sim.team.map(p => p.cls), name, sim.place) }
    }
    hud(dt)
  }

  let busWas = 0, walked = 0, whereWas = { x: 0, z: 0 }, callAt = 0
  /** What the ears need to know, every frame, even while the cards are out. */
  function hear(dt: number): void {
    const L = heart(), b = sim.bus, playing = !demo && !endAt, danger = playing && !sim.ride && (!!sim.peril && !sim.peril.done || sim.zeds.some(z => isBoss(z.kind)))
    sound.music({ heat: playing ? Math.min(1, sim.t / 100 + sim.missed * 0.12) : 0, danger, hush: !!sim.offer || !!pass || menu.open, soft: !playing, on: !menu.film && (demo || !endAt || clock - endAt > (sim.over === 'dead' ? 8 : 5)), missed: playing ? sim.missed : 0 })
    const v = b && dt > 0 ? Math.min(16, Math.abs(b.x - busWas) / dt) : 0
    busWas = b?.x ?? 0
    sound.bus(demo || !b ? null : sim.ride ? 6 : Math.hypot(b.x - L.x, b.z - L.z), b ? pan(b.x, b.z) : 0, sim.ride ? sim.ride.v : v)
    if (!playing || sim.ride || frozen || menu.open) return
    walked += Math.min(1, Math.hypot(L.x - whereWas.x, L.z - whereWas.z))
    whereWas = { x: L.x, z: L.z }
    if (walked > 1.15) { walked = 0; const road = Math.abs(L.z - Math.round(L.z / 80) * 80) < 4.6; if (sim.place === 'shore' && depth(L.x, L.z) > 0.15) sound.splash(0); else sound.step(road ? 'road' : sim.place === 'shore' ? 'sand' : sim.place === 'snow' ? 'snow' : 'dirt', 0) }
    const lost = sim.lost[0]
    if (lost && clock > callAt && !sim.offer) { callAt = clock + 3.4; const far = Math.hypot(lost.x - L.x, lost.z - L.z); if (far > 4) sound.call(pan(lost.x, lost.z), far) }
  }

  let prev = 0
  function frame(now: number): void {
    requestAnimationFrame(frame)
    const ms = prev ? now - prev : 16
    prev = now
    tuner.before()
    const dt = Math.min(0.1, ms / 1000), from = performance.now(), dress = tuner.full && wardrobe.shift()
    if (dress) { dress(); tuner.skip() }
    advance(dt)
    stage.render(sim.t, dt)
    tuner.after(ms, from)
    hear(dt)
  }

  // Everything that would stutter the first time it shows up shows up once, before anyone is looking.
  // A little at a time, so the page keeps answering while it happens.
  await bring(first)
  stage.ready(['walker1', 'walker2', 'walker3', ...LEADS.map(c => CAST[c].body), ...LEADS.map(c => CAST[c].hold.gun).filter(g => g !== null)])
  attract()
  const early = [...OWN[first], 'bloat', 'person'].map((k, i) => warm(k as Body['kind'], i))
  busMesh.visible = campMesh.visible = crate.visible = true
  storm.warm()
  storm.peek(true)
  await stage.study()
  stage.render(0, 0)
  storm.peek(false)
  storm.clear()
  for (const b of early) b.root.visible = false // kept, so their shaders stay
  ready = true
  void account.start()
  tuner.begin()
  requestAnimationFrame(frame)
  void (async () => { for (const p of PLACES) await bring(p); fetchFaces(LEADS); if (tuner.full) void enriching() })()

  // For checking the game by hand: jump ahead, with or without the autopilot, and look at the frame.
  Object.assign(window, { r9: {
    stage, tuner, wardrobe, fx, storm, sound, people, zeds, VIEW, hands, handOver, menu, account, finale, book, get run() { return run }, get sim() { return sim }, start, ride, attract, cards,
    freeze(on = true) { frozen = on },
    /** One frame by hand, for a page nobody is looking at. */
    tick(dt: number) { advance(dt); stage.render(sim.t, dt); hear(dt) },
    get overAt() { return endAt },
    /** Straight to a place, with someone. */
    at(place: Place, lead: Cls = 'pistol', more: Partial<Trip> = {}) { name ||= board.newName(); run ??= { id: 'check', name, score: 0, saved: 0, t: 0, at: 0, road: [], lead, streak: 0 }; enter({ ...trip(place, lead), ...more }, false) },
    skip(seconds: number, drive = true) {
      const was = demo
      for (let i = 0; i < seconds * 60 && sim.over === 'no'; i++) {
        clock += STEP
        if (sim.offer) { sim.pick(i % 3); cards.hide() }
        sim.step(STEP, drive ? pilot(sim, 0.75, clock) : { x: 0, z: 0 })
        for (const e of sim.events) react(e)
        sim.events.length = 0
        passAt = 0
        stage.eye.set(sim.ride ? sim.bus!.x + sim.bus!.dir * rideAhead() : sim.leader.x, 0.9, sim.leader.z)
        place(STEP); fx.step(STEP)
      }
      demo = was
      hud(STEP)
      stage.render(sim.t, STEP)
      return { t: sim.t, team: sim.team.length, zeds: sim.zeds.map(z => z.kind), over: sim.over, draws: stage.renderer.info.render.calls }
    },
  } })
}
