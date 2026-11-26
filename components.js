// Reusable rendering pieces shared by several pages.
import { icon } from './icons.js'
import { esc, fmtDate, cdn, ytThumb, openModal, observeReveals, chips as renderChips, emptyState } from './app.js'

// ---------- photo lightbox ----------
export function openLightbox(items, start = 0) {
  let i = start
  const html = () => {
    const p = items[i]
    return `
      <div class="lb-stage">
        <img src="${cdn(p.image, 1600)}" alt="${esc(p.title)}">
        ${items.length > 1 ? `
        <button class="lb-nav lb-prev" type="button" aria-label="Previous photo">${icon('left', 22)}</button>
        <button class="lb-nav lb-next" type="button" aria-label="Next photo">${icon('right', 22)}</button>` : ''}
      </div>
      <div class="lb-info">
        <span class="tag">${esc(p.category)}</span>
        <h2>${esc(p.title)}</h2>
        <p>${esc(p.description)}</p>
        <span class="meta">${icon('calendar', 14)} Uploaded ${fmtDate(p.uploadedAt, { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        <span class="lb-count">${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}</span>
      </div>`
  }
  const step = (d) => { i = (i + d + items.length) % items.length; paint() }
  const dlg = openModal(html(), {
    className: 'lightbox',
    onKey: (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) },
  })
  const body = dlg.querySelector('.modal-body')
  function paint() { body.innerHTML = html() }
  body.addEventListener('click', (e) => {
    if (e.target.closest('.lb-prev')) step(-1)
    if (e.target.closest('.lb-next')) step(1)
  })
  // swipe on touch devices
  let x0 = null
  body.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX }, { passive: true })
  body.addEventListener('touchend', (e) => {
    if (x0 === null) return
    const dx = e.changedTouches[0].clientX - x0
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
    x0 = null
  })
}

// ---------- photo tile ----------
export const photoTile = (p, idx, w = 900) => `
  <button class="tile reveal" type="button" data-idx="${idx}" aria-label="Open photo: ${esc(p.title)}">
    <img src="${cdn(p.image, w)}" alt="" loading="lazy">
    <span class="tag">${esc(p.category)}</span>
    <span class="tile-cap"><strong>${esc(p.title)}</strong><span class="meta">${fmtDate(p.uploadedAt)}</span></span>
  </button>`

// ---------- videos ----------
export const videoCard = (v, big = false) => `
  <article class="v-card ${big ? 'v-big' : ''} reveal">
    <button class="v-thumb" type="button" data-video="${esc(v.id)}" aria-label="Play video: ${esc(v.title)}">
      <img src="${ytThumb(v.youtubeId)}" alt="" loading="lazy">
      <span class="tag">${esc(v.category)}</span>
      <span class="v-play">${icon('play', 26)}</span>
    </button>
    <div class="v-body">
      <h3>${esc(v.title)}</h3>
      <p>${esc(v.description)}</p>
      <span class="meta">${icon('calendar', 14)} ${fmtDate(v.publishedAt)}</span>
    </div>
  </article>`

export function openVideo(v) {
  openModal(`
    <div class="embed">
      <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}?autoplay=1&rel=0" title="${esc(v.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div class="v-body">
      <span class="tag" style="align-self:flex-start">${esc(v.category)}</span>
      <h3 style="font-size:22px">${esc(v.title)}</h3>
      <p>${esc(v.description)}</p>
      <span class="meta">${icon('calendar', 14)} Published ${fmtDate(v.publishedAt, { day: 'numeric', month: 'long', year: 'numeric' })}</span>
    </div>`, { className: 'video-modal' })
}

export function bindVideoClicks(root, videos) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-video]')
    if (!b) return
    const v = videos.find((x) => x.id === b.dataset.video)
    if (v) openVideo(v)
  })
}

// ---------- announcements ----------
export function openAnnouncement(a, { onClose } = {}) {
  const paras = a.body.split(/\n\n+/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('')
  openModal(`
    <article class="ann-detail">
      <div class="ann-tags">
        ${a.important ? `<span class="tag tag-important">${icon('alert', 12)} Important</span>` : ''}
        <span class="tag tag-blue">${esc(a.author)}</span>
      </div>
      <h2>${esc(a.title)}</h2>
      <div class="meta-row">
        <span class="meta">${icon('calendar', 14)} Published ${fmtDate(a.publishedAt, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
      </div>
      <div class="body">${paras}</div>
    </article>`, { onClose })
}

// ---------- filter + search controller for list pages ----------
// Wires category chips and a search box to a render function.
export function filterable({ items, categories, filtersEl, searchEl, noteEl, gridEl, render, fields, key = 'category', noun = 'items', emptyIcon = 'search', pre = () => true }) {
  const state = { cat: '', q: '' }
  const apply = () => {
    const q = state.q.trim().toLowerCase()
    const out = items.filter((it) => pre(it) && (!state.cat || it[key] === state.cat) && (!q || fields.some((f) => String(it[f] ?? '').toLowerCase().includes(q))))
    if (noteEl) noteEl.textContent = out.length !== items.length || q ? `${out.length} of ${items.length} ${noun}${state.cat ? ` in “${state.cat}”` : ''}${q ? ` matching “${state.q.trim()}”` : ''}` : ''
    if (!items.length) gridEl.innerHTML = emptyState(`No ${noun} yet`, `Once the class officers publish ${noun}, they'll appear here.`, emptyIcon)
    else if (!out.length) gridEl.innerHTML = emptyState(`No ${noun} found`, 'Try another category or a different search term.', 'search')
    else render(out)
    observeReveals(gridEl)
  }
  if (filtersEl) renderChips(filtersEl, categories, (v) => { state.cat = v; apply() })
  searchEl?.addEventListener('input', () => { state.q = searchEl.value; apply() })
  apply()
  return { apply, state }
}
