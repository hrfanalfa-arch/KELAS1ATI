# KELAS1ATI

**One Class, One Story, One Journey Towards the Future.**

KELAS1ATI is the digital home of a first-year Applied Information Technology class: announcements from the class
officers, the weekly timetable, downloadable learning materials, a photo gallery, class videos, member profiles
and the class profile — all public, no login required for visitors.

## What's live

| Page | Path | Highlights |
| --- | --- | --- |
| Home | `/` | Hero, stats, featured photos, latest announcements, featured videos, quick navigation |
| Class Profile | `/profile` | Identity, class facts, vision & mission, organization structure |
| Photo Gallery | `/gallery` | Category filters, search, masonry grid, lightbox |
| Videos | `/videos` | Category filters, search, embedded YouTube player |
| Announcements | `/announcements` | Important indicators, filters, search, detail view (`?id=`) |
| Class Members | `/members` | Profile cards, position filters, search |
| Schedule | `/schedule` | Week / table views, day filter, "now / up next" |
| Learning Materials | `/materials` | Subject sidebar, file-type filters, downloads |

Public pages can read published content from the Netlify API; sample fixtures are retained as the local fallback. The invite-only admin panel is available at `/admin/login.html`.

## Tech

- Plain **HTML5, CSS3 and JavaScript** (ES modules) — no build step
- Hosted on **Netlify**; images served through the **Netlify Image CDN**
- Fonts: Unbounded, Plus Jakarta Sans, IBM Plex Mono (Google Fonts)
- Videos embedded from **YouTube** (privacy-enhanced `youtube-nocookie.com`)

## Run locally

```bash
netlify dev --port 8889
```

Then open http://localhost:8889. Using `netlify dev` (rather than a plain static server) makes the
`/.netlify/images` image URLs and pretty URLs like `/gallery` work exactly as in production.

## Project structure

```
public/
  index.html, profile.html, gallery.html, videos.html,
  announcements.html, members.html, schedule.html, materials.html, 404.html
  css/styles.css          design system + all page styles
  js/app.js               header/footer, helpers, modal, reveal animations
  js/components.js        lightbox, video player, announcement detail, filter/search controller
  js/icons.js             inline SVG icon set
  js/data/api.js          data-access layer (Netlify API + fixture fallback)
  js/data/fixtures.js     sample content / local fallback
  admin/                  admin login + dashboard
  js/pages/*.js           one script per page
  img/                    class photos
  files/                  sample learning materials
netlify/
  functions/              admin auth, CRUD, uploads, public API
  database/migrations/    Postgres schema
netlify.toml
package.json
ADMIN_SETUP.md
```

## Admin panel

Open `/admin/login.html`. Netlify Identity must be enabled in invite-only mode and the invited user must have the `admin` or `editor` role. The dashboard manages gallery photos, YouTube videos, announcements, class members, schedules, and learning materials. See [ADMIN_SETUP.md](./ADMIN_SETUP.md) before deploying.

## Roadmap

The first admin integration is now included. Remaining work before production includes end-to-end deployment tests, stronger file signature validation, richer account settings, category management, and backup/restore procedures. See [PLAN.md](./PLAN.md) for the original project milestones.
