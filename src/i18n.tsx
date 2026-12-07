// English / German. Text lives next to the component that shows it as { en, de } pairs;
// useT() picks the current one. German pages live under /de/ (built by scripts/pages.mjs).
// The language comes from a /de/ path, then ?lang=de|en, then the visitor's last choice,
// then the browser language, and defaults to English. The address bar follows the language.
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import pages from './data/pages.json';

export type Lang = 'en' | 'de';
export type L<T = string> = { en: T; de: T };

const KEY = 'jay.lang';

// '/de/work/x/' -> '/work/x/'
export const stripLang = (path: string) => path.replace(/^\/de(?=\/|$)/, '') || '/';
// '/work/x/' -> '/de/work/x/' for German
export const langPath = (lang: Lang, path: string) => (lang === 'de' ? '/de' + path : path);

function initialLang(): Lang {
  try {
    if (/^\/de(\/|$)/.test(location.pathname)) return 'de';
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'de' || q === 'en') return q;
    const saved = localStorage.getItem(KEY);
    if (saved === 'de' || saved === 'en') return saved;
  } catch {
    /* storage blocked */
  }
  return (navigator.languages ?? [navigator.language]).some(l => /^de\b/i.test(l)) ? 'de' : 'en';
}

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* storage blocked */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    const path = stripLang(location.pathname);
    // keep the address on the page for this language (the static file exists for both)
    const params = new URLSearchParams(location.search);
    params.delete('lang');
    const query = params.toString();
    const url = langPath(lang, path) + (query ? '?' + query : '') + location.hash;
    if (url !== location.pathname + location.search + location.hash) history.replaceState(history.state, '', url);
    const page = pages.pages.find(p => p.path === path || p.path === path + '/');
    if (page) document.title = page.title[lang];
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

// internal links that stay in the current language
export function useHref() {
  const { lang } = useLang();
  return (path: string) => langPath(lang, path);
}

export function useT() {
  const { lang } = useLang();
  return <T,>(v: L<T>): T => v[lang];
}

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label={lang === 'de' ? 'Sprache' : 'Language'} className={`inline-flex rounded-full border border-[#D7E2EA]/30 p-0.5 ${className}`}>
      {(['en', 'de'] as const).map(l => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          lang={l}
          className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest transition-colors sm:px-2.5 sm:text-xs ${
            lang === l ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
          }`}
        >
          {l}
          <span className="sr-only">{l === 'en' ? ' English' : ' Deutsch'}</span>
        </button>
      ))}
    </div>
  );
}
