import { esc, fmtDate, cdn, skeletons, observeReveals, errorState } from '../app.js'
import { icon } from '../icons.js'
import { api } from '../data/api.js'

const idEl = document.getElementById('identity')
const vmEl = document.getElementById('vision-mission')
const orgEl = document.getElementById('org')
idEl.innerHTML = skeletons(1, 'sk-card')
vmEl.innerHTML = skeletons(2, 'sk-card')
orgEl.innerHTML = skeletons(3, 'sk-row')

api.getProfile().then(({ profile: p, organization }) => {
  const facts = [
    ['Program', p.program], ['Faculty', p.faculty], ['Intake', p.intake], ['Semester', p.semester],
    ['Class advisor', p.advisor], ['Home base', p.campus], ['Formed', fmtDate(p.founded, { day: 'numeric', month: 'long', year: 'numeric' })],
    ['Contact', `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`],
  ]
  idEl.innerHTML = `
    <article class="id-card reveal">
      <div class="ph">
        <img src="${cdn('/img/hero.png', 1100)}" alt="KELAS1ATI class photo">
        <span class="sticker"><span class="dot">${icon('users', 13)}</span> ${esc(p.intake)}</span>
      </div>
      <div class="info">
        <p class="eyebrow">Class identity</p>
        <h2 style="font-size:clamp(28px,3.4vw,40px);font-weight:800">${esc(p.name)}</h2>
        <p>${esc(p.description)}</p>
        <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${k === 'Contact' ? v : esc(v)}</dd></div>`).join('')}</dl>
      </div>
    </article>`

  vmEl.innerHTML = `
    <div class="vision reveal">
      <h3>${icon('target', 18)} Vision</h3>
      <p>${esc(p.vision)}</p>
    </div>
    <div class="mission card reveal">
      <h3>${icon('flag', 18)} Mission</h3>
      <ol>${p.mission.map((m) => `<li><span>${esc(m)}</span></li>`).join('')}</ol>
    </div>`

  const levels = [...new Set(organization.map((o) => o.level))].sort()
  orgEl.innerHTML = levels.map((l) => `
    <div class="org-level l${l}">
      ${organization.filter((o) => o.level === l).map((o) => `
        <div class="org-node reveal">
          <span class="avatar avatar-sm" style="--tone:${l === 0 ? '#7d67e8' : '#3a55f0'}">${icon(l === 0 ? 'star' : l === 3 ? 'users' : 'user', 18)}</span>
          <div><div class="role">${esc(o.role)}</div><div class="nm">${esc(o.name)}</div></div>
        </div>`).join('')}
    </div>`).join('')
  observeReveals()
}).catch(() => { idEl.innerHTML = errorState(); vmEl.innerHTML = ''; orgEl.innerHTML = '' })
