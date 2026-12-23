import { ArrowLeft, ArrowRight, Download, ExternalLink, Github } from 'lucide-react';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { caseStudies, caseStudyBySlug, type Block } from '../data/caseStudies';
import { LangToggle, useHref, useT } from '../i18n';

const ui = {
  back: { en: 'Back to home', de: 'Zur Startseite' },
  projects: { en: 'All projects', de: 'Alle Projekte' },
  caseStudy: { en: 'Case study', de: 'Fallstudie' },
  next: { en: 'Next case study', de: 'Nächste Fallstudie' },
  talk: { en: 'Want to talk about this?', de: 'Möchten Sie darüber sprechen?' },
  contact: { en: 'Contact Me', de: 'Kontakt' },
  cv: { en: 'Download CV', de: 'Lebenslauf (EN)' },
  missing: { en: 'This case study doesn’t exist.', de: 'Diese Fallstudie gibt es nicht.' },
};

function BlockView({ b }: { b: Block }) {
  const t = useT();
  switch (b.kind) {
    case 'p':
      return <p className="text-base font-light leading-relaxed text-[#D7E2EA]/85 sm:text-lg">{t(b.text)}</p>;
    case 'list':
      return (
        <ul className="flex flex-col gap-4">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3 text-base font-light leading-relaxed text-[#D7E2EA]/85 sm:text-lg">
              <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B600A8]" aria-hidden="true" />
              <span>{t(it)}</span>
            </li>
          ))}
        </ul>
      );
    case 'table': {
      const head = t(b.head), rows = t(b.rows);
      return (
        <figure>
          <div className="overflow-x-auto rounded-3xl border border-[#D7E2EA]/15">
            <table className="w-full border-collapse text-left text-xs sm:text-base">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-[#D7E2EA]/55 sm:text-xs sm:tracking-widest">
                  {head.map((h, i) => (
                    <th key={i} scope="col" className={`px-2 py-3 font-medium sm:px-6 ${i > 0 ? 'text-right' : ''}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-[#D7E2EA]/10">
                    {r.map((c, j) =>
                      j === 0 ? (
                        <th key={j} scope="row" className="hyphens-auto px-2 py-3 font-light text-[#D7E2EA]/85 sm:px-6">
                          {c}
                        </th>
                      ) : (
                        <td key={j} className="whitespace-nowrap px-2 py-3 text-right tabular-nums text-[#D7E2EA] sm:px-6">
                          {c}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note ? <figcaption className="mt-3 text-sm font-light text-[#D7E2EA]/55">{t(b.note)}</figcaption> : null}
        </figure>
      );
    }
    case 'img':
      return (
        <figure className={b.maxWidth ? 'mx-auto w-full' : undefined} style={b.maxWidth ? { maxWidth: b.maxWidth } : undefined}>
          <img src={b.src} alt={t(b.alt)} loading="lazy" decoding="async" width={b.size?.[0] ?? 840} height={b.size?.[1] ?? 540} className="h-auto w-full rounded-3xl border border-[#D7E2EA]/15 bg-[#141418]" />
          {b.caption ? <figcaption className="mt-3 text-sm font-light text-[#D7E2EA]/55">{t(b.caption)}</figcaption> : null}
        </figure>
      );
    case 'video':
      // preload="none": the 1.3 MB file downloads only when someone presses play
      return (
        <figure>
          <video src={b.src} poster={b.poster} aria-label={t(b.label)} controls playsInline preload="none" width={1280} height={720} className="aspect-video h-auto w-full rounded-3xl border border-[#D7E2EA]/15 bg-[#141418]" />
          {b.caption ? <figcaption className="mt-3 text-sm font-light text-[#D7E2EA]/55">{t(b.caption)}</figcaption> : null}
        </figure>
      );
  }
}

export default function CaseStudyPage({ slug }: { slug: string }) {
  const t = useT();
  const href = useHref();
  const cs = caseStudyBySlug(slug);

  const nav = (
    <nav className="flex items-center justify-between gap-4 px-5 pt-6 sm:px-8 md:px-10 md:pt-8">
      <a href={href('/')} className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-opacity hover:opacity-70 sm:text-sm">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t(ui.back)}
      </a>
      <div className="flex items-center gap-4 sm:gap-6">
        <a href={href('/') + '#projects'} className="hidden text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-opacity hover:opacity-70 sm:inline sm:text-sm">
          {t(ui.projects)}
        </a>
        <LangToggle />
      </div>
    </nav>
  );

  if (!cs) {
    return (
      <main className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]">
        {nav}
        <p className="px-5 py-32 text-center text-lg sm:px-8">{t(ui.missing)}</p>
      </main>
    );
  }

  const i = caseStudies.indexOf(cs);
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <main className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]" style={{ overflowX: 'clip' }}>
      {nav}

      <header className="mx-auto max-w-5xl px-5 pb-12 pt-16 sm:px-8 sm:pt-20 md:pt-24">
        <FadeIn y={20}>
          <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
            {t(ui.caseStudy)} · {t(cs.eyebrow)}
          </p>
        </FadeIn>
        <FadeIn delay={0.1} y={30}>
          <h1 className="hero-heading mt-4 font-black uppercase leading-[0.95] tracking-tight" style={{ fontSize: 'clamp(2.6rem, 9vw, 120px)' }}>
            {cs.name}
          </h1>
        </FadeIn>
        <FadeIn delay={0.2} y={20}>
          <p className="mt-8 max-w-3xl text-lg font-light leading-relaxed text-[#D7E2EA]/90 sm:text-xl">{t(cs.lede)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {cs.links.map(l => (
              <LiveProjectButton key={l.href} label={t(l.label)} href={l.href} icon={/github\.com/.test(l.href) ? Github : ExternalLink} />
            ))}
          </div>
        </FadeIn>
      </header>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <FadeIn y={30}>
          <img
            src={cs.cover.src}
            alt={t(cs.cover.alt)}
            width={cs.cover.size?.[0] ?? 840}
            height={cs.cover.size?.[1] ?? 540}
            className="h-auto w-full rounded-[32px] border-2 border-[#D7E2EA]/20 bg-[#141418] sm:rounded-[40px]"
          />
        </FadeIn>

        <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-y border-[#D7E2EA]/15 py-8 sm:grid-cols-2">
          {cs.facts.map(f => (
            <div key={f.label.en}>
              <dt className="text-xs uppercase tracking-widest text-[#D7E2EA]/55">{t(f.label)}</dt>
              <dd className="mt-1 text-base text-[#D7E2EA] sm:text-lg">{t(f.value)}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {cs.stats.map(s => (
            <li key={s.label.en} className="rounded-3xl border border-[#D7E2EA]/15 p-5" style={{ background: 'linear-gradient(145deg, #1D1822 0%, #111014 100%)' }}>
              <p className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(1.6rem, 3.6vw, 2.6rem)' }}>
                {t(s.value)}
              </p>
              <p className="mt-2 hyphens-auto text-xs uppercase leading-snug tracking-wider text-[#D7E2EA]/65 [overflow-wrap:anywhere] sm:text-sm">{t(s.label)}</p>
            </li>
          ))}
        </ul>
      </div>

      <article className="mx-auto flex max-w-3xl flex-col gap-16 px-5 py-20 sm:px-8 sm:py-24">
        {cs.sections.map((s, k) => (
          <FadeIn as="section" key={s.heading.en} y={30} className="flex flex-col gap-6">
            <h2 className="flex items-baseline gap-4 font-black uppercase leading-none text-[#D7E2EA]" style={{ fontSize: 'clamp(1.5rem, 3.4vw, 2.4rem)' }}>
              <span className="text-sm font-medium tracking-widest text-[#B600A8] sm:text-base">{String(k + 1).padStart(2, '0')}</span>
              {t(s.heading)}
            </h2>
            {s.blocks.map((b, j) => (
              <BlockView key={j} b={b} />
            ))}
          </FadeIn>
        ))}
      </article>

      <footer className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <div className="grad-bg flex flex-col items-start gap-6 rounded-[32px] p-8 sm:rounded-[40px] sm:p-12 md:flex-row md:items-center md:justify-between">
          <p className="font-black uppercase leading-tight text-white" style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)' }}>
            {t(ui.talk)}
          </p>
          <div className="flex flex-wrap gap-3">
            <ContactButton href={href('/') + '#contact'} label={t(ui.contact)} />
            <a
              href="/cv.pdf"
              download="Abdul-Jalil-Memon-CV.pdf"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-white/80 px-6 py-3 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:bg-white/10 sm:text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {t(ui.cv)}
            </a>
          </div>
        </div>
        <a
          href={href(`/work/${next.slug}/`)}
          className="group mt-10 flex items-center justify-between gap-4 rounded-[32px] border-2 border-[#D7E2EA]/25 p-6 transition-colors hover:border-[#D7E2EA]/60 sm:rounded-[40px] sm:p-8"
        >
          <span>
            <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/55">{t(ui.next)}</span>
            <span className="mt-1 block font-black uppercase leading-none text-[#D7E2EA]" style={{ fontSize: 'clamp(1.3rem, 3vw, 2.2rem)' }}>
              {next.name}
            </span>
          </span>
          <ArrowRight className="h-7 w-7 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
        <p className="mt-10 text-center text-xs uppercase tracking-widest text-[#D7E2EA]/60">
          <a href={href('/privacy/')} className="underline-offset-4 transition-colors hover:text-[#D7E2EA] hover:underline">
            {t({ en: 'Privacy', de: 'Datenschutz' })}
          </a>
        </p>
      </footer>
    </main>
  );
}
