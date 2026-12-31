// The board everybody shares, without a network: what the game server takes in, what it turns away, and who is who.
//   node check/everyone.mjs
import desk from '../server/room'
import { add, belongs, blank, book, join, landed, pack } from '../src/book'
import { FIRST, given, LINES, mark, put, type Row, SECOND } from '../src/everyone'

declare const process: { exit(code: number): never }
let bad = 0
const expect = (ok: boolean, what: string) => { if (!ok) { bad++; console.error(`  ${what}`) } }
const store = new Map<string, unknown>(), open = new Set<string>()
const shared = {
  async set(k: string, v: unknown, o?: { public?: boolean }) { store.set(k, structuredClone(v)); if (o?.public) open.add(k) },
  async update<T>(k: string, f: (v: T | null) => T | undefined, o?: { public?: boolean }) { const v = f(structuredClone(store.get(k) ?? null) as T | null); if (v !== undefined) store.set(k, structuredClone(v)); if (o?.public) open.add(k); return (store.get(k) ?? null) as T | null },
  async increment(k: string, by = 1) { const n = ((store.get(k) as number) ?? 0) + by; store.set(k, n); return n },
}
let clock = Date.UTC(2026, 11, 29, 12), rooms = 0
/** A room, what the server said in it, and how long until it wakes up by itself. */
function room() {
  const out: { type?: string; board?: Row[] }[] = [], timers = new Map<string, number>()
  return { code: `R${rooms++}`, memory: {} as Record<string, never>, shared, now: () => clock++, timer: (n: string, ms: number) => { timers.set(n, ms) }, timers, out, send: (m: unknown) => { out.push(m as { type?: string }) } }
}
/** Opens a room, says each of these, and gives back what the server answered. */
async function tell(player: { id: string; name: string; handle: string | null }, ...said: unknown[]): Promise<{ type?: string; board?: Row[] }[]> {
  const r = room()
  for (const m of said) await desk.message(r, player, m as Record<string, unknown>)
  return r.out
}
const guest = (n: number) => ({ id: `guest-${n}`, name: `Guest ${1000 + n}`, handle: null }), ana = { id: 'ana', name: 'Rude <b>Words', handle: 'ana.silva' }
const trip = (o: object = {}) => ({ type: 'trip', name: 'Lucky Coyote', score: 4000, road: 'MSw', lead: 'pistol', ...o })
const board = () => store.get('board') as Row[]

const [a] = await tell(guest(1), trip({ key: 'secret-of-one' }))
expect(a?.type === 'kept' && a.board?.length === 1, 'A guest did not get on the board')
expect(board()[0]!.name === 'Lucky Coyote', 'A guest is not called by the name of their trip')
expect(open.has('board'), 'Nobody can read the board')
expect(!JSON.stringify(board()).includes('secret'), 'The board gives a secret away')
await tell(guest(1), trip({ key: 'secret-of-one', score: 3000, name: 'Dusty Yeti' }))
expect(board().length === 1 && board()[0]!.score === 4000 && board()[0]!.name === 'Dusty Yeti', 'A worse trip changed the best one, or made a second line')
await tell(guest(2), trip({ key: 'secret-of-two', score: 5000, road: 'WMS', name: 'Neon Fox' }))
expect(board().map(r => r.score).join() === '5000,4000', 'The board is not in order')
// Signing in brings the line along. Whatever they call themselves on their account stays there.
await tell(ana, trip({ key: 'secret-of-one', score: 1000, road: 'm' }))
expect(board().length === 2 && board()[1]!.k === 'pana' && board()[1]!.score === 4000 && board()[1]!.road === 'MSw', 'Whoever signed in lost the trip they had made')
expect(board()[1]!.name === 'Lucky Coyote', 'Somebody who signed in is not called by the name the game gave them')
await tell(ana, trip({ score: 9000, road: 'SWM', duo: true, day: '2026-12-29' }))
expect(board()[0]!.k === 'pana' && board()[0]!.duo === 1 && ![...store.keys()].some(k => k.startsWith('day.')), 'A trip on the road of the day is not on the one board there is')

const before = JSON.stringify([...store])
for (const [why, m] of Object.entries({
  'no score': trip({ score: 0 }), 'a broken score': trip({ score: 12.5 }), 'too many points': trip({ score: 1e9 }), 'a word for a score': trip({ score: '9000' }),
  'four stops': trip({ road: 'MSWM' }), 'the same stop twice': trip({ road: 'MMs' }), 'riding on after a fall': trip({ road: 'mSW' }), 'no road': trip({ road: '' }),
  'a made-up name': trip({ name: 'Rude Words' }), 'three words': trip({ name: 'Lucky Coyote Extra' }), 'a strange driver': trip({ lead: '<img>' }), 'nothing': null, 'a list': [], 'something else': { type: 'other' },
  'an empty wish': { type: 'wish', picks: ['nope'], text: '   ' },
})) { const [r] = await tell(guest(9), m); expect(r?.type !== 'kept', `It took ${why}`) }
expect(JSON.stringify([...store]) === before, 'Something that was turned away was kept')

