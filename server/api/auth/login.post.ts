import { mockUsers } from '../../utils/mockData'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email: string; password: string }>(event)

  if (!body?.email) {
    throw createError({
      statusCode: 400,
      message: 'メールアドレスを入力してください'
    })
  }

  // モック: 登録済みメールならユーザーを返す（パスワードは検証しない）
  const user = mockUsers.find(u => u.email === body.email)

  if (!user) {
    throw createError({
      statusCode: 401,
      message: 'メールアドレスまたはパスワードが正しくありません'
    })
  }

  setCookie(event, 'userId', user.id, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7 // 7日
  })

  return { user }
})
