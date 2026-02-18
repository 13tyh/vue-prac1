export default defineEventHandler((event) => {
  deleteCookie(event, 'userId', { path: '/' })
  return { ok: true }
})
