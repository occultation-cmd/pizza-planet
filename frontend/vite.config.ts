import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Mirrors nginx.conf, so the app calls /api the same way in development.
    proxy: {
      '/api': {
        target: `http://localhost:${process.env.BACKEND_PORT ?? 5000}`,
      },
    },
  },
})
