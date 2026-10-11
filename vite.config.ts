import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    // GitHub Pages project path; local development stays at the root.
    base: env.VITE_BASE_PATH || (mode === 'production' ? '/portfolio/' : '/'),
  }
})
