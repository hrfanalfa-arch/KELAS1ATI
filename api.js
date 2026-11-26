// Public data-access layer. The existing fixture content remains the fallback
// for local previews; on Netlify, published admin content is read from the API.
import * as fx from './fixtures.js'
const LATENCY = 120
const wait = (v) => new Promise((r) => setTimeout(() => r(structuredClone(v)), LATENCY))
const byDateDesc = (key) => (a, b) => String(b[key] || '').localeCompare(String(a[key] || ''))
async function live(type, fallback) {
  try {
    const response = await fetch(`/api/public/content?type=${encodeURIComponent(type)}`, { headers: { Accept: 'application/json' } })
    if (!response.ok) throw new Error('Public API unavailable')
    const result = await response.json()
    return Array.isArray(result.items) ? result.items : fallback
  } catch { return fallback }
}
export const api = {
  getProfile: () => wait({ profile: fx.classProfile, organization: fx.organization }),
  getCategories: (type) => wait(fx.categories[type] ?? []),
  getGallery: async () => (await live('gallery', fx.gallery)).sort(byDateDesc('uploadedAt')),
  getVideos: async () => (await live('videos', fx.videos)).sort(byDateDesc('publishedAt')),
  getAnnouncements: async () => (await live('announcements', fx.announcements)).sort(byDateDesc('publishedAt')),
  getStudents: () => live('students', fx.students),
  getSchedules: () => live('schedules', fx.schedules),
  getMaterials: async () => (await live('materials', fx.materials)).sort(byDateDesc('uploadedAt')),
  async getStats() {
    const [gallery, videos, announcements, students, materials] = await Promise.all([
      live('gallery', fx.gallery), live('videos', fx.videos), live('announcements', fx.announcements),
      live('students', fx.students), live('materials', fx.materials),
    ])
    return wait({ photos: gallery.length, videos: videos.length, announcements: announcements.length, students: students.length, materials: materials.length })
  },
}
