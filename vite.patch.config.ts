import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'

const NOTICES = { 'three.js': 'three', 'Barlow Condensed': '@fontsource/barlow-condensed' }

/** What only the page on Patch needs: the licences of what we carry, and a signature that is not a link, because nothing opens from there. */
const patch: Plugin = {
  name: 'patch',
  transformIndexHtml: html => html.replace(/<a id="sign"[^>]*>(.*?)<\/a>/, '<span id="sign">$1</span>'),
  generateBundle() {
    const source = Object.entries(NOTICES).map(([name, dir]) => `# ${name}\n\n${readFileSync(`node_modules/${dir}/LICENSE`, 'utf8').trim()}\n`).join('\n')
    this.emitFile({ type: 'asset', fileName: 'THIRD-PARTY-NOTICES.md', source })
  },
}

// The same game for Patch: the models, the pictures and the fonts stay files of their own,
// so the page opens at once instead of reading ten megabytes of text first.
export default defineConfig({
  base: './',
  plugins: [patch],
  build: { target: 'es2022', assetsInlineLimit: 0, outDir: 'dist-patch' },
})