// Whoever leaves half way is on the board too, as far as they got.
const line = (n: number) => board().find(r => r.k === mark(`secret-of-${n}`)), going = (n: number, score: number, road = 'm') => trip({ type: 'going', key: `secret-of-${n}`, score, road })
let r = room()
await desk.message(r, guest(5), going(5, 300))
await desk.message(r, guest(5), going(5, 800))
expect(!line(5) && !r.out.length, 'Somebody still playing is on the board already')
await desk.leave(r)
expect(line(5)?.score === 800 && line(5)?.road === 'm', 'Whoever closed the page is not on the board')
await desk.leave(r)
r = room()
await desk.message(r, guest(6), going(6, 700))
expect((r.timers.get('quiet') ?? 0) >= 60e3, 'Nobody looks after a page that went quiet')
await desk.timer(r)
expect(line(6)?.score === 700, 'Whoever went quiet is not on the board')
await desk.message(r, guest(6), going(6, 2500, 'Ms'))
await desk.leave(r)
expect(line(6)?.score === 2500 && board().filter(x => x.k === line(6)!.k).length === 1, 'Whoever came back is not where they got to')
r = room()
await desk.message(r, guest(7), going(7, 900))
await desk.message(r, guest(7), { type: 'over' })
await desk.leave(r)
await desk.timer(r)
expect(!line(7), 'A trip that was over went in twice')
r = room()
await desk.message(r, guest(8), going(8, 1e9))
await desk.leave(r)
expect(!line(8), 'It took a score nobody can have, from somebody who left')

const said = await tell(guest(4), { type: 'wish', picks: ['stops', 'line', 'x'], text: `Doc: "Again?"\n\u0007 ${'z'.repeat(900)}`, lang: 'pt', score: 7 }, { type: 'wish', picks: ['dead'], text: '' })
const wishes = [...store].filter(([k]) => /^wish\.\d/.test(k)).map(([, v]) => v as { picks: string[]; text: string; lang: string })
expect(said.length === 1 && wishes.length === 1, 'One room left more than one thing')
expect(wishes[0]!.picks.join() === 'stops,line' && wishes[0]!.text.length === 400 && wishes[0]!.text.startsWith('Doc: "Again?"\n') && wishes[0]!.lang === 'pt', 'A wish did not arrive as it was written')
expect(store.get('wish.count.stops') === 1 && !store.has('wish.count.dead'), 'The count of wishes is wrong')
expect(![...open].some(k => k.startsWith('wish')), 'Anybody can read what somebody asked for')

let rows: Row[] = []
for (let i = 0; i < LINES + 40; i++) rows = put(rows, { k: `g${i}`, name: 'Lucky Coyote', score: 100 + (i * 37) % 997, road: 'M', lead: 'smg', at: i })
expect(rows.length === LINES && rows.every((r, i) => !i || rows[i - 1]!.score >= r.score), 'The board grows for ever, or loses its order')
expect(new Set(Array.from({ length: 20000 }, (_, i) => mark(`secret ${i}`))).size === 20000, 'Two people would share a line')
expect(new Set([...FIRST, ...SECOND]).size === FIRST.length + SECOND.length, 'A word is in the lists twice')
expect(!/rude|words|silva/i.test(JSON.stringify([...store])), 'A name somebody chose for themselves got out')
expect(['', 'Lucky', 'Coyote Lucky', 'lucky coyote', 'Lucky  Coyote', 'Lucky <b>Coyote', null, {}].every(n => given(n) === '') && given('Lucky Coyote') === 'Lucky Coyote', 'Something that is not from the lists passes for a name')
// The name goes into the account with the first trip, and stays the same from then on.
add({ trips: 1, name: 'Lucky Coyote' })
add({ trips: 1, name: 'Dusty Yeti' })
expect(book().name === 'Dusty Yeti', 'Without an account, the name is not the one of the last trip')
belongs('ana')
let kept = join(blank(), pack()!)
landed(kept)
expect(book().name === 'Dusty Yeti', 'The name did not go into the account')
belongs(null)
add({ trips: 1, name: 'Neon Fox' })
belongs('ana')
kept = join(kept, pack()!)
landed(kept)
expect(book().name === 'Dusty Yeti' && book().trips === 3, 'The account forgot its name')
belongs(null)
expect(!book().name, 'Whoever comes next has the name of the one who left')
console.log(bad ? `everyone: ${bad} wrong` : `everyone: fine, the full board is ${Math.round(JSON.stringify(rows).length / 1024)} KB`)
process.exit(bad ? 1 : 0)
