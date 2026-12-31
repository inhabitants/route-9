// On Patch there is somebody at the desk: who is playing, what they have kept, and how far everybody else got.
// Anywhere else this whole file says nothing, and the game keeps its books in the browser.
import type { Line, Run } from './board'
import * as book from './book'
import { given, LETTER, LINES, mark, type Row } from './everyone'
import { read, write } from './keep'
import type { Place } from './places'
import type { Cls } from './sim'

interface Player { id: string }
interface Room { send: (m: unknown) => void; leave: () => void; on: (type: 'message' | 'status' | 'close', f: (message: unknown) => void) => void }
interface Desk extends EventTarget {
  getPlayer: () => Promise<Player | null>
  signIn: (o: { reason: string }) => Promise<Player | null>
  saves: { get: (k: string) => Promise<unknown>; update: <T>(k: string, f: (v: T | null) => T | undefined) => Promise<T | null> }
  shared: { get: (k: string) => Promise<unknown> }
  rooms: { create: (o: { max: number; keep: number; mode: string }) => Promise<Room> }
  track?: (name: string, props?: Record<string, string | number | boolean>) => void
}
const desk = (): Desk | null => (window as unknown as { patch?: Desk }).patch ?? null

/** When they left to sign in, and the secret that makes a line on the board theirs while they have no account. */
const BACK = 'route9.back', KEY = 'route9.key'
export type Pick = 'stops' | 'dead' | 'cards' | 'line'
export const PICKS: Pick[] = ['stops', 'dead', 'cards', 'line']

const road = (r: Run['road']): string => r.map(s => s.out ? LETTER[s.place].toUpperCase() : LETTER[s.place]).join('')
const PLACE = Object.fromEntries(Object.entries(LETTER).map(([p, l]) => [l, p])) as Record<string, Place>
const show = (r: Row): Line => ({ id: r.k, name: given(r.name), score: r.score, lead: r.lead as Cls, road: [...r.road].map(l => ({ place: PLACE[l.toLowerCase()] ?? 'meadow', out: l !== l.toLowerCase() })), ...(r.duo ? { duo: true } : {}) })

export class Account {
  private player: Player | null = null
  /** Everybody's best trips. Null until somebody answers. */
  world: Line[] | null = null
  /** They have just come back from signing in, to see their things kept. */
  returned = false
  private busy: Promise<void> = Promise.resolve()

  /** Open for as long as a trip lasts. When it closes without a word, the game server knows they left. */
  private seat: Promise<Room | null> | null = null

  constructor(private changed: () => void) {}
  /** Is there anybody to keep things for us here. */
  get open(): boolean { return !!desk() }
  /** The name the game gave them, kept in their account. Never the one they signed in with. */
  get name(): string { return this.player ? given(book.book().name) : '' }
  get known(): boolean { return !!this.player }
  /** Which line on the board is theirs. */
  get me(): string { const key = read(KEY, ''); return this.player ? `p${this.player.id}` : key ? mark(key) : '' }

  async start(): Promise<void> {
    const d = desk()
    if (!d) return
    d.addEventListener?.('playerchange', () => { void this.who() })
    void this.look()
    await this.who()
  }
  private async who(): Promise<void> {
    try { this.player = await desk()!.getPlayer() } catch { this.player = null }
    book.belongs(this.player?.id ?? null)
    if (this.player && Date.now() - read(BACK, 0) < 15 * 60e3) this.returned = true
    if (this.player) write(BACK, 0)
    this.changed()
    await this.sync()
  }
  /** Asks them to sign in. Patch loads the game again when they do, so a note stays behind. */
  async join(reason: string): Promise<void> {
    write(BACK, Date.now())
    try { if (!await desk()!.signIn({ reason })) write(BACK, 0) } catch { write(BACK, 0) }
  }

