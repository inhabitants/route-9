// Scores stay on this machine. The second monitor is the same file opened with ?board.
import { type Place, PLACES, STOP } from './places'
import { type Cls, LEADS } from './sim'

/** One trip down the road. It is saved at every stop, so a trip is one line on the board however long it gets. */
export interface Run { id: string; plate: string; score: number; saved: number; t: number; at: number; road: { place: Place; score: number; out: boolean }[]; lead: Cls; streak: number }
export interface Best { plate: string; score: number; lead: Cls; at: number }
interface Day { day: string; saved: number; kills: number; trips: number }
const KEY = 'route9.trips', BEST = 'route9.best', CAMP = 'route9.camps', DAY = 'route9.day', FACES = 'route9.faces', TURN = 'route9.turn', DAILY = 'route9.today'
const ROWS = 8
const wire = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('route9')

const read = <T>(k: string, or: T): T => { try { return (JSON.parse(localStorage.getItem(k) ?? '') as T) ?? or } catch { return or } }
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private window: the board just does not persist */ } }
const num = (n: number) => n.toLocaleString('en-US')

/** No typing in a queue: every trip gets a licence plate. No vowels, so it never spells a word. */
export function newPlate(): string {
  const L = 'BCDFGHJKLMNPRSTVWXZ', pick = () => L[Math.floor(Math.random() * L.length)]
  return `${pick()}${pick()}${pick()} ${String(Math.floor(Math.random() * 900) + 100)}`
}
export const top = (): Run[] => read<Run[]>(KEY, [])
export const best = (): Partial<Record<Place, Best>> => read(BEST, {})

