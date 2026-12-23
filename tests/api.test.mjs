import test from 'node:test'
import assert from 'node:assert/strict'
import { makeServer } from '../server/server.mjs'
test('真实 HTTP 接口', async (t) => {
  const server = makeServer().listen(0, '127.0.0.1')
  await new Promise((resolve) => server.once('listening', resolve))
  t.after(() => server.close())
  const url = 'http://127.0.0.1:' + server.address().port + '/api/'
  const get = (path, token, method = 'GET') =>
    fetch(url + path, {
      method,
      headers: token ? { Authorization: 'Bearer ' + token } : {},
    })
  const { token } = await (await get('login', null, 'POST')).json()
  assert.ok(token)
  for (const [title, path, key, method, code] of [
    ['匿名', 'user/42', null, 'GET', 401],
    ['过期', 'user/42', 'invalid', 'GET', 401],
    ['本人', 'user/42/edit', token, 'POST', 200],
    ['越权', 'user/43/edit', token, 'POST', 403],
    ['故障', 'failure', token, 'GET', 500],
    ['聊天', 'chat', token, 'POST', 200],
    ['未知', 'user/99', token, 'GET', 404],
    ['读资料', 'user/42', token, 'GET', 200],
  ])
    await t.test(title, async () =>
      assert.equal((await get(path, key, method)).status, code),
    )
  await t.test('不同用户的列表', async () => {
    const a = await (await get('user/42/fans', token)).json(),
      b = await (await get('user/43/fans', token)).json()
    assert.equal(a.length, 5000)
    assert.notEqual(a[0].name, b[0].name)
  })
  await t.test('退出后原会话失效', async () => {
    await get('logout', token, 'POST')
    assert.equal((await get('user/42', token)).status, 401)
  })
})
