import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project-site assets must resolve from the repository subpath.
  base: '/sheva-flower/',
})
