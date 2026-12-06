import { useEffect, useRef, useState } from 'react';
import { marqueeShots, marqueeStats, type ShotTile } from '../data/marquee';
import { useT } from '../i18n';

const tileSize = 'h-[195px] w-[300px] sm:h-[270px] sm:w-[420px] shrink-0 rounded-2xl overflow-hidden';

function TextTile({ headline, caption }: { headline: string; caption: string }) {
  return (
    <div
      className={`${tileSize} flex flex-col justify-between`}
      style={{
        background: 'linear-gradient(135deg, #15151A 0%, #1E1A24 100%)',
        border: '1px solid rgba(215,226,234,0.12)',
        padding: 28,
      }}
    >
      <p className="hero-heading font-black uppercase leading-none" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
        {headline}
      </p>
      <p className="text-sm font-light uppercase tracking-wide text-[#D7E2EA]/60">{caption}</p>
    </div>
  );
}

function ShotTileView({ tile }: { tile: ShotTile }) {
  const [failed, setFailed] = useState(false);
  const t = useT();
  if (failed) return <TextTile headline={t(tile.name)} caption={t(tile.caption)} />;
  return (
    <div className={`${tileSize} bg-[#15151A]`}>
      <img
        src={`/marquee/${tile.file}`}
        alt={t(tile.alt)}
        loading="lazy"
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1 = useRef<HTMLDivElement>(null);
  const row2 = useRef<HTMLDivElement>(null);
  const t = useT();

  useEffect(() => {
    // Rows hold three copies; -33.333% starts each row on its middle copy so neither edge ever shows a gap.
    const apply = (offset: number) => {
      if (row1.current) row1.current.style.transform = `translateX(calc(-33.333% + ${offset - 200}px))`;
      if (row2.current) row2.current.style.transform = `translateX(calc(-33.333% + ${-(offset - 200)}px))`;
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply(0);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      apply((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const shots = [...marqueeShots, ...marqueeShots, ...marqueeShots];
  const stats = [...marqueeStats, ...marqueeStats, ...marqueeStats];

  return (
    <section ref={sectionRef} aria-label={t({ en: 'Selected work and results', de: 'Ausgewählte Arbeiten und Ergebnisse' })} className="bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <div ref={row1} className="flex w-max gap-3" style={{ willChange: 'transform', transform: 'translateX(-33.333%)' }}>
          {shots.map((t, i) => (
            <ShotTileView key={i} tile={t} />
          ))}
        </div>
        <div ref={row2} className="flex w-max gap-3" style={{ willChange: 'transform', transform: 'translateX(-33.333%)' }}>
          {stats.map((s, i) => (
            <TextTile key={i} headline={t(s.headline)} caption={t(s.caption)} />
          ))}
        </div>
      </div>
    </section>
  );
}
