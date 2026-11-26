import { getStore } from '@netlify/blobs'
export default async (req) => {
  const key=new URL(req.url).searchParams.get('key')
  if(!key || key.includes('..') || !/^(images|documents)\/[\w.-]+$/.test(key))return new Response('Not found',{status:404})
  try{
    const store=getStore('kelas1ati-uploads')
    const result=await store.getWithMetadata(key,{type:'arrayBuffer'})
    if(!result?.data)return new Response('Not found',{status:404})
    const type=result.metadata?.contentType||'application/octet-stream'
    return new Response(result.data,{headers:{'Content-Type':type,'Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff','Content-Disposition':type.startsWith('image/')?'inline':'attachment'}})
  }catch{return new Response('Not found',{status:404})}
}
export const config={path:'/api/public/file'}
