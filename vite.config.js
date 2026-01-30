import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true, // listen on 0.0.0.0 so Windows can reach localhost
    strictPort: false, // use next free port if 5173 is taken
    // Forward /api/* to backend on port 3001 (so /api/chat goes to http://127.0.0.1:3001/api/chat)
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
