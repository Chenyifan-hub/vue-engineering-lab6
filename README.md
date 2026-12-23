# 实验六 · Vue 工程化体验

[下载实验报告](evidence/report.docx) · [打开实验看板](https://chenyifan-hub.github.io/vue-engineering-lab6/) · [问题版](https://chenyifan-hub.github.io/vue-engineering-lab6/perf/slow.html) · [优化版](https://chenyifan-hub.github.io/vue-engineering-lab6/perf/fast.html)

选择「粉丝列表」，进入演示登录。登录后回到原页，切换虚拟滚动可直接对比 DOM 行数。到「用户主页」切换李雷和韩梅梅，观察本人编辑按钮的变化。点击「模拟 500」检查错误提示。

GitHub Pages 使用哈希路由与浏览器模拟接口，仅展示交互，不保存真实用户信息。真实 HTTP 鉴权和错误响应在本地 Node 教学服务中验证。演示登录直接签发教学会话，不能用于生产身份认证。

## 本地运行

实测环境为 Node.js 24.16.0。克隆后在项目根目录执行以下命令。

```sh
npm ci
npm test
npm run api
```

另开终端运行 `npm run dev` 并访问 [用户主页](http://localhost:5173/user/42)。Vite 将 /api 转给 127.0.0.1:8787。匿名访问会重定向至登录页。可在 Chrome 的 Application 面板将 vue-lab6-session 改为 expired 后刷新，验证 401、会话清理和登录回跳。

性能示例单独启动。使用生产构建，避免开发服务器开销。

```sh
npm --prefix perf ci
npm --prefix perf run build
npm --prefix perf run preview
```

打开 [问题版](http://127.0.0.1:4173/slow.html) 和 [优化版](http://127.0.0.1:4173/fast.html)。以移动端 Lighthouse Performance 进行比较。

| 运行 | 得分 | LCP | TBT | 首屏行数 |
| --- | ---: | ---: | ---: | ---: |
| 问题版 1（得分中位样本） | 63 | 9.32 s | 169 ms | 2000 |
| 问题版 2 | 60 | 9.31 s | 241 ms | 2000 |
| 问题版 3 | 64 | 9.31 s | 92 ms | 2000 |
| 优化版 | 100 | 1.09 s | 15 ms | 30 |

Chrome 轨迹中 slow.html 的 EvaluateScript 为 899.67 ms。它在首次内容绘制之前运行，不能直接把它当成 TBT。原始案例的条件断点、接口响应和 DOM 记录见 [baseline.json](evidence/baseline.json)。[evidence](evidence) 还包含实测摘要、审计结果和回归测试截图。

## 实现与验证

- src/views/UserProfile.vue 使用加载分支和可选链。原始白屏在录制后已移除。业务层显示请求错误，src/main.ts 兜底展示未处理异常。
- src/router/index.ts 限制受保护页面，登录只回跳站内已知路径。src/api/request.ts 处理空令牌与 401。server/server.mjs 按会话身份检查编辑权限，匿名返回 401，越权返回 403。
- src/demoState.ts 使用 Pinia 管理开关与草稿。TanStack Query 用用户 ID 区分资料和粉丝缓存。每行 32 px，窗口渲染最多 16 行。
- src/views/Safety.vue 用文本插值显示评论。POST /api/chat 仅演示同源请求，不使用真实密钥。安装前核对包名与来源，用锁文件固定依赖，分别执行 npm audit。
- npm test 在临时端口运行 10 个 HTTP 子测试。npm run build 执行类型检查并生成普通本地版本。安装主工程和 perf 依赖后运行 npm run pages 生成 Pages 专用 dist。main 保存源码，gh-pages 保存静态文件。

## 选做与限制

uni 是独立的 uni-app 三端示例，页面位于 uni/src/pages/index/index.vue。构建命令为 npm --prefix uni ci 和 npm --prefix uni run build。对应 dist/build/h5、mp-weixin 和 app。已验证 H5 切换及三端构建。App 为运行资源，未签名打包，微信小程序未上传。

uni 工具链单独锁定，非破坏性 npm audit fix 后仍有 50 项告警（含 26 项高危和 1 项严重）。仅在隔离的本地实验环境复现。主工程、性能示例和 Pages 构建均不安装或使用它。主工程与性能示例本次审计均为 0 项告警。

## AI 使用声明

基于所给查错案例及性能示例，使用 OpenAI Codex 辅助代码修改、自动化调试、实测、部署和报告撰写。条件断点和时间线通过 Chrome DevTools Protocol 自动采集。
