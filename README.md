# abduljalilmemon.github.io

Portfolio of Abdul Jalil Memon (Jay): React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide.
Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + build to dist/, then scripts/pages.mjs writes one HTML file per page and language + sitemap.xml
npm run preview   # serve dist/ at http://localhost:4173
```

## Where things live

| What | Where |
|---|---|
| Sections | `src/sections/` |
| Living portrait (engine + markup) | `src/components/LivingPortrait.tsx` |
| Portrait pictures | `public/portrait/` (see its README); the list of files is read when the build or dev server starts, so restart `npm run dev` after adding one |
| Font | Kanit, self-hosted in `public/fonts/` (weights 300, 400, 500, 700, 900; licence `OFL.txt`) |
| Marquee screenshots | `public/marquee/`, names in `src/data/marquee.ts` |
| Project card images | `public/projects/`, names in `src/data/projects.ts` |
| Case studies (`/work/<slug>/`) | text in `src/data/caseStudies.ts`, page in `src/pages/CaseStudyPage.tsx`, card link in `caseStudySlug` (`src/data/projects.ts`), extra images in `public/work/` |
| Page titles and descriptions (search, link previews) | `src/data/pages.json`: add an entry for every new page |
| Availability (roles, start, location, permit) | `availability` in `src/sections/AboutSection.tsx`, short line in `src/sections/HeroSection.tsx` |
| CV, social cards, icons | `public/cv.pdf`, `public/og.png` (English), `public/og-de.png` (German), `public/favicon.*`, `public/img/` |
| English / German text | next to each component as `{ en, de }` pairs; German project text in `projectsDe` in `src/data/projects.ts`; switch and language detection in `src/i18n.tsx` |
| Terminal, incident game, flags | `src/components/Terminal.tsx`, `src/lib/`, `src/data/incidents.ts` (English only) |

German pages live under `/de/` (`/de/`, `/de/work/swapcheck/` …), each with its own title, description and preview image, linked to the English page with `hreflang`. Visitors whose browser is set to German (or who chose DE before) land on the German page; the DE | EN switch is in the nav and footer, and the address follows it. `?lang=de` still works and redirects to `/de/`.

Missing images never break the page: marquee tiles and project panels fall back to code-rendered tiles,
and the portrait works with only `rest.webp`.

The previous static site (and the `scripts/make-cv.mjs` CV generator) is in git history at commit `6644a6a`.
