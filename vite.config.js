import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    {
      configureServer(s) {
        s.printUrls = () => console.log('  ➜  Local:   \x1b[36mhttp://localhost:5173/\x1b[0m')
      }
    }
  ],
  server: { host: '127.0.0.1' }
})
