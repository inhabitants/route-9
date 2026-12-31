// The foot decides. It comes down, stays where it came down while the body goes over it, and only then leaves.
// Hip, knee and ankle are worked out backwards from there, whichever way the body happens to be looking.
import * as THREE from 'three'

type V = THREE.Vector3
const { sin, cos, min, max, hypot, atan2, acos, sqrt, exp, abs, PI } = Math
const clamp = (x: number, a = 0, b = 1): number => max(a, min(b, x))
const ease = (x: number): number => { const k = clamp(x); return k * k * (3 - 2 * k) }
const mix = (a: number, b: number, k: number): number => a + (b - a) * k
const wrap = (a: number): number => a - Math.round(a / (2 * PI)) * 2 * PI
const part = (x: number): number => x - Math.floor(x)

/** How much more of a running step is behind the body than ahead of it. */
const PUSH = 0.21
/** How much of the speed of the body the foot still has when it comes down. */
const RETURN = 0.4
/** Standing, a leg is straight. Nobody walks like that, and nobody runs like that at all: how much lower the hips go, against the leg. */
const CROUCH = { walk: 0.02, run: 0.07 }
/** How far an ankle goes: toes up, and toes down. */
const UPWARD = 0.5, DOWNWARD = 0.85

/** One leg: from the hip bone to the hip, on to the knee, on to the ankle, and from the ankle to the heel, the tip and the middle of the sole. */
export interface Leg { hip: V; thigh: V; shin: V; heel: V; toe: V; mid: V }
/** Both of them, the left one first, where the hips are, and how high a leg is. */
export interface Pair { legs: [Leg, Leg]; hips: V; tall: number }
/** How somebody walks. `stride`: metres from one left foot to the next at `pace`. Without it, whatever legs that long would do. */
export interface Walk { lift: number; bounce: number; stride?: number; pace?: number }

interface Foot {
  down: boolean
  /** Where the middle of the sole is, or would be if the foot were flat, and which way it points. In the world. */
  x: number; z: number; yaw: number
  /** How high its lowest end is, and how far the tip is up. Below zero it is the heel that is up. */
  high: number; tip: number
  /** How far into the step it is, from what moment of the cycle, how much of the way it has gone, and how it left. */
  u: number; from: number; gone: number; high0: number; tip0: number
  /** How far the shin leans forward over it. */
  shin: number
}

const P = new THREE.Vector3(), H = new THREE.Vector3(), T = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0), E = new THREE.Euler(0, 0, 0, 'ZYX')
/** What a leg comes to: hip forward, hip sideways, knee. */
const bend = { a: 0, b: 0, k: 0 }

export class Legs {
  /** Left leg ahead is 1, right leg ahead is -1. */
  s = 0
  /** How far the hips turn to where the feet are going, away from where the eyes are. */
  turn = 0
  /** Which way it is going, seen from the body: sideways and ahead, 1 at most. */
  readonly way = { x: 0, z: 0 }
  /** What speeding up, stopping and turning do to somebody on two legs. */
  readonly pull = { x: 0, z: 0 }
  /** Feet that came down in this frame, in the world. */
  readonly landed: { x: number; z: number; face: number }[] = []
  private feet: [Foot, Foot] = [this.foot(), this.foot()]
  private phase = Math.random()
  private duty = 0.62
  private vx = 0
  private vz = 0
  private x = 0
  private z = 0
  private yaw = 0
  private size = 1
  private long = 1
  /** Where it goes against where the hips point: 1 is forward, -1 is backwards. */
  private fore = 1
  private back = false
  private walking = false
  private lost = true
  private low = 0
  private hipsAt = new THREE.Vector3()
  private hipsBy = new THREE.Quaternion()
  private aims: [V, V] = [new THREE.Vector3(), new THREE.Vector3()]

  constructor(private pair: Pair, private walk: Walk) {}

