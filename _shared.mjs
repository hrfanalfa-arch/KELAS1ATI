import { getUser } from '@netlify/identity'
import { getDatabase } from '@netlify/database'
import * as fixtures from '../../public/js/data/fixtures.js'

export const TYPES = ['gallery', 'videos', 'announcements', 'students', 'schedules', 'materials']
export const json = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
export async function requireAdmin() {
  const user = await getUser()
  if (!user) return { error: json({ error: 'Silakan login terlebih dahulu.' }, 401) }
  const roles = user.roles || user.app_metadata?.roles || []
  if (!roles.includes('admin') && !roles.includes('editor')) return { error: json({ error: 'Akun ini tidak memiliki akses admin.' }, 403) }
  return { user }
}
export async function ensureSeeded(db) {
  const rows = await db.sql`SELECT COUNT(*)::int AS total FROM content_items`
  if (Number(rows[0]?.total || 0) > 0) return
  const groups = [
    ['gallery', fixtures.gallery], ['videos', fixtures.videos], ['announcements', fixtures.announcements],
    ['students', fixtures.students], ['schedules', fixtures.schedules], ['materials', fixtures.materials],
  ]
  for (const [type, items] of groups) {
    for (const item of items) {
      await db.sql`INSERT INTO content_items (id, type, data, is_published) VALUES (${String(item.id)}, ${type}, ${JSON.stringify(item)}::jsonb, ${true}) ON CONFLICT (id) DO NOTHING`
    }
  }
}
export async function getDb() { const db = getDatabase(); await ensureSeeded(db); return db }
