import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin } from '@tanstack/vue-query'
import router from './router'
import App from './App.vue'
import { client, tokenKey, useDemo } from './demoState'
import './style.css'
const app = createApp(App)
app.use(createPinia()).use(VueQueryPlugin, { queryClient: client })
app.config.errorHandler = (err, _instance, info) => {
  console.error(info, err)
  useDemo().notice = '页面发生异常，请刷新后重试'
}
window.addEventListener('session-expired', () => {
  localStorage.removeItem(tokenKey)
  client.clear()
  useDemo().notice = '登录状态已失效，请重新登录'
  const current = router.currentRoute.value
  if (current.path !== '/login')
    router.replace({ path: '/login', query: { redirect: current.fullPath } })
})
app.use(router).mount('#app')