  private foot(): Foot { return { down: true, x: 0, z: 0, yaw: 0, high: 0, tip: 0, u: 0, from: 0, gone: 0, high0: 0, tip0: 0, shin: 0 } }
  /** Nobody was looking, or it was lying down: next time it starts from standing. */
  forget(): void { this.lost = true; this.landed.length = 0 }

  /** Where the middle of a sole is when it stands still, in the world. `near` 0..1 brings the feet together. */
  private home(i: 0 | 1, near = 0): [number, number] {
    const l = this.pair.legs[i], x = (l.hip.x + l.thigh.x + l.shin.x + l.mid.x) * (1 - near), z = this.pair.hips.z + l.hip.z + l.thigh.z + l.shin.z + l.mid.z, a = this.yaw + this.turn, k = this.size
    return [this.x + (x * cos(a) + z * sin(a)) * k, this.z + (z * cos(a) - x * sin(a)) * k]
  }

  /** The first half of a frame: how far it went, and what that asks of the feet. `carried`: something else is moving it. */
  step(dt: number, root: THREE.Object3D, carried: boolean): void {
    const dx = root.position.x - this.x, dz = root.position.z - this.z, d = hypot(dx, dz), leg = this.pair.tall
    this.x = root.position.x; this.z = root.position.z; this.yaw = root.rotation.y; this.size = root.scale.x
    this.landed.length = 0
    if (this.lost || d > 1.5) {
      this.lost = this.walking = this.back = false
      this.vx = this.vz = this.turn = this.low = this.way.x = this.way.z = this.pull.x = this.pull.z = this.s = 0
      for (const i of [0, 1] as const) { const [x, z] = this.home(i); Object.assign(this.feet[i], this.foot(), { x, z, yaw: this.yaw }) }
      return
    }
    if (carried) { for (const f of this.feet) { f.x += dx; f.z += dz } }
    if (dt <= 0) return
    const k = 1 - exp(-dt * 18), ax = this.vx, az = this.vz, gone = carried ? 0 : d / this.size
    this.vx += ((carried ? 0 : dx / dt) - this.vx) * k; this.vz += ((carried ? 0 : dz / dt) - this.vz) * k
    const v = hypot(this.vx, this.vz) / this.size, dir = v > 0.05 ? wrap(atan2(this.vx, this.vz) - this.yaw) : 0, go = ease((v - 0.15) / 0.8), slow = 1 - exp(-dt * 10)
    this.way.x += (sin(dir) * go - this.way.x) * slow; this.way.z += (cos(dir) * go - this.way.z) * slow
    const cy = cos(this.yaw), sy = sin(this.yaw), gx = (this.vx - ax) / dt, gz = (this.vz - az) / dt
    this.pull.x += (gx * cy - gz * sy - this.pull.x) * slow; this.pull.z += (gz * cy + gx * sy - this.pull.z) * slow
    // Hips go where the feet go, as far as a waist turns. Past that it is walking backwards.
    if (v > 0.3) this.back = abs(dir) > (this.back ? 1.7 : 2)
    const want = v > 0.3 ? clamp(wrap(this.back ? dir - PI : dir), -0.95, 0.95) * go : 0
    this.turn += (want - this.turn) * (1 - exp(-dt * 11))
    this.fore += (clamp(cos(dir - this.turn) * 1.6, -1, 1) - this.fore) * slow

    // More speed is a longer step first, and only then a quicker one.
    const w = this.walk, long = this.long = w.stride ? min(w.stride, leg * 3) * (0.42 + 0.58 * v / w.pace!) : leg * (0.95 + 1.37 * v / sqrt(9.8 * leg))
    this.duty += (clamp(leg * 0.94 / long, 0.22, 0.62) - this.duty) * (1 - exp(-dt * 9))
    const D = this.duty, was = this.walking
    this.walking = v > (was ? 0.2 : 0.35)
    if (this.walking && !was) {
      // Whoever is already in the air goes on. Otherwise the foot that was left behind goes first.
      const [a, b] = this.feet, behind = (f: Foot) => (f.x - this.x) * this.vx + (f.z - this.z) * this.vz, i = !a.down ? 0 : !b.down ? 1 : behind(a) < behind(b) ? 0 : 1, f = this.feet[i]
      this.duty = max(D, 0.6)
      this.phase = part((f.down ? this.duty : mix(this.duty, 1, f.u)) - i * 0.5)
      if (!f.down) f.from = this.duty
    }
    if (this.walking) this.phase = part(this.phase + gone / long)
    this.s = cos(2 * PI * (this.phase + 0.25 - this.duty / 2)) * this.fore * go

    for (const i of [0, 1] as const) {
      const f = this.feet[i], at = part(this.phase + i * 0.5)
      if (this.walking) {
        if (f.down) { if (at >= this.duty) this.leave(i, at) } else f.u = max(f.u, at < f.from - 0.02 ? 1 : (at - f.from) / (1 - f.from))
      } else if (!f.down) f.u += dt / 0.2; else if (this.feet[1 - i]!.down) {
        // Standing, but not where it would stand, or not the way it is looking: one small step, one foot at a time.
        const off = this.off(i)
        if (off > 1 && off >= this.off(i ? 0 : 1)) this.leave(i, this.duty)
      }
      if (f.down) this.rest(f, at, go, dt); else this.swing(i, f, go, v, dt)
    }
  }

