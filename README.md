# ISKUL INDIA showcase site (Next.js, static export)

17 pages, information and showcase only. Needs Node 20 or newer.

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
- `spare-images/`: kept locally only, not in this repository

## Images
Replace a slot by saving new WebP files with the same names (800 px and 1600 px wide, 16:9).
Slots: hero, classroom, skills-lab, agri-farm, smart-agri, drone-iot, teacher, learning-centre, partnership (placeholder), assam (placeholder).
Update alt text in `lib/site.ts` when a photo changes.

## Before going live
- Set the real site address in `lib/site.ts` (SITE_URL) if it is not https://www.iskulindia.org
- Add real email, phone and address on the Contact page; the form is preview-only and sends nothing
- Replace placeholder news items, course details and impact targets
- Logo is a cropped screenshot; supply a high-resolution transparent version when available
