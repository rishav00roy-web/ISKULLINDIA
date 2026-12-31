# ISKUL INDIA showcase site (Next.js, static export)

Information and showcase site, with student, institution and teacher registration forms that save to the AGRIKUL server. Needs Node 20 or newer.

## Run it
    npm install
    npm run dev          # live preview at http://localhost:3000
    npm run build        # writes the finished static site to ./out
    npm run preview      # serves ./out at http://localhost:3000 (after a build)

`out/` is plain HTML, CSS and JS and can be uploaded to any static host later. Nothing is published or deployed from here.
Open the site through a server (the two commands above). Double-clicking `out/index.html` will not load styles and images.

## Where things are
- `app/<page>/page.tsx`: one file per page (content and page title/description)
- `components/`: header and menu, footer, photo, shared page parts (`ui.tsx`), forms, teacher pop-up
- `lib/site.ts`: navigation, site URL, share-tag helper, image alt text
- `app/globals.css`: all styling (off-white, navy, light blue, yellow, green)
- `public/logo.webp`, `public/images/<slot>-800.webp` and `-1600.webp`

## Images
Replace a slot by saving new WebP files with the same names (800 px and 1600 px wide, 16:9).
Slots are listed in `lib/site.ts`.
Update alt text in `lib/site.ts` when a photo changes.

## Before going live
- Set the real site address in `lib/site.ts` (SITE_URL) if it is not https://www.iskulindia.org
- Logo is a cropped screenshot; supply a high-resolution transparent version when available

## Redesign (31 Dec 2026)
- 20 pages. Vision & Mission, Courses, Innovation & Entrepreneurship and Projects & Activities merged into other pages; their old addresses forward (`components/Moved.tsx`).
- `NAV` in `lib/site.ts` drives the menu and footer; `ENROL` drives `/register/`.
- Long forms are split with the `steps` prop of `RegForm`. All steps stay in the page, so the server receives the same fields as before. Every field must be in exactly one step.
- The contact form posts to the AGRIKUL server (`/api/contact/`), which emails the support mailbox.
- **Testing:** `NEXT_PUBLIC_DEMO_API` in `next.config.mjs` is the live server. Block or mock it before submitting a form locally.
- DM Sans is self-hosted in `app/fonts` (SIL Open Font License).

## Content rules (6 Dec 2026)
- ISKUL INDIA and AGRIKUL work only with schools, colleges and universities (`INSTITUTION_TYPES` in `lib/assamInstitutions.ts`). No ITIs, polytechnics, coaching centres or other learning centres, and no "affiliated university" field.
- AGRIKUL has exactly three programmes: Organic and Natural Farming, Livestock Farming, Fishery Farming.
- The Enrol button stays visible on phones.
- `/smart-agriculture/` now forwards to `/agri-innovation/`; the AGRIKUL menu links to the AGRIKUL website instead.

## Demo data removed (8 Dec 2026)
Top notice bar, About page ownership section, home impact targets, "Join as" coming-soon items, demo labels on the sign-up forms, seeded demo records and the public sign-ups list page (/register/registered/) were removed.

## Gallery photos
`lib/gallery.ts` lists the real photos on `/gallery/` with their alt text; files are `public/images/gallery/<file>-600.webp` and `-1200.webp` (longest side). Publish photos of students only with permission from the school and parents, and blur ID cards first.
The `field-*` slots in `lib/site.ts` are the same real photos used on other pages. Give a replaced photo a new name, so browsers do not keep showing the old one.

## Motion
- `components/Motion.tsx`: scroll animations with GSAP and ScrollTrigger, loaded after the page is readable. Cards and photos open from one side, steps arrive in order, the vision statement on About lights up word by word. First-screen entrances are plain CSS.
- Only items below the screen are animated. Visitors who ask for less motion get none.
- GSAP is free under its Standard No Charge licence (https://gsap.com/standard-license).
