# ISKUL INDIA showcase site (Next.js, static export)

Information and showcase site, with student and institution registration forms that are not switched on yet. Needs Node 20 or newer.

## Run it
    npm install
    npm run dev          # live preview at http://localhost:3000
    npm run build        # writes the finished static site to ./out
    npm run preview      # serves ./out at http://localhost:3000 (after a build)

`out/` is plain HTML, CSS and JS and can be uploaded to any static host later. Nothing is published or deployed from here.
Open the site through a server (the two commands above). Double-clicking `out/index.html` will not load styles and images.

## Where things are
- `app/<page>/page.tsx`: one file per page (content and page title/description)
- `components/`: header and menu panel, footer, photo, carousel, scroll reveal, contact form
- `lib/site.ts`: navigation, site URL, share-tag helper, image alt text
- `app/globals.css`: all styling (navy, green, saffron)
- `public/logo.webp`, `public/images/<slot>-800.webp` and `-1600.webp`
- `spare-images/`: two extra photos not used yet (see below)

## Images
Replace a slot by saving new WebP files with the same names (800 px and 1600 px wide, 16:9).
Slots are listed in `lib/site.ts`.
Update alt text in `lib/site.ts` when a photo changes.

## Before going live
- Set the real site address in `lib/site.ts` (SITE_URL) if it is not https://www.iskulindia.org
- Add real email, phone and address on the Contact page. The contact form checks entries but is not connected, so it says "Messages open soon" and never claims a message was sent
- Logo is a cropped screenshot; supply a high-resolution transparent version when available

## Latest changes (polish pass, aligned with the Agri site)
- Hero is now the primary-classroom photo (`hero-*.webp`); the Agri site keeps its own hero.
- Calmer design: no small labels above headings, no uppercase letter-spaced labels, no glued arrows, no scroll-triggered fades (only the hero enters once), plain-wording notices without thick side stripes.
- Forms: error summary with links to each field, honest "Messages open soon" state, 44 px touch targets, focus never hidden under the header, menu keeps keyboard focus inside while open.
- Light colour scheme forced so text stays readable on devices in dark mode.
- Wording covers schools and other education institutions; demo and placeholder wording removed (News, Projects, Gallery, About, Contact).
- GSAP was not added: nothing on this site needs scroll-driven motion.
- Last pass (impeccable guidance): axe audit (WCAG 2.2 AA plus best practice) clean on all 17 pages at 390 and 1440 px, no skipped heading levels, 15 px minimum small text, 70-character line length, long words wrap inside cards.

## Content rules (6 Dec 2026)
- ISKUL INDIA and AGRIKUL work only with schools, colleges and universities (`INSTITUTION_TYPES` in `lib/assamInstitutions.ts`). No ITIs, polytechnics, coaching centres or other learning centres, and no "affiliated university" field.
- AGRIKUL has exactly three programmes: Organic and Natural Farming, Livestock Farming, Fishery Farming.
- Enrol list (header and menu): Register as an Institution, a Teacher or a Student. See `components/JoinList.tsx`.
- The Enrol button stays visible on phones.
- `/smart-agriculture/` now forwards to `/agri-innovation/`; the AGRIKUL menu links to the AGRIKUL website instead.

## Demo data removed (8 Dec 2026)
Top notice bar, About page ownership section, home impact targets, "Join as" coming-soon items, demo labels on the sign-up forms, seeded demo records and the public sign-ups list page (/register/registered/) were removed.

## Gallery photos
`lib/gallery.ts` lists the real photos on `/gallery/` with their alt text; files are `public/images/gallery/<file>-600.webp` and `-1200.webp` (longest side). Publish photos of students only with permission from the school and parents, and blur ID cards first.
The `field-*` slots in `lib/site.ts` are the same real photos used on other pages. Give a replaced photo a new name, so browsers do not keep showing the old one.
