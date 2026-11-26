import { NAV, load, observeReveals, esc, fmtDate, relDays, skeletons, emptyState } from '../app.js'
import { icon } from '../icons.js'
import { api } from '../data/api.js'
import { photoTile, openLightbox, videoCard, bindVideoClicks } from '../components.js'

// marquee
const words = ['One Class', 'One Story', 'One Journey', 'Towards the Future', 'KELAS1ATI']
const run = `<span>${words.map((w) => `${w} ${icon('sparkle', 18)}`).join(' ')}</span>`
document.getElementById('marquee').innerHTML = run + run

// stats
const STAT_DEF = [
  ['photos', 'Photos', 'camera', '/gallery'],
  ['videos', 'Videos', 'video', '/videos'],
  ['announcements', 'Announcements', 'megaphone', '/announcements'],
  ['students', 'Class members', 'users', '/members'],
  ['materials', 'Learning materials', 'book', '/materials'],
]
const statsEl = document.getElementById('stats')
load(statsEl, api.getStats, (s) => {
  statsEl.innerHTML = STAT_DEF.map(([k, label, ic, href]) => `
    <a class="stat reveal" href="${href}">
      <span class="ic-wrap">${icon(ic, 20)}</span>
      <b data-count="${s[k]}">0</b><span>${label}</span>
    </a>`).join('')
  statsEl.querySelectorAll('[data-count]').forEach((el) => {
    const target = +el.dataset.count
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 900)
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}, { skeleton: skeletons(5, 'sk-row') })

// intro + values (from class profile)
api.getProfile().then(({ profile }) => {
  document.getElementById('intro-text').textContent = profile.intro
  document.getElementById('values').innerHTML = profile.values.map((v) => `<span>${esc(v)}</span>`).join('')
})

// featured photos
const photosEl = document.getElementById('featured-photos')
load(photosEl, api.getGallery, (all) => {
  const items = all.filter((p) => p.featured).slice(0, 5)
  if (!items.length) { photosEl.innerHTML = emptyState('No featured photos yet', 'Featured class photos will appear here once they are published.', 'camera'); return }
  photosEl.innerHTML = items.map((p, i) => photoTile(p, i, i === 0 ? 1100 : 700)).join('')
  photosEl.addEventListener('click', (e) => {
    const t = e.target.closest('[data-idx]')
    if (t) openLightbox(items, +t.dataset.idx)
  })
}, { skeleton: skeletons(5, 'sk-tile') })

// latest announcements
const annEl = document.getElementById('latest-ann')
load(annEl, api.getAnnouncements, (list) => {
  const items = list.slice(0, 3)
  if (!items.length) { annEl.innerHTML = emptyState('No announcements yet', 'New announcements from the class officers will show up here.', 'megaphone'); return }
  annEl.innerHTML = items.map((a) => `
    <a class="ann-card reveal" href="/announcements?id=${encodeURIComponent(a.id)}">
      <div class="ann-tags">
        ${a.important ? `<span class="tag tag-important">${icon('alert', 12)} Important</span>` : ''}
        <span class="tag tag-blue">${esc(a.author)}</span>
      </div>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.excerpt)}</p>
      <span class="meta">${icon('clock', 14)} ${relDays(a.publishedAt)} · ${fmtDate(a.publishedAt)}</span>
    </a>`).join('')
}, { skeleton: skeletons(3, 'sk-row') })

// featured videos
const vidEl = document.getElementById('featured-videos')
load(vidEl, api.getVideos, (list) => {
  const items = list.filter((v) => v.featured).slice(0, 2)
  if (!items.length) { vidEl.innerHTML = emptyState('No featured videos yet', 'Class videos will appear here once they are added.', 'video'); return }
  vidEl.innerHTML = items.map((v, i) => videoCard(v, i === 0)).join('')
  bindVideoClicks(vidEl, items)
}, { skeleton: skeletons(2) })

// quick nav
const blurbs = {
  '/profile': 'Vision, mission & officers', '/gallery': 'Photos from class life', '/videos': 'Highlights & tutorials',
  '/announcements': 'News from the officers', '/members': 'Meet all 18 of us', '/schedule': 'Weekly timetable',
  '/materials': 'Slides, notes & templates',
}
const tiles = [...NAV.slice(1), { href: 'mailto:kelas1ati@student.example.ac.id', full: 'Contact us', icon: 'mail' }]
blurbs['mailto:kelas1ati@student.example.ac.id'] = 'Email the class officers'
document.getElementById('quick-nav').innerHTML = tiles
  .map((n) => `
    <a class="q-tile reveal" href="${n.href}">
      <span class="ic-wrap">${icon(n.icon, 22)}</span>
      <span class="go">${icon('arrow', 20)}</span>
      <div><strong>${esc(n.full ?? n.label)}</strong><span>${blurbs[n.href]}</span></div>
    </a>`).join('')
observeReveals()
