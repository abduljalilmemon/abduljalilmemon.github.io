import { FileText } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { lightHeading } from './SkillsSection';
import { useLang, useT, type L } from '../i18n';

type Role = { dates: string; title: string; company: string; bullets: string[] };

const rolesEn: Role[] = [
  {
    dates: 'Nov 2024 – Apr 2026',
    title: 'Python Developer',
    company: 'Turing · Remote',
    bullets: [
      'Built LLM benchmarking pipelines and wrote adversarial prompts and edge cases that exposed failures in frontier models.',
      'Ranked and scored model responses and worked on SFT and RLHF data quality and reward modelling.',
    ],
  },
  {
    dates: 'Aug 2024 – Dec 2024',
    title: 'Senior Software Engineer',
    company: 'TechnoGenics · Remote',
    bullets: [
      'Led a team of six developers through PR reviews and delivery.',
      'Designed a structured ANTLR query interface that made search more capable and queries more accurate.',
      'Raised Kafka batch handling from 5,000 to 50,000 IOCs per message (10×).',
      'Led Angular and TypeScript UI work on cybersecurity search and subscriptions.',
    ],
  },
  {
    dates: 'Sep 2021 – Jul 2024',
    title: 'Software Engineer',
    company: 'TechnoGenics · Lahore',
    bullets: [
      'Built a FastAPI, ElasticSearch and RabbitMQ subscription service and made search 50× faster through structured indexing.',
      'Built a Flask and RabbitMQ job service on GCP handling 1,000+ tasks a day.',
      'Built reporting on MongoDB with Redis caching that cut analysis time by 50%.',
      'Streamed data from 20+ web crawlers through Kafka into Neo4j in real time.',
    ],
  },
];

const rolesDe: Role[] = [
  {
    dates: 'Nov. 2024 – Apr. 2026',
    title: 'Python Developer',
    company: 'Turing · Remote',
    bullets: [
      'Baute LLM-Benchmarking-Pipelines und schrieb adversariale Prompts und Grenzfälle, die Schwächen in Frontier-Modellen aufdeckten.',
      'Bewertete und rankte Modellantworten und arbeitete an SFT- und RLHF-Datenqualität sowie Reward Modelling.',
    ],
  },
  {
    dates: 'Aug. 2024 – Dez. 2024',
    title: 'Senior Software Engineer',
    company: 'TechnoGenics · Remote',
    bullets: [
      'Führte ein Team von sechs Entwicklern durch PR-Reviews und Auslieferung.',
      'Entwarf eine strukturierte ANTLR-Abfrageschnittstelle, die die Suche leistungsfähiger und Abfragen genauer machte.',
      'Steigerte das Kafka-Batch-Handling von 5.000 auf 50.000 IOCs pro Nachricht (10×).',
      'Leitete die UI-Arbeit mit Angular und TypeScript an Cybersecurity-Suche und Abonnements.',
    ],
  },
  {
    dates: 'Sep. 2021 – Jul. 2024',
    title: 'Software Engineer',
    company: 'TechnoGenics · Lahore',
    bullets: [
      'Baute einen Abo-Service mit FastAPI, ElasticSearch und RabbitMQ und machte die Suche durch strukturierte Indizierung 50× schneller.',
      'Baute einen Job-Service mit Flask und RabbitMQ auf GCP, der über 1.000 Aufgaben pro Tag verarbeitet.',
      'Baute ein Reporting auf MongoDB mit Redis-Caching, das die Analysezeit um 50 % senkte.',
      'Streamte Daten von über 20 Webcrawlern in Echtzeit über Kafka nach Neo4j.',
    ],
  },
];

const rolesByLang: L<Role[]> = { en: rolesEn, de: rolesDe };
// the terminal is English-only
export const roles = rolesEn;

export default function ExperienceSection() {
  const t = useT();
  const { lang } = useLang();
  return (
    <section id="experience" className="px-5 pt-0 pb-24 sm:px-8 sm:pb-28 md:px-10 md:pb-36">
      <FadeIn y={40}>
        <h2 className={lightHeading} style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          {t({ en: 'Experience', de: 'Erfahrung' })}
        </h2>
      </FadeIn>

      <ol className="relative mx-auto max-w-5xl text-[#0C0C0C]">
        <span aria-hidden="true" className="absolute bottom-2 left-[6px] top-2 w-[2px] bg-[#0C0C0C]/15" />
        {rolesByLang[lang].map((r, i) => (
          <FadeIn as="li" key={r.dates} delay={i * 0.12} className="relative pb-14 pl-10 last:pb-0 sm:pl-14 md:pb-20">
            <span aria-hidden="true" className="grad-bg absolute left-0 top-1 h-[14px] w-[14px] rounded-full" />
            <p className="text-xs uppercase tracking-widest opacity-50 sm:text-sm">{r.dates}</p>
            <h3 className="mt-3 font-black uppercase leading-none" style={{ fontSize: 'clamp(1.4rem, 3.2vw, 2.6rem)' }}>
              {r.title}
            </h3>
            <p className="mt-2 font-medium uppercase opacity-70" style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}>
              {r.company}
            </p>
            <ul className="mt-5 flex max-w-3xl flex-col gap-2">
              {r.bullets.map(b => (
                <li key={b} className="flex gap-3 font-light leading-relaxed" style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1.15rem)' }}>
                  <span aria-hidden="true" className="grad-bg mt-[0.75em] h-[2px] w-3 shrink-0 rounded-full" />
                  <span className="opacity-65">{b}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </ol>

      <div className="mt-16 flex justify-center md:mt-20">
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#0C0C0C] px-8 py-3 text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-80 focus-visible:outline-[#0C0C0C]"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          {t({ en: 'Full CV (PDF)', de: 'Vollständiger Lebenslauf (PDF, Englisch)' })}
        </a>
      </div>
    </section>
  );
}
