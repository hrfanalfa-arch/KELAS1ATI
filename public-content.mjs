import { getDb, TYPES, json } from './_shared.mjs'
export default async (req) => {
  try {
    const type=new URL(req.url).searchParams.get('type')
    if(!TYPES.includes(type))return json({error:'Tipe konten tidak valid.'},400)
    const db=await getDb()
    const rows=await db.sql`SELECT id,data FROM content_items WHERE type=${type} AND is_published=TRUE ORDER BY updated_at DESC`
    return json({items:rows.map(r=>({...r.data,id:r.id}))})
  }catch(e){console.error(e);return json({error:'Konten belum dapat dimuat.'},500)}
}
export const config={path:'/api/public/content'}
