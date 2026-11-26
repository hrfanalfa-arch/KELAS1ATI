import { randomUUID } from 'node:crypto'
import { requireAdmin, getDb, TYPES, json } from './_shared.mjs'
export default async (req) => {
  const auth = await requireAdmin(); if (auth.error) return auth.error
  try {
    const db = await getDb()
    if (req.method === 'GET') {
      if (new URL(req.url).searchParams.has('stats')) {
        const counts = await db.sql`SELECT type, COUNT(*)::int AS total FROM content_items GROUP BY type`
        const stats = Object.fromEntries(counts.map(x => [x.type, Number(x.total)]))
        const recent = await db.sql`SELECT id, type, data->>'title' AS title, updated_at FROM content_items ORDER BY updated_at DESC LIMIT 8`
        return json({ stats, recent })
      }
      const type = new URL(req.url).searchParams.get('type')
      if (!TYPES.includes(type)) return json({ error: 'Tipe konten tidak valid.' },400)
      const items = await db.sql`SELECT id, type, data, is_published, created_at, updated_at FROM content_items WHERE type = ${type} ORDER BY updated_at DESC`
      return json({ items })
    }
    const body = await req.json()
    if (req.method === 'POST') {
      if (!TYPES.includes(body.type) || !body.data || typeof body.data !== 'object') return json({ error: 'Data konten tidak valid.' },400)
      const id = randomUUID()
      await db.sql`INSERT INTO content_items (id,type,data,is_published,created_by) VALUES (${id},${body.type},${JSON.stringify(body.data)}::jsonb,${body.is_published === true},${auth.user.email})`
      await db.sql`INSERT INTO admin_activity (actor_email,action,content_type,content_id) VALUES (${auth.user.email},${'create'},${body.type},${id})`
      return json({ success:true, id },201)
    }
    if (req.method === 'PUT') {
      if (!body.id || !TYPES.includes(body.type) || !body.data) return json({ error:'Data update tidak lengkap.'},400)
      await db.sql`UPDATE content_items SET data=${JSON.stringify(body.data)}::jsonb,is_published=${body.is_published === true},updated_at=NOW() WHERE id=${body.id} AND type=${body.type}`
      await db.sql`INSERT INTO admin_activity (actor_email,action,content_type,content_id) VALUES (${auth.user.email},${'update'},${body.type},${body.id})`
      return json({success:true})
    }
    if (req.method === 'PATCH') {
      if (!body.id || typeof body.is_published !== 'boolean') return json({error:'Data publikasi tidak valid.'},400)
      await db.sql`UPDATE content_items SET is_published=${body.is_published},updated_at=NOW() WHERE id=${body.id}`
      return json({success:true})
    }
    if (req.method === 'DELETE') {
      if (!body.id) return json({error:'ID konten wajib diisi.'},400)
      await db.sql`DELETE FROM content_items WHERE id=${body.id}`
      await db.sql`INSERT INTO admin_activity (actor_email,action,content_type,content_id) VALUES (${auth.user.email},${'delete'},${'content'},${body.id})`
      return json({success:true})
    }
    return json({error:'Method not allowed'},405)
  } catch (e) { console.error('admin-content error',e); return json({error:'Terjadi kesalahan saat mengakses database. Pastikan Netlify Database sudah aktif.'},500) }
}
export const config = { path: '/api/admin/content' }
