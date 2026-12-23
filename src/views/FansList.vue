<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { getFans } from '../api/request'
import { useDemo } from '../demoState'
const ui = useDemo(),
  route = useRoute(),
  id = computed(() => Number(route.params.id))
const { data, isPending, error, refetch } = useQuery({
  queryKey: ['fans', id],
  queryFn: ({ signal }) => getFans(id.value, signal),
})
const top = ref(0),
  box = ref<HTMLElement>()
const rows = computed(() => data.value ?? [])
const start = computed(() => (ui.virtual ? Math.floor(top.value / 32) : 0))
const visible = computed(() =>
  ui.virtual ? rows.value.slice(start.value, start.value + 16) : rows.value,
)
watch(id, () => {
  top.value = 0
  if (box.value) box.value.scrollTop = 0
})
</script>
<template>
  <small>LAB 06　 /　 VIRTUAL LIST</small>
  <h1>粉丝列表</h1>
  <section>
    <div class="pair">
      <strong>{{ id === 42 ? '李雷' : '韩梅梅' }}的粉丝</strong
      ><RouterLink class="sub" :to="'/user/' + (id === 42 ? 43 : 42) + '/fans'"
        >切换用户</RouterLink
      >
    </div>
    <div class="pair info">
      <label><input type="checkbox" v-model="ui.virtual" /> 虚拟滚动</label
      ><span>共 {{ rows.length }} 条　·　挂载 {{ visible.length }} 行</span>
    </div>
    <p v-if="isPending">加载中…</p>
    <p v-else-if="error">
      {{ error.message }} <button @click="refetch()">重试</button>
    </p>
    <div
      v-else
      ref="box"
      class="scroll"
      @scroll="top = ($event.target as HTMLElement).scrollTop"
    >
      <div :style="{ height: rows.length * 32 + 'px' }">
        <div :style="{ transform: 'translateY(' + start * 32 + 'px)' }">
          <div class="row" v-for="f in visible" :key="f.id">
            <span>{{ String(f.id).padStart(4, '0') }}</span
            >{{ f.name }}
          </div>
        </div>
      </div>
    </div>
  </section>
  <p class="note">
    切换用户会改变查询键 ['fans',
    {{ id }}]。虚拟滚动只改变挂载的节点数量，保留全部数据。
  </p>
</template>
