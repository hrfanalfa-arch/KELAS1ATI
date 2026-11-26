import { logout, verifyRequestOrigin } from '@netlify/identity'
import { json } from './_shared.mjs'
export default async (req) => { if (req.method !== 'POST') return json({ error: 'Method not allowed' },405); try { verifyRequestOrigin(req); await logout(); return json({ success: true }) } catch(e) { return json({ error: 'Logout gagal.' },400) } }
export const config = { path: '/api/admin/logout' }
