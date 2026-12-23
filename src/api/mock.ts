// GitHub Pages 仅提供静态文件。此适配器只模拟交互，无真实数据和权限。
export async function simulate(path: string, token: string | null) {
  await new Promise((resolve) => setTimeout(resolve, 150))
  const reply = (value: unknown, status = 200) =>
    Response.json(value, { status })
  if (path === '/api/login') return reply({ token: 'offline-demo' })
  if (token !== 'offline-demo') return reply({}, 401)
  if (path === '/api/logout') return reply({})
  if (path === '/api/failure') return reply({}, 500)
  if (path === '/api/chat')
    return reply({ message: '模拟请求成功，未调用外部服务' })
  const match = path.match(/^\/api\/user\/(42|43)(\/fans|\/edit)?$/)
  if (!match) return reply({}, 404)
  const id = Number(match[1]),
    name = id === 42 ? '李雷' : '韩梅梅'
  if (match[2] === '/edit')
    return reply({ message: '编辑权限校验通过' }, id === 42 ? 200 : 403)
  if (match[2])
    return reply(
      Array.from({ length: 5000 }, (_, i) => ({
        id: i + 1,
        name: name + '的粉丝 ' + (i + 1),
      })),
    )
  return reply({ id, name, canEdit: id === 42, fans: 5000 })
}
