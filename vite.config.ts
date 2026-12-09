import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves project sites from /<repo-name>/
  base: '/d2r-cheat-sheet/',
  resolve: {
    // Keep in sync with "paths" in tsconfig.app.json
    alias: {
      components: fileURLToPath(new URL('./src/components', import.meta.url)),
      assets: fileURLToPath(new URL('./src/assets', import.meta.url)),
      'global.types': fileURLToPath(new URL('./src/global.types.ts', import.meta.url)),
    },
  },
  css: {
    modules: {
      // .my-class in SCSS is accessed as styles.myClass
      localsConvention: 'camelCaseOnly',
    },
  },
})
