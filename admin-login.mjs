import { login, getUser, logout, verifyRequestOrigin } from '@netlify/identity'
import { json } from './_shared.mjs'
export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  try {
    verifyRequestOrigin(req)
    const { email, password } = await req.json()
    if (!email || !password) return json({ error: 'Email dan password wajib diisi.' }, 400)
    await login(email, password)
    const user = await getUser()
    const roles = user?.roles || user?.app_metadata?.roles || []
    if (!user || (!roles.includes('admin') && !roles.includes('editor'))) {
      await logout()
      return json({ error: 'Akun ini belum diberi hak akses admin.' }, 403)
    }
    return json({ success: true, user: { email: user.email } })
  } catch (e) { return json({ error: e.message || 'Login gagal.' }, 401) }
}
export const config = { path: '/api/admin/login' }
