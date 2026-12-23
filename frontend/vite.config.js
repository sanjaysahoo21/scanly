import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { demoApiPlugin } from './dev/demoApi.js'

export default defineConfig(({ mode }) => {
  const demoMode = loadEnv(mode, process.cwd(), '').VITE_DEMO_MODE === 'true'

  return {
    plugins: [react(), ...(demoMode ? [demoApiPlugin()] : [])],
    server: {
      ...(demoMode ? { host: '127.0.0.1' } : {}),
      port: 3000,
      open: true,
      proxy: {
        '/api': {
          target: 'http://localhost:8081',
          changeOrigin: true,
        },
      },
    },
  }
})
