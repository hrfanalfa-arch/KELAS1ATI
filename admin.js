const $ = (s) => document.querySelector(s)
const content = $('#admin-content')
const dialog = $('#editor-dialog')
const TYPES = {
  gallery: { title: 'Galeri Foto', noun: 'foto', fields: [['title','Judul','text',true],['description','Deskripsi','textarea'],['category','Kategori','text',true],['image','File foto','file'],['uploadedAt','Tanggal upload','date'],['featured','Tampilkan di beranda','checkbox'],['is_published','Publikasikan','checkbox']] },
  videos: { title: 'Video Dokumentasi', noun: 'video', fields: [['title','Judul video','text',true],['description','Deskripsi','textarea'],['category','Kategori','text',true],['youtubeUrl','Link YouTube','url',true],['publishedAt','Tanggal publikasi','date'],['featured','Tampilkan di beranda','checkbox'],['is_published','Publikasikan','checkbox']] },
  announcements: { title: 'Pengumuman', noun: 'pengumuman', fields: [['title','Judul','text',true],['excerpt','Ringkasan','textarea',true],['body','Isi pengumuman','textarea'],['author','Penulis / Divisi','text',true],['publishedAt','Tanggal publikasi','date'],['important','Tandai penting','checkbox'],['is_published','Publikasikan','checkbox']] },
  students: { title: 'Anggota Kelas', noun: 'anggota', fields: [['name','Nama lengkap','text',true],['photo','Foto profil','file'],['nim','NIM','text'],['position','Jabatan','text'],['role','Kategori (officer/division/member)','text'],['bio','Deskripsi singkat','textarea'],['interests','Minat (pisahkan koma)','text'],['is_published','Tampilkan di website','checkbox']] },
  schedules: { title: 'Jadwal Pelajaran', noun: 'jadwal', fields: [['subject','Mata pelajaran','text',true],['day','Hari (1 Senin – 5 Jumat)','number',true],['start','Jam mulai (HH:MM)','text',true],['end','Jam selesai (HH:MM)','text',true],['lecturer','Dosen','text'],['room','Ruangan','text'],['credits','SKS','number'],['is_published','Tampilkan di website','checkbox']] },
  materials: { title: 'Materi Pembelajaran', noun: 'materi', fields: [['title','Judul materi','text',true],['subject','Mata kuliah','text',true],['file','Upload dokumen','file'],['fileUrl','URL file (opsional)','url'],['uploadedAt','Tanggal upload','date'],['uploadedBy','Pengunggah','text'],['is_published','Publikasikan','checkbox']] },
}
let currentPage = 'dashboard', editing = null, rows = [], currentUser = null
const titles = {dashboard:'Dashboard',settings:'Pengaturan Admin',...Object.fromEntries(Object.entries(TYPES).map(([k,v])=>[k,v.title]))}
const escapeHtml = (s='') => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const toast = (s) => { const t=$('#toast'); t.textContent=s; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2600) }
async function request(url, options={}) { const r=await fetch(url,{...options,headers:{...(options.body instanceof FormData?{}:{'Content-Type':'application/json'}),...(options.headers||{})}}); const data=await r.json().catch(()=>({})); if(!r.ok) throw new Error(data.error||'Permintaan gagal.'); return data }
async function init(){
  try { const data=await request('/api/admin/session'); currentUser=data.user; $('#admin-email').textContent=currentUser.email||'Administrator'; renderPage('dashboard') }
  catch { location.replace('/admin/login.html') }
}
function setActive(page){ currentPage=page; $('#page-title').textContent=titles[page]||'Dashboard'; document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page)); $('#sidebar').classList.remove('open') }
async function renderPage(page){ setActive(page); content.innerHTML='<div class="loading">Memuat data...</div>'; try { if(page==='dashboard') await renderDashboard(); else if(page==='settings') renderSettings(); else await renderTable(page) } catch(e){ content.innerHTML=`<div class="panel"><b>Gagal memuat data</b><p class="muted">${escapeHtml(e.message)}</p></div>` } }
async function renderDashboard(){
 const data=await request('/api/admin/content?stats=1'); const stats=data.stats||{};
 const cards=[['▧','Foto',stats.gallery||0],['▷','Video',stats.videos||0],['▤','Pengumuman',stats.announcements||0],['♙','Anggota',stats.students||0],['▣','Materi',stats.materials||0]]
 content.innerHTML=`<div class="welcome"><div><h2>Selamat datang, Admin! 👋</h2><p class="muted">Kelola konten dan informasi KELAS1ATI dari satu tempat.</p></div><button class="btn-primary" data-quick="announcements">＋ Buat Pengumuman</button></div><div class="stats-grid">${cards.map(c=>`<article class="stat-card"><div class="stat-icon">${c[0]}</div><strong>${c[2]}</strong><span>${c[1]}</span></article>`).join('')}</div><section class="panel"><div class="panel-head"><div><h3>Akses Cepat</h3><p>Pilih bagian website yang ingin dikelola.</p></div></div><div class="quick-actions">${Object.entries(TYPES).map(([k,v])=>`<button class="mini-btn" data-quick="${k}">＋ ${v.title}</button>`).join('')}</div></section><section class="panel"><div class="panel-head"><div><h3>Aktivitas Terbaru</h3><p>Konten yang baru ditambahkan atau diperbarui.</p></div></div><div class="activity-list">${(data.recent||[]).length?(data.recent||[]).map(x=>`<div class="activity-row"><span class="activity-dot"></span><span><b>${escapeHtml(x.title||'Konten')}</b> · ${escapeHtml(x.type||'')}</span><span class="muted">${new Date(x.updated_at).toLocaleDateString('id-ID')}</span></div>`).join(''):'<p class="muted">Belum ada aktivitas. Mulai tambahkan konten melalui menu di samping.</p>'}</div></section>`
}
async function renderTable(type){
 const conf=TYPES[type]; if(!conf) return
 const data=await request(`/api/admin/content?type=${encodeURIComponent(type)}`); rows=data.items||[]
 const label=type==='gallery'?'Foto':type==='videos'?'Video':type==='announcements'?'Pengumuman':type==='students'?'Anggota':type==='schedules'?'Jadwal':'Materi'
 content.innerHTML=`<div class="page-toolbar"><div><h2>${conf.title}</h2><p>Kelola ${conf.noun} yang ditampilkan di website publik.</p></div><div class="toolbar-actions"><input class="search-input" id="table-search" placeholder="Cari ${conf.noun}..."><button class="btn-primary" id="add-item">＋ Tambah ${label}</button></div></div><div class="data-table-wrap"><table><thead><tr><th>Konten</th><th>Kategori / Detail</th><th>Status</th><th>Terakhir diubah</th><th>Aksi</th></tr></thead><tbody id="table-body"></tbody></table></div>`
 drawRows(rows,type); $('#add-item').addEventListener('click',()=>openEditor(type)); $('#table-search').addEventListener('input',e=>drawRows(rows.filter(x=>JSON.stringify(x.data).toLowerCase().includes(e.target.value.toLowerCase())),type))
}
function drawRows(items,type){ const body=$('#table-body'); if(!items.length){body.innerHTML='<tr><td colspan="5" class="empty-row">Belum ada data untuk ditampilkan.</td></tr>';return} body.innerHTML=items.map(row=>{const d=row.data||{};const name=d.title||d.name||d.subject||'Konten tanpa judul';const detail=d.category||d.subject||d.position||d.youtubeUrl||'—';return `<tr><td><b>${escapeHtml(name)}</b><br><small>${escapeHtml(row.id)}</small></td><td>${escapeHtml(detail)}</td><td><span class="status ${row.is_published?'':'draft'}">${row.is_published?'Published':'Draft'}</span></td><td>${row.updated_at?new Date(row.updated_at).toLocaleDateString('id-ID'):'—'}</td><td><div class="row-actions"><button class="mini-btn" data-edit="${escapeHtml(row.id)}">Edit</button><button class="mini-btn" data-toggle="${escapeHtml(row.id)}">${row.is_published?'Draft':'Publish'}</button><button class="mini-btn danger" data-delete="${escapeHtml(row.id)}">Hapus</button></div></td></tr>`}).join('')
 body.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>openEditor(type,items.find(x=>x.id===b.dataset.edit))))
 body.querySelectorAll('[data-toggle]').forEach(b=>b.addEventListener('click',async()=>{const row=items.find(x=>x.id===b.dataset.toggle);try{await request('/api/admin/content',{method:'PATCH',body:JSON.stringify({id:row.id,is_published:!row.is_published})});toast('Status publikasi diperbarui');renderTable(type)}catch(e){toast(e.message)}}))
 body.querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',async()=>{if(!confirm('Hapus konten ini?'))return;try{await request('/api/admin/content',{method:'DELETE',body:JSON.stringify({id:b.dataset.delete})});toast('Konten dihapus');renderTable(type)}catch(e){toast(e.message)}}))
}
function openEditor(type,row=null){editing=row;const conf=TYPES[type];$('#editor-title').textContent=(row?'Edit ':'Tambah ')+conf.noun;const d=row?.data||{};$('#editor-fields').innerHTML=conf.fields.map(([key,label,kind='text',required=false])=>{const val=d[key]??(key==='youtubeUrl'&&d.youtubeId?`https://youtu.be/${d.youtubeId}`:key==='is_published'?true:key==='uploadedAt'||key==='publishedAt'?new Date().toISOString().slice(0,10):'');if(kind==='checkbox')return `<label class="field full"><input type="checkbox" name="${key}" ${val?'checked':''}> ${label}</label>`;if(kind==='file')return `<label class="field full">${label}<input type="file" name="${key}" accept="${type==='gallery'?'image/jpeg,image/png,image/webp':'.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip'}"><small>File akan disimpan di Netlify Blobs.</small></label>`;if(kind==='textarea')return `<label class="field full">${label}<textarea name="${key}" ${required?'required':''}>${escapeHtml(val)}</textarea></label>`;return `<label class="field ${kind==='number'?'':'full'}">${label}<input name="${key}" type="${kind}" value="${escapeHtml(Array.isArray(val)?val.join(', '):val)}" ${required?'required':''}></label>`}).join('');dialog.showModal() }
$('#editor-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  const type = currentPage, form = e.currentTarget, fd = new FormData(form)
  const data = { ...(editing?.data || {}) }
  try {
    for (const [k, v] of fd.entries()) {
      if (v instanceof File) {
        if (v.size) {
          const up = new FormData(); up.append('file', v)
          const saved = await request('/api/admin/upload', { method: 'POST', body: up })
          data[(k === 'image' || k === 'photo') ? k : 'fileUrl'] = saved.url
          data.fileName = saved.name; data.sizeBytes = saved.size; data.fileType = saved.type
        }
        continue
      }
      data[k] = k === 'day' || k === 'credits' ? Number(v) : v
    }
    for (const [k] of TYPES[type].fields) if (form.elements[k]?.type === 'checkbox') data[k] = form.elements[k].checked
    if (type === 'students' && data.interests) data.interests = data.interests.split(',').map(x => x.trim()).filter(Boolean)
    if (type === 'videos' && data.youtubeUrl) {
      const match = data.youtubeUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/)
      if (!match) { toast('Link YouTube tidak valid'); return }
      data.youtubeId = match[1]
    }
    if (type === 'gallery' && !data.uploadedAt) data.uploadedAt = new Date().toISOString().slice(0, 10)
    if (type === 'materials') {
      data.uploadedAt = data.uploadedAt || new Date().toISOString().slice(0, 10)
      data.uploadedBy = data.uploadedBy || currentUser.email
      data.fileType = data.fileType || (data.fileName?.split('.').pop() || 'FILE').toUpperCase()
    }
    await request('/api/admin/content', { method: editing ? 'PUT' : 'POST', body: JSON.stringify({ id: editing?.id, type, data, is_published: data.is_published !== false }) })
    dialog.close(); toast('Konten berhasil disimpan'); renderTable(type)
  } catch (err) { toast(err.message || 'Tidak dapat menyimpan konten.') }
})
function renderSettings(){content.innerHTML=`<section class="panel"><div class="panel-head"><div><h3>Informasi Akun</h3><p>Akun administrator yang sedang aktif.</p></div></div><p><b>Email:</b> ${escapeHtml(currentUser?.email||'')}</p><p class="muted" style="margin-top:8px">Akun admin dikelola melalui undangan Netlify Identity. Pendaftaran publik tidak tersedia.</p><p class="muted" style="margin-top:14px">Untuk mengganti password, gunakan email pemulihan akun dari Netlify Identity.</p></section>`}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>renderPage(b.dataset.page)))
content.addEventListener('click',e=>{const b=e.target.closest('[data-quick]');if(b)renderPage(b.dataset.quick)})
$('#mobile-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'))
$('#close-dialog').addEventListener('click',()=>dialog.close());$('#cancel-editor').addEventListener('click',()=>dialog.close())
$('#logout-btn').addEventListener('click',async()=>{try{await request('/api/admin/logout',{method:'POST',body:'{}'})}finally{location.replace('/admin/login.html')}})
init()
