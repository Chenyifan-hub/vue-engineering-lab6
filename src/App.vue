<script setup lang="ts">
import {
  Activity,
  ChartNoAxesCombined,
  UserRound,
  Users,
  ShieldCheck,
  ArrowUpRight,
  LogOut,
} from 'lucide-vue-next'
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'
import { pages, useDemo, client, tokenKey } from './demoState'
import { request } from './api/request'
const route = useRoute(),
  router = useRouter(),
  ui = useDemo()
const session = computed(() => {
  void route.fullPath
  return !!localStorage.getItem(tokenKey)
})
const links = [
  ['/', '性能看板', ChartNoAxesCombined],
  ['/user/42', '用户主页', UserRound],
  ['/user/42/fans', '粉丝列表', Users],
  ['/safety', '安全验证', ShieldCheck],
] as const
async function logout() {
  try {
    await request('/api/logout', 'POST')
  } catch {
    ui.notice = '已退出本地会话'
  }
  localStorage.removeItem(tokenKey)
  client.clear()
  ui.$reset()
  router.replace('/login')
}
</script>
<template>
  <header>
    <div class="wrap bar">
      <RouterLink class="brand" to="/"
        ><i><Activity :size="21" /></i>工程实验室</RouterLink
      >
      <nav>
        <RouterLink
          v-for="[path, text, icon] in links"
          :key="path"
          :to="path"
          :class="{ on: route.path.replace('/43', '/42') === path }"
          ><component :is="icon" :size="17" />{{ text }}</RouterLink
        >
      </nav>
      <button class="sub" v-if="session" @click="logout">
        <LogOut :size="16" />退出
      </button>
      <RouterLink v-else to="/login" class="btn"
        >演示登录<ArrowUpRight :size="16"
      /></RouterLink>
    </div>
  </header>
  <main class="wrap">
    <div v-if="ui.notice" class="error" role="alert">
      {{ ui.notice }} <button class="sub" @click="ui.notice = ''">关闭</button>
    </div>
    <RouterView />
  </main>
  <footer class="wrap">
    <span
      >实验六　 /　{{
        pages ? 'GitHub Pages · 浏览器模拟接口' : '本地模式 · Node HTTP 接口'
      }}</span
    ><a
      href="https://github.com/Chenyifan-hub/vue-engineering-lab6"
      target="_blank"
      rel="noopener"
      >GitHub 源码 ↗</a
    >
  </footer>
</template>
