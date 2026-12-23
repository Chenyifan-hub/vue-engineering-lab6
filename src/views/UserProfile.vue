<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { getUser, request } from '../api/request'
const route = useRoute(),
  id = computed(() => Number(route.params.id))
const {
  data: user,
  isPending,
  error,
  refetch,
} = useQuery({
  queryKey: ['user', id],
  queryFn: ({ signal }) => getUser(id.value, signal),
})
const message = ref('')
watch(id, () => (message.value = ''))
async function action(fail: boolean) {
  try {
    message.value = (
      await request<{ message: string }>(
        fail ? '/api/failure' : '/api/user/' + id.value + '/edit',
        'POST',
      )
    ).message
  } catch (e) {
    message.value = (e as Error).message
  }
}
function reload() {
  message.value = ''
  refetch()
}
</script>
<template>
  <small>LAB 06　 /　 PROFILE</small>
  <h1>用户主页</h1>
  <section>
    <p v-if="isPending">加载中…</p>
    <p v-else-if="error" class="error">{{ error.message }}</p>
    <div v-else class="profile">
      <i>{{ user?.name?.[0] ?? '?' }}</i>
      <div>
        <strong>{{ user?.name ?? '还没有数据' }}</strong>
        <p>用户 #{{ id }}　·　粉丝 {{ user?.fans }} 人</p>
      </div>
    </div>
    <div class="actions">
      <RouterLink class="btn" :to="'/user/' + id + '/fans'"
        >查看粉丝</RouterLink
      >
      <button v-if="user?.canEdit" class="sub" @click="action(false)">
        编辑权限验证
      </button>
      <RouterLink class="sub" :to="'/user/' + (id === 42 ? 43 : 42)"
        >切换用户</RouterLink
      >
      <button
        class="sub"
        @click="reload"
      >
        重新请求
      </button>
      <button class="sub" @click="action(true)">模拟 500</button>
    </div>
    <p
      v-if="message"
      role="status"
      :class="{ error: message.includes('失败') }"
    >
      {{ message }}
    </p>
  </section>
  <p class="note">当前登录身份为李雷，只有本人资料页显示编辑权限验证按钮。</p>
</template>
