// The film of this game, on YouTube, one for each language. While an id is empty, nobody sees a way in.
import { type Lang, lang } from './words'

const ID: Record<Lang, string> = { en: 'EJiH42Xj76A', pt: 'Jb_LHhqLOrg' }

/** Patch lets nothing in from other hosts, so the build for it does not even carry the address. */
const id = (): string => import.meta.env.MODE === 'patch' ? '' : ID[lang()]

export const hasFilm = (): boolean => !!id() && navigator.onLine

/** YouTube turns away a page that was opened from the disk, so from there the film opens in a tab of its own. */
export const elsewhere = (): boolean => {
  if (import.meta.env.MODE === 'patch' || location.protocol !== 'file:') return false
  open(`https://www.youtube.com/watch?v=${id()}`, '_blank', 'noopener')
  return true
}

/** It waits for its own play button on purpose: YouTube only counts a view when that is what was pressed. */
export const filmHtml = (title: string): string => import.meta.env.MODE === 'patch' ? '' :
  `<iframe title="${title}" src="https://www.youtube.com/embed/${id()}?playsinline=1&rel=0&hl=${lang()}" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
