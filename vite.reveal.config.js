import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: 'dist-reveal',
    assetsInlineLimit: 100000000,
    rollupOptions: { input: 'reveal.html' },
  },
})
