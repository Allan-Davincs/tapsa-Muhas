# TAPSA MUHAS Portal

Official student-led web application for the Tanzania Pharmaceutical Students' Association (TAPSA), MUHAS Chapter (Dar es Salaam, Tanzania). Motto: **"TAPSA RISE, TAPSA SHINE"**.

## Tech Stack

- **Framework**: Next.js 15 App Router with React 19 and TypeScript strict
- **Routing**: Next.js App Router
- **Styling**: Tailwind CSS v4 with custom design tokens (`#1E7B1E` primary green, `#14532D` forest green, `#F0FDF4` mint surfaces)
- **Typography**: Plus Jakarta Sans (Headings & Navigation) and Inter (Body copy)
- **Forms & Validation**: React Hook Form with Zod schema resolution
- **Package manager**: pnpm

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
- `/publication/library/[id]` — Resource Detail view with download action
- `/publication/gallery` — Photo Albums archive
- `/publication/gallery/[slug]` — Album detail with full Lightbox (keyboard + swipe support)
- `/news` — Bulletin with category tabs (All, Announcements, Opportunities, Events) and search
- `/news/[slug]` — Article Detail view
- `/services` — Student Services (Stationery, Printing, Mentorship)
- `/membership` — Join TAPSA (4-step registration & payment instructions with copy button & WhatsApp receipt guide)
- `/contact` — Contact form & Anonymous Feedback box
- `/console-x` — Google sign-in protected admin console
- `/console-x/login` — Admin Google sign-in
- `/console-x/news` — News and events management
- `/console-x/academics` — Books, notes, past papers and other library resources
- `/console-x/media` — Photo album management
- `/console-x/members` — Membership applications and review outcomes
- `/console-x/leadership` — Leadership roster and portraits
- `*` — 404 Not Found page

## Content Rules & Asset Policy

- TAPSA Day photos have been copied to `/public/images/tapsa-day/` from the supplied sibling media folder. Original `*.jpg/screen.jpeg` source folders are preserved in `StitchGoogle UI Design Mockup/source-images/`; the app's `/images/*.jpg` references still need the Phase 2 image migration.
- Console routes are excluded from search indexing and require server authorization. The console reads and updates Supabase records.
- Static Stitch/Google UI reference files are kept separately in [`StitchGoogle UI Design Mockup/`](<./StitchGoogle UI Design Mockup/>); they are design references, not runtime pages.

## Google sign-in for the console

The console admits only the verified Google account `tapsamuhas2019@gmail.com`.

