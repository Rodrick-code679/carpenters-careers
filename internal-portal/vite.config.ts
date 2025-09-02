import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5200,   // 👈 lock port here
    strictPort: true // fail instead of switching
  }
})
