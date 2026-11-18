import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  define: { global: 'window' },
  server: {

    port: 4200,
    strictPort: true,

    proxy: {
      '/api':          { target: 'http://localhost:8080', changeOrigin: true },
      '/ws':           { target: 'http://localhost:8080', ws: true, changeOrigin: true },
      '/oauth2':       { target: 'http://localhost:8080', changeOrigin: true },
      '/login/oauth2': { target: 'http://localhost:8080', changeOrigin: true }
    }
  }
})