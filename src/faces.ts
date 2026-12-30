// Everybody's portrait, taken once in the game and kept as a picture: nobody has to wait for a photographer. How to take them again: models/README.md.
import type { Cls } from './sim'

const URLS = import.meta.glob<string>('./pack/faces/*.webp', { eager: true, query: '?url', import: 'default' })
/** Head and shoulders, for a card. */
export const face = (c: Cls): string => URLS[`./pack/faces/${c}.webp`] ?? ''
/** The same, the size of a stamp: for the end of a stop and for the board. */
export const stamp = (c: Cls): string => URLS[`./pack/faces/${c}-small.webp`] ?? ''
/** The big ones come in while nobody is waiting for them. */
export const fetchFaces = (all: readonly Cls[]): void => { for (const c of all) new Image().src = face(c) }
