import { load, esc, fmtDate, fmtSize, skeletons } from '../app.js'
import { icon } from '../icons.js'
import { api } from '../data/api.js'
import { filterable } from '../components.js'

const list = document.getElementById('list')
const side = document.getElementById('subjects')
let subject = ''

load(list, () => Promise.all([api.getMaterials(), api.getCategories('materials')]), ([items, subjects]) => {
  document.getElementById('count').textContent = items.length
  const count = (s) => items.filter((m) => !s || m.subject === s).length
  side.innerHTML = `<h3>Subjects</h3>` + ['', ...subjects].map((s) => `
    <button type="button" class="subj-btn" data-subject="${esc(s)}" aria-pressed="${s === ''}">
      <span>${s ? esc(s) : 'All subjects'}</span><span class="n">${count(s)}</span>
    </button>`).join('')

  const ctl = filterable({
    items, gridEl: list, noun: 'materials', emptyIcon: 'book', key: 'fileType',
    categories: [...new Set(items.map((m) => m.fileType))].sort(),
    filtersEl: document.getElementById('filters'),
    searchEl: document.getElementById('q'),
    noteEl: document.getElementById('note'),
    fields: ['title', 'fileName', 'subject', 'uploadedBy'],
    pre: (m) => !subject || m.subject === subject,
    render(out) {
      list.innerHTML = out.map((m) => `
        <article class="mat reveal">
          <span class="ftype ${esc(m.fileType.toLowerCase())}">${esc(m.fileType)}</span>
          <div>
            <h3>${esc(m.title)}</h3>
            <div class="sub">
              <span class="tag tag-blue">${esc(m.subject)}</span>
              <span class="meta">${icon('file', 13)} ${esc(m.fileName)}</span>
              <span class="meta">${fmtSize(m.sizeBytes)}</span>
              <span class="meta">${icon('calendar', 13)} ${fmtDate(m.uploadedAt)}</span>
            </div>
          </div>
          <a class="btn btn-primary btn-sm" href="${esc(m.fileUrl)}" download="${esc(m.fileName)}">${icon('download', 16)} Download</a>
        </article>`).join('')
    },
  })

  side.addEventListener('click', (e) => {
    const b = e.target.closest('[data-subject]')
    if (!b) return
    subject = b.dataset.subject
    side.querySelectorAll('[data-subject]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    ctl.apply()
  })
}, { skeleton: skeletons(5, 'sk-row') })
