import { mockUsers } from '../utils/mockData'

/** モック: クッキーやヘッダーで渡された userId でユーザーを返す */
export default defineEventHandler((event) => {
  const userId = getCookie(event, 'userId') || getHeader(event, 'x-user-id')

  if (!userId) {
    return { user: null }
  }

  const user = mockUsers.find(u => u.id === userId)
  return { user: user ?? null }
})
