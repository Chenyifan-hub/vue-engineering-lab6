import { defineStore } from 'pinia'
import { QueryClient } from '@tanstack/vue-query'
export const client = new QueryClient({
  defaultOptions: {
    queries: { retry: false, staleTime: 60000, refetchOnWindowFocus: false },
  },
})
export const useDemo = defineStore('demo', {
  state: () => ({
    virtual: true,
    notice: '',
    comment: '<b>这段文字会被转义</b>',
  }),
})
export const pages = import.meta.env.MODE === 'pages'
export const tokenKey = 'vue-lab6-session'