1. In Google Cloud, create a Web application OAuth client and add the callback URL shown in **Supabase → Authentication → Sign In / Providers → Google** to its authorized redirect URIs.
2. Enable the Google provider in Supabase and enter that Google client ID and client secret. In Google testing mode, add the approved account as a test user.
3. In **Supabase → Authentication → URL Configuration**, set **Site URL** to https://tapsamuhas.org. Add https://tapsamuhas.org/console-x/auth/callback under **Redirect URLs**. For local development, add http://localhost:3000/console-x/auth/callback separately.
4. In the app environment, set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` (or the existing `SUPABASE_ANON_KEY`), `TAPSA_ADMIN_AUTH_ENABLED=true`, and `TAPSA_ADMIN_SESSION_SECRET` (64 random hex characters). Set `TAPSA_ADMIN_ORIGIN` to the public origin in production if a reverse proxy uses an internal origin.
5. For Vercel, set TAPSA_ADMIN_ORIGIN=https://tapsamuhas.org in the **Production** environment and redeploy. The browser, Vercel setting, and Supabase redirect URL must use the same domain. Supabase can fall back to its Site URL when the requested callback is missing from its allowlist.

6. Visit `/console-x`, choose **Sign in with Google**, and verify the allowed account can enter, another account is denied, and signing out locks the console again.

Photo uploads use Supabase Storage. Google sign-in uses the separate Supabase Auth configuration above.

## Portal data, student forms, and Google Drive

1. Apply the SQL in [the portal data migration](supabase/migrations/20261206000100_portal_data.sql) from the Supabase SQL Editor or your normal migration workflow. The migration creates separate content, student inbox, and audit tables. Browser roles cannot access these tables or call their write functions directly.
2. Set the server-only SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY) and SUPABASE_URL in the deployment. Keep the existing Google sign-in and session secret settings. Admin pages use real records and show a setup message if the schema is missing.
3. Enable Google Drive API in Google Cloud. Give a service account Viewer access to the one folder of approved resources. Set GOOGLE_DRIVE_FOLDER_ID, GOOGLE_DRIVE_CLIENT_EMAIL, and GOOGLE_DRIVE_PRIVATE_KEY on the server. In Console → Academics → Add resource, select Browse Google Drive. Publishing keeps the existing Drive sharing permissions; check that recipients can open a file before publishing it. Student submissions are stored in Supabase, not sent to Google Drive.
4. Sign in through /console-x/login, submit a test form, confirm it appears in Student inbox, then change its review state and verify the Admin activity entry. Draft and archived content stays out of public collections.

Apply [the console management migration](supabase/migrations/20261206000200_console_management.sql) after the portal data migration. It makes the supplied constitution entry, TAPSA Day album, and supplied role portraits manageable in the console. It also creates the private photo bucket and enables audited membership edits and visibility changes. Publish verified names and terms in Leadership. Archive a record to remove it from its public listing and restore it later from the Archived filter.

For a device upload, choose a JPEG, PNG or WebP in Leadership or Media → Photo albums. The browser resizes it before upload. Saved draft photos are visible in the console, and public routes serve uploaded photos referenced by a published record. Library documents can use Google Drive or a file link.

For membership payment screenshots, apply [the receipt migration](supabase/migrations/20261206000300_membership_receipts.sql). An applicant can upload a screenshot or send one to TAPSA on WhatsApp using the reference generated by the portal. Both options create a pending membership application. The portal stores uploads in a private bucket, and only authorized admins can open them in Members. A reviewer verifies the payment, approves the application, and shares the community invite directly.

## Progress Log

### Phase 0 — Route and design audit

- **Date:** 2026-12-06
- **Changed:** Audited the App Router pages, shared layouts, sample data, local assets, and design tokens. No feature code changed. There is no `AGENTS.md` or `docs/PROGRESS.md` in this checkout, so this audit is recorded here as directed by `mastrePrompt.md`.
- **Files edited:** `README.md` only.
- **Route audit:**

| Route | Works now | Mock or unverified | Missing, broken, or notable |
| --- | --- | --- | --- |
| `/` | Homepage renders a static photo hero, sample event cards, news cards, and leadership preview. | News, events, and leader data are hard-coded samples. | Hero and card image URLs use `/images/*.jpg`, but those files are absent from `public/images/`. No slideshow, ticker, real stats, bento links, library/gallery highlights, back-to-top, or skeletons. |
| `/about` | Story, mission/vision, objectives, values, and in-page links render. | Institutional copy has not been checked against approved TAPSA text. | Header photo URL is missing. No sticky scroll-spy menu or story timeline. |
| `/about/leadership` | Displays a leader directory. | All officers and details come from sample data. | Portrait URLs are missing; no term selector, duty reveal, or data-based contacts. |
| `/about/constitution` | Renders article-like sections. | Constitution article text, dues, elections, and governance statements are unverified and must not be treated as official. | “Download PDF” links to `/publication/library` instead of the existing `/files/constitution.pdf`. No search, collapsible articles, TOC, or amendment metadata. |
| `/publication/library` | Search and category/year filters work over in-memory sample resources; detail links work. | Resource metadata and download counts are samples; download only changes local component state after a delay. | No actual resource files/previews, membership permissions, URL filters, debounce, sort, bookmarks, pagination, or request form. |
| `/publication/library/[id]` | Displays a matching sample resource; unknown IDs show a fallback. | Details and download count are sample data; download is simulated. | No PDF preview, actual download, related resources, share/report links, or request workflow. |
| `/publication/gallery` | Displays sample album cards with links to detail pages. | Albums, dates, counts, captions, and image paths are samples. | Album cover image paths are missing; no year/occasion filters or TAPSA Day album assembled from the supplied photos. |
| `/publication/gallery/[slug]` | Sample photos open in a lightbox; Escape and arrow keys change/close the image. | Album/photo data and captions are sample content. | Photo image paths are missing; no swipe, zoom, thumbnails, downloads/share, deep links, neighbour preloading, or focus return. Photo tiles are clickable `div`s, not keyboard controls. |
| `/news` | Sample news listing, category tabs, and search work in-page. | All articles are hard-coded samples, including their dates and claims. | Card images are missing; tabs are not reflected in the URL. No featured story, share, newsletter, or related-news flow. |
| `/news/[slug]` | Displays a matching sample article; unknown slugs show a fallback. | Article text, authors, dates, and event claims are samples/unverified. | Article image is missing; Share uses a browser alert instead of copying/sharing. No related articles or newsletter form. |
| `/services` | Static service descriptions and links render. | Service availability and instructions are not connected to live operations. | No request forms, WhatsApp order flow, how-it-works steps, or FAQ accordion. |
| `/membership` | Multi-step form, field validation, payment copy button, and WhatsApp receipt link are present. | Submission ends in local UI; payment/account details and fee must be verified with TAPSA. | No database submission, draft autosave, duplicate check, stable reference generation, or server confirmation. |
| `/contact` | Contact and feedback tabs, validated forms, email/phone links, and success UI render. | Submissions only log to the browser console and show local success state. | No delivery backend, spam honeypot, rating/anonymous controls, map, or error toast. |
| `/admin/login` | Visual login form renders. | Credentials and login behavior are mock; the form is not authentication. | Admin access is not protected. Must remain unavailable for real data until server-side auth/role checks exist. |
| `/admin` | Dashboard cards and lists render. | Counts and recent records are based on sample data. | No database-backed counts or recent activity; route is unprotected. |
| `/admin/news` | Add/delete interactions update local page state. | Changes are not persisted and published news is not connected to the public site. | No search, sorting, scheduling, draft autosave, preview, uploads, or server-side authorization. |
| `/admin/media` | Sample library and album tabs render; delete interactions update local state. | All records and actions are local sample state. | No uploads, metadata persistence, progress/retry, reorder, or server-side authorization. |
| `/admin/members` | Sample member search and verification toggle work locally. | Members and payment state are sample data; toggles are not persisted. | No filters, pagination, approval workflow, export, or server-side authorization. |
| `/admin/leadership` | Sample feedback can be marked reviewed/deleted locally; leader summary renders. | Feedback and leaders are samples; changes do not persist. | No inbox states, durable actions, or server-side authorization. |
| `*` (404) | Helpful links to home, library, news, and contact render. | None identified. | No search input. |

- **Shared asset/link findings:** The 11 supplied TAPSA Day images exist under `/public/images/tapsa-day/`. Correction recorded in Phase 2: at audit time, the constitution PDF was in the parent `TAPSA-v2/public/files/` folder, outside this `repo/` app; it was copied into this app during Phase 2. Existing UI/data refers to 14 absent `/images/*.jpg` files (including the shared logo and content photos), so those image areas were broken at audit time. Route links observed in the shared navigation resolve to declared routes; dynamic detail routes rely on sample IDs/slugs and show their own fallback when no match exists.
- **Palette check:** The requested “next-level” palette is **not applied**. Current tokens include logo green `#1E7B1E` and deep green `#14532D`, but not forest-950 `#052E16`, forest-900 `#0B3D20`, emerald-800 `#0F5F28`, emerald-700 `#147A32`, emerald-500 `#22A455`, lime `#A3E635`, rare gold `#F5B301`, or mint `#F3FBF5`. Lime/gold usage rules therefore are not implemented either. Current mint is `#F0FDF4`.
- **How to verify:** Inspect the route table and image paths above; run `pnpm dev` and click through the routes. `pnpm lint` and `pnpm typecheck` were attempted but those scripts do not exist in `package.json`. `pnpm build` succeeded on 2026-12-06; Next.js compiled, performed its built-in lint/type validity checks, and generated all 19 route entries.
- **Still mock or broken:** All data access currently returns `src/data/mockData.ts`; the admin, membership, contact, feedback, and download workflows are client-side only. Missing `/images/*.jpg` assets and unverified official/constitution/payment content remain the highest-risk issues from this audit.
- **Manual action required:** TAPSA must provide/approve authoritative About and Constitution copy, confirm membership/payment instructions and current leaders/events, and identify which supplied images map to the missing `/images/*.jpg` references before these are presented as official/live content.
- **Next step at audit completion:** Stop after Phase 0 and wait for `continue`, as requested in `mastrePrompt.md`. The user has since typed `continue`, authorizing Phase 1 only.

### Phase 1 — Landing page

- **Date:** 2026-12-06
- **Changed:** Replaced the broken static homepage hero with a five-photo TAPSA Day slideshow using `next/image`; only the first slide is preloaded and the remaining slides are lazy-loaded with responsive `sizes`. Added crossfade and subtle zoom, per-photo object positions, manual controls, pause/resume, keyboard focus and hover pausing, swipe navigation, and a reduced-motion still-image mode. The homepage header overlays the hero transparently, then changes to a solid forest-green header after scrolling. Added a pausable sample-labeled announcement ticker, five quick links, Who We Are preview, three explicitly sample-labeled news cards, an upcoming-events section that excludes past sample dates, four sample library cards, TAPSA Day photo highlights, services, a sample-labeled leadership preview with initials instead of missing portraits, a patterned membership CTA, scroll reveals, hero image skeleton, and back-to-top control. Hid the fake numeric stats because this project has no database counts. Updated the shared header logo path to the supplied logo asset.
- **Files added:** `src/components/home/HeroSlideshow.tsx`; `src/components/home/AnnouncementTicker.tsx`; `src/components/home/ScrollReveal.tsx`; `src/components/home/BackToTop.tsx`; `src/data/tapsaDayPhotos.ts`.
- **Files edited:** `src/views/HomePage.tsx`; `src/index.css`; `src/components/layout/RootLayout.tsx`; `src/components/layout/HeaderDesktop.tsx`; `src/components/layout/HeaderDrawerMobile.tsx`; `src/components/layout/Footer.tsx`; `README.md`.
- **Files deleted:** None.
- **How to test:** Run `pnpm dev` and visit `/`. Check the hero controls, pause behavior, hover/focus pause, swipe on a touch device, header color after scrolling, quick-link destinations, and back-to-top. Set the operating system/browser to reduced motion and reload; the hero should stay on one image and the ticker should not animate. `pnpm build` succeeded on 2026-12-06; Next.js compiled and passed its built-in lint/type validity checks and generated all 19 routes. `pnpm lint` and `pnpm typecheck` were run but are unavailable because those package scripts are not defined. Manual checks at 375, 768, 1024, and 1440 px were not run.
- **Still mock or broken:** The ticker consumes `sampleNews` because no published-content API or database exists; its sample status is visible. The news, resource, and leader previews also use clearly labeled sample records. Existing sample event dates are all in the past, so the upcoming list correctly shows its empty state. Real stats are omitted until actual counts are available. News/library detail routes and their mock download/form behavior remain as described in the Phase 0 audit.
- **Manual action required:** Provide the approved current announcements, events, news, resources, and officer records when connecting a real data source. Confirm that the supplied TAPSA Day photos are approved for homepage display.
- **Next step:** Stop after Phase 1 and wait for the user to type `continue` before beginning Phase 2.

### Phase 2 — About, Leadership, and Constitution

- **Date:** 2026-12-06
- **Changed:** Reworked About with a photo header, sticky section navigation and scroll-spy, a national history timeline sourced from the provided constitution, official national vision/mission/objectives, placeholders for chapter history and core values, and links to the other About pages. Reworked Leadership with chair/vice-chair feature cards, a separate officer grid, term selector disabled until verified terms are supplied, role-specific supplied portraits and initials fallback, names withheld pending confirmation, optional contact links only when data exists, and keyboard/touch-accessible role-duty disclosures containing explicit placeholders. Added the supplied TAPSA Constitution 2021 (revised 2025) PDF to the app, with a PDF viewer, download/open controls, heading search, sticky scroll-spy contents, collapsible article entries, copy-link controls, revision-year label, print action, and print styles. The in-page article list uses the PDF’s actual headings; full text remains in the PDF viewer and its native search.
- **Files added:** `public/files/constitution.pdf`; `public/images/leadership/chairperson.jpeg`; `public/images/leadership/vicechairperson.jpeg`; `public/images/leadership/generalsecretary.jpeg`; `public/images/leadership/treasurer.jpeg`.
- **Files edited:** `src/views/AboutPage.tsx`; `src/views/LeadershipPage.tsx`; `src/views/ConstitutionPage.tsx`; `src/index.css`; `src/components/layout/HeaderDesktop.tsx`; `src/components/layout/HeaderDrawerMobile.tsx`; `src/components/layout/Footer.tsx`; `README.md`.
- **Files deleted:** None.
- **How to test:** Run `pnpm dev`; visit `/about`, use its sticky section links, follow Leadership/Constitution links, and check About scroll-spy. On `/about/leadership`, confirm feature cards, role disclosures, portrait rendering and initials fallback for the officer without a supplied portrait. On `/about/constitution`, search headings, use the table of contents, expand/collapse an article, copy an article link, open/download the PDF, and use Print page. `pnpm build` succeeded on 2026-12-06; Next.js compiled, passed built-in lint/type validity checks, and generated all 19 route entries. `pnpm lint` and `pnpm typecheck` were attempted but are unavailable because those package scripts are not defined.
- **Still mock or broken:** Sample leader names and study years are unverified; no committee term history or official role-duty text was supplied, so term choice is disabled and duties are marked placeholders. Publication Secretary has no portrait and uses initials. Chapter-specific About milestones and core values remain placeholders. Constitution search filters the article headings; search within full article text uses the embedded browser PDF viewer. The provided PDF states “Revised 2025” but does not give an exact amendment date.
- **Manual action required:** TAPSA MUHAS should confirm current/past committees, leader names and study years, role duties, chapter history, chapter core values, and whether a chapter-specific adaptation of national vision/mission/objectives is approved. Provide a Publication Secretary portrait if one should appear.
- **Next step:** Stop after Phase 2 and wait for the user to type `continue` before beginning Phase 3.

### Phase 3 — Publication library

- **Date:** 2026-12-06
- **Changed:** Added a loading state and skeletons around the existing resources API abstraction (which currently returns sample data), replacing simulated library downloads with actual file links only where a file is attached. Added debounced search with highlighted title/description matches; URL-synced type, year, semester, course, access, and sort filters; active filter chips and clear-all; latest/title/download-count sorting; grid/list toggle remembered in local storage; load-more behavior; resource type icons, course/year/semester, file/date/access metadata, sample-count labeling, member lock display, and local bookmarks. The resource detail page now has a PDF preview when a real PDF is attached, metadata panel, related sample resources, WhatsApp share, problem-report email, and a request-material link. Added a request form that prepares an email for the user to review and send. Updated the constitution resource record to match the supplied PDF (441 KB, revised 2025) and attached its actual file.
- **Files added:** `src/components/library/BookmarkButton.tsx`; `src/components/library/ResourceRequestForm.tsx`.
- **Files edited:** `src/views/LibraryPage.tsx`; `src/views/ResourceDetailPage.tsx`; `src/types/index.ts`; `src/data/mockData.ts`; `README.md`.
- **Files deleted:** None.
- **How to test:** Run `pnpm dev`; visit `/publication/library`, type a search and confirm it is debounced/highlighted, change filters and inspect URL query parameters, clear filter chips, change sort and layout, then reload to check the remembered layout and bookmark. Open the Constitution resource to check its inline PDF, download, share, report, and related-material actions. Other sample records should show unavailable files. Try Request a material and verify it opens a draft email that you can review before sending. `pnpm build` succeeded on 2026-12-06; Next.js compiled, passed built-in lint/type validity checks, and generated all 19 routes. `pnpm lint` and `pnpm typecheck` were run but are unavailable because those package scripts are not defined. `git diff --check` passed.
- **Still mock or broken:** The API still reads `src/data/mockData.ts`; sample metadata and download counts are not live. Only the constitution has an attached resource file. Course codes, semesters, and member-only access are not present in the sample dataset, so those filters currently have no matching records. Bookmarks are local to the browser. Material requests open an email draft and are not stored in a database. Load more is implemented but the four current sample records fit on one page.
- **Manual action required:** TAPSA should supply verified library records, actual files, course/semester/access metadata, and a backend before requests or download counts can be persisted. Review the email recipient before using the request form in production.
- **Next step:** Stop after Phase 3 and wait for the user to type `continue` before beginning Phase 4.

### Phase 4 — Publication gallery

- **Date:** 2026-12-06
- **Changed:** Replaced the public gallery's invented sample albums with the supplied TAPSA Day photo archive. Added year and occasion filter chips, archive album cards, and a responsive masonry photo grid. Added an accessible full-screen lightbox with keyboard navigation and focus return, swipe navigation, pinch and button zoom, thumbnails, captions, image counter, neighbor preloading, download, share, and `?photo=` deep links. Unverified dates remain labeled “Date not provided”; captions are neutral and do not identify people.
- **Files added:** `src/data/tapsaDayAlbum.ts`.
- **Files edited:** `src/views/GalleryPage.tsx`; `src/views/AlbumDetailPage.tsx`; `src/types/index.ts`; `README.md`.
- **Files deleted:** None.
- **How to test:** Run `pnpm dev`; visit `/publication/gallery`, check year/occasion filters, open TAPSA Day, and open a photo. Test Esc, arrow keys, Tab focus containment, close focus return, swipe, pinch/buttons, `?photo=tapsa-day-1`, download, and share. `pnpm build` completed successfully on 2026-12-06. `pnpm lint` and `pnpm typecheck` are unavailable because those scripts are not defined; `git diff --check` passed.
- **Still mock or broken:** No verified album date or year was supplied. The album contains the ten supplied TAPSA Day photographs; the supplied logo image is not included as a photo. Share uses the native share dialog where available and clipboard fallback elsewhere. Public gallery data is local and has no upload/API workflow.
- **Manual action required:** Provide verified album dates and photo captions/identities if they should be shown. Use a production backend if public album management or uploads are required.
- **Next step:** Stop after Phase 4 and wait for the user to type `continue` before beginning Phase 5.

### Phase 5 — News, Events, and Services

- **Date:** 2026-12-06
- **Changed:** Added URL-backed news category tabs, search, featured and tagged story cards, reading time, WhatsApp sharing, copy-link feedback, related articles, and an email-draft newsletter subscription. Added Upcoming/Past event filters, date blocks, graceful empty/TBA states, registration-interest email drafts, and `.ics` calendar downloads. Reworked Services into alternating sections with a three-step request guide, mentorship and outreach email-draft forms, stationery WhatsApp inquiry, and keyboard-accessible FAQ disclosures. Marked sample news and events as unverified and removed unsupported claims from the article detail page.
- **Files added:** None.
- **Files edited:** `src/views/NewsPage.tsx`; `src/views/ArticleDetailPage.tsx`; `src/views/ServicesPage.tsx`; `README.md`.
- **Files deleted:** None.
- **How to test:** Run `pnpm dev`; visit `/news`, change categories and verify the `?category=` URL, search, open a story, test copy/share, and try the newsletter email draft. Verify the Upcoming view reports no confirmed events, switch to Past, test Register interest and download an `.ics` file. Visit `/services`, open/close FAQ entries, submit mentorship/outreach forms, and open the stationery WhatsApp inquiry. `pnpm build` succeeded on 2026-12-06 and generated all 19 routes; `git diff --check` passed. `pnpm lint` and `pnpm typecheck` are unavailable because those scripts are not defined.
- **Still mock or broken:** News and event content remain sample data and are visibly labeled as such; no upcoming event is confirmed, so the countdown is omitted. Newsletter, registration, mentorship, and volunteer forms open email drafts and are not persisted. There is no event API or dedicated Events route. Event sample records with unusable dates render as TBA and cannot produce calendar downloads.
- **Manual action required:** Replace sample news/events with approved content and verified event dates. Confirm service availability and pricing, and verify the contact email and WhatsApp number before launch. Add a backend to persist subscriptions and requests if desired.
- **Next step:** Stop after Phase 5 and wait for the user to type `continue` before beginning Phase 6.

### Phase 6 — Join, Contact, 404, and global behavior

- **Date:** 2026-12-06
- **Changed:** Rebuilt Join as a four-step flow with per-field validation, browser-local draft autosave, duplicate registration number checks within this browser, payment number copy controls, a prefilled WhatsApp receipt handoff, and a generated reference screen that clearly states it is not an approval. Existing payment figures are labeled unverified. Rebuilt Contact with contact cards, user-triggered map loading, a five-star rating, anonymous toggle, honeypot, email-draft handling, and status/error toasts; anonymous feedback correctly reports that it cannot be delivered without a backend. Added 404 search and helpful links. Added Ctrl/Cmd+K command search across news, library, and events, a skip link, route focus and brief page fade, global print hiding for navigation/search, and an analytics placeholder disabled by default. Kept native Next.js scroll restoration. No language toggle was added because approved Kiswahili translations have not been supplied.
- **Files added:** `src/components/search/SiteSearch.tsx`; `src/lib/analytics.ts`.
- **Files edited:** `src/views/MembershipPage.tsx`; `src/views/ContactPage.tsx`; `src/views/NotFoundPage.tsx`; `src/views/NewsPage.tsx`; `src/components/layout/RootLayout.tsx`; `src/index.css`; `README.md`.
- **Files deleted:** None.
- **How to test:** Run `pnpm dev`; visit `/membership`, check required-field validation, reload to check draft restore, try a duplicate registration number in the same browser after completing a prior flow, copy payment values, follow WhatsApp, and inspect the reference screen. Visit `/contact`, load the map only after consent, test star selection, anonymous/non-anonymous feedback, honeypot behavior, validation errors, and email drafts. Open an unknown route to search from the 404. Test Ctrl/Cmd+K, arrow navigation, Enter, Esc, focus return, the skip link, browser back/forward scroll, reduced-motion page transitions, and print preview. `pnpm build` succeeded on 2026-12-06 and generated all 19 routes; `pnpm exec tsc --noEmit` and `git diff --check` passed. `pnpm lint` and `pnpm typecheck` are unavailable because their package scripts are not defined.
- **Still mock or broken:** Membership drafts and duplicate checks are browser-local and can be cleared or bypassed on another device; references are generated locally and do not represent a submitted application. Payment details are unverified. Contact and feedback have no server storage; email forms only prepare drafts, and anonymous feedback cannot be sent. Search results use sample content. Analytics remains disabled and no third-party analytics requests are made. Scroll restoration relies on Next.js App Router behavior.
- **Manual action required:** Verify payment instructions, fee, contact details, and membership approval workflow before launch. Configure private backend endpoints for registration and anonymous feedback. Supply approved translations before adding a Kiswahili toggle.
- **Next step:** Stop after Phase 6 and wait for the user to type `continue` before beginning Phase 7.

### Phase 7 — Admin security gate

- **Date:** 2026-12-06
- **Changed:** Locked all `/admin/*` pages at the server middleware and redirected them to a noindex setup page. Locked the admin panel layout and former login component as defense in depth; removed the placeholder login that accepted any credentials. Admin API paths return HTTP 503 while server auth/role checks are absent. Added a setup screen that lists missing environment variable names without exposing values. Inspected the current environment: Supabase URL/keys, R2 account/access/bucket settings, and the explicit auth enable flag are all missing. There are no admin API routes or server actions in this repo, so the client-only mock CRUD controls are unreachable and cannot be mistaken for protected updates.
- **Files added:** `middleware.ts`; `app/admin/setup/page.tsx`; `src/components/admin/AdminLocked.tsx`; `src/lib/adminSetup.ts`.
- **Files edited:** `app/admin/(panel)/layout.tsx`; `src/components/layout/AdminLayout.tsx`; `src/views/admin/AdminLoginPage.tsx`; `README.md`.
- **Files deleted:** None.
- **How to test:** Run `pnpm dev`; visit `/admin`, `/admin/news`, `/admin/media`, `/admin/members`, `/admin/leadership`, and `/admin/login`; each should redirect to `/admin/setup`. Confirm the setup page is noindex and names missing settings without values. Requests to `/api/admin/*` should receive 503. `pnpm build` succeeded on 2026-12-06, including the middleware and 20 routes; `git diff --check` passed. `pnpm lint` and `pnpm typecheck` are unavailable because those scripts are not defined.
- **Still mock or blocked:** The admin remains intentionally locked. Dashboard counts, tables, editors, uploads, approval, feedback management, and CSV export are not connected to a backend and are not exposed. Middleware and the panel layout block pages; no admin mutation endpoints exist. Supplying keys alone will not unlock it: trusted Supabase session validation and role checks must first be implemented for every action. R2 credentials are server-only requirements for media operations.
- **Manual action required:** Configure Supabase and R2 credentials in the deployment secret store, then implement and security-review authenticated server-side sessions and role checks before enabling admin workflows. Do not put service keys in `NEXT_PUBLIC_*` variables.
- **Next step:** Stop after Phase 7 and wait for the user to type `continue` before beginning Phase 8.

### Phase 8 — Performance, accessibility, and QA

- **Date:** 2026-12-06
- **Changed:** Converted the ten supplied TAPSA Day photographs to responsive-ready WebP assets resized to a maximum 2400px edge and quality 82. Moved the unchanged originals to `source-assets/tapsa-day/`; updated the gallery, homepage slideshow, and About hero to use WebP. Public archive assets went from about 245 MB to 3.3 MB (about 98.6% smaller); generated font files are self-hosted by `next/font`. Audited literal public image/PDF references and found 11 references, all with existing files. Improved star rating to native keyboard-operable radio inputs, added screen-reader feedback for command-search selection, and moved the floating search control to avoid the Back to Top button. Added this manual QA checklist.
- **Files added:** `public/images/tapsa-day/{2T7A1432,2T7A1453,2T7A1492,2T7A1573,picture-outide-pharmacy-tapsa,picture-outside,tapsa-girls,tapsa-inside-image,tapsa-pharamcy-image-3,tapsa-pharmacy-in-a-room}.webp`; `source-assets/tapsa-day/{the ten original JPGs}`.
- **Files edited:** `src/data/tapsaDayAlbum.ts`; `src/data/tapsaDayPhotos.ts`; `src/views/AboutPage.tsx`; `src/views/ContactPage.tsx`; `src/components/search/SiteSearch.tsx`; `README.md`.
- **Files moved:** Ten original `.JPG` photos from `public/images/tapsa-day/` to `source-assets/tapsa-day/`; they are retained with their original names. The TAPSA logo remains in `public/images/tapsa-day/`.
- **How to test:** Run `pnpm dev`; visit the routes in the checklist below, verify photo loading and image actions, and exercise keyboard/focus/reduced-motion behavior. `pnpm build` succeeded on 2026-12-06 and generated all 20 application routes. After the build, `pnpm exec tsc --noEmit` passed and `git diff --check` passed. `pnpm lint` and `pnpm typecheck` cannot run because those scripts are not defined. Browser/Lighthouse tools are unavailable here; production server startup was blocked with `listen EPERM`, so viewport screenshots, interactive click-through, and Lighthouse scores were not measured.
- **Still mock or unverified:** Lighthouse Performance/Accessibility scores and Core Web Vitals are not measured. Visual QA at 375, 768, 1024, and 1440px and full browser click-through remain to be run in a browser. News, events, library data, and leader details remain sample/unverified; anonymous feedback and admin features require backend setup. Browser-local membership drafts are not persisted to a server. The old sample album records in `src/data/mockData.ts` still contain unavailable assets but are not shown on the public gallery or accessible in the locked admin.
- **Manual action required:** Run the checklist below in Chrome/Firefox on the listed viewport widths, perform a screen-reader pass, and run Lighthouse against a deployed or locally browser-accessible instance. Confirm sample content and all payment/service details before launch.
- **Next step:** Phase 8 implementation is complete. Remaining manual QA and performance measurements are listed above.

## Manual QA checklist

- [ ] At 375, 768, 1024, and 1440px, review Home, About, Leadership, Constitution, News, article detail, Library, resource detail, Gallery, album lightbox, Services, Membership, Contact, 404, and Admin Setup for overflow, cropped content, or overlapping controls.
- [ ] Keyboard-only: skip link; desktop dropdowns and mobile menu; search with Ctrl/Cmd+K, arrows, Enter and Esc; gallery lightbox navigation, focus containment and focus return; all forms, FAQ disclosures, and copy/share controls.
- [ ] Enable reduced motion and verify the hero is static, transitions are suppressed, and smooth scrolling is disabled.
- [ ] Verify optimized photos, PDF open/download, photo download/share, calendar `.ics` download, WhatsApp links, and email drafts. Confirm the browser does not imply draft emails or local references were submitted to a server.
- [ ] Screen-reader pass on form labels/errors, star rating, map consent, status messages, dialogs, search results, image alternatives, and heading order; check contrast and 44px touch targets.
- [ ] Run Lighthouse on a browser-accessible build and record Performance and Accessibility scores plus LCP, INP, and CLS; target 90+ Performance and 95+ Accessibility.
- [ ] Confirm admin URLs redirect to `/admin/setup`, `/api/admin/*` returns 503, the setup page is noindex, and no credentials are exposed in HTML or browser code.

### Repository organization follow-up — design mockups

- **Date:** 2026-12-06
- **Changed:** Moved all 35 top-level folders containing a `code.html` design mockup, plus `tapsa_muhas_design_system.md`, into [`StitchGoogle UI Design Mockup/`](<./StitchGoogle UI Design Mockup/>). Moved all 20 original `*.jpg/screen.jpeg` source-image folders into its `source-images/` subfolder. No design or image files were deleted; app files and the copied TAPSA Day photos remain in place.
- **Files moved:** 35 mockup directories (each containing its existing `code.html`); `tapsa_muhas_design_system.md`; image source folders `chairperson_9cf19f.jpg`, `event_bpharm_derby_f572e7.jpg`, `event_prevalentine_d65de9.jpg`, `fresherparty_82b9a0.jpg`, `game_fb6d64.jpg`, `generalsecretary_234088.jpg`, `hero_bg_70213d.jpg`, `logo_e6d7e0.jpg`, `mentorship_96e0e4.jpg`, `outreach_a1a041.jpg`, `pharmacy_week_8ac176.jpg`, `pharmweek_8ac176.jpg`, `picture_outide_pharmacy_tapsa_b8822c.jpg`, `publicaation_5f65e8.jpg`, `services_stationery_5c37a7.jpg`, `tapsa_girls_853169.jpg`, `tapsa_logo_06a457.jpg`, `treasurer_e9d7e1.jpg`, `vicechairperson_3269f2.jpg`, and `whatsapp_image_2026_06_17_at_21_28_25_1_8cacfa.jpg`.
- **How to test:** Confirm the design folder contains 35 `code.html` files, the design-system markdown, and 20 `source-images/*/screen.jpeg` files; no design HTML or source `screen.jpeg` remains at the repository root. The 11 public TAPSA Day photos remain in `public/images/tapsa-day/`.
- **Still mock or broken:** This organization change does not alter UI behavior, the existing `/images/*.jpg` references, or any of the Phase 1 mock services. Phase 2 must read source photos from `StitchGoogle UI Design Mockup/source-images/`.
- **Manual action required:** None.

### Phase 1 — Next.js App Router migration

- **Date:** 2026-12-06
- **Changed:** Migrated the Vite/React Router SPA to Next.js 15 App Router; added separate public and admin layouts and route modules for all requested paths, including dynamic article, resource, and gallery pages. Moved reusable page views from Next's reserved `src/pages/` directory to `src/views/`, converted navigation to Next.js links/router hooks, removed the unused duplicate `AdminFeedbackPage`, removed the Vite entry/config files, and removed the Gemini capability from `metadata.json`. Copied the 11 supplied TAPSA Day photos into `public/images/tapsa-day/` as requested; their filenames remain unchanged for Phase 2.
- **Files added:** `.gitignore`; `next-env.d.ts`; `pnpm-lock.yaml`; `app/layout.tsx`; `app/not-found.tsx`; `app/(public)/layout.tsx`; `app/(public)/page.tsx`; `app/(public)/about/page.tsx`; `app/(public)/about/leadership/page.tsx`; `app/(public)/about/constitution/page.tsx`; `app/(public)/publication/library/page.tsx`; `app/(public)/publication/library/[id]/page.tsx`; `app/(public)/publication/gallery/page.tsx`; `app/(public)/publication/gallery/[slug]/page.tsx`; `app/(public)/news/page.tsx`; `app/(public)/news/[slug]/page.tsx`; `app/(public)/services/page.tsx`; `app/(public)/membership/page.tsx`; `app/(public)/contact/page.tsx`; `app/admin/login/page.tsx`; `app/admin/(panel)/layout.tsx`; `app/admin/(panel)/page.tsx`; `app/admin/(panel)/news/page.tsx`; `app/admin/(panel)/media/page.tsx`; `app/admin/(panel)/members/page.tsx`; `app/admin/(panel)/leadership/page.tsx`; `public/images/tapsa-day/{2T7A1432.JPG,2T7A1453.JPG,2T7A1492.JPG,2T7A1573.JPG,picture-outide-pharmacy-tapsa.JPG,picture-outside.JPG,tapsa-girls.JPG,tapsa-inside-image.JPG,tapsa-logo.jpeg,tapsa-pharamcy-image-3.JPG,tapsa-pharmacy-in-a-room.JPG}`.
- **Files edited:** `package.json`; `tsconfig.json`; `metadata.json`; `README.md`; `src/components/layout/{AdminLayout,Footer,HeaderDesktop,HeaderDrawerMobile,RootLayout}.tsx`; `src/views/{AboutPage,AlbumDetailPage,ArticleDetailPage,ConstitutionPage,ContactPage,GalleryPage,HomePage,LeadershipPage,LibraryPage,MembershipPage,NewsPage,NotFoundPage,ResourceDetailPage,ServicesPage}.tsx`; `src/views/admin/{AdminDashboardPage,AdminLeadershipFeedbackPage,AdminLoginPage,AdminMediaPage,AdminMembersPage,AdminNewsPage}.tsx`.
- **Files moved:** The 20 retained page/view files formerly under `src/pages/` now live at the corresponding paths under `src/views/` (listed above).
- **Files deleted:** `index.html`; `src/main.tsx`; `vite.config.ts`; `src/pages/admin/AdminFeedbackPage.tsx` (unused duplicate; `/admin/leadership` continues to use `AdminLeadershipFeedbackPage`).
- **How to test:** Run `pnpm install`, `pnpm dev`, then visit the listed public and admin paths. `pnpm build` completed successfully on 2026-12-06. A production-server smoke test returned HTTP 200 for all 19 requested routes, and HTTP 404 for an unknown route.
- **Still mock or broken:** Admin authentication and the data layer remain mock; contact and feedback submission still only log to the console; library downloads remain simulated. Most existing `/images/*.jpg` references still point to assets not yet copied/linked. Phase 2 must create the image manifest, rename/link assets, and verify image references. Admin routes are not protected yet.
- **Manual action required:** No external service setup is needed for Phase 1. Do not use the mock admin portal with real data; continue with Phase 2 only after reviewing this log.
