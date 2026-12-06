Read AGENTS.md and docs/PROGRESS.md (or README.md if PROGRESS.md does not exist). Then follow this brief.

CONTEXT
The TAPSA MUHAS portal already runs as a Next.js App Router site in this repo, with public and admin routes, shared layouts and the TAPSA Day photos. Some content and backend actions are still mock. Now I want richer features and behaviour on every page. This is an enhancement of the existing code. Do not rebuild from scratch, and do not delete the Stitch design reference files.

WORKING RULES
1. Work in the phases below, one at a time, making real code changes.
2. After each phase, add an entry to the Progress Log (docs/PROGRESS.md, or README.md if that is where the log is): phase, date, what changed, files added/edited/deleted, how I can test it, what is still mock or broken, what I must do manually.
3. Run pnpm lint, pnpm typecheck and pnpm build. Report the real results; write "not tested" for anything you could not run.
4. Then STOP and wait for me to type "continue".
5. Do not invent official content (mission, objectives, constitution text, event dates). Use clearly marked [placeholders] or sample data.
6. Do not name people in photos or invent events from them. Write honest alt text.
7. Keep every change keyboard accessible and compatible with prefers-reduced-motion.

PHASE 0 - Audit (no feature work)
Inspect the repo and write a table in the Progress Log: for every route, list what works, what is mock, what is missing, and any broken image, link or button. Also check: is the "next-level" green palette applied (forest-950 #052E16, forest-900 #0B3D20, emerald-800 #0F5F28, emerald-700 #147A32, logo green #1E7B1E, emerald-500 #22A455, lime #A3E635 only on dark green, gold #F5B301 rare, mint #F3FBF5)? If not, say so. Then STOP.

PHASE 1 - Landing page (Home)
- Hero with a full-bleed background slideshow from the TAPSA Day photos (4 to 6 of the best wide shots), crossfading every 6 seconds with a deep green gradient overlay so text stays readable (AA contrast). Slow subtle zoom (Ken Burns) only if reduced motion is off. Pause button, previous/next, dots, swipe on mobile, pause on hover and focus. With reduced motion, show one static image. Preload only the first image; lazy-load the rest with next/image and sizes. Set object-position per image so faces are not cropped.
- Hero content: headline, motto, "Join TAPSA" and "Open Library" buttons, and a small scroll-down cue.
- Announcement ticker with pause control, fed from published news or events.
- Animated stats strip (members, library materials, events held) that counts up once when it scrolls into view. Show real database numbers only; if none exist, show nothing, not fake figures.
- Quick-link bento grid: Library, Events, Constitution, Contact, Join.
- Sections with scroll-reveal: Who We Are preview, Latest News (3), Upcoming Events (3), New in the Library (4), Gallery highlights, Services, Leadership preview (5 officers), membership banner with gradient background and subtle capsule/molecule SVG pattern.
- Sticky header that is transparent over the hero and turns solid green with a border after scrolling; back-to-top button; skeleton loaders.

PHASE 2 - About: Who We Are, Leadership, Constitution
- Who We Are: page header with background photo and gradient, sticky section menu with scroll-spy (highlights the current section), Our Story as a vertical timeline, Mission/Vision cards, Objectives, Core Values icon cards, [placeholders] for missing text. Link to Leadership and Constitution.
- Leadership: term selector (current and past committees), larger cards for chairperson and vice chairperson, grid for the rest, hover reveal of duties, contact icons shown only when data exists, initials fallback for missing portraits, optional "Join a committee" call to action.
- Constitution: sticky table of contents with scroll-spy, in-page search, collapsible articles, PDF viewer with download, print stylesheet, last-amended date, copy link to article.

PHASE 3 - Publication: Library
- Search with debounce and highlighted matches, filters (year, semester, course, type, public/members-only), active filter chips with clear all, sort, grid/list toggle that is remembered, URL query params so filtered views can be shared, pagination or load more, skeleton, empty state.
- Resource card: type icon, course code, year, size, date, download count, Preview and Download, lock icon for members-only, Save/bookmark (stored locally for now).
- Resource detail: in-browser PDF preview, details panel, related materials, share by WhatsApp, report a problem link.
- "Request a material" form, saved to the database when available.

PHASE 4 - Publication: Gallery
- Album grid with cover, title, date, photo count, filter chips by year and occasion.
- Album page: masonry grid with lazy loading, full-screen lightbox with keyboard (arrows, Esc), swipe, pinch zoom, captions, counter, thumbnail strip, download and share, preload neighbouring images, deep link to a photo (?photo=), focus returned to the thumbnail on close.
- Create a "TAPSA Day" album from the supplied photos.

PHASE 5 - News, Events, Services
- News: tabs (All, Announcements, Opportunities, Events) with URL state, search, featured story, category tags, reading time, share to WhatsApp, copy link, related articles, newsletter subscribe form.
- Events: Upcoming/Past toggle, date blocks, countdown to the next event, "Register interest" form, "Add to calendar" (.ics download), "TBA" handled gracefully, calendar-style month view optional.
- Services: alternating image/text sections, "How it works" steps, request forms (mentorship match, outreach volunteer), WhatsApp order button for stationery with a prefilled message, FAQ accordion.

PHASE 6 - Join, Contact, 404, global behaviour
- Join TAPSA: stepper with progress, per-step validation, autosave of the draft locally, copy buttons for payment numbers, WhatsApp button with prefilled message, success screen with a reference number, duplicate registration number check.
- Contact: cards, map embed with consent-friendly loading, feedback form with star rating and anonymous switch, honeypot spam protection, success and error toasts.
- 404 with search and helpful links.
- Global: command-style site search (Ctrl/Cmd+K) across news, library and events, toasts, page transition fade, scroll restoration, cookie-free analytics placeholder (off by default), accessible skip link, language toggle English/Kiswahili only if I later give translations (do not translate yourself now), print styles.

PHASE 7 - Admin behaviour
- Dashboard with real counts, quick actions, recent activity.
- Tables with search, sort, filters, pagination, bulk select, row actions, confirmation dialogs, toasts, empty and error states.
- Editors: autosave drafts, unsaved-changes warning, preview before publish, scheduled publishing, image crop/focal-point picker for covers, drag-and-drop uploads with progress and retry.
- Gallery bulk upload with reorder and caption editing; library upload with metadata; members approval flow with payment status and CSV export safe against formula injection; feedback inbox with read/closed states.
- Admin pages are noindex. Server-side role checks on every admin action. If Supabase or R2 keys are missing, keep the admin locked and show a setup message; never open it.

PHASE 8 - Performance, accessibility and QA
- Lighthouse targets: Performance 90+, Accessibility 95+. Fix image sizes, fonts, layout shift, bundle size.
- Check contrast, focus order, screen-reader labels, touch targets (44px), reduced motion.
- Test 375, 768, 1024 and 1440 px. Click through every link, button, form and image. List anything that is still mock.
- Write a short "Manual QA checklist" in the README.

Start now with PHASE 0 only, then STOP.