const form = document.querySelector('#login-form')
const message = document.querySelector('#login-message')
const button = document.querySelector('#login-btn')
document.querySelector('#toggle-password').addEventListener('click', () => {
  const input = document.querySelector('#password')
  input.type = input.type === 'password' ? 'text' : 'password'
})
async function checkSession() {
  try { const r = await fetch('/api/admin/session'); if (r.ok) location.replace('/admin/') } catch {}
}
checkSession()
form.addEventListener('submit', async (e) => {
  e.preventDefault(); message.textContent = ''; button.disabled = true; button.textContent = 'Memeriksa...'
  try {
    const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: document.querySelector('#email').value.trim(), password: document.querySelector('#password').value }) })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(data.error || 'Email atau password tidak valid.')
    location.replace('/admin/')
  } catch (err) { message.textContent = err.message || 'Tidak dapat masuk. Coba lagi.' }
  finally { button.disabled = false; button.innerHTML = 'Masuk ke Dashboard <span>→</span>' }
})
