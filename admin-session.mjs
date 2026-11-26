import { requireAdmin, json } from './_shared.mjs'
export default async () => { const auth = await requireAdmin(); if (auth.error) return auth.error; return json({ user: { id: auth.user.id, email: auth.user.email, roles: auth.user.roles || [] } }) }
export const config = { path: '/api/admin/session' }
