import { simulate } from './mock'
import { pages, tokenKey } from '../demoState'
export interface User {
  id: number
  name: string
  fans: number
  canEdit: boolean
}
export interface Fan {
  id: number
  name: string
}
export async function request<T>(
  path: string,
  method = 'GET',
  signal?: AbortSignal,
): Promise<T> {
  const token = localStorage.getItem(tokenKey)
  const headers: Record<string, string> = {}
  if (token) headers.Authorization = 'Bearer ' + token
  const expired = () => {
    window.dispatchEvent(new Event('session-expired'))
    return new Error('登录状态已失效，请重新登录')
  }
  if (!token && path !== '/api/login') throw expired()
  const res = pages
    ? await simulate(path, token)
    : await fetch(path, { method, headers, signal })
  if (res.status === 401 && token === localStorage.getItem(tokenKey))
    throw expired()
  if (!res.ok) throw new Error('接口失败：' + res.status)
  return res.json()
}
export const getUser = (id: number, s?: AbortSignal) =>
  request<User>('/api/user/' + id, 'GET', s)
export const getFans = (id: number, s?: AbortSignal) =>
  request<Fan[]>('/api/user/' + id + '/fans', 'GET', s)
