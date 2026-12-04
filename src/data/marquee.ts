// Row 1: screenshots of my own work, served from public/marquee/<file>.
// Drop an image in with exactly this file name and it appears. Until then (or if it fails to load)
// the tile falls back to a text tile showing `name` and `caption`.
export type ShotTile = { file: string; name: string; caption: string; alt: string };

export const marqueeShots: ShotTile[] = [
  { file: 'firechronos-map.webp', name: 'FireChronos', caption: '25 years of European fire data', alt: 'FireChronos map of European fire activity' },
  { file: 'firechronos-timeline.webp', name: 'FireChronos', caption: 'MODIS → VIIRS sensor correction', alt: 'FireChronos fire activity timeline' },
  { file: 'voice-agent-graph.webp', name: 'Voice Agent', caption: 'LangGraph call flow', alt: 'Voice agent LangGraph graph' },
  { file: 'voice-agent-call.webp', name: 'Voice Agent', caption: 'Real-time calls over WebSockets', alt: 'Voice agent handling a live call' },
  { file: 'swapcheck-report.webp', name: 'SwapCheck', caption: 'SHIP or HOLD per model swap', alt: 'SwapCheck evaluation report' },
  { file: 'swapcheck-cli.webp', name: 'SwapCheck', caption: 'Scenario replay CLI', alt: 'SwapCheck command line run' },
  { file: 'streaker.webp', name: 'Streaker', caption: 'Monad Blitz Berlin · 1st place', alt: 'Streaker app screen' },
  { file: 'health-platform-auth.webp', name: 'Health Platform', caption: 'Microservice auth flow', alt: 'Microservice health platform sign-in' },
  { file: 'n8n-sales-workflow.webp', name: 'n8n Sales', caption: 'Sales automation workflow', alt: 'n8n sales automation workflow' },
  { file: 'mario-asm.webp', name: 'Mario in ASM', caption: 'Super Mario in x86 assembly', alt: 'Super Mario clone written in x86 assembly' },
];

// Row 2: proof points, rendered in code.
export type TextTile = { headline: string; caption: string };

export const marqueeStats: TextTile[] = [
  { headline: '50× faster search', caption: 'ElasticSearch structured indexing' },
  { headline: '10× Kafka throughput', caption: '5,000 → 50,000 IOCs per message' },
  { headline: '1,000+ tasks a day', caption: 'Flask + RabbitMQ on GCP' },
  { headline: '20+ crawlers → Neo4j', caption: 'real-time Kafka streaming' },
  { headline: '35% better query accuracy', caption: 'ANTLR query interface' },
  { headline: '50% faster analysis', caption: 'MongoDB + Redis caching' },
  { headline: 'Team of 6', caption: 'led delivery and PR reviews' },
  { headline: 'NASA Space Apps', caption: '2nd place · FireChronos' },
  { headline: 'Monad Blitz Berlin', caption: '1st place · Streaker' },
  { headline: 'LLM evals at Turing', caption: 'benchmarks, SFT, RLHF' },
];
