// Scores stay on this machine. The second monitor is the same file opened with ?board.
import { FIRST, SECOND } from './everyone'
import { read, write } from './keep'
import { type Place, PLACES, STOPS } from './places'
import { type Cls, LEADS } from './sim'
import { LANG, LANGS, type Lang, num, speak, spot, t } from './words'

/** One trip down the road. It is saved at every stop, so a trip is one line on the board. */
export interface Run { id: string; name: string; score: number; saved: number; t: number; at: number; road: { place: Place; score: number; out: boolean }[]; lead: Cls; streak: number; /** Two people drove it. */ duo?: boolean; /** It was the road of this day. */ day?: string }
/** What any board shows of a trip, from here or from everybody. */
export interface Line { id: string; name: string; score: number; lead: Cls; road: { place: Place; out: boolean }[]; duo?: boolean }
export interface Best { name: string; score: number; lead: Cls; at: number; duo?: boolean }
interface Day { day: string; saved: number; kills: number; trips: number }
const KEY = 'route9.trips', BEST = 'route9.best', CAMP = 'route9.camps', DAY = 'route9.day', FACES = 'route9.faces', TURN = 'route9.turn', DAILY = 'route9.today'
const ROWS = 8
const wire = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('route9')

/** No typing in a queue: every trip gets a name anyone can read out loud, and nobody on the board has it already. */
export function newName(more: { name: string }[] = []): string {
  const taken = new Set([...more, ...top(), ...topToday(), ...Object.values(read<Partial<Record<Place, Camp | null>>>(CAMP, {}))].map(r => r?.name)), pick = (l: string[]) => l[Math.floor(Math.random() * l.length)]
  for (;;) { const name = `${pick(FIRST)} ${pick(SECOND)}`; if (!taken.has(name)) return name }
}
/** The road used to go on for ever. A trip from those days counts as far as it goes now. */
const cut = (r: Run): Run => r.road.length > STOPS ? { ...r, road: r.road.slice(0, STOPS), score: r.road.slice(0, STOPS).reduce((n, s) => n + s.score, 0) } : r
export const top = (): Run[] => read<Run[]>(KEY, []).map(cut).sort((a, b) => b.score - a.score || a.at - b.at)
export const best = (): Partial<Record<Place, Best>> => read(BEST, {})

