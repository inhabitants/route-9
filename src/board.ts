// Scores stay on this machine. The second monitor is the same file opened with ?board.
export interface Run { plate: string; score: number; saved: number; t: number; at: number }
const KEY = 'route9.runs', CAMP = 'route9.camp'
const wire = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('route9')

const read = <T>(k: string, or: T): T => { try { return JSON.parse(localStorage.getItem(k) ?? '') as T } catch { return or } }
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private window: the board just does not persist */ } }

/** No typing in a queue: every run gets a licence plate. No vowels, so it never spells a word. */
export function newPlate(): string {
  const L = 'BCDFGHJKLMNPRSTVWXZ', pick = () => L[Math.floor(Math.random() * L.length)]
  return `${pick()}${pick()}${pick()} ${String(Math.floor(Math.random() * 900) + 100)}`
}
export const top = (): Run[] => read<Run[]>(KEY, [])
/** Saves the run and says where it landed (1 = first), or 0 when it is out of the nine. */
export function save(run: Run): number {
  const list = [...top(), run].sort((a, b) => b.score - a.score || a.at - b.at)
  write(KEY, list.slice(0, 9))
  const place = list.indexOf(run) + 1
  wire?.postMessage({ type: 'run', at: run.at })
  return place <= 9 ? place : 0
}
export interface Camp { plate: string; n: number }
export const camp = (): Camp | null => read<Camp | null>(CAMP, null)
export const setCamp = (c: Camp | null) => write(CAMP, c)
export const live = (score: number, squad: number, plate: string) => wire?.postMessage({ type: 'live', score, squad, plate })

export const plateHtml = (r: { plate: string; score?: number }, note = '') => `<span class="plate"><b>${r.plate}</b><small>${note || (r.score ?? 0).toLocaleString('en-US')}</small></span>`
const NUM = ['Nobody', 'One', 'Two', 'Three', 'Four', 'Five']

export function showBoard(el: HTMLElement): void {
  let fresh = 0
  const draw = () => {
    const rows = top()
    el.innerHTML = `<h1>Route 9: the top nine</h1><ol>${rows.map((r, i) => `<li class="${r.at === fresh ? 'new' : ''}"><span>${i + 1}</span>${plateHtml(r)}<em>${NUM[r.saved] ?? ''} on the bus</em><b>${r.score.toLocaleString('en-US')}</b></li>`).join('') || '<li><span></span>The road is empty. Be the first.</li>'}</ol><p class="live"><span id="now">Waiting for the next driver</span><span><b>Sint</b>.fyi</span></p>`
  }
  el.hidden = false
  document.getElementById('sign')!.hidden = true // the board signs itself at the bottom
  document.title = 'Route 9 board'
  draw()
  addEventListener('storage', draw)
  wire?.addEventListener('message', (e: MessageEvent<{ type: string; at: number; score: number; squad: number; plate: string }>) => {
    if (e.data.type === 'run') { fresh = e.data.at; draw() }
    if (e.data.type === 'live') document.getElementById('now')!.textContent = `On the road: ${e.data.plate}, squad of ${e.data.squad}, ${e.data.score.toLocaleString('en-US')} points`
  })
}
