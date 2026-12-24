import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// One self-contained HTML file: a booth laptop can run it from disk, with no Wi-Fi.
export default defineConfig({
  plugins: [viteSingleFile()],
  server: { port: 5308, strictPort: true },
  build: { target: 'es2022', assetsInlineLimit: 100_000_000 },
})
