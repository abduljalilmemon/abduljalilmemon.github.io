import { BadgeCheck, GraduationCap, Trophy, type LucideIcon } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { GRAD } from '../components/GradientDefs';
import { useT, type L } from '../i18n';

type Item = { title: L; detail: L };
const same = (v: string): L => ({ en: v, de: v });
const groups: { name: L; icon: LucideIcon; items: Item[] }[] = [
  {
    name: { en: 'Awards', de: 'Auszeichnungen' },
    icon: Trophy,
    items: [
      { title: { en: '1st place · Monad Blitz Berlin 2026', de: '1. Platz · Monad Blitz Berlin 2026' }, detail: same('Streaker') },
      { title: { en: '2nd place · NASA Space Apps Challenge 2026', de: '2. Platz · NASA Space Apps Challenge 2026' }, detail: { en: 'FireChronos, nominated for global judging', de: 'FireChronos, für das globale Judging nominiert' } },
    ],
  },
  {
    name: { en: 'Education', de: 'Ausbildung' },
    icon: GraduationCap,
    items: [
      { title: { en: 'M.Sc. Artificial Intelligence', de: 'M.Sc. Künstliche Intelligenz' }, detail: same('BTU Cottbus-Senftenberg · 2026 – 2028') },
      { title: { en: 'B.Sc. Computer Science', de: 'B.Sc. Informatik' }, detail: same('FAST-NUCES Islamabad · 2017 – 2021') },
    ],
  },
  {
    name: { en: 'Certifications', de: 'Zertifikate' },
    icon: BadgeCheck,
    items: [
      { title: same('Building AI Browser Agents'), detail: same('DeepLearning.AI') },
      { title: same('ChatGPT Prompt Engineering for Developers'), detail: same('DeepLearning.AI') },
      { title: { en: 'n8n Levels 1 & 2', de: 'n8n Level 1 & 2' }, detail: same('n8n.io') },
    ],
  },
];

export default function RecognitionSection() {
  const t = useT();
  return (
    <section id="recognition" className="px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-32">
      <FadeIn y={40}>
        <h2 className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16 md:mb-20" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          {t({ en: 'Recognition', de: 'Meilensteine' })}
        </h2>
      </FadeIn>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-3">
        {groups.map((g, i) => (
          <FadeIn key={g.name.en} delay={i * 0.1} className="rounded-[40px] border-2 border-[#D7E2EA]/20 p-8">
            <g.icon className="h-10 w-10" color={GRAD} strokeWidth={1.6} aria-hidden="true" />
            <h3 className="mt-5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">{t(g.name)}</h3>
            <ul className="mt-5 flex flex-col gap-5">
              {g.items.map(it => (
                <li key={it.title.en}>
                  <p className="font-medium uppercase leading-snug text-[#D7E2EA]">{t(it.title)}</p>
                  <p className="mt-1 font-light text-[#D7E2EA]/60">{t(it.detail)}</p>
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
