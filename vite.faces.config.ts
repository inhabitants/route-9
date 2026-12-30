import { mkdirSync, writeFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'

/** Keeps the portraits that src/darkroom.ts takes. Only here, never in what gets published. */
const darkroom = (): Plugin => ({
  name: 'darkroom',
  configureServer(server) {
    server.middlewares.use('/darkroom', (req, res) => {
      const name = /^\/([a-z]+(?:-small)?\.webp)$/.exec(req.url ?? '')?.[1], parts: Buffer[] = []
      if (req.method !== 'POST' || !name) { res.statusCode = 400; res.end(); return }
      req.on('data', (b: Buffer) => parts.push(b)).on('end', () => { writeFileSync(`src/pack/faces/${name}`, Buffer.concat(parts)); res.end('kept') })
    })
  },
})
mkdirSync('src/pack/faces', { recursive: true })

// npm run faces, then open http://localhost:5310/?faces: takes everybody's portrait again, after a body has changed.
export default defineConfig({ plugins: [darkroom()], server: { port: 5310, strictPort: true, host: '127.0.0.1', watch: { ignored: ['**/src/pack/**'] } } })
