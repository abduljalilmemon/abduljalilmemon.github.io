# abduljalilmemon.github.io

Portfolio of Abdul Jalil Memon (Jay): React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide.
Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + build to dist/
npm run preview   # serve dist/ at http://localhost:4173
```

## Where things live

| What | Where |
|---|---|
| Sections | `src/sections/` |
| Living portrait (engine + markup) | `src/components/LivingPortrait.tsx` |
| Portrait pictures | `public/portrait/` (see its README) |
| Marquee screenshots | `public/marquee/`, names in `src/data/marquee.ts` |
| Project card images | `public/projects/`, names in `src/data/projects.ts` |
| CV, social card, icons | `public/cv.pdf`, `public/og.png`, `public/favicon.*`, `public/img/` |
| English / German text | next to each component as `{ en, de }` pairs; German project text in `projectsDe` in `src/data/projects.ts`; switch and language detection in `src/i18n.tsx` |
| Terminal, incident game, flags | `src/components/Terminal.tsx`, `src/lib/`, `src/data/incidents.ts` (English only) |

The site opens in German for browsers set to German (or with `?lang=de`), otherwise in English; the DE | EN switch is in the nav and footer.

Missing images never break the page: marquee tiles and project panels fall back to code-rendered tiles,
and the portrait works with only `rest.webp`.

The previous static site (and the `scripts/make-cv.mjs` CV generator) is in git history at commit `6644a6a`.
