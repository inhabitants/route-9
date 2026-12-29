// What the game keeps for everybody, on Patch: the board, and what people ask for. Nobody has to sign in for either.
// A page opens a room of its own, leaves one thing here and goes. The build turns this file into server/room.js.
// Read what people asked for with: pch game data shared borderless/route-9
import { clean, line, mark, put, type Row } from '../src/everyone'

interface Shared {
  set(key: string, value: unknown, o?: { public?: boolean }): Promise<void>
  update<T>(key: string, change: (value: T | null) => T | undefined, o?: { public?: boolean }): Promise<T | null>
  increment(key: string, by?: number): Promise<number>
}
interface Room { code: string; memory: { done?: boolean }; shared: Shared; now(): number; send(m: unknown, o?: { to?: string }): void }
interface Player { id: string; name: string | null; handle: string | null }

const PICKS = ['stops', 'dead', 'cards', 'line'], DAY = 864e5

async function trip(room: Room, player: Player, m: Record<string, unknown>): Promise<unknown> {
  // Only an account has a handle. Patch calls a guest "Guest 1234", and here they have the name of their trip.
  const known = player.handle ? clean(player.name ?? player.handle) || null : null, guest = typeof m['key'] === 'string' && m['key'].length > 8 ? mark(m['key'].slice(0, 80)) : ''
  const row = line(m, known || !guest ? `p${player.id}` : guest, known, room.now())
  if (!row) return null
  const into = (key: string) => room.shared.update<Row[]>(key, was => put(was ?? [], row, guest), { public: true })
  const board = await into('board'), day = m['day']
  // Whatever day it is where they are, it is not far from the one it is here.
  if (typeof day !== 'string' || !/^\d{4}-\d{1,2}-\d{1,2}$/.test(day)) return { board }
  const [y, mo, d] = day.split('-').map(Number) as [number, number, number]
  return Math.abs(Date.UTC(y, mo - 1, d, 12) - room.now()) < 2 * DAY ? { board, today: await into(`day.${day}`) } : { board }
}

async function wish(room: Room, m: Record<string, unknown>): Promise<unknown> {
  const asked = m['picks'], picks = PICKS.filter(p => Array.isArray(asked) && asked.includes(p))
  const text = typeof m['text'] === 'string' ? m['text'].replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim().slice(0, 400) : ''
  if (!picks.length && !text) return null
  for (const p of picks) await room.shared.increment(`wish.count.${p}`)
  const at = new Date(room.now()).toISOString(), score = m['score']
  await room.shared.set(`wish.${at.slice(0, 19).replace(/:/g, '')}.${room.code}`, { at, picks, text, lang: m['lang'] === 'pt' ? 'pt' : 'en', score: typeof score === 'number' && Number.isFinite(score) ? Math.floor(score) : 0 })
  return {}
}

export default {
  async message(room: Room, player: Player, m: Record<string, unknown> | null): Promise<void> {
    if (room.memory.done || !m || typeof m !== 'object') return
    room.memory.done = true // one thing a room
    const kept = m['type'] === 'trip' ? await trip(room, player, m) : m['type'] === 'wish' ? await wish(room, m) : null
    room.send(kept ? { type: 'kept', ...kept } : { type: 'no' }, { to: player.id })
  },
}
