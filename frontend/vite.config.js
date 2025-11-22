import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config to proxy /api to backend during development
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})