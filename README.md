# TAPSA MUHAS Portal

Official student-led web application for the Tanzania Pharmaceutical Students' Association (TAPSA), MUHAS Chapter (Dar es Salaam, Tanzania). Motto: **"TAPSA RISE, TAPSA SHINE"**.

## Tech Stack

- **Framework**: React 19 SPA (Vite, TypeScript strict)
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS v4 with custom design tokens (`#1E7B1E` primary green, `#14532D` forest green, `#F0FDF4` mint surfaces)
- **Typography**: Plus Jakarta Sans (Headings & Navigation) and Inter (Body copy)
- **Forms & Validation**: React Hook Form with Zod schema resolution

## Project Setup & Running (pnpm)

```bash
# Install dependencies
pnpm install

# Run development server on port 3000
pnpm dev

# Build production bundle
pnpm build
```

## Routes & Architecture

- `/` — Home (Hero, announcements, events preview, leadership)
- `/about` — Who We Are (Story, Mission, Vision, Objectives, Core Values)
- `/about/leadership` — Executive Leadership directory
- `/about/constitution` — Governing TAPSA MUHAS Constitution
- `/publication/library` — Digital Library & Resource Repository with search and filters
- `/publication/library/:id` — Resource Detail view with download action
- `/publication/gallery` — Photo Albums archive
- `/publication/gallery/:slug` — Album detail with full Lightbox (keyboard + swipe support)
- `/news` — Bulletin with category tabs (All, Announcements, Opportunities, Events) and search
- `/news/:slug` — Article Detail view
- `/services` — Student Services (Stationery, Printing, Mentorship)
- `/membership` — Join TAPSA (4-step registration & payment instructions with copy button & WhatsApp receipt guide)
- `/contact` — Contact form & Anonymous Feedback box
- `/admin/login` — Visual mock admin login (with Supabase Auth TODO)
- `/admin` — Admin Dashboard overview
- `/admin/news` — Manage News & Events
- `/admin/media` — Manage Library documents & Photo albums
- `/admin/members` — Member verification & payment status management
- `/admin/leadership` — Student feedback review & leadership directory
- `*` — 404 Not Found page

## Content Rules & Asset Policy

- All external `lh3.googleusercontent.com` images and base64 strings have been replaced with high-quality local campus photography stored under `/public/images/`.
- Real chapter leaders (Festo Zakayo, Paulo Raphael, Devotha Felix, Innocent Mmasi, Ezra Reward) are featured with authentic campus photography.
- Admin pages feature `noindex, nofollow` robots directives.