/** Saves the trip as it stands. Says where it landed (1 = first, 0 = off the board) and whether this stop has never been played better. */
export function save(run: Run, kills: number): { rank: number; record: boolean } {
  const list = [...top().filter(r => r.id !== run.id), run].sort((a, b) => b.score - a.score || a.at - b.at), rank = list.indexOf(run) + 1
  write(KEY, list.slice(0, ROWS))
  const here = run.road[run.road.length - 1]!, all = best(), was = all[here.place], record = here.score > (was?.score ?? 0)
  if (record) { all[here.place] = { name: run.name, score: here.score, lead: run.lead, at: run.at, ...(run.duo ? { duo: true } : {}) }; write(BEST, all) }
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
export const topToday = (): Run[] => { const t = read<{ day: string; runs: Run[] } | null>(DAILY, null); return t?.day === date() ? t.runs.map(cut) : [] }
export function saveToday(run: Run): number {
  const list = [...topToday().filter(r => r.id !== run.id), run].sort((a, b) => b.score - a.score || a.at - b.at)
  write(DAILY, { day: date(), runs: list.slice(0, ROWS) })
  wire?.postMessage({ type: 'run', id: run.id })
  return list.indexOf(run) + 1
}

/** Whoever fell leaves a camp at that stop, and does not leave it. The next player there finds both. */
export interface Camp { name: string; n: number; lead?: Cls }
export const camp = (p: Place): Camp | null => read<Partial<Record<Place, Camp | null>>>(CAMP, {})[p] ?? null
export const setCamp = (p: Place, c: Camp | null) => write(CAMP, { ...read(CAMP, {}), [p]: c })
/** Whose turn it is: every new trip starts somewhere else, with someone else. */
export const turn = (): number => read(TURN, 0)
export const nextTurn = () => write(TURN, turn() + 1)
/** The board draws no 3D, so the game leaves it the portraits. */
export const keepFaces = (f: Partial<Record<Cls, string>>) => write(FACES, f)
export const live = (score: number, squad: Cls[], name: string, place: Place) => wire?.postMessage({ type: 'live', score, squad, name, place })

const SIGN: Record<Place, string> = {
  meadow: '<path d="M50 12c17 0 28 11 28 25 10 4 14 11 14 19 0 13-10 21-24 21H56v13H44V77H32C18 77 8 69 8 56c0-8 4-15 14-19 0-14 11-25 28-25Z"/>',
  shore: '<path d="M4 40c12 0 12-10 23-10s12 10 23 10 12-10 23-10 11 10 23 10v13c-12 0-12-10-23-10S61 53 50 53 38 43 27 43 16 53 4 53ZM4 66c12 0 12-10 23-10s12 10 23 10 12-10 23-10 11 10 23 10v13c-12 0-12-10-23-10S61 79 50 79 38 69 27 69 16 79 4 79Z"/>',
  snow: '<path d="M37 14 70 84H4ZM69 38l27 46H79L60 52Z"/>',
}
export const sign = (p: Place) => `<svg viewBox="0 0 100 100" aria-label="${spot(p).place}">${SIGN[p]}</svg>`
/** A name, with a small 2 if two people drove. */
export const who = (r: { name: string; duo?: boolean }) => `${r.name}${r.duo ? '<sup>2</sup>' : ''}`
/** The sticker everybody gets at the door. */
export const badgeHtml = (r: { name: string; score?: number; duo?: boolean }, note = '') => `<span class="badge"><i>${t('Hello, I am')}</i><b>${who(r)}</b><small>${note || num(r.score ?? 0)}</small></span>`

/** The road, one sign per stop: how each one went, the next one, and what is left to the end of the line. */
export function roadHtml(road: Run['road'], ahead: Place[] = []): string {
  return `<ol class="way">${road.map((s, i) => `<li class="${s.out ? 'out' : 'fell'}${i === road.length - 1 ? ' last' : ''}">${sign(s.place)}<b>${num(s.score)}</b><small>${spot(s.place).place}</small></li>`).join('')}${ahead.map((p, i) => `<li class="next${i ? ' later' : ''}">${sign(p)}<b>${t(road.length + i === STOPS - 1 ? 'Last stop' : 'Next')}</b><small>${spot(p).place}</small></li>`).join('')}</ol>`
}
/** Who got how far. `mine` is marked, and comes last when it is further down than what fits. */
export function rowsHtml(rows: Line[], face: (c: Cls) => string, fit: number, mine = ''): string {
  if (!rows.length) return `<p>${t('The road is empty. Be the first.')}</p>`
  const at = rows.findIndex(r => r.id === mine), list = rows.slice(0, fit).map((r, i) => ({ r, i }))
  if (at >= fit) list.splice(-1, 1, { r: rows[at]!, i: at })
  return `<ol>${list.map(({ r, i }) => `<li class="${r.id === mine ? 'mine' : ''}"><span>${i + 1}</span><img alt="" src="${face(r.lead)}"><b>${who(r)}</b><i class="far">${r.road.map(s => `<i class="${s.out ? '' : 'fell'}">${sign(s.place)}</i>`).join('')}</i><em>${num(r.score)}</em></li>`).join('')}</ol>`
}

export function showBoard(el: HTMLElement): void {
  let fresh = '', faces: Partial<Record<Cls, string>> = {}
  const face = (c: Cls) => faces[c] ? `<img alt="" src="${faces[c]}">` : '<span class="noface"></span>'
  const draw = () => {
    faces = read(FACES, {})
    const rows = top(), recs = best(), d = today()
    el.innerHTML = `<h1>Route 9</h1>
      <ol class="rows">${rows.map((r, i) => `<li class="${r.id === fresh ? 'new' : ''}"><span>${i + 1}</span>${face(r.lead)}${badgeHtml(r)}<em>${r.road.slice(-6).map(s => `<i class="${s.out ? '' : 'fell'}">${sign(s.place)}</i>`).join('')}</em><b>${num(r.score)}</b></li>`).join('') || `<li class="empty">${t('The road is empty. Be the first.')}</li>`}</ol>
      <aside><h2>${t('Best at each stop')}</h2>${PLACES.map(p => { const b = recs[p]; return `<div class="stop">${sign(p)}<p>${spot(p).place}<b>${b ? num(b.score) : t('Open')}</b></p>${b ? face(b.lead) + `<small>${who(b)}</small>` : ''}</div>` }).join('')}
        ${(() => { const road = daily(), b = topToday()[0]; return `<div class="stop daily">${sign(road.place)}<p>${t('Today\'s road')}<b>${b ? num(b.score) : t('Open')}</b></p>${b ? face(b.lead) + `<small>${who(b)}</small>` : face(road.lead)}</div>` })()}
        <p class="day">${t('{n} on the bus today', { n: `<b>${num(d.saved)}</b>` })}<br>${t('{n} put down', { n: `<b>${num(d.kills)}</b>` })}</p></aside>
      <p class="live"><span id="now">${t('Waiting for the next driver')}</span><span><b>Sint</b>.fyi</span></p>`
  }
  el.hidden = false
  document.getElementById('sign')!.hidden = true // the board signs itself at the bottom
  document.getElementById('pause')!.hidden = true
  document.title = t('Route 9 board')
  draw()
  // Somebody changed the language on the other screen: this one follows.
  addEventListener('storage', e => { if (e.key === LANG) { const l = read<string>(LANG, ''); if (l in LANGS) speak(l as Lang, false) } if (e.key !== TURN) draw() })
  wire?.addEventListener('message', (e: MessageEvent<{ type: string; id: string; score: number; squad: Cls[]; name: string; place: Place }>) => {
    if (e.data.type === 'run') { fresh = e.data.id; draw() }
    if (e.data.type === 'live') document.getElementById('now')!.innerHTML = `${sign(e.data.place)}${badgeHtml(e.data, spot(e.data.place).place)}${e.data.squad.map(face).join('')}<b>${num(e.data.score)}</b>`
  })
}
