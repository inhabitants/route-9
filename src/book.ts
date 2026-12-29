// What adds up from one trip to the next, and the badges it earns. It lives in this browser until somebody signs in,
// and then it moves to their account.
import { read, write } from './keep'
import type { Cls } from './sim'
import { num, t, type Word } from './words'

export type BadgeId = 'stop' | 'end' | 'full' | 'late' | 'streak' | 'duo' | 'rest' | 'days' | 'hundred' | 'all' | 'leads' | 'ten'
export interface Book {
  trips: number; stops: number; ends: number; bus: number; kills: number; rest: number; late: number; full: number; all: number; duo: number
  /** The longest streak and the best trip. */
  streak: number; best: number
  /** Days somebody caught the bus on the road of the day, and who has led a trip. */
  days: string[]; leads: Cls[]
  /** The name the game gave them. An account keeps the first one it gets. */
  name?: string
  /** When each badge was earned. */
  got: Partial<Record<BadgeId, number>>
  /** The last batch that went into an account, so the same trips never go in twice. */
  last?: string
}
const SUMS = ['trips', 'stops', 'ends', 'bus', 'kills', 'rest', 'late', 'full', 'all', 'duo'] as const
export const blank = (): Book => ({ trips: 0, stops: 0, ends: 0, bus: 0, kills: 0, rest: 0, late: 0, full: 0, all: 0, duo: 0, streak: 0, best: 0, days: [], leads: [], got: {} })

interface Badge { id: BadgeId; name: Word; how: Word; goal: number; have: (b: Book) => number; art: string }
const word = (s: string) => `<text x="50" y="${s.length > 2 ? 75 : 83}" text-anchor="middle"${s.length > 2 ? ' class="long"' : ''}>${s}</text>`
/** From the first stop to the ones that take a week. */
export const BADGES: Badge[] = [
  { id: 'stop', name: 'First stop', how: 'Catch the bus', goal: 1, have: b => b.stops, art: '<path fill-rule="evenodd" d="M22 16h56c7 0 11 4 11 11v45h-9v11H67V72H33v11H20V72h-9V27c0-7 4-11 11-11Zm-1 11v21h58V27Zm4 29v8h12v-8Zm38 0v8h12v-8Z"/>' },
  { id: 'end', name: 'The whole road', how: 'Ride through all three stops', goal: 1, have: b => b.ends, art: '<path d="M22 10h9v5h50L67 35l14 20H31v35h-9Z"/>' },
  { id: 'full', name: 'Nobody left behind', how: 'Five of you on the same bus', goal: 1, have: b => b.full, art: '<circle cx="50" cy="26" r="12"/><circle cx="22" cy="44" r="12"/><circle cx="78" cy="44" r="12"/><circle cx="33" cy="74" r="12"/><circle cx="67" cy="74" r="12"/>' },
  { id: 'late', name: 'The next bus', how: 'Miss one and catch another', goal: 1, have: b => b.late, art: '<path fill-rule="evenodd" d="M50 10a40 40 0 1 1 0 80 40 40 0 0 1 0-80Zm-5 15v29l22 14 5-8-17-11V25Z"/>' },
  { id: 'streak', name: 'On a roll', how: '40 in a row', goal: 40, have: b => b.streak, art: '<path d="M10 78 34 46 50 60 78 22l-14-2 6-12 30 6-6 30-12-5-30 42-16-14-16 22Z"/>' },
  { id: 'duo', name: 'Side by side', how: 'Finish a trip with two players', goal: 1, have: b => b.duo, art: '<path fill-rule="evenodd" d="M35 24a26 26 0 0 1 15 5 26 26 0 1 1 0 42 26 26 0 1 1-15-47Zm0 12a14 14 0 1 0 0 28 14 14 0 0 0 0-28Zm30 0a14 14 0 1 0 0 28 14 14 0 0 0 0-28Z"/>' },
  { id: 'rest', name: 'At rest', how: 'Lay five of the fallen to rest', goal: 5, have: b => b.rest, art: '<path fill-rule="evenodd" d="M24 82V42a26 26 0 0 1 52 0v40h10v8H14v-8Zm21-46v9h-9v9h9v16h10V54h9v-9h-9v-9Z"/>' },
  { id: 'days', name: 'Every day', how: 'Catch the bus on today\'s road, on three days', goal: 3, have: b => b.days.length, art: '<circle cx="50" cy="50" r="19"/><path d="M45 6h10v17H45ZM45 77h10v17H45ZM6 45h17v10H6ZM77 45h17v10H77ZM16 23l7-7 12 12-7 7ZM65 72l7-7 12 12-7 7ZM77 16l7 7-12 12-7-7ZM28 65l7 7-12 12-7-7Z"/>' },
  { id: 'hundred', name: 'Full house', how: '100 people on the bus', goal: 100, have: b => b.bus, art: word('100') },
  { id: 'all', name: 'All aboard', how: 'All eleven on the same trip', goal: 1, have: b => b.all, art: word('11') },
  { id: 'leads', name: 'Everybody drives', how: 'Start a trip with each of the eleven', goal: 11, have: b => b.leads.length, art: '<path fill-rule="evenodd" d="M50 8a42 42 0 1 1 0 84 42 42 0 0 1 0-84Zm0 11a31 31 0 0 0-30 24c18-6 42-6 60 0a31 31 0 0 0-30-24ZM19 54a31 31 0 0 0 25 26c0-14-8-24-25-26Zm62 0c-17 2-25 12-25 26a31 31 0 0 0 25-26Z"/>' },
  { id: 'ten', name: 'Route driver', how: 'Finish ten trips', goal: 10, have: b => b.ends, art: word('10') },
]

