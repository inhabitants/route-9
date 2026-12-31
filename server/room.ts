// What the game keeps for everybody, on Patch: the board, and what people ask for. Nobody has to sign in for either.
// A page opens a room of its own, leaves one thing here and goes. While somebody plays, another room hears how far they
// have got: if they leave half way, or go quiet, that goes on the board. The build turns this file into server/room.js.
// Read what people asked for with: pch game data shared borderless/route-9
import { line, mark, put, type Row } from '../src/everyone'

interface Shared {
  set(key: string, value: unknown, o?: { public?: boolean }): Promise<void>
  update<T>(key: string, change: (value: T | null) => T | undefined, o?: { public?: boolean }): Promise<T | null>
  increment(key: string, by?: number): Promise<number>
}
/** A line for the board, and who they were before they signed in. */
interface Going { row: Row; guest: string }
interface Room { code: string; memory: { done?: boolean; going?: Going | null }; shared: Shared; now(): number; timer(name: string, ms: number): void; send(m: unknown, o?: { to?: string }): void }
interface Player { id: string; handle: string | null }

const PICKS = ['stops', 'dead', 'cards', 'line']
/** How long without a point before they are taken for gone. A phone in a pocket never says goodbye. */
const QUIET = 90e3

function heard(room: Room, player: Player, m: Record<string, unknown>): Going | null {
  // Only an account has a handle. Neither that nor the name on it goes on the board: everybody there has a name the game gave them.
  const guest = typeof m['key'] === 'string' && m['key'].length > 8 ? mark(m['key'].slice(0, 80)) : ''
  const row = line(m, player.handle || !guest ? `p${player.id}` : guest, room.now())
  return row && { row, guest }
}
const keep = async (room: Room, { row, guest }: Going) => ({ board: await room.shared.update<Row[]>('board', was => put(was ?? [], row, guest), { public: true }) })
/** Nobody said how it ended. It counts as far as it went, and whoever comes back can still do better. */
async function gone(room: Room): Promise<void> {
  const { going } = room.memory
  if (!going) return
  room.memory.going = null
  await keep(room, going)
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
    if (m['type'] === 'going') {
      const going = heard(room, player, m)
      if (going) { room.memory.going = going; room.timer('quiet', QUIET) }
      return
    }
    room.memory.done = true // one thing a room
    if (m['type'] === 'over') { room.memory.going = null; return }
    const trip = m['type'] === 'trip' ? heard(room, player, m) : null
    const kept = trip ? await keep(room, trip) : m['type'] === 'wish' ? await wish(room, m) : null
    room.send(kept ? { type: 'kept', ...kept } : { type: 'no' }, { to: player.id })
  },
  leave: gone,
  timer: gone,
}
