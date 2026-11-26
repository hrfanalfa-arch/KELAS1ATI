import { load, esc, fmtDate, relDays, skeletons } from '../app.js'
import { icon } from '../icons.js'
import { api } from '../data/api.js'
import { filterable, openAnnouncement } from '../components.js'

const list = document.getElementById('list')
const importantBtn = document.getElementById('only-important')
let items = []

const show = (a) => {
  const url = new URL(location.href)
  url.searchParams.set('id', a.id)
  history.replaceState(null, '', url)
  openAnnouncement(a, {
    onClose: () => { const u = new URL(location.href); u.searchParams.delete('id'); history.replaceState(null, '', u) },
  })
}

load(list, api.getAnnouncements, (data) => {
  items = data
  document.getElementById('count').textContent = items.filter((a) => a.important).length
  let onlyImportant = false
  const ctl = filterable({
    items, gridEl: list, noun: 'announcements', emptyIcon: 'megaphone', key: 'author',
    categories: [...new Set(items.map((a) => a.author))].sort(),
    filtersEl: document.getElementById('filters'),
    searchEl: document.getElementById('q'),
    noteEl: document.getElementById('note'),
    fields: ['title', 'excerpt', 'body', 'author'],
    pre: (a) => !onlyImportant || a.important,
    render(out) {
      // important first, then newest
      const sorted = [...out].sort((a, b) => (b.important - a.important) || b.publishedAt.localeCompare(a.publishedAt))
      list.innerHTML = sorted.map((a) => {
        const d = new Date(a.publishedAt + 'T00:00:00')
        return `
        <button class="ann ${a.important ? 'important' : ''} reveal" type="button" data-id="${esc(a.id)}">
          <span class="ann-date"><b>${d.getDate()}</b><span>${d.toLocaleDateString('en-GB', { month: 'short' })}</span></span>
          <span class="ann-main">
            <span class="ann-tags">
              ${a.important ? `<span class="tag tag-important">${icon('alert', 12)} Important</span>` : ''}
              <span class="tag tag-blue">${esc(a.author)}</span>
              <span class="meta">${relDays(a.publishedAt)} · ${fmtDate(a.publishedAt)}</span>
            </span>
            <h3>${esc(a.title)}</h3>
            <p>${esc(a.excerpt)}</p>
          </span>
          <span class="ann-go">${icon('arrow', 18)}</span>
        </button>`
      }).join('')
    },
  })
  importantBtn.addEventListener('click', () => {
    onlyImportant = !onlyImportant
    importantBtn.setAttribute('aria-pressed', String(onlyImportant))
    ctl.apply()
  })

  const deep = new URLSearchParams(location.search).get('id')
  const target = deep && items.find((a) => a.id === deep)
  if (target) openAnnouncement(target, { onClose: () => history.replaceState(null, '', location.pathname) })
}, { skeleton: skeletons(4, 'sk-row') })

list.addEventListener('click', (e) => {
  const b = e.target.closest('[data-id]')
  const a = b && items.find((x) => x.id === b.dataset.id)
  if (a) show(a)
})
