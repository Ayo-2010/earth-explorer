import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // drei's barrel imports hls.js for VideoTexture, which this app never uses.
      'hls.js': path.resolve(__dirname, './src/lib/hlsShim.ts'),
    },
  },
  build: {
    target: 'es2019',
    chunkSizeWarningLimit: 1400,
  },
})
