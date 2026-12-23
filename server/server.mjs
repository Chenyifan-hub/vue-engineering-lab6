import { createServer } from 'node:http'
import { randomUUID } from 'node:crypto'
import { pathToFileURL } from 'node:url'

// 仅用于本地教学。访客不能修改资料，登录身份由模拟接口分配。
export function makeServer() {
  const sessions = new Map()
  return createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname
    function send(status, body) {
      res.writeHead(status, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
      })
      res.end(JSON.stringify(body))
    }
    const post = req.method === 'POST'
    if (post && path === '/api/login') {
      const token = randomUUID()
      sessions.set(token, { id: 42, until: Date.now() + 1800000 })
      return send(200, { token })
    }
    const token = /^Bearer (.+)$/.exec(req.headers.authorization || '')?.[1]
    const session = sessions.get(token)
    if (!session || session.until <= Date.now()) {
      sessions.delete(token)
      return send(401, { message: '登录已失效' })
    }
    if (post && path === '/api/logout') {
      sessions.delete(token)
      return send(200, { ok: true })
    }
    if (path === '/api/failure') return send(500, { message: '模拟服务故障' })
    if (post && path === '/api/chat') {
      // 若接入外部服务，只在这里读取 process.env.AI_KEY。演示不请求第三方。
      return send(200, { message: '服务端已收到请求（本地模拟）' })
    }
    const m = /^\/api\/user\/(42|43)(\/fans|\/edit)?$/.exec(path)
    if (!m) return send(404, { message: '未找到资源' })
    const id = Number(m[1]),
      name = id === 42 ? '李雷' : '韩梅梅',
      canEdit = id === session.id
    if (post && m[2] === '/edit') {
      // 服务端按会话身份决定是否可写，不信任前端的 canEdit。
      return canEdit
        ? send(200, { message: '编辑权限校验通过' })
        : send(403, { message: '没有编辑权限' })
    }
    if (req.method !== 'GET' || m[2] === '/edit')
      return send(405, { message: '方法不允许' })
    if (m[2])
      return send(
        200,
        Array.from({ length: 5000 }, (_, i) => ({
          id: i + 1,
          name: name + '的粉丝 ' + (i + 1),
        })),
      )
    send(200, { id, name, fans: 5000, canEdit })
  })
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  makeServer().listen(8787, '127.0.0.1', () =>
    console.log('API http://127.0.0.1:8787'),
  )
