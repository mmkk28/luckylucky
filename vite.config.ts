import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // vercel dev passes its expected port via $PORT — respect it so port detection doesn't time out
    port: process.env.PORT ? parseInt(process.env.PORT) : 5173,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
})