/** Two books read as one. */
export function join(a: Book, b: Book): Book {
  const out = { ...blank(), ...a, got: { ...a.got } }
  for (const k of SUMS) out[k] = (a[k] ?? 0) + (b[k] ?? 0)
  out.streak = Math.max(a.streak ?? 0, b.streak ?? 0)
  out.best = Math.max(a.best ?? 0, b.best ?? 0)
  if (a.name ?? b.name) out.name = a.name ?? b.name!
  out.days = [...new Set([...a.days ?? [], ...b.days ?? []])].slice(-60)
  out.leads = [...new Set([...a.leads ?? [], ...b.leads ?? []])]
  for (const [id, at] of Object.entries(b.got ?? {}) as [BadgeId, number][]) out.got[id] = Math.min(at, out.got[id] ?? at)
  for (const q of BADGES) if (!out.got[q.id] && q.have(out) >= q.goal) out.got[q.id] = Date.now()
  return out
}

/** `mine` waits here for an account. `sent` has left for one and nobody has answered yet. `kept` is the last copy of the account. */
const MINE = 'route9.book', SENT = 'route9.book.sent', KEPT = 'route9.book.kept'
const mine = (): Book => ({ ...blank(), ...read<Partial<Book>>(MINE, {}) })
const sent = (): Book | null => read<Book | null>(SENT, null)
let owner: string | null = null
const kept = (): Book => { const k = read<{ id: string; book: Book } | null>(KEPT, null); return k && k.id === owner ? k.book : blank() }
/** Everything whoever is playing has done. */
export const book = (): Book => { const s = sent(); return join(s ? join(kept(), s) : kept(), mine()) }

/** One stop more. Says which badges it earned. */
export function add(now: Partial<Book>): BadgeId[] {
  const was = book().got
  // Without an account every trip has a name of its own, and the last one is on their line of the board.
  write(MINE, { ...join(mine(), { ...blank(), ...now }), ...(now.name ? { name: now.name } : {}) })
  const is = book().got
  return BADGES.filter(b => is[b.id] && !was[b.id]).map(b => b.id)
}

/** Whose account this is. What was played before they signed in goes with them. */
export function belongs(id: string | null): void { owner = id }
/** Takes everything that is waiting, to be put in an account. Null when nothing is. */
export function pack(): Book | null {
  const was = sent()
  if (was) return was
  const b = mine()
  if (!b.trips && !b.stops && !b.kills) return null
  b.last = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  write(SENT, b)
  write(MINE, blank())
  return b
}
/** The account has it. */
export function landed(b: Book): void { write(SENT, null); if (owner) write(KEPT, { id: owner, book: b }) }

const plate = (b: Badge, on: boolean) => `<svg class="plate${on ? '' : ' off'}" viewBox="0 0 100 100" aria-hidden="true"><circle class="disc" cx="50" cy="50" r="${on ? 50 : 47}"/><g transform="translate(22 22) scale(.56)">${b.art}</g></svg>`
export const badgesHtml = (): string => {
  const b = book()
  return `<ul class="badges">${BADGES.map(q => { const on = !!b.got[q.id], n = Math.min(q.goal, q.have(b)); return `<li class="${on ? 'on' : ''}">${plate(q, on)}<p><b>${t(q.name)}</b><span>${t(q.how)}</span></p>${on || q.goal < 2 ? '' : `<em>${num(n)}/${num(q.goal)}</em>`}</li>` }).join('')}</ul>`
}
export const count = (): string => `${BADGES.filter(b => book().got[b.id]).length}/${BADGES.length}`
/** The ones a stop has just earned, for its last screen. */
export const newHtml = (ids: BadgeId[]): string => ids.length ? `<div class="earned">${BADGES.filter(b => ids.includes(b.id)).map(b => `<p>${plate(b, true)}<span>${t('New badge')}<b>${t(b.name)}</b></span></p>`).join('')}</div>` : ''
