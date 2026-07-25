import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Honour PORT when set (CI, preview tooling, hosting); default to 5174 locally
const port = Number(process.env.PORT) || 5174

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port },
})