  /** How badly a foot would rather be somewhere else. From 1 on it goes. */
  private off(i: 0 | 1): number { const f = this.feet[i], [x, z] = this.home(i); return max(hypot(f.x - x, f.z - z) / this.size / this.pair.tall / 0.15, abs(wrap(this.yaw + this.turn - f.yaw)) / 0.6) }
  private leave(i: 0 | 1, at: number): void { const f = this.feet[i]; f.down = false; f.u = f.gone = 0; f.from = min(at, 0.97); f.high0 = f.high; f.tip0 = f.tip }
  /** Heel first and tip last on the way ahead, the other way round on the way back. */
  private touch(go: number): number { return mix(-0.22, mix(0.3, 0.14, this.air()), (this.fore + 1) / 2) * go }
  /** How much of this is running. */
  private air(): number { return ease((0.56 - this.duty) / 0.14) }

  /** A foot on the ground: it does not go anywhere. It only rolls. */
  private rest(f: Foot, at: number, go: number, dt: number): void {
    const q = this.walking ? at / this.duty : 0.4, off = mix(0.12, -0.6, (this.fore + 1) / 2) * go
    const roll = this.touch(go) * (1 - ease(q / 0.22)) + off * ease((q - 0.5) / 0.5)
    f.tip += (min(roll, UPWARD - f.shin) - f.tip) * (1 - exp(-dt * 28)); f.high = 0
  }
  /** A foot in the air: from where it left to where the body is going to need it. */
  private swing(i: 0 | 1, f: Foot, go: number, v: number, dt: number): void {
    // It comes down already moving back under the body: whoever waits for the ground with the foot out in front has a leg too short.
    const u = f.u = min(1, f.u), all = ease(u) - RETURN * go * (1 - f.from) * (u * u - u * u * u), some = all >= 0.999 ? 1 : (all - f.gone) / (1 - f.gone), w = this.walk
    f.gone = all
    const [x, z] = this.goal(i, u), dx = (x - f.x) * some, dz = (z - f.z) * some, much = min(1, (2.8 * v + 2.5) * this.size * dt / max(1e-6, hypot(dx, dz)))
    f.x += dx * much; f.z += dz * much
    f.yaw += wrap(this.yaw + this.turn - f.yaw) * min(1, some * 1.5)
    f.high = f.high0 * (1 - ease(u * 1.4)) + (this.walking ? w.lift * (0.35 + 0.65 * go) : 0.07 * this.pair.tall) * sin(PI * u ** mix(0.85, 0.76, go))
    // The foot hangs from the shin until it has to get ready for the ground.
    const hang = mix(f.tip0, this.touch(go), ease(u * 1.25)) - 0.3 * go * sin(PI * min(1, u * 1.5)), want = clamp(hang, -DOWNWARD - f.shin, UPWARD - f.shin)
    f.tip += (mix(want, this.touch(go), ease((u - 0.75) / 0.25)) - f.tip) * (1 - exp(-dt * 30))
    if (u >= 1) { f.down = true; f.high = 0; this.landed.push({ x: f.x, z: f.z, face: f.yaw }) }
  }
  /** Where the step is going to end: ahead of where the body will be by then, by a little less than half of what it covers on one foot. The rest is behind it, pushing. */
  private goal(i: 0 | 1, u: number): [number, number] {
    const v = hypot(this.vx, this.vz), run = ease(v / this.size / 3), [hx, hz] = this.home(i, this.walking ? run * 0.3 : 0)
    if (!this.walking || v < 0.05) return [hx, hz]
    const left = (1 - u) * (1 - this.feet[i].from) * this.long * this.size + this.duty * this.long * this.size * (0.5 - PUSH * run)
    return [hx + this.vx / v * left, hz + this.vz / v * left]
  }

