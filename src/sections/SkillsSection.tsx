import FadeIn from '../components/FadeIn';
import { useT, type L } from '../i18n';

const skills: { name: L; text: L; tech: string[] }[] = [
  {
    name: { en: 'Backend Systems', de: 'Backend-Systeme' },
    text: {
      en: 'Python services with FastAPI, Django and Flask, built for real traffic: clean REST and GraphQL APIs, solid data models and search that stays fast. One rebuild made search 50× faster.',
      de: 'Python-Services mit FastAPI, Django und Flask, gebaut für echten Traffic: saubere REST- und GraphQL-APIs, solide Datenmodelle und eine Suche, die schnell bleibt. Ein Umbau machte die Suche 50× schneller.',
    },
    tech: ['Python', 'FastAPI', 'Django', 'Flask', 'PostgreSQL', 'ElasticSearch'],
  },
  {
    name: { en: 'Distributed Pipelines', de: 'Verteilte Pipelines' },
    text: {
      en: 'Event-driven systems on RabbitMQ and Kafka feeding ElasticSearch, MongoDB, Redis and Neo4j. Thousands of jobs a day and live streams from 20+ crawlers.',
      de: 'Ereignisgesteuerte Systeme auf RabbitMQ und Kafka, die ElasticSearch, MongoDB, Redis und Neo4j speisen. Tausende Jobs pro Tag und Live-Streams von über 20 Crawlern.',
    },
    tech: ['RabbitMQ', 'Kafka', 'MongoDB', 'Redis', 'Neo4j'],
  },
  {
    name: { en: 'LLM Evaluation', de: 'LLM-Evaluation' },
    text: {
      en: 'Benchmarks, adversarial prompts and LLM-as-judge scoring that show where a model really fails, plus SFT and RLHF data work from my time at Turing.',
      de: 'Benchmarks, adversariale Prompts und Bewertung per LLM-as-Judge, die zeigen, wo ein Modell wirklich scheitert, dazu SFT- und RLHF-Datenarbeit aus meiner Zeit bei Turing.',
    },
    tech: ['LLM-as-judge', 'RLHF', 'SFT', 'Benchmarks', 'Prompt engineering'],
  },
  {
    name: { en: 'AI Agents & RAG', de: 'KI-Agenten & RAG' },
    text: {
      en: 'Agents built with LangGraph and LangChain, retrieval with ChromaDB, and real-time voice over WebSockets, tested before the model behind them changes.',
      de: 'Agenten mit LangGraph und LangChain, Retrieval mit ChromaDB und Sprache in Echtzeit über WebSockets, getestet, bevor sich das Modell dahinter ändert.',
    },
    tech: ['LangGraph', 'LangChain', 'RAG', 'ChromaDB', 'WebSockets'],
  },
  {
    name: { en: 'Cloud & Delivery', de: 'Cloud & Delivery' },
    text: {
      en: 'Docker, Kubernetes and GCP, n8n automation, and AI coding agents like Claude Code. I also led a team of six through reviews and releases.',
      de: 'Docker, Kubernetes und GCP, Automatisierung mit n8n und KI-Coding-Agenten wie Claude Code. Außerdem habe ich ein Team von sechs Leuten durch Reviews und Releases geführt.',
    },
    tech: ['Docker', 'Kubernetes', 'GCP', 'n8n', 'Claude Code'],
  },
];

export const lightHeading = 'text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] mb-16 sm:mb-20 md:mb-28';

export default function SkillsSection() {
  const t = useT();
  return (
    <section id="skills" className="px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <FadeIn y={40}>
        <h2 className={lightHeading} style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          {t({ en: 'What I do', de: 'Was ich mache' })}
        </h2>
      </FadeIn>
      <ol className="mx-auto max-w-5xl">
        {skills.map((s, i) => (
          <FadeIn
            as="li"
            key={s.name.en}
            delay={i * 0.1}
            className="flex items-start gap-5 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
            style={{ borderTop: i === 0 ? undefined : '1px solid rgba(12,12,12,0.15)' }}
          >
            <span className="shrink-0 font-black leading-none text-[#0C0C0C]" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-3 pt-1 text-[#0C0C0C] sm:pt-3">
              <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {t(s.name)}
              </h3>
              <p className="max-w-2xl font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>
                {t(s.text)}
              </p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {s.tech.map(t => (
                  <li key={t} className="rounded-full border border-[#0C0C0C]/20 px-3 py-1 text-xs uppercase tracking-wider opacity-75">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </ol>
    </section>
  );
}
