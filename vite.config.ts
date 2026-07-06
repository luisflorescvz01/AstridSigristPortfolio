import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site at /AstridSigristPortfolio/; locally stay at /
  base: process.env.GITHUB_ACTIONS === 'true' ? '/AstridSigristPortfolio/' : '/',
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
})
