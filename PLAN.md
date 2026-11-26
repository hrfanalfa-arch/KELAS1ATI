# KELAS1ATI — Product Roadmap

KELAS1ATI is the digital home of a college class: a public website for announcements, the timetable,
learning materials, photos and videos, plus an admin dashboard where class officers manage all of it.

The product is delivered in small, self-contained milestones. Each one leaves the site deployable.

---

## Milestone 1 — Public website surface ✅ (done)

A complete, responsive public website with the KELAS1ATI visual identity, reading realistic sample
content from one module (`public/js/data/fixtures.js`) through a data-access layer (`public/js/data/api.js`).

- Home: hero, intro, live stats, featured photo bento, latest announcements, featured videos, quick navigation
- Class Profile: identity card, class facts, vision & mission, organization structure
- Photo Gallery: category filters, search, masonry grid, lightbox with keyboard + swipe navigation
- Video Documentation: category filters, search, YouTube thumbnails, embedded player
- Announcements: important indicators, author filters, search, detail view with shareable `?id=` links
- Class Members: profile cards, position filters, search by name / NIM / interest, detail view
- Class Schedule: week view and table view, day filter, "now / up next" strip, today highlight
- Learning Materials: subject sidebar, file-type filters, search, real downloadable sample files
- Loading skeletons, empty states, error states, 404 page

## Milestone 2 — Data model on Netlify Database

Platform decision: persistence uses **Netlify Database** (managed Postgres, provisioned automatically, no
credentials to handle) instead of TiDB Cloud, and **Netlify Blobs** for uploaded files instead of Cloudflare R2.
Both are first-party Netlify primitives: no external secrets in the browser or in environment variables,
per-deploy isolation for previews, and no extra accounts to manage. The relational design and SQL stay standard,
so it still maps cleanly to MySQL-compatible databases if that is ever required.

- `db/schema.ts` (Drizzle ORM, `@netlify/database`) with tables:
  `admins`, `categories`, `students`, `announcements`, `gallery`, `videos`, `schedules`, `learning_materials`
  - `categories(id, type ['gallery'|'videos'|'materials'], name, slug, sort_order)` — unique `(type, slug)`
  - `gallery.category_id`, `videos.category_id`, `learning_materials.category_id` → FK to `categories`
  - `announcements.author_id`, uploads' `created_by` → FK to `admins`
  - every content table: `is_published`, `created_at`, `updated_at`; indexes on publish date + category
  - `admins(id, identity_user_id unique, email, display_name, role ['admin'|'editor'], created_at)`
  - `class_profile` single-row table for identity, vision, mission and organization structure
- Generated migration in `netlify/database/migrations/`
- Seed script that loads the Milestone 1 sample content

## Milestone 3 — Public read API + switch the site to live data

- Read-only endpoints under `/api/*` (profile, categories, gallery, videos, announcements, students, schedules,
  materials, stats) returning **published** content only
- Replace each function in `public/js/data/api.js` with a `fetch()` call — page code does not change
- Delete `fixtures.js`; sample files move to Blobs via the seed

## Milestone 4 — Administrator authentication

- **Netlify Identity**, invite-only registration; `admin` / `editor` roles in `app_metadata`
- `/admin/login`, logout, password reset
- Protected `/admin/*` pages (client guard) and a server-side role check on every write endpoint
- Secure sessions via Identity JWT cookies; first admin invited from the dashboard

## Milestone 5 — Admin dashboard shell + overview

- Separate admin layout in the KELAS1ATI identity (sidebar, top bar, toasts, confirm dialogs)
- Overview: totals for photos, videos, announcements, class members, learning materials; recent activity

## Milestone 6 — Content management

- Announcements: create, edit, delete, important flag, publish / unpublish
- Class members: add, edit, delete, positions, optional photo
- Schedules: weekly timetable editor (day, time, subject, lecturer, room, credits) with overlap validation
- Categories: create, rename, reorder per content type
- Class profile editor (identity, vision, mission, organization)
- Server-side validation on every field (length, enums, dates, times)

## Milestone 7 — Media management

- Photo upload (JPG / PNG / WebP, ≤ 8 MB) and document upload (PDF, DOC/DOCX, PPT/PPTX, XLS/XLSX, ZIP, ≤ 25 MB)
  stored in Netlify Blobs; MIME + extension + magic-byte checks on the server
- Preview before publishing (image preview, PDF viewer, file metadata); drafts are unpublished by default
- Edit titles / descriptions / categories; delete removes both the record and the blob
- YouTube: paste any YouTube URL, server extracts and validates the video ID, thumbnail preview
- Images served through the Netlify Image CDN

## Milestone 8 — Hardening, QA and launch

- Content-Security-Policy, rate limiting on auth and upload endpoints, audit log of admin actions
- Automated tests for API validation and role checks; manual test checklist for every page on mobile/desktop
- Deployment + admin onboarding guide in README
