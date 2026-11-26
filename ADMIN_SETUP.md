# KELAS1ATI Admin — Setup & Deployment

The admin panel has been added to the existing static site. Public pages remain public; write operations require a Netlify Identity user with the `admin` or `editor` role.

## What's included

- `/admin/login.html` — admin-only login screen
- `/admin/` — dashboard and content manager
- Netlify Functions under `/api/admin/*` for login, session, logout, CRUD and uploads
- `/api/public/content` — published content API consumed by public pages
- Netlify Database migration for `content_items` and `admin_activity`
- Netlify Blobs store `kelas1ati-uploads` for uploaded photos and documents
- Existing sample fixtures are copied into the database automatically on first API access when the database is empty

## Important plan requirement

This version follows the project's existing roadmap and uses **Netlify Database**. Netlify's current documentation says Netlify Database is available on credit-based plans, not the Free plan; active database compute and bandwidth consume credits. Check your Netlify plan and billing before enabling it. Netlify Blobs and Identity are also configured through the Netlify project. If you must keep the entire stack on a free plan, pause deployment and choose a third-party database/storage alternative before going live.

## 1. Install packages

Use Node.js 20.12.2 or newer and run:

```bash
npm install
```

## 2. Connect the project to Netlify

Deploy the project to Netlify and connect the repository. The `netlify.toml` file points to `public/` and `netlify/functions/`.

Netlify Database is provisioned through the Netlify project. The SQL migration is located at:

`netlify/database/migrations/0001_content_items.sql`

After deploying, check database status from the Netlify CLI:

```bash
npx netlify database status
```

## 3. Enable Netlify Identity (invite-only)

1. Open the KELAS1ATI site in the Netlify dashboard.
2. Open **Identity** and enable it.
3. Set registration to **Invite only**. Do not enable open registration.
4. Invite the administrator's email address.
5. Open the invited user's details and assign the `admin` role. You may assign `editor` for a content editor with the same content permissions.
6. Accept the invite from the administrator's email and set a password.
7. Use `/admin/login.html` to sign in.

The login endpoint rejects users without the `admin` or `editor` role. Never add a password or secret to frontend files.

## 4. Local development

```bash
npx netlify dev --port 8889
```

Netlify Identity login should be tested on a deployed HTTPS site or Deploy Preview, according to Netlify's Identity documentation; local `netlify dev` does not fully exercise the hosted Identity service.

## 5. Upload limits

- Photos: JPG, PNG, WebP; maximum 8 MB
- Documents: PDF, DOC/DOCX, PPT/PPTX, XLS/XLSX, ZIP; maximum 25 MB
- Videos: add a YouTube URL; the website embeds the YouTube video

Uploaded files are stored in Netlify Blobs and served through `/api/public/file`.

## 6. Admin pages

- Dashboard statistics and recent content
- Gallery management
- YouTube video management
- Announcement management
- Class member management
- Schedule management
- Learning material management
- Admin account information and logout

Password recovery and administrator invitations are handled by Netlify Identity, not by a custom public registration form.

## Before production

- Confirm Netlify Database is enabled and billing is understood.
- Confirm Identity registration is invite-only and admin role is assigned.
- Deploy over HTTPS.
- Test login, rejected non-admin login, CRUD, uploads, public display, and logout.
- Keep a backup/export of important class records and files.
