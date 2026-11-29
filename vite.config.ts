import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative assets keep the build working on any GitHub Pages repository URL.
  base: './',
  plugins: [react()],
})
