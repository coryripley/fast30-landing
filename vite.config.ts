import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: true,
    port: 5000,
    strictPort: true,
    allowedHosts: [
      '.replit.dev',
      '69372718-7698-4526-8ce8-d0230b119176-00-3ej027z5qeeq5.picard.replit.dev',
    ],
  },
})