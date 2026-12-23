<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ArrowUpRight,
  ArrowRight,
  MonitorSmartphone,
  Timer,
  ImageDown,
  Layers,
  Users,
} from 'lucide-vue-next'
import { pages } from '../demoState'
const metrics = [
  {
    name: '最大内容绘制',
    abbr: 'LCP',
    slow: 9.32,
    fast: 1.09,
    unit: 's',
    icon: ImageDown,
    why: '首屏图从 1.56 MiB 缩小到 9.82 KiB，并预留宽高。',
  },
  {
    name: '总阻塞时间',
    abbr: 'TBT',
    slow: 169,
    fast: 15,
    unit: 'ms',
    icon: Timer,
    why: '移除页面头部的 900 ms 空转，减少列表渲染工作。',
  },
  {
    name: '首屏列表行数',
    abbr: 'DOM',
    slow: 2000,
    fast: 30,
    unit: '行',
    icon: Layers,
    why: '首次仅展示 30 部影片，点击加载更多再追加。',
  },
]
const selected = ref(0),
  item = computed(() => metrics[selected.value])
const base = pages
  ? import.meta.env.BASE_URL + 'perf/'
  : 'http://127.0.0.1:4173/'
</script>
<template>
  <div class="intro">
    <div>
      <small>LAB 06　 /　 PERFORMANCE</small>
      <h1>观影清单性能对比</h1>
      <p>同一份影片数据，比较两种加载方式的首屏表现。</p>
    </div>
    <span class="tag"
      ><MonitorSmartphone :size="16" /> Lighthouse · 移动端</span
    >
  </div>
  <div class="grid">
    <section class="dark">
      <div class="pair"><strong>性能得分</strong><span>满分 100</span></div>
      <div class="rings">
        <div v-for="(score, i) in [63, 100]" :key="score">
          <div class="ring" :style="{ '--score': score + '%' }">
            <b>{{ score }}</b>
          </div>
          {{ i ? '优化版' : '问题版' }}
        </div>
        <ArrowRight :size="22" />
      </div>
      <div class="pair bottom">
        <span>优化后提升</span><strong>+37 分</strong>
      </div>
    </section>
    <section class="compare">
      <div class="pair">
        <strong>关键指标</strong>
        <div class="legend"><em />问题版 <em />优化版</div>
      </div>
      <div class="tabs">
        <button
          v-for="(m, i) in metrics"
          :key="m.abbr"
          :class="{ active: selected === i }"
          @click="selected = i"
        >
          <component :is="m.icon" :size="16" />{{ m.abbr }}
        </button>
      </div>
      <div class="pair label">
        <b>{{ item.name }}</b
        ><span>减少 {{ ((1 - item.fast / item.slow) * 100).toFixed(1) }}%</span>
      </div>
      <div v-for="v in [item.slow, item.fast]" :key="v" class="meter">
        <div><i :style="{ width: (v / item.slow) * 100 + '%' }" /></div>
        <b>{{ v }} {{ item.unit }}</b>
      </div>
      <p>{{ item.why }}</p>
    </section>
  </div>
  <h2>打开实验页面</h2>
  <div class="demos">
    <a
      v-for="(name, i) in ['slow', 'fast']"
      :key="name"
      :href="base + name + '.html'"
      target="_blank"
      rel="noopener"
      ><i><Layers :size="20" /></i>
      <div>
        <b>{{ i ? '优化版' : '问题版' }}</b>
        <p>{{ i ? '小图占位 · 分批加载' : '原始大图 · 全量渲染' }}</p>
      </div>
      <ArrowUpRight :size="19"
    /></a>
    <RouterLink to="/user/42/fans"
      ><i><Users :size="20" /></i>
      <div>
        <b>虚拟滚动</b>
        <p>切换 5,000 条粉丝记录</p>
      </div>
      <ArrowRight :size="19"
    /></RouterLink>
  </div>
  <p class="note">
    测量方式　问题版三次得分
    63、60、64，取中位分对应的一次。优化版测一次。数据来自本地生产构建。{{
      pages ? '' : '原始两页需启动 perf 的 preview 服务。'
    }}
  </p>
</template>
