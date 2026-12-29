import { readFileSync } from 'node:fs'
import { buildSync } from 'esbuild'
import { defineConfig, type Plugin } from 'vite'

const NOTICES = { 'three.js': 'three', 'Barlow Condensed': '@fontsource/barlow-condensed' }

/** What a page on somebody else's site needs: the licences of what we carry. On Patch the signature is not a link either, because nothing opens from there. On itch.io the page puts its own buttons over our top right corner, so ours sit lower. */
const guest = (itch: boolean): Plugin => ({
  name: 'guest',
  transformIndexHtml: html => itch ? html.replace('<body', '<body class="itch"') : html.replace(/<a id="sign"[^>]*>(.*?)<\/a>/, '<span id="sign">$1</span>'),
  generateBundle() {
    const source = Object.entries(NOTICES).map(([name, dir]) => `# ${name}\n\n${readFileSync(`node_modules/${dir}/LICENSE`, 'utf8').trim()}\n`).join('\n')
    this.emitFile({ type: 'asset', fileName: 'THIRD-PARTY-NOTICES.md', source })
    // What Patch runs for everybody, in one file: it can import nothing from outside its own folder.
    if (!itch) this.emitFile({ type: 'asset', fileName: 'server/room.js', source: buildSync({ entryPoints: ['server/room.ts'], bundle: true, format: 'esm', target: 'es2022', charset: 'utf8', write: false }).outputFiles[0]!.text })
  },
})

// The same game for Patch, and for itch.io with --mode itch: the models, the pictures and the fonts stay files of their own,
// so the page opens at once instead of reading ten megabytes of text first.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [guest(mode === 'itch')],
  build: { target: 'es2022', assetsInlineLimit: 0, outDir: mode === 'itch' ? 'dist-itch' : 'dist-patch' },
}))
