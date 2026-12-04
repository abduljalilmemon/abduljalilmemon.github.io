import { BadgeCheck, GraduationCap, Trophy, type LucideIcon } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { GRAD } from '../components/GradientDefs';

type Item = { title: string; detail: string };
const groups: { name: string; icon: LucideIcon; items: Item[] }[] = [
  {
    name: 'Awards',
    icon: Trophy,
    items: [
      { title: '1st place · Monad Blitz Berlin 2026', detail: 'Streaker' },
      { title: '2nd place · NASA Space Apps Challenge 2026', detail: 'FireChronos, nominated for global judging' },
    ],
  },
  {
    name: 'Education',
    icon: GraduationCap,
    items: [
      { title: 'M.Sc. Artificial Intelligence', detail: 'BTU Cottbus-Senftenberg · 2026 – 2028' },
      { title: 'B.Sc. Computer Science', detail: 'FAST-NUCES Islamabad · 2017 – 2021' },
    ],
  },
  {
    name: 'Certifications',
    icon: BadgeCheck,
    items: [
      { title: 'Building AI Browser Agents', detail: 'DeepLearning.AI' },
      { title: 'ChatGPT Prompt Engineering for Developers', detail: 'DeepLearning.AI' },
      { title: 'n8n Levels 1 & 2', detail: 'n8n.io' },
    ],
  },
];

export default function RecognitionSection() {
  return (
    <section id="recognition" className="px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-32">
      <FadeIn y={40}>
        <h2 className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16 md:mb-20" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Recognition
        </h2>
      </FadeIn>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-3">
        {groups.map((g, i) => (
          <FadeIn key={g.name} delay={i * 0.1} className="rounded-[40px] border-2 border-[#D7E2EA]/20 p-8">
            <g.icon className="h-10 w-10" color={GRAD} strokeWidth={1.6} aria-hidden="true" />
            <h3 className="mt-5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">{g.name}</h3>
            <ul className="mt-5 flex flex-col gap-5">
              {g.items.map(it => (
                <li key={it.title}>
                  <p className="font-medium uppercase leading-snug text-[#D7E2EA]">{it.title}</p>
                  <p className="mt-1 font-light text-[#D7E2EA]/60">{it.detail}</p>
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
