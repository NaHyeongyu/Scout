import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages: https://<username>.github.io/Scout/
  // If your repo name changes, update this base path accordingly.
  base: '/Scout/',
})
