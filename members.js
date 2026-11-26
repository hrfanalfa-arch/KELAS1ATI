import { load, esc, avatar, skeletons, openModal } from '../app.js'
import { api } from '../data/api.js'
import { filterable } from '../components.js'

const grid = document.getElementById('grid')
const GROUP = { officer: 'Officers', division: 'Divisions', member: 'Members' }
let items = []

const pic = (s, size) => (s.photo ? `<img class="photo" src="${esc(s.photo)}" alt="">` : avatar(s.name, size))

load(grid, api.getStudents, (data) => {
  items = data.map((s) => ({ ...s, group: GROUP[s.role], interestsText: s.interests.join(' ') }))
  document.getElementById('count').textContent = items.length
  filterable({
    items, gridEl: grid, noun: 'members', emptyIcon: 'users', key: 'group',
    categories: Object.values(GROUP),
    filtersEl: document.getElementById('filters'),
    searchEl: document.getElementById('q'),
    noteEl: document.getElementById('note'),
    fields: ['name', 'nim', 'position', 'interestsText'],
    render(out) {
      grid.innerHTML = out.map((s) => `
        <button class="member ${s.role} reveal" type="button" data-id="${esc(s.id)}" aria-label="View profile: ${esc(s.name)}">
          <span class="nim">${esc(s.nim)}</span>
          ${pic(s, 'md')}
          <h3>${esc(s.name)}</h3>
          <div class="pos"><span class="tag ${s.role === 'officer' ? '' : s.role === 'division' ? 'tag-blue' : 'tag-ink'}">${esc(s.position)}</span></div>
          <p class="bio">${esc(s.bio)}</p>
        </button>`).join('')
    },
  })
}, { skeleton: skeletons(8, 'sk-member') })

grid.addEventListener('click', (e) => {
  const b = e.target.closest('[data-id]')
  const s = b && items.find((x) => x.id === b.dataset.id)
  if (!s) return
  openModal(`
    <div class="member-detail">
      <div class="member-detail-top">${pic(s, 'lg')}</div>
      <h2>${esc(s.name)}</h2>
      <div style="margin-top:10px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <span class="tag">${esc(s.position)}</span><span class="tag tag-blue">NIM ${esc(s.nim)}</span>
      </div>
      <p>${esc(s.bio)}</p>
      <div class="interests">${s.interests.map((i) => `<span class="chip" style="cursor:default">${esc(i)}</span>`).join('')}</div>
    </div>`, { className: 'member-modal' })
})
