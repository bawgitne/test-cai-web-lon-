import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // base: './' ensures relative paths for assets, helping it work on GitHub Pages sub-directories
  base: './',
})
// Trigger restart