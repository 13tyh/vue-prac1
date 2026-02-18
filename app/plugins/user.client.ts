import type { User } from '~/types'

export default defineNuxtPlugin(async () => {
  const user = useState<User | null>('user')
  if (user.value) return
  try {
    const data = await $fetch<{ user: User | null }>('/api/user', {
      // 404 のときは例外を投げない（静的配信時など API がない環境でコンソールエラーを防ぐ）
      ignoreResponseError: true
    })
    user.value = data && typeof data === 'object' && 'user' in data ? data.user ?? null : null
  } catch {
    user.value = null
  }
})
