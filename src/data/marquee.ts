import type { L } from '../i18n';

// Row 1: screenshots of my own work, served from public/marquee/<file>.
// Drop an image in with exactly this file name and it appears. Until then (or if it fails to load)
// the tile falls back to a text tile showing `name` and `caption`.
export type ShotTile = { file: string; name: L; caption: L; alt: L };

const same = (s: string): L => ({ en: s, de: s });

export const marqueeShots: ShotTile[] = [
  { file: 'firechronos-map.webp', name: same('FireChronos'), caption: { en: '25 years of European fire data', de: '25 Jahre europäische Branddaten' }, alt: { en: 'FireChronos map of European fire activity', de: 'FireChronos-Karte der Brandaktivität in Europa' } },
  { file: 'firechronos-timeline.webp', name: same('FireChronos'), caption: { en: 'Monthly fire detections, 2020–2026', de: 'Branddetektionen pro Monat, 2020–2026' }, alt: { en: 'FireChronos chart of monthly grid cells with fire detections across Europe, 2020 to 2026', de: 'FireChronos-Diagramm der Rasterzellen mit Branddetektionen pro Monat in Europa, 2020 bis 2026' } },
  { file: 'voice-agent-graph.webp', name: same('Voice Agent'), caption: { en: 'LangGraph call flow', de: 'Gesprächsablauf in LangGraph' }, alt: { en: 'Voice agent architecture: browser, FastAPI, Deepgram, LangGraph agent, ChromaDB, SQLite and text-to-speech', de: 'Architektur des Sprachagenten: Browser, FastAPI, Deepgram, LangGraph-Agent, ChromaDB, SQLite und Sprachausgabe' } },
  { file: 'voice-agent-call.webp', name: same('Voice Agent'), caption: { en: 'Real-time calls over WebSockets', de: 'Anrufe in Echtzeit über WebSockets' }, alt: { en: 'Voice agent handling a live call', de: 'Sprachagent bei einem Live-Anruf' } },
  { file: 'swapcheck-report.webp', name: same('SwapCheck'), caption: { en: 'SHIP or HOLD per model swap', de: 'SHIP oder HOLD je Modellwechsel' }, alt: { en: 'SwapCheck evaluation report', de: 'SwapCheck-Evaluationsbericht' } },
  { file: 'swapcheck-cli.webp', name: same('SwapCheck'), caption: { en: 'Scenario replay CLI', de: 'CLI für Szenario-Replays' }, alt: { en: 'SwapCheck command line run', de: 'SwapCheck-Lauf auf der Kommandozeile' } },
  { file: 'streaker.webp', name: same('Streaker'), caption: { en: 'Monad Blitz Berlin · 1st place', de: 'Monad Blitz Berlin · 1. Platz' }, alt: { en: 'Streaker app screen', de: 'Bildschirm der Streaker-App' } },
  { file: 'health-platform-auth.webp', name: { en: 'Health Platform', de: 'Health-Plattform' }, caption: { en: 'Microservice auth flow', de: 'Auth-Flow mit Microservices' }, alt: { en: 'Microservice health platform sign-in', de: 'Anmeldung der Microservice-Health-Plattform' } },
  { file: 'n8n-sales-workflow.webp', name: { en: 'n8n Sales', de: 'n8n Vertrieb' }, caption: { en: 'Sales automation workflow', de: 'Workflow zur Vertriebsautomatisierung' }, alt: { en: 'n8n sales automation workflow', de: 'n8n-Workflow zur Vertriebsautomatisierung' } },
  { file: 'mario-asm.webp', name: same('Mario in ASM'), caption: { en: 'Super Mario in x86 assembly', de: 'Super Mario in x86-Assembler' }, alt: { en: 'Super Mario clone written in x86 assembly', de: 'Super-Mario-Klon in x86-Assembler' } },
];

// Row 2: proof points, rendered in code.
export type TextTile = { headline: L; caption: L };

export const marqueeStats: TextTile[] = [
  { headline: { en: '50× faster search', de: '50× schnellere Suche' }, caption: { en: 'ElasticSearch structured indexing', de: 'strukturierte Indizierung in ElasticSearch' } },
  { headline: { en: '10× Kafka throughput', de: '10× Kafka-Durchsatz' }, caption: { en: '5,000 → 50,000 IOCs per message', de: '5.000 → 50.000 IOCs pro Nachricht' } },
  { headline: { en: '1,000+ tasks a day', de: '1.000+ Aufgaben pro Tag' }, caption: { en: 'Flask + RabbitMQ on GCP', de: 'Flask + RabbitMQ auf GCP' } },
  { headline: { en: '20+ crawlers → Neo4j', de: '20+ Crawler → Neo4j' }, caption: { en: 'real-time Kafka streaming', de: 'Echtzeit-Streaming mit Kafka' } },
  { headline: { en: '35% better query accuracy', de: '35 % genauere Abfragen' }, caption: { en: 'ANTLR query interface', de: 'ANTLR-Abfrageschnittstelle' } },
  { headline: { en: '50% faster analysis', de: '50 % schnellere Analyse' }, caption: { en: 'MongoDB + Redis caching', de: 'MongoDB + Redis-Caching' } },
  { headline: { en: 'Team of 6', de: 'Team von 6' }, caption: { en: 'led delivery and PR reviews', de: 'Auslieferung und PR-Reviews geleitet' } },
  { headline: same('NASA Space Apps'), caption: { en: '2nd place · FireChronos', de: '2. Platz · FireChronos' } },
  { headline: same('Monad Blitz Berlin'), caption: { en: '1st place · Streaker', de: '1. Platz · Streaker' } },
  { headline: { en: 'LLM evals at Turing', de: 'LLM-Evals bei Turing' }, caption: { en: 'benchmarks, SFT, RLHF', de: 'Benchmarks, SFT, RLHF' } },
];
