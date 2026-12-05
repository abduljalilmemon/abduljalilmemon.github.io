import { Megaphone, Users, Wallet, type LucideIcon } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { GRAD } from '../components/GradientDefs';

type Role = {
  role: string;
  org: string;
  period: string;
  icon: LucideIcon;
  summary?: string;
  highlights?: string[];
  stats?: { value: string; label: string }[];
};

const featured: Role = {
  role: 'Speaker (Co-Lead), Public Relations & Communication',
  org: 'Student Council (StuRa) · BTU Cottbus-Senftenberg',
  period: '2026 – present',
  icon: Megaphone,
  summary: 'I co-lead the department and co-wrote its formal PR & Communication Policy.',
  highlights: [
    'Organised the campus-wide Welcome Back Photo Contest: three categories and a two-stage jury rubric with an Instagram engagement bonus.',
    'Secured sponsors (Studierendenwerk Ost:Brandenburg, FSR AI) and coordinated with the International Relations Office and BTU Communications.',
    'Ran the @sturabtucs Instagram campaign end to end, then hosted the library exhibition and awards ceremony, including print production, budget and expense reporting.',
  ],
  stats: [
    { value: '9', label: 'finalists' },
    { value: '3', label: 'winners' },
    { value: '€300', label: 'in prizes' },
    { value: '2', label: 'sponsors' },
  ],
};

const others: Role[] = [
  {
    role: 'Finance Manager',
    org: 'Pakistan Student Association (PSA) · BTU',
    period: '2026 – present',
    icon: Wallet,
    summary: "I manage the association's budget and expense tracking.",
  },
  {
    role: 'Member',
    org: 'JALTA · student consulting network',
    period: '2026 – present',
    icon: Users,
  },
];

const card = 'rounded-[40px] border-2 border-[#D7E2EA]/20 p-8';

function Head({ r }: { r: Role }) {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <r.icon className="h-10 w-10 shrink-0" color={GRAD} strokeWidth={1.6} aria-hidden="true" />
        <span className="whitespace-nowrap rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-[10px] uppercase tracking-widest text-[#D7E2EA]/70 sm:text-xs">
          {r.period}
        </span>
      </div>
      <h3 className="mt-5 font-medium uppercase leading-snug text-[#D7E2EA] sm:text-lg">{r.role}</h3>
      <p className="mt-1 text-xs uppercase tracking-widest text-[#D7E2EA]/60">{r.org}</p>
      {r.summary ? <p className="mt-4 font-light text-[#D7E2EA]/80">{r.summary}</p> : null}
    </>
  );
}

export default function LeadershipSection() {
  return (
    <section id="leadership" className="px-5 pb-24 sm:px-8 sm:pb-28 md:px-10 md:pb-32">
      <FadeIn y={40}>
        <h2 className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16 md:mb-20" style={{ fontSize: 'clamp(2.6rem, 10.5vw, 160px)' }}>
          Leadership
        </h2>
      </FadeIn>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-3">
        <FadeIn className={`${card} lg:col-span-2`}>
          <Head r={featured} />
          <ul className="mt-6 flex flex-col gap-3">
            {featured.highlights!.map(h => (
              <li key={h} className="flex gap-3 font-light text-[#D7E2EA]/70">
                <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full grad-bg" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {featured.stats!.map(s => (
              <div key={s.label} className="rounded-3xl bg-[#D7E2EA]/[0.04] px-4 py-4 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="hero-heading text-3xl font-black sm:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-[10px] uppercase tracking-widest text-[#D7E2EA]/60 sm:text-xs">{s.label}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
        <div className="flex flex-col gap-5">
          {others.map((r, i) => (
            <FadeIn key={r.role} delay={0.1 + i * 0.1} className={`${card} flex-1`}>
              <Head r={r} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
