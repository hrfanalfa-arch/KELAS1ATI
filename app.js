// Shared shell + UI helpers used by every page.
import { icon } from './icons.js'

export const NAV = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/profile', label: 'Profile', icon: 'id' },
  { href: '/gallery', label: 'Gallery', icon: 'camera' },
  { href: '/videos', label: 'Videos', icon: 'video' },
  { href: '/announcements', label: 'News', icon: 'megaphone', full: 'Announcements' },
  { href: '/members', label: 'Members', icon: 'users' },
  { href: '/schedule', label: 'Schedule', icon: 'calendar' },
  { href: '/materials', label: 'Materials', icon: 'book' },
]

// ---------- formatting ----------
export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export const fmtDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', opts)

export const fmtSize = (b) => (b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(1)} MB`)

export const relDays = (iso) => {
  const d = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(iso + 'T00:00:00')) / 864e5)
  return d <= 0 ? 'Today' : d === 1 ? 'Yesterday' : d < 14 ? `${d} days ago` : fmtDate(iso)
}

// Netlify Image CDN — never ship full-resolution originals.
export const cdn = (src, w = 800, h) =>
  `/.netlify/images?url=${encodeURIComponent(src)}&w=${w}${h ? `&h=${h}&fit=cover` : ''}&fm=webp`

export const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

const AVATAR_TONES = ['#3a55f0', '#7d67e8', '#2b3a9e', '#9b8af0', '#4f7bff', '#5c4fc9']
export function avatar(name, size = 'md') {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  const tone = AVATAR_TONES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_TONES.length]
  return `<span class="avatar avatar-${size}" style="--tone:${tone}" aria-hidden="true">${esc(initials)}</span>`
}

// ---------- states ----------
export const skeletons = (n, cls = 'sk-card') => Array.from({ length: n }, () => `<div class="skeleton ${cls}"></div>`).join('')

export const emptyState = (title, text, ic = 'sparkle') => `
  <div class="empty">
    <div class="empty-badge">${icon(ic, 28)}</div>
    <h3>${esc(title)}</h3>
    <p>${esc(text)}</p>
  </div>`

export const errorState = (text = 'Something went wrong while loading this section.') => `
  <div class="empty empty-error" role="alert">
    <div class="empty-badge">${icon('alert', 28)}</div>
    <h3>Couldn't load content</h3>
    <p>${esc(text)} Please refresh the page to try again.</p>
  </div>`

export async function load(el, fetcher, render, { skeleton = skeletons(6) } = {}) {
  el.setAttribute('aria-busy', 'true')
  el.innerHTML = skeleton
  try {
    const data = await fetcher()
    render(data)
  } catch (e) {
    console.error(e)
    el.innerHTML = errorState()
  } finally {
    el.removeAttribute('aria-busy')
    observeReveals(el)
  }
}

// ---------- filter chips ----------
export function chips(el, options, onChange, { all = 'All' } = {}) {
  const opts = [all, ...options]
  el.innerHTML = opts
    .map((o, i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-value="${i === 0 ? '' : esc(o)}">${esc(o)}</button>`)
    .join('')
  el.addEventListener('click', (e) => {
    const b = e.target.closest('.chip')
    if (!b) return
    el.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)))
    onChange(b.dataset.value)
  })
}

// ---------- modal ----------
let dialog
export function openModal(html, { className = '', onClose, onKey } = {}) {
  dialog?.remove()
  dialog = document.createElement('dialog')
  dialog.className = `modal ${className}`
  dialog.innerHTML = `<button class="modal-close" type="button" aria-label="Close">${icon('close', 22)}</button><div class="modal-body">${html}</div>`
  document.body.append(dialog)
  const d = dialog
  d.querySelector('.modal-close').addEventListener('click', () => d.close())
  d.addEventListener('click', (e) => { if (e.target === d) d.close() })
  if (onKey) d.addEventListener('keydown', onKey)
  d.addEventListener('close', () => { onClose?.(); d.remove(); document.documentElement.classList.remove('modal-open') })
  document.documentElement.classList.add('modal-open')
  d.showModal()
  return d
}

// ---------- reveal on scroll ----------
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { reveal(en.target); io.unobserve(en.target) } }), { rootMargin: '0px 0px -8% 0px' })
  : null
// After the entrance finishes, drop the classes so hover transforms work normally.
function reveal(el) {
  el.classList.add('in')
  const delay = parseInt(el.style.getPropertyValue('--d')) || 0
  setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.removeProperty('--d') }, delay + 750)
}
export function observeReveals(root = document) {
  root.querySelectorAll('.reveal:not(.in)').forEach((el, i) => {
    el.style.setProperty('--d', `${Math.min(i, 8) * 60}ms`)
    io ? io.observe(el) : el.classList.remove('reveal')
  })
}

// ---------- shell ----------
function header(path) {
  const links = NAV.map((n) => {
    const active = n.href === '/' ? path === '/' : path.startsWith(n.href)
    return `<a href="${n.href}" class="nav-link" ${active ? 'aria-current="page"' : ''}>${icon(n.icon, 17)}<span>${n.full ?? n.label}</span></a>`
  }).join('')
  return `
  <a class="skip" href="#main">Skip to content</a>
  <div class="nav-wrap">
    <a class="brand" href="/" aria-label="KELAS1ATI home">
      <span class="brand-mark" aria-hidden="true">1</span>
      <span class="brand-text">KELAS<b>1ATI</b></span>
    </a>
    <nav class="nav" id="site-nav" aria-label="Main">${links}</nav>
    <a class="nav-admin" href="/admin/login.html">Admin Login</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon('menu', 22)}</button>
  </div>`
}

function footer() {
  const year = new Date().getFullYear()
  return `
  <div class="container footer-grid">
    <div>
      <a class="brand brand-light" href="/"><span class="brand-mark" aria-hidden="true">1</span><span class="brand-text">KELAS<b>1ATI</b></span></a>
      <p class="footer-tag">One Class, One Story, One Journey Towards the Future.</p>
    </div>
    <div>
      <h4>Explore</h4>
      <ul>${NAV.slice(1, 5).map((n) => `<li><a href="${n.href}">${n.full ?? n.label}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h4>Class life</h4>
      <ul>${NAV.slice(5).map((n) => `<li><a href="${n.href}">${n.full ?? n.label}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h4>Say hello</h4>
      <ul>
        <li><a href="mailto:kelas1ati@student.example.ac.id">${icon('mail', 16)} Email the officers</a></li>
        <li><span>${icon('pin', 16)} Building C, Floor 3</span></li>
      </ul>
    </div>
  </div>
  <div class="container footer-bottom"><span>© ${year} KELAS1ATI · Applied Information Technology</span><span>Made by the class, for the class.</span></div>`
}

export function initShell() {
  const path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/'
  const h = document.getElementById('site-header')
  const f = document.getElementById('site-footer')
  if (h) h.innerHTML = header(path)
  if (f) f.innerHTML = footer()

  const toggle = h?.querySelector('.nav-toggle')
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true'
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    toggle.innerHTML = icon(open ? 'close' : 'menu', 22)
    h.classList.toggle('open', open)
  })
  const onScroll = () => h?.classList.toggle('scrolled', scrollY > 12)
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  observeReveals()
}

initShell()
