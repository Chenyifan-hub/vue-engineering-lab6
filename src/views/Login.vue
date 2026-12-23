<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { ref } from 'vue'
import { request } from '../api/request'
import { pages, useDemo, tokenKey, client } from '../demoState'
const route = useRoute(),
  router = useRouter(),
  ui = useDemo(),
  busy = ref(false)
async function login() {
  busy.value = true
  try {
    const { token } = await request<{ token: string }>('/api/login', 'POST')
    localStorage.setItem(tokenKey, token)
    ui.notice = ''
    client.clear()
    const dest = String(route.query.redirect || '')
    await router.replace(
      /^\/(user\/(42|43)(\/fans)?|safety)(\?.*)?$/.test(dest)
        ? dest
        : '/user/42',
    )
  } catch {
    ui.notice = '登录失败，请检查接口服务'
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <section class="center">
    <small>LAB 06　 /　 SESSION</small>
    <h1>登录实验账号</h1>
    <p>
      {{
        pages
          ? '当前为静态演示，登录和接口响应均在浏览器中模拟。'
          : '本地服务将签发一个有效期 30 分钟的教学会话。'
      }}
    </p>
    <div class="profile">
      <i>李</i>
      <div>
        <b>李雷</b>
        <p>演示账号 · ID 42</p>
      </div>
    </div>
    <button :disabled="busy" @click="login">
      {{ busy ? '登录中…' : '登录并继续 →' }}
    </button>
  </section>
</template>
