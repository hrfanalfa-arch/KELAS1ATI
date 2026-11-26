import { load, esc, fmtDate, cdn, skeletons } from '../app.js'
import { icon } from '../icons.js'
import { api } from '../data/api.js'
import { filterable, openLightbox } from '../components.js'

const grid = document.getElementById('grid')
let shown = []

load(grid, () => Promise.all([api.getGallery(), api.getCategories('gallery')]), ([items, categories]) => {
  document.getElementById('count').textContent = items.length
  filterable({
    items, categories, gridEl: grid, noun: 'photos', emptyIcon: 'camera',
    filtersEl: document.getElementById('filters'),
    searchEl: document.getElementById('q'),
    noteEl: document.getElementById('note'),
    fields: ['title', 'description', 'category'],
    render(list) {
      shown = list
      grid.innerHTML = list.map((p, i) => `
        <button class="g-item reveal" type="button" data-idx="${i}" aria-label="Open photo: ${esc(p.title)}">
          <div class="ph"><img src="${cdn(p.image, 700)}" alt="${esc(p.title)}" loading="lazy"></div>
          <div class="g-body">
            <div class="g-row"><span class="tag">${esc(p.category)}</span><span class="meta">${icon('calendar', 13)} ${fmtDate(p.uploadedAt)}</span></div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
          </div>
        </button>`).join('')
    },
  })
}, { skeleton: skeletons(6, 'sk-card') })

grid.addEventListener('click', (e) => {
  const t = e.target.closest('[data-idx]')
  if (t) openLightbox(shown, +t.dataset.idx)
})
