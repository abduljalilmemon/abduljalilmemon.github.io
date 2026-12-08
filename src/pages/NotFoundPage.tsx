import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import ContactButton from '../components/ContactButton';
import { LangToggle, useHref, useLang, useT } from '../i18n';

// Shown for any address that doesn't exist. GitHub Pages serves dist/404.html (written by
// scripts/pages.mjs) for those, and main.tsx renders this page from it.
const copy = {
  title: { en: 'Page not found -- Abdul Jalil Memon', de: 'Seite nicht gefunden -- Abdul Jalil Memon' },
  heading: { en: 'Page not found', de: 'Seite nicht gefunden' },
  text: {
    en: 'This page doesn’t exist, or it has moved. Everything else is one click away.',
    de: 'Diese Seite gibt es nicht, oder sie ist umgezogen. Alles andere ist nur einen Klick entfernt.',
  },
  home: { en: 'Back to home', de: 'Zur Startseite' },
  projects: { en: 'See projects', de: 'Projekte ansehen' },
};

export default function NotFoundPage() {
  const t = useT();
  const href = useHref();
  const { lang } = useLang();
  useEffect(() => {
    document.title = copy.title[lang];
  }, [lang]);

  return (
    <main className="flex min-h-screen flex-col bg-[#0C0C0C] text-[#D7E2EA]">
      <nav className="flex items-center justify-between gap-4 px-5 pt-6 sm:px-8 md:px-10 md:pt-8">
        <a href={href('/')} className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-opacity hover:opacity-70 sm:text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t(copy.home)}
        </a>
        <LangToggle />
      </nav>

      <div className="flex flex-1 flex-col items-center justify-center px-5 pb-24 text-center">
        <p className="hero-heading font-black leading-none tracking-tight" style={{ fontSize: 'clamp(7rem, 30vw, 22rem)' }} aria-hidden="true">
          404
        </p>
        <h1 className="mt-2 font-black uppercase leading-none text-[#D7E2EA]" style={{ fontSize: 'clamp(1.6rem, 4vw, 3rem)' }}>
          {t(copy.heading)}
        </h1>
        <p className="mt-5 max-w-md text-base font-light leading-relaxed text-[#D7E2EA]/85 sm:text-lg">{t(copy.text)}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <ContactButton href={href('/')} label={t(copy.home)} />
          <a
            href={href('/') + '#projects'}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA]/60 px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:px-8 sm:py-3.5 sm:text-sm"
          >
            {t(copy.projects)}
          </a>
        </div>
      </div>
    </main>
  );
}
