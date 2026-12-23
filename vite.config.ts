import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
const proxy = { '/api': 'http://127.0.0.1:8787' }
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/vue-engineering-lab6/' : '/',
  plugins: [vue()],
  server: { proxy },
  preview: { proxy },
}))
