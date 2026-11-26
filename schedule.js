import { load, esc, chips, skeletons, emptyState, observeReveals } from '../app.js'
import { icon } from '../icons.js'
import { api } from '../data/api.js'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const el = document.getElementById('timetable')
const todayEl = document.getElementById('today')
const state = { day: '', view: 'week' }
let rows = []

const now = new Date()
const todayIdx = now.getDay() // 0 = Sunday
const minutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
const nowMin = now.getHours() * 60 + now.getMinutes()
const isNow = (c) => c.day === todayIdx && nowMin >= minutes(c.start) && nowMin < minutes(c.end)
const kind = (c) => (c.credits === 0 ? 'activity' : c.subject.includes('Lab') || c.subject.includes('Tutorial') ? 'alt' : '')

function slot(c) {
  return `
    <article class="slot ${kind(c)} ${isNow(c) ? 'now' : ''} reveal">
      <span class="time">${c.start}–${c.end}${isNow(c) ? '<span class="live">Now</span>' : ''}</span>
      <h4>${esc(c.subject)}</h4>
      <div class="who">${icon('user', 14)} ${esc(c.lecturer)}</div>
      <div class="where">${icon('pin', 14)} ${esc(c.room)}${c.credits ? ` · ${c.credits} SKS` : ''}</div>
    </article>`
}

function renderToday() {
  const todays = rows.filter((c) => c.day === todayIdx).sort((a, b) => a.start.localeCompare(b.start))
  const current = todays.find(isNow)
  const next = todays.find((c) => minutes(c.start) > nowMin)
  let label, text, meta
  if (current) { label = 'Happening now'; text = current.subject; meta = `${current.start}–${current.end} · ${current.room}` }
  else if (next) { label = 'Up next today'; text = next.subject; meta = `${next.start}–${next.end} · ${next.room}` }
  else {
    // first class of the next school day
    const order = [1, 2, 3, 4, 5]
    const nextDay = order.find((d) => d > todayIdx) ?? 1
    const first = rows.filter((c) => c.day === nextDay).sort((a, b) => a.start.localeCompare(b.start))[0]
    label = todays.length ? 'Done for today' : 'No classes today'
    text = first ? `Next: ${first.subject}` : 'Enjoy the break'
    meta = first ? `${DAYS[nextDay - 1]} ${first.start} · ${first.room}` : ''
  }
  todayEl.innerHTML = `${icon('clock', 22)}<span class="label">${label}</span><strong>${esc(text)}</strong><span class="meta">${esc(meta)}</span>`
}

function render() {
  const days = state.day ? [DAYS.indexOf(state.day) + 1] : [1, 2, 3, 4, 5]
  const list = rows.filter((c) => days.includes(c.day))
  if (!rows.length) { el.innerHTML = emptyState('No schedule yet', 'The weekly timetable will appear here once it has been published.', 'calendar'); return }

  if (state.view === 'week') {
    el.innerHTML = `<div class="week" style="${state.day ? 'grid-template-columns:1fr' : ''}">${days.map((d) => {
      const items = list.filter((c) => c.day === d)
      return `
        <section class="day-col ${d === todayIdx ? 'is-today' : ''}" aria-label="${DAYS[d - 1]}">
          <div class="day-head"><h3>${DAYS[d - 1]}</h3><span class="meta">${d === todayIdx ? 'Today' : `${items.length} session${items.length === 1 ? '' : 's'}`}</span></div>
          ${items.length ? items.map(slot).join('') : '<div class="day-empty">No classes — free day</div>'}
        </section>`
    }).join('')}</div>`
  } else {
    el.innerHTML = `
      <div class="table-wrap reveal">
        <table class="tt">
          <thead><tr><th scope="col">Day</th><th scope="col">Time</th><th scope="col">Subject</th><th scope="col">Lecturer</th><th scope="col">Room</th><th scope="col">SKS</th></tr></thead>
          <tbody>${list.map((c) => `
            <tr class="${c.day === todayIdx ? 'today' : ''}">
              <td>${DAYS[c.day - 1]}</td><td class="meta">${c.start}–${c.end}</td><td class="subj">${esc(c.subject)}</td>
              <td>${esc(c.lecturer)}</td><td>${esc(c.room)}</td><td>${c.credits || '–'}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`
  }
  observeReveals(el)
}

load(el, api.getSchedules, (data) => {
  rows = data.sort((a, b) => a.day - b.day || a.start.localeCompare(b.start))
  document.getElementById('credits').textContent = rows.reduce((s, c) => s + c.credits, 0)
  renderToday()
  chips(document.getElementById('filters'), DAYS, (v) => { state.day = v; render() }, { all: 'All days' })
  render()
}, { skeleton: `<div class="week">${skeletons(5, 'sk-card')}</div>` })

document.querySelectorAll('[data-view]').forEach((b) =>
  b.addEventListener('click', () => {
    state.view = b.dataset.view
    document.querySelectorAll('[data-view]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    if (rows.length) render()
  }),
)
