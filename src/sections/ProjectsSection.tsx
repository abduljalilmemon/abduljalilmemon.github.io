import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { useRef, useState, type CSSProperties } from 'react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { projects, type Panel as PanelData, type Project } from '../data/projects';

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

function Card({ p, index, total, progress }: { p: Project; index: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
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
                {p.category} · {p.status}
              </p>
              <h3 className="font-black uppercase leading-none text-[#D7E2EA]" style={{ fontSize: 'clamp(1.4rem, 3vw, 2.6rem)' }}>
                {p.name}
              </h3>
              <p className="max-w-xl text-sm font-light leading-relaxed text-[#D7E2EA]/70 sm:text-base">{p.summary}</p>
              <div className="mt-1">
                <Chips items={p.tech} />
              </div>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3 md:pt-2">
            {p.actions.map(a => (
              <LiveProjectButton
                key={a.label}
                label={a.label}
                href={a.href}
                disabled={a.disabled}
                icon={a.icon === 'github' ? Github : a.icon === 'external' ? ExternalLink : undefined}
              />
            ))}
          </div>
        </div>

        {/* below 640px only the tall panel shows, so cards stay within a phone screen */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[2fr_3fr] sm:gap-4">
          <div className="hidden flex-col gap-3 sm:flex sm:gap-4">
            <Panel panel={p.panels.col1a} tech={p.tech} height={TOP_H} />
            <Panel panel={p.panels.col1b} tech={p.tech} height={BOTTOM_H} />
          </div>
          <Panel panel={p.panels.col2} tech={p.tech} height={`calc(${TOP_H} + ${BOTTOM_H} + 1rem)`} />
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end end'] });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-16 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn y={40}>
        <h2 className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16 md:mb-20" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Projects
        </h2>
      </FadeIn>

      <div ref={container} className="mx-auto max-w-7xl">
        {projects.map((p, i) => (
          <Card key={p.name} p={p} index={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>

      <FadeIn className="mt-10 flex flex-col items-center gap-6 text-center">
        <LiveProjectButton label="More on GitHub" href="https://github.com/abduljalilmemon" icon={Github} />
        <p className="max-w-3xl text-xs uppercase tracking-widest text-[#D7E2EA]/60">
          Microservice health platform · Streaker (Monad Blitz 1st) · n8n sales automation · Super Mario in x86 assembly
        </p>
      </FadeIn>
    </section>
  );
}
