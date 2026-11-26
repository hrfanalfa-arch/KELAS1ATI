# AGENTS.md — KELAS1ATI

Read **PLAN.md** first: it is the roadmap. Milestone 1 (public website surface) is done; continue with the next
unfinished milestone.

## Architecture

- Static multi-page site in `public/` (publish directory in `netlify.toml`). No bundler, no build step.
- Each page is an `.html` file with empty `<header id="site-header">` / `<footer id="site-footer">` placeholders
  and one ES module from `public/js/pages/`. Importing `js/app.js` renders the shared header/footer and nav.
- Netlify pretty URLs serve `/gallery` from `gallery.html`; internal links use the extension-less form.

## Data flow (important)

- Page scripts only call `api.*` from `public/js/data/api.js`. They never import `fixtures.js` directly.
- `api.js` currently returns sample data from `fixtures.js` with a small artificial delay so loading states show.
- Backend milestone: replace each `api.*` body with `fetch('/api/...')` returning the **same shapes**
  (field names like `uploadedAt`, `publishedAt`, `youtubeId`, `fileUrl`, `important`, `role`), then delete `fixtures.js`.
- Storage decision: Netlify Database (Postgres + Drizzle) for records and Netlify Blobs for uploaded files —
  see Milestone 2 in PLAN.md for the reasoning and table design.

## Conventions

- `js/app.js`: `esc()` for every interpolated string (all rendering is template strings + `innerHTML`),
  `load(el, fetcher, render)` for skeleton → content → error, `emptyState()`, `openModal()`, `chips()`, `cdn()`.
- `js/components.js`: `filterable()` wires category chips + search + result note + empty states for list pages;
  `openLightbox`, `videoCard`/`openVideo`, `openAnnouncement`.
- Add `.reveal` to elements that should animate in, and call `observeReveals()` after inserting them
  (`load()` and `filterable()` already do). The classes are removed after the entrance so hover transforms work.
- Images: always go through `cdn(src, width)` (Netlify Image CDN, webp). Never reference `/img/*.png` directly in `<img>`.
- Icons: `icon(name, size)` from `js/icons.js`; no emoji in UI.
- Design tokens live at the top of `css/styles.css` (`--ink`, `--blue`, `--lilac`, `--coral` for "important").
  Fonts: Unbounded (display), Plus Jakarta Sans (body), IBM Plex Mono (labels/meta).

## Non-obvious decisions

- Sample videos are openly licensed Blender Foundation films used as YouTube stand-ins.
- Sample files in `public/files/` are real, small PDF/DOCX/ZIP files so downloads work end-to-end.
- `/files/*` is served with `Content-Disposition: attachment` (see `netlify.toml`).
- Schedule `day` is 1–5 (Mon–Fri) to match `Date.getDay()`; `credits: 0` marks a class activity (styled coral).
