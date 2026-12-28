import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps the build working at the GitHub Pages project URL
// (https://mohamedkoider123-coder.github.io/portfolio/) and at a domain root
// without changing anything. Override with VITE_BASE if the site moves.
export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react()],
})