  // ---------- one leg ----------
  /** How the foot lies, seen from the root. */
  private lies(f: Foot, to: THREE.Quaternion): THREE.Quaternion { return to.setFromAxisAngle(UP, f.yaw - this.yaw).multiply(Q2.setFromAxisAngle(X, -f.tip)) }
  /** Where the ankle is when the foot is like that: it turns over the heel or over the tip, and that point stays. */
  private ankle(i: 0 | 1, to: V): V {
    const f = this.feet[i], l = this.pair.legs[i], on = f.tip > 0 ? l.heel : l.toe, c = cos(this.yaw), s = sin(this.yaw), dx = (f.x - this.x) / this.size, dz = (f.z - this.z) / this.size
    to.copy(on).sub(l.mid).applyQuaternion(Q.setFromAxisAngle(UP, f.yaw - this.yaw))
    to.x += dx * c - dz * s; to.y = f.high; to.z += dz * c + dx * s
    return to.sub(P.copy(on).applyQuaternion(this.lies(f, Q)))
  }
  /** Bend a leg until the ankle is there. Says how it bent in `bend`. A `soft` leg gets there without ever snapping straight. */
  private solve(i: 0 | 1, to: V, soft: number): void {
    const l = this.pair.legs[i], u = l.thigh, w = l.shin, t = H.copy(to).sub(this.hipsAt).applyQuaternion(Q.copy(this.hipsBy).invert()).sub(l.hip)
    const all = u.length() + w.length(), far = t.length(), from = all * 0.9, room = all * 0.085
    if (soft && far > from) t.multiplyScalar(mix(1, (from + room * (1 - exp((from - far) / room))) / far, soft))
    const A = u.y * w.y + u.z * w.z, B = u.z * w.y - u.y * w.z, C = (t.lengthSq() - u.lengthSq() - w.lengthSq()) / 2 - u.x * w.x
    const k = clamp(atan2(B, A) + acos(clamp(C / hypot(A, B), -1, 1)), 0, 2.6) // a knee only bends one way
    const ey = u.y + w.y * cos(k) - w.z * sin(k), ez = u.z + w.y * sin(k) + w.z * cos(k), ex = u.x + w.x
    t.multiplyScalar(hypot(ex, ey, ez) / max(1e-4, t.length()))
    const a = atan2(ey, ez) + acos(clamp(t.z / hypot(ey, ez), -1, 1)), y = ey * cos(a) - ez * sin(a)
    bend.a = wrap(a); bend.b = wrap(atan2(t.y, t.x) - atan2(y, ex)); bend.k = k
  }

