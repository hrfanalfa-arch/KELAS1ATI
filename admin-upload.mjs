import { getStore } from '@netlify/blobs'
import { randomUUID } from 'node:crypto'
import { requireAdmin, json } from './_shared.mjs'
const IMAGE_TYPES = new Set(['image/jpeg','image/png','image/webp'])
const DOC_TYPES = new Set(['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-powerpoint','application/vnd.openxmlformats-officedocument.presentationml.presentation','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','application/zip','application/x-zip-compressed'])
export default async (req) => {
  const auth=await requireAdmin(); if(auth.error)return auth.error
  if(req.method!=='POST')return json({error:'Method not allowed'},405)
  try {
    const form=await req.formData(); const file=form.get('file')
    if(!(file instanceof File))return json({error:'File belum dipilih.'},400)
    const isImage=IMAGE_TYPES.has(file.type), allowed=isImage||DOC_TYPES.has(file.type)
    const limit=isImage?8*1024*1024:25*1024*1024
    if(!allowed)return json({error:'Format file tidak didukung.'},415)
    if(file.size>limit)return json({error:`Ukuran file maksimal ${isImage?'8 MB':'25 MB'}.`},413)
    const ext=(file.name.split('.').pop()||'file').toLowerCase().replace(/[^a-z0-9]/g,'')
    const key=`${isImage?'images':'documents'}/${randomUUID()}.${ext}`
    const store=getStore('kelas1ati-uploads')
    await store.set(key, file, { metadata: { contentType:file.type, originalName:file.name, uploadedBy:auth.user.email } })
    return json({success:true,key,url:`/api/public/file?key=${encodeURIComponent(key)}`,name:file.name,size:file.size,type:file.type})
  }catch(e){console.error(e);return json({error:'Upload gagal. Periksa konfigurasi Netlify Blobs.'},500)}
}
export const config={path:'/api/admin/upload'}
