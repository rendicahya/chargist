import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// ID unik tiap build: disematkan ke kode app dan ditulis ke version.json,
// supaya app yang sedang terbuka bisa tahu ada versi baru yang sudah di-deploy
const BUILD_ID = String(Date.now())

function versionFile() {
  return {
    name: 'version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version: BUILD_ID }) })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte(), versionFile()],
  base: '/chargist/',
  define: { __APP_VERSION__: JSON.stringify(BUILD_ID) },
})