  /** The second half: the hips are where they want to be, and the legs follow. Lowers the hips when a foot would not reach. */
  stand(dt: number, hips: THREE.Bone, bones: THREE.Bone[]): void {
    const { pair, walk: w } = this, v = hypot(this.vx, this.vz) / this.size, go = ease((v - 0.15) / 0.8), D = this.duty, beat = cos(4 * PI * (this.phase - D / 2))
    // On a walk the body is highest over the foot. On a run it is lowest there: that is where the weight comes down.
    const bounce = w.bounce * go * mix(beat * 0.35, 0.2 - beat * 0.5, this.air())
    this.hipsBy.copy(hips.quaternion); this.hipsAt.set(hips.position.x, pair.hips.y + bounce - go * mix(CROUCH.walk, CROUCH.run, this.air()) * pair.tall, hips.position.z)
    let need = 0
    const long = (l: Leg) => l.thigh.length() + l.shin.length()
    for (const i of [0, 1] as const) {
      const f = this.feet[i], l = pair.legs[i], to = this.ankle(i, this.aims[i]), hip = T.copy(l.hip).applyQuaternion(this.hipsBy).add(this.hipsAt), reach = long(l) * mix(0.9995, 0.98, go)
      // Left behind, the heel comes up before the hips go down.
      for (let n = 0; n < 4 && f.down && this.walking && part(this.phase + i * 0.5) > this.duty * 0.35 && f.tip > -0.95; n++) {
        const over = hip.distanceTo(to) - reach, was = f.tip
        if (over <= 0.001) break
        f.tip -= clamp(over / 0.15, 0.02, 0.12)
        if (hip.distanceTo(this.ankle(i, to)) > over + reach) { f.tip = was; this.ankle(i, to); break }
      }
      // And a knee only folds so far.
      if (!f.down) to.y = min(to.y, hip.y - sqrt(max(0, (0.58 * long(l)) ** 2 - (hip.x - to.x) ** 2 - (hip.z - to.z) ** 2)))
      const top = to.y + sqrt(max(0, reach * reach - (hip.x - to.x) ** 2 - (hip.z - to.z) ** 2))
      need = max(need, (hip.y - top) * (f.down ? 1 : ease((f.u - 0.5) / 0.5)))
    }
    this.low += (min(pair.tall * 0.2, need) - this.low) * (1 - exp(-dt * (need > this.low ? 32 : 12)))
    this.hipsAt.y -= this.low
    for (const i of [0, 1] as const) {
      const f = this.feet[i], l = pair.legs[i], to = this.aims[i], over = T.copy(l.hip).applyQuaternion(this.hipsBy).add(this.hipsAt).distanceTo(to) - long(l)
      this.solve(i, to, f.down ? 0 : go * (1 - ease((f.u - 0.8) / 0.2)))
      const q = i ? 9 : 7
      bones[q]!.quaternion.setFromEuler(E.set(bend.a, 0, bend.b))
      bones[q + 1]!.rotation.set(bend.k, 0, 0)
      const shin = T.set(0, -1, 0).applyEuler(E.set(bend.a + bend.k, 0, bend.b)).applyQuaternion(this.hipsBy), c = f.yaw - this.yaw
      f.shin = atan2(-(shin.x * sin(c) + shin.z * cos(c)), -shin.y)
      bones[i ? 12 : 11]!.quaternion.setFromEuler(E.set(bend.a + bend.k, 0, bend.b)).premultiply(this.hipsBy).invert().multiply(this.lies(f, Q))
      // Out of reach, and the body is not on its way to it: it has to come along now.
      const at = part(this.phase + i * 0.5)
      if (f.down && this.walking && over > pair.tall * (at < this.duty / 2 ? 0.14 : 0.04)) this.leave(i, at)
    }
    hips.position.y = this.hipsAt.y
  }
}

/** Two directions of leaning and a turn of the hips, in that order. */
export function hipsTurn(to: THREE.Quaternion, ahead: number, side: number, turn: number, roll: number): THREE.Quaternion {
  return to.setFromEuler(E.set(ahead, 0, -side)).multiply(Q2.setFromAxisAngle(UP, turn)).multiply(Q2.setFromEuler(E.set(0, 0, roll)))
}
