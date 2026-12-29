import { build } from 'esbuild'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const out = resolve('.shots', 'everyone.mjs')
await build({ entryPoints: ['check/everyone.ts'], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' })
// The little a browser would have given it: an address, and somewhere to keep things.
const drawer = new Map()
Object.defineProperty(globalThis, 'location', { value: { search: '?lang=en' } })
Object.defineProperty(globalThis, 'document', { value: { documentElement: {}, querySelectorAll: () => [] } })
Object.defineProperty(globalThis, 'localStorage', { value: { getItem: k => drawer.get(k) ?? null, setItem: (k, v) => { drawer.set(k, v) } } })
await import(pathToFileURL(out).href)
