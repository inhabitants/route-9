import { spawn } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { build } from 'esbuild'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const shots = resolve(root, '.shots')
const bundle = resolve(shots, 'bots.mjs')
const args = process.argv.slice(2)
const runs = args[0] || '60'
const groups = args.slice(1).length ? args.slice(1) : ['player', 'place', 'lead', 'trip']
const late = process.env.LATE || '0'

await mkdir(shots, { recursive: true })
await build({
  entryPoints: [resolve(root, 'check', 'bots.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: bundle,
  logLevel: 'silent',
})

console.log('                 length p10/p50/p90    on bus  squad inside  rescued  deaths  kills  peak  score  cards streak  missed caught  most')

function profiles(group) {
  switch (group) {
    case 'player': return ['stands', 'clumsy', 'average', 'good']
    case 'place': return ['meadow', 'shore', 'snow']
    case 'lead': return ['pistol', 'needles', 'crossbow', 'fists', 'smg', 'flamer', 'rifle', 'coil', 'shotgun', 'launcher', 'medic']
    case 'trip':
    case 'booth':
    case 'pair':
    case 'duo': return ['clumsy', 'average', 'good']
    default: return []
  }
}

function runBot(group, profile) {
  return new Promise(resolveResult => {
    const child = spawn(process.execPath, [bundle, runs, group, profile, late], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] })
    let stdout = '', stderr = ''
    child.stdout.setEncoding('utf8').on('data', chunk => { stdout += chunk })
    child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk })
    child.on('error', error => resolveResult({ stdout, stderr: stderr + error.message + '\n', code: 1 }))
    child.on('close', code => resolveResult({ stdout, stderr, code: code ?? 1 }))
  })
}

let failed = false
for (const group of groups) {
  const names = profiles(group)
  const results = await Promise.all(names.map(profile => runBot(group, profile)))
  for (const result of results) {
    process.stdout.write(result.stdout)
    if (result.stderr) process.stderr.write(result.stderr)
    if (result.code !== 0) failed = true
  }
}

if (failed) process.exitCode = 1