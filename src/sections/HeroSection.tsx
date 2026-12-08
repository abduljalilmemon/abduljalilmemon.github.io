import { Download } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import LivingPortrait from '../components/LivingPortrait';
import { LangToggle, useLang, useT } from '../i18n';

const links = [
  { label: { en: 'About', de: 'Über mich' }, href: '#about' },
  { label: { en: 'Experience', de: 'Erfahrung' }, href: '#experience' },
  { label: { en: 'Projects', de: 'Projekte' }, href: '#projects' },
  { label: { en: 'Contact', de: 'Kontakt' }, href: '#contact' },
];

const copy = {
  heading: { en: 'Hi, i’m jay', de: 'Hi, ich bin Jay' },
  available: { en: 'Available now', de: 'Ab sofort verfügbar' },
  tagline: {
    en: "a software engineer building backend systems that scale and llm evals that don't lie",
    de: 'Software Engineer für Backend-Systeme, die skalieren, und LLM-Evals, die nicht lügen',
  },
  cv: { en: 'Download CV', de: 'Lebenslauf (EN)' },
  contact: { en: 'Contact Me', de: 'Kontakt' },
};

export default function HeroSection() {
  const t = useT();
  const { lang } = useLang();
  // the German heading is four letters longer, so it gets a smaller size to stay on one line
  const size = lang === 'de' ? 'text-[13vw] sm:text-[13.5vw] md:text-[14vw] lg:text-[14vw]' : 'text-[17vw] sm:text-[18vw] md:text-[19vw] lg:text-[20vw]';
  return (
    <section id="top" className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      <a
        href="#about"
        className="sr-only z-50 rounded-full bg-[#D7E2EA] px-4 py-2 text-sm font-medium uppercase tracking-widest text-[#0C0C0C] focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        {t({ en: 'Skip to content', de: 'Zum Inhalt springen' })}
      </a>
      <FadeIn css as="nav" delay={0} y={-20} className="relative z-20 px-4 pt-6 sm:px-6 md:px-10 md:pt-8">
        <ul className="flex items-center justify-between gap-2">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="whitespace-nowrap font-medium uppercase tracking-wide text-[#D7E2EA] text-[11px] sm:text-sm sm:tracking-wider md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                {t(l.label)}
              </a>
            </li>
          ))}
          <li>
            <LangToggle />
          </li>
        </ul>
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn css delay={0.15} y={40}>
          <h1 className={`hero-heading mt-6 w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight sm:mt-4 md:-mt-5 ${size}`}>
            {t(copy.heading)}
            <span className="sr-only">Abdul Jalil Memon, Software Engineer</span>
          </h1>
        </FadeIn>
      </div>

      <LivingPortrait />

      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn css delay={0.35} y={20}>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[10px] uppercase tracking-widest text-[#D7E2EA] sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            {t(copy.available)}
          </span>
          {/* full name on the first screen, so the site matches the CV and LinkedIn at a glance */}
          <p
            className="mb-2 max-w-[170px] font-bold uppercase leading-tight tracking-wider text-white sm:max-w-none"
            style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.7rem)' }}
          >
            Abdul Jalil Memon
          </p>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[280px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {t(copy.tagline)}
          </p>
        </FadeIn>
        <FadeIn css delay={0.5} y={20} className="flex flex-col items-stretch gap-3">
          <a
            href="/cv.pdf"
            download="Abdul-Jalil-Memon-CV.pdf"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA]/60 px-4 py-2 text-[10px] font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-5 sm:text-xs md:text-sm"
          >
            <Download className="h-3.5 w-3.5 max-[380px]:hidden sm:h-4 sm:w-4" aria-hidden="true" />
            {t(copy.cv)}
          </a>
          <ContactButton href="#contact" label={t(copy.contact)} />
        </FadeIn>
      </div>
    </section>
  );
}