/** Saves the trip as it stands. Says where it landed (1 = first, 0 = off the board) and whether this stop has never been played better. */
export function save(run: Run, kills: number): { rank: number; record: boolean } {
  const list = [...top().filter(r => r.id !== run.id), run].sort((a, b) => b.score - a.score || a.at - b.at), rank = list.indexOf(run) + 1
  write(KEY, list.slice(0, ROWS))
  const here = run.road[run.road.length - 1]!, all = best(), was = all[here.place], record = here.score > (was?.score ?? 0)
  if (record) { all[here.place] = { plate: run.plate, score: here.score, lead: run.lead, at: run.at }; write(BEST, all) }
  const d = today()
  write(DAY, { ...d, saved: d.saved + run.saved, kills: d.kills + kills, trips: d.trips + (run.road.length === 1 ? 1 : 0) })
  wire?.postMessage({ type: 'run', id: run.id })
  return { rank: rank <= ROWS ? rank : 0, record: record && !!was }
}
const date = (): string => { const now = new Date(); return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}` }
function today(): Day {
  const day = date(), d = read<Day | null>(DAY, null)
  return d?.day === day ? d : { day, saved: 0, kills: 0, trips: 0 }
}

/** The road of the day: the date decides where it starts, who drives and who is out there, so everyone gets the same one until midnight. */
export interface Daily { day: string; seed: number; place: Place; lead: Cls }
export function daily(): Daily {
  const day = date(), n = Math.floor(Date.UTC(...(day.split('-').map((v, i) => Number(v) - (i === 1 ? 1 : 0)) as [number, number, number])) / 864e5)
  return { day, seed: Math.imul(n, 0x9e3779b1) >>> 0, place: PLACES[n % PLACES.length]!, lead: LEADS[(n * 7 + 3) % LEADS.length]! }
}
/** Its own board, wiped every midnight. */
export const topToday = (): Run[] => { const t = read<{ day: string; runs: Run[] } | null>(DAILY, null); return t?.day === date() ? t.runs : [] }
export function saveToday(run: Run): number {
  const list = [...topToday().filter(r => r.id !== run.id), run].sort((a, b) => b.score - a.score || a.at - b.at)
  write(DAILY, { day: date(), runs: list.slice(0, ROWS) })
  wire?.postMessage({ type: 'run', id: run.id })
  return list.indexOf(run) + 1
}

/** Whoever fell leaves a camp at that stop, and does not leave it. The next player there finds both. */
export interface Camp { plate: string; n: number; lead?: Cls }
export const camp = (p: Place): Camp | null => read<Partial<Record<Place, Camp | null>>>(CAMP, {})[p] ?? null
export const setCamp = (p: Place, c: Camp | null) => write(CAMP, { ...read(CAMP, {}), [p]: c })
/** Whose turn it is: every new trip starts somewhere else, with someone else. */
export const turn = (): number => read(TURN, 0)
export const nextTurn = () => write(TURN, turn() + 1)
/** The board draws no 3D, so the game leaves it the portraits. */
export const keepFaces = (f: Partial<Record<Cls, string>>) => write(FACES, f)
export const live = (score: number, squad: Cls[], plate: string, place: Place) => wire?.postMessage({ type: 'live', score, squad, plate, place })

const SIGN: Record<Place, string> = {
  meadow: '<path d="M50 12c17 0 28 11 28 25 10 4 14 11 14 19 0 13-10 21-24 21H56v13H44V77H32C18 77 8 69 8 56c0-8 4-15 14-19 0-14 11-25 28-25Z"/>',
  shore: '<path d="M4 40c12 0 12-10 23-10s12 10 23 10 12-10 23-10 11 10 23 10v13c-12 0-12-10-23-10S61 53 50 53 38 43 27 43 16 53 4 53ZM4 66c12 0 12-10 23-10s12 10 23 10 12-10 23-10 11 10 23 10v13c-12 0-12-10-23-10S61 79 50 79 38 69 27 69 16 79 4 79Z"/>',
  snow: '<path d="M37 14 70 84H4ZM69 38l27 46H79L60 52Z"/>',
}
export const sign = (p: Place) => `<svg viewBox="0 0 100 100" aria-label="${STOP[p].name}">${SIGN[p]}</svg>`
export const plateHtml = (r: { plate: string; score?: number }, note = '') => `<span class="plate"><b>${r.plate}</b><small>${note || num(r.score ?? 0)}</small></span>`

/** The road so far, one sign per stop, and the one ahead. */
export function roadHtml(road: Run['road'], next?: Place): string {
  const far = road.slice(-5), more = road.length - far.length
  return `<ol class="way">${more ? `<li class="more">${more} more</li>` : ''}${far.map((s, i) => `<li class="${s.out ? 'out' : 'fell'}${i === far.length - 1 ? ' last' : ''}">${sign(s.place)}<b>${num(s.score)}</b><small>${STOP[s.place].name}</small></li>`).join('')}${next ? `<li class="next">${sign(next)}<b>Next</b><small>${STOP[next].name}</small></li>` : ''}</ol>`
}

export function showBoard(el: HTMLElement): void {
  let fresh = '', faces: Partial<Record<Cls, string>> = {}
  const face = (c: Cls) => faces[c] ? `<img alt="" src="${faces[c]}">` : '<span class="noface"></span>'
  const draw = () => {
    faces = read(FACES, {})
    const rows = top(), recs = best(), d = today()
    el.innerHTML = `<h1>Route 9</h1>
      <ol class="rows">${rows.map((r, i) => `<li class="${r.id === fresh ? 'new' : ''}"><span>${i + 1}</span>${face(r.lead)}${plateHtml(r)}<em>${r.road.slice(-6).map(s => `<i class="${s.out ? '' : 'fell'}">${sign(s.place)}</i>`).join('')}</em><b>${num(r.score)}</b></li>`).join('') || '<li class="empty">The road is empty. Be the first.</li>'}</ol>
      <aside><h2>Best at each stop</h2>${PLACES.map(p => { const b = recs[p]; return `<div class="stop">${sign(p)}<p>${STOP[p].name}<b>${b ? num(b.score) : 'Open'}</b></p>${b ? face(b.lead) + `<small>${b.plate}</small>` : ''}</div>` }).join('')}
        ${(() => { const t = daily(), b = topToday()[0]; return `<div class="stop daily">${sign(t.place)}<p>Today's road<b>${b ? num(b.score) : 'Open'}</b></p>${b ? face(b.lead) + `<small>${b.plate}</small>` : face(t.lead)}</div>` })()}
        <p class="day"><b>${num(d.saved)}</b> on the bus today<br><b>${num(d.kills)}</b> put down</p></aside>
      <p class="live"><span id="now">Waiting for the next driver</span><span><b>Sint</b>.fyi</span></p>`
  }
  el.hidden = false
  document.getElementById('sign')!.hidden = true // the board signs itself at the bottom
  document.title = 'Route 9 board'
  draw()
  addEventListener('storage', e => { if (e.key !== TURN) draw() })
  wire?.addEventListener('message', (e: MessageEvent<{ type: string; id: string; score: number; squad: Cls[]; plate: string; place: Place }>) => {
    if (e.data.type === 'run') { fresh = e.data.id; draw() }
    if (e.data.type === 'live') document.getElementById('now')!.innerHTML = `${sign(e.data.place)}${plateHtml(e.data, STOP[e.data.place].name)}${e.data.squad.map(face).join('')}<b>${num(e.data.score)}</b>`
  })
}
