<script setup lang="ts">
import { ref } from 'vue'
import { useDemo } from '../demoState'
import { request } from '../api/request'
const ui = useDemo(),
  result = ref('')
async function check() {
  // 密钥留在服务端，前端只调用同源接口。
  try {
    result.value = (
      await request<{ message: string }>('/api/chat', 'POST')
    ).message
  } catch (e) {
    result.value = (e as Error).message
  }
}
</script>
<template>
  <small>LAB 06　 /　 SECURITY</small>
  <h1>安全验证</h1>
  <section>
    <strong>01　评论纯文本预览</strong>
    <p>输入带标签的文字，查看实际显示效果。</p>
    <textarea v-model="ui.comment" aria-label="评论内容" maxlength="500" />
    <!-- 插值将用户内容作为文本处理，避免执行用户提供的标签。 -->
    <div class="preview">{{ ui.comment }}</div>
  </section>
  <section>
    <strong>02　服务端代理</strong>
    <p>演示 POST /api/chat 调用路径，不连接外部模型。</p>
    <button @click="check">测试请求</button>
    <p role="status">{{ result }}</p>
  </section>
  <section>
    <strong>03　依赖检查</strong>
    <p>
      核对包名和来源，提交锁文件，使用 npm ci 安装。主工程及性能示例本次 npm
      audit 均为 0 项告警。
    </p>
  </section>
</template>
