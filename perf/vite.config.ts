import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 两个页面：slow.html 是问题版，fast.html 是优化版
export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        slow: 'slow.html',
        fast: 'fast.html',
      },
    },
  },
})
