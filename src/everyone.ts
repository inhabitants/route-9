// The board everybody shares, on Patch. What a line of it is, and how a trip goes in: the page and the game server
// (server/room.ts) both read this file, so it carries nothing else with it.

/** One person, with their best trip. `road` has a letter per stop, large when they caught the bus there. */
export interface Row { k: string; name: string; score: number; road: string; lead: string; duo?: 1; at: number }
export const FIRST = 'Lucky Sunny Rusty Dusty Happy Brave Quick Jolly Golden Silver Mighty Swift Clever Cosmic Spicy Salty Fuzzy Breezy Mellow Rowdy Velvet Amber Cobalt Neon Turbo Disco Royal Crispy Merry Bouncy'.split(' ')
export const SECOND = 'Coyote Crow Fox Otter Falcon Moose Badger Heron Pepper Cactus Comet Biscuit Waffle Mango Rocket Anchor Lantern Pelican Lynx Gecko Tiger Panda Yeti Walrus Parrot Beetle Pickle Noodle Donkey Turnip'.split(' ')
export const LETTER = { meadow: 'm', shore: 's', snow: 'w' } as const
/** How many lines the board keeps. */
export const LINES = 100
/** More than anybody has ever scored on three stops, several times over. */
const MOST = 60_000

/** A name somebody chose for themselves, safe to write on a page. */
export const clean = (s: string): string => [...s.replace(/[<>&"'`\u0000-\u001f\u007f]/g, '').trim()].slice(0, 18).join('')
/** Whoever plays without an account is known by a secret their browser keeps. The board only shows what comes out of this. */
export function mark(secret: string): string {
  let a = 0xdeadbeef, b = 0x41c6ce57
  for (const c of secret) { const n = c.codePointAt(0)!; a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677) }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return `g${(4294967296 * (2097151 & b) + (a >>> 0)).toString(36)}`
}

/** Reads a trip that came from a page. Null when nobody could have made it. */
export function line(m: Record<string, unknown>, k: string, name: string | null, at: number): Row | null {
  const { score, road, lead } = m, [first, second, more] = `${m['name']}`.split(' ')
  if (typeof score !== 'number' || !Number.isInteger(score) || score <= 0 || score > MOST) return null
  if (typeof road !== 'string' || !/^[MSW]{0,2}[MSWmsw]$/.test(road) || new Set(road.toLowerCase()).size < road.length) return null
  if (typeof lead !== 'string' || !/^[a-z]{3,9}$/.test(lead)) return null
  // Nobody types a name here: it is the one on their account, or two words from the lists.
  const known = !more && FIRST.includes(first!) && SECOND.includes(second!)
  if (!name && !known) return null
  return { k, name: name ?? `${first} ${second}`, score, road, lead, ...(m['duo'] ? { duo: 1 as const } : {}), at }
}

/** One line per person, the best trip they made. `was`: who they were before they signed in. */
export function put(rows: Row[], row: Row, was = ''): Row[] {
  const mine = rows.filter(r => r.k === row.k || r.k === was), best = [row, ...mine].sort((a, b) => b.score - a.score || a.at - b.at)[0]!
  return [...rows.filter(r => !mine.includes(r)), { ...best, k: row.k, name: row.name }].sort((a, b) => b.score - a.score || a.at - b.at).slice(0, LINES)
}
