import { mockUsers } from '../../utils/mockData'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ name: string; email: string; password: string }>(event)

  if (!body?.name?.trim()) {
    throw createError({
      statusCode: 400,
      message: '名前を入力してください'
    })
  }

  if (!body?.email?.trim()) {
    throw createError({
      statusCode: 400,
      message: 'メールアドレスを入力してください'
    })
  }

  if (!body?.password) {
    throw createError({
      statusCode: 400,
      message: 'パスワードを入力してください'
    })
  }

  if (body.password.length < 6) {
    throw createError({
      statusCode: 400,
      message: 'パスワードは6文字以上にしてください'
    })
  }

  const existing = mockUsers.find(u => u.email.toLowerCase() === body.email.trim().toLowerCase())
  if (existing) {
    throw createError({
      statusCode: 409,
      message: 'このメールアドレスは既に登録されています'
    })
  }

  const newUser = {
    id: `u${Date.now()}`,
    email: body.email.trim().toLowerCase(),
    name: body.name.trim()
  }

  mockUsers.push(newUser)

  setCookie(event, 'userId', newUser.id, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7 // 7日
  })

  return { user: newUser }
})
