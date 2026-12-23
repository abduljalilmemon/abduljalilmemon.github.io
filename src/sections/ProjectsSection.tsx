import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { BookOpen, ExternalLink, Github } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { actionDe, caseStudySlug, projects, projectsDe, statusDe, type Panel as PanelData, type Project } from '../data/projects';
import { useHref, useLang, useT } from '../i18n';

const panelShape = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden';
const fallbackStyle: CSSProperties = {
  background: 'linear-gradient(160deg, #17141C, #0F0F12)',
  border: '1px solid rgba(215,226,234,0.1)',
  padding: 24,
  color: '#D7E2EA',
};

function Chips({ items, center }: { items: string[]; center?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${center ? 'justify-center' : ''}`}>
      {items.map(t => (
        <li key={t} className="rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-[10px] uppercase tracking-wider text-[#D7E2EA]/80 sm:text-xs">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Fallback({ panel, tech }: { panel: PanelData; tech: string[] }) {
  const f = panel.fallback;
  if (f.kind === 'terminal') {
    return (
      <div className={`${panelShape} flex h-full flex-col`} style={fallbackStyle}>
        <div className="mb-4 flex gap-2 pl-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        </div>
        <pre className="overflow-hidden whitespace-pre-wrap px-2 text-[11px] leading-relaxed sm:text-xs md:text-sm" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' }}>
          {f.lines.map((l, i) => (
            <div key={i} className={l.startsWith('$') ? 'text-[#D7E2EA]' : 'text-[#D7E2EA]/70'}>
              {l}
              {i === f.lines.length - 1 ? <span className="term-cursor ml-1 inline-block h-[1em] w-[0.55em] translate-y-[0.15em] bg-[#D7E2EA]" /> : null}
            </div>
          ))}
        </pre>
      </div>
    );
  }
  if (f.kind === 'stat') {
    return (
      <div className={`${panelShape} flex h-full flex-col items-center justify-center gap-2 text-center`} style={fallbackStyle}>
        <span className="hero-heading font-black uppercase leading-none" style={{ fontSize: 'clamp(1.4rem, 3.4vw, 3.4rem)' }}>
          {f.value}
        </span>
        <span className="max-w-[18rem] text-[10px] font-light uppercase tracking-wider text-[#D7E2EA]/60 sm:text-xs">{f.caption}</span>
      </div>
    );
  }
  return (
    <div className={`${panelShape} flex h-full items-center justify-center`} style={fallbackStyle}>
      <Chips items={tech} center />
    </div>
  );
}

function Panel({ panel, tech, height }: { panel: PanelData; tech: string[]; height: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={panelShape} style={{ height }}>
      {failed ? (
        <Fallback panel={panel} tech={tech} />
      ) : (
        <img
          src={`/projects/${panel.image}`}
          alt={panel.alt}
          loading="lazy"
          className="h-full w-full object-cover"
          style={panel.position ? { objectPosition: panel.position } : undefined}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

const TOP_H = 'clamp(130px, 16vw, 230px)';
const BOTTOM_H = 'clamp(160px, 22vw, 340px)';
const PANELS_H = `calc(${TOP_H} + ${BOTTOM_H} + 1rem)`;

// One 16:9 panel no taller than the three-panel grid. The file loads only on play, and the poster
// only once the card is near the screen, so neither slows the top of the page.
function VideoPanel({ video, label }: { video: NonNullable<Project['video']>; label: string }) {
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        io.disconnect();
      }
    }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className="mx-auto aspect-video w-full overflow-hidden rounded-[24px] border border-[#D7E2EA]/10 bg-[#0B0F1A] sm:rounded-[32px]"
      style={{ maxWidth: `calc(${PANELS_H} * 16 / 9)` }}
    >
      <video src={video.src} poster={near ? video.poster : undefined} aria-label={label} controls playsInline preload="none" className="h-full w-full object-cover" />
    </div>
  );
}

function Card({ p, index, total, progress }: { p: Project; index: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const { lang } = useLang();
  const href = useHref();
  const study = caseStudySlug[p.name];
  const de = lang === 'de' ? projectsDe[p.name] : undefined;
  // swap in the German alt text and stat caption, keep everything else
  const panel = (k: 'col1a' | 'col1b' | 'col2'): PanelData => {
    const base = p.panels[k], d = de?.panels[k];
    if (!d) return base;
    const f = base.fallback;
    return { ...base, alt: d.alt, fallback: f.kind === 'stat' ? { ...f, value: d.value ?? f.value, caption: d.caption ?? f.caption } : f };
  };
  return (
    <div className="sticky top-24 flex h-[85vh] items-start justify-center md:top-32">
      <motion.article
        className="relative w-full origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        style={{ scale, top: `${index * 28}px` }}
      >
        <div className="flex flex-col gap-5 px-2 pb-5 pt-2 md:flex-row md:items-start md:justify-between md:px-4">
          <div className="flex gap-4 sm:gap-6">
            <span className="hero-heading shrink-0 font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
              {p.number}
            </span>
            <div className="flex flex-col gap-2 pt-1">
              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                {de ? de.category : p.category} · {de ? statusDe[p.status] : p.status}
              </p>
              <h3 className="font-black uppercase leading-none text-[#D7E2EA]" style={{ fontSize: 'clamp(1.4rem, 3vw, 2.6rem)' }}>
                {p.name}
              </h3>
              <p className="max-w-xl text-sm font-light leading-relaxed text-[#D7E2EA]/70 sm:text-base">{de ? de.summary : p.summary}</p>
              <div className="mt-1">
                <Chips items={p.tech} />
              </div>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3 md:pt-2">
            {study ? (
              <LiveProjectButton label={de ? 'Fallstudie' : 'Case study'} href={href(`/work/${study}/`)} icon={BookOpen} newTab={false} />
            ) : null}
            {p.actions.map(a => (
              <LiveProjectButton
                key={a.label}
                label={de ? actionDe[a.label] ?? a.label : a.label}
                href={a.href}
                disabled={a.disabled}
                icon={a.icon === 'github' ? Github : a.icon === 'external' ? ExternalLink : undefined}
              />
            ))}
          </div>
        </div>

        {p.video ? (
          <VideoPanel video={p.video} label={de?.videoLabel ?? p.video.label} />
        ) : (
          /* below 640px only the tall panel shows, so cards stay within a phone screen */
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[2fr_3fr] sm:gap-4">
            <div className="hidden flex-col gap-3 sm:flex sm:gap-4">
              <Panel panel={panel('col1a')} tech={p.tech} height={TOP_H} />
              <Panel panel={panel('col1b')} tech={p.tech} height={BOTTOM_H} />
            </div>
            <Panel panel={panel('col2')} tech={p.tech} height={PANELS_H} />
          </div>
        )}
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] });
  const t = useT();

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-16 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn y={40}>
        <h2 className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16 md:mb-20" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          {t({ en: 'Projects', de: 'Projekte' })}
        </h2>
      </FadeIn>

      <div ref={container} className="mx-auto max-w-7xl">
        {projects.map((p, i) => (
          <Card key={p.name} p={p} index={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>

      <FadeIn className="mt-10 flex flex-col items-center gap-6 text-center">
        <LiveProjectButton label={t({ en: 'More on GitHub', de: 'Mehr auf GitHub' })} href="https://github.com/abduljalilmemon" icon={Github} />
        <p className="max-w-3xl text-xs uppercase tracking-widest text-[#D7E2EA]/60">
          {t({
            en: 'Microservice health platform · Streaker (Monad Blitz 1st) · n8n sales automation · Super Mario in x86 assembly',
            de: 'Microservice-Health-Plattform · Streaker (Monad Blitz, 1. Platz) · n8n-Vertriebsautomatisierung · Super Mario in x86-Assembler',
          })}
        </p>
      </FadeIn>
    </section>
  );
}
