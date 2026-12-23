<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
const fast = ref(false)
onLoad((query) => {
  fast.value = query?.page === 'fast'
})
</script>
<template>
  <view class="page">
    <text class="kicker">LAB 06　/　LIGHTHOUSE</text>
    <view class="headline">观影清单 · {{ fast ? '优化版' : '问题版' }}</view>
    <view class="panel">
      <view>移动端性能得分</view
      ><view class="score">{{ fast ? 100 : 63 }}</view>
      <view>最大内容绘制　{{ fast ? '1.09' : '9.32' }} s</view>
      <view>总阻塞时间　　{{ fast ? 15 : 169 }} ms</view>
      <view>首屏影片　　　{{ fast ? 30 : 2000 }} 条</view>
    </view>
    <button @click="fast = !fast">
      切换到{{ fast ? '问题版' : '优化版' }}
    </button>
    <view class="note">数据取自本次 Chrome 移动端模拟测试。</view>
  </view>
</template>
<style scoped>
.page {
  max-width: 600px;
  margin: auto;
  padding: 64rpx 42rpx;
}
.kicker,
.score {
  color: #006e61;
  font-weight: bold;
}
.headline {
  font-size: 44rpx;
  font-weight: bold;
  margin-top: 20rpx;
}
.panel {
  background: white;
  padding: 44rpx;
  border-radius: 28rpx;
  line-height: 2;
  margin: 36rpx 0;
}
.score {
  font-size: 108rpx;
  line-height: 1.5;
}
button {
  background: #006e61;
  color: white;
}
.note {
  margin: 32rpx 0;
  font-size: 24rpx;
  color: #546377;
}
</style>
