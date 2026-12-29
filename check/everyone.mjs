import { build } from 'esbuild'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const out = resolve('.shots', 'everyone.mjs')
await build({ entryPoints: ['check/everyone.ts'], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' })
await import(pathToFileURL(out).href)