  /** Whatever was played goes into the account, one batch at a time. */
  sync(): Promise<void> { return this.busy = this.busy.then(() => this.carry()) }
  private async carry(): Promise<void> {
    const d = desk()
    if (!d || !this.player) return
    try {
      const batch = book.pack()
      const put = batch && await d.saves.update<book.Book>('book', was => was?.last === batch.last ? undefined : { ...book.join(was ?? book.blank(), batch), last: batch.last! })
      const now = put || await d.saves.get('book') as book.Book | null
      if (now) book.landed(now)
      this.changed()
    } catch { /* offline, or the account is not answering: it stays here and goes next time */ }
  }

  /** The board as it is now. Others go on it while somebody plays. */
  async look(): Promise<void> {
    if (this.open) try { this.world = ((await desk()!.shared.get('board') ?? []) as Row[]).map(show); this.changed() } catch { /* no board for now */ }
  }
  /** Where a score stands among everybody else's best. 0 off the board. */
  rank(rows: Line[], score: number): number {
    const n = rows.filter(r => r.id !== this.me && r.score >= score).length + 1
    return n <= LINES ? n : 0
  }

  /** Leaves one thing with the game server, in a room of its own, and waits for it to say it has it. */
  private async leave(what: Record<string, unknown>): Promise<Record<string, unknown> | null> {
    const d = desk()
    if (!d) return null
    let room: Room | null = null
    try {
      const here = room = await d.rooms.create({ max: 1, keep: 0, mode: 'desk' })
      return await new Promise(done => {
        const late = setTimeout(() => done(null), 9000)
        here.on('message', m => { const a = m as Record<string, unknown> | null; clearTimeout(late); done(a?.['type'] === 'kept' ? a : null) })
        here.send(what)
      })
    } catch { return null } finally { room?.leave() }
  }
  /** What the game server needs to know of a trip, and who made it. */
  private told(run: Run): Record<string, unknown> {
    if (!this.player && !read(KEY, '')) write(KEY, crypto.randomUUID())
    const key = read(KEY, '')
    return { name: this.name || run.name, score: run.score, road: road(run.road), lead: run.lead, duo: !!run.duo, ...(key ? { key } : {}) }
  }
  /** A trip as it stands. If nobody comes back to it, the game server puts it on the board by itself. */
  async going(run: Run): Promise<void> {
    const d = desk()
    if (!d) return
    // A room that closes with the last one out never gets to say who left, so this one waits a little.
    const seat = this.seat ??= d.rooms.create({ max: 1, keep: 3, mode: 'trip' }).then(room => {
      const lost = () => { if (this.seat === seat) this.seat = null }
      room.on('status', () => { /* whoever is playing alone does not need to hear about the line */ })
      room.on('close', lost)
      return room
    }).catch(() => { this.seat = null; return null })
    try { (await seat)?.send({ type: 'going', ...this.told(run) }) } catch { /* the next one tries again */ }
  }
  /** A trip is over: it goes on the board, with an account or without one. */
  async post(run: Run): Promise<void> {
    if (!this.open) return
    const seat = this.seat
    this.seat = null
    if (this.player) await this.sync() // the account may already have a name for them
    const what = this.told(run), key = what['key'], a = await this.leave({ type: 'trip', ...what }), room = await seat
    // If that did not arrive, the last thing they said on the way counts.
    try { if (a) room?.send({ type: 'over' }); room?.leave() } catch { /* already gone */ }
    if (!a) return
    if (this.player && key) write(KEY, '') // that line is theirs by name now
    if (Array.isArray(a['board'])) this.world = (a['board'] as Row[]).map(show)
    this.changed()
  }
  /** What somebody would like to see in the game. */
  async wish(picks: Pick[], text: string, about: { lang: string; score: number }): Promise<boolean> {
    const sent = !!await this.leave({ type: 'wish', picks, text, ...about })
    if (sent) this.track('wish_sent', { ...Object.fromEntries(PICKS.map(p => [p, picks.includes(p)])), wrote: !!text })
    return sent
  }
  /** Did they play here before they signed in: their line on the board is not in their account yet. */
  get claims(): boolean { return this.known && !!read(KEY, '') }
  track(name: string, props?: Record<string, string | number | boolean>): void { desk()?.track?.(name, props) }
}
