// Project cards. Panel images load from public/projects/<image>; if one is missing the panel
// renders its `fallback` in code instead, so cards never look broken.

export type Fallback =
  | { kind: 'terminal'; lines: string[] }
  | { kind: 'stat'; value: string; caption: string }
  | { kind: 'stack' }; // renders the project's tech chips as a tag cloud

// position: CSS object-position, for when the panel crops the image (mostly on phones)
export type Panel = { image: string; alt: string; fallback: Fallback; position?: string };

// To turn "In progress" into a real link later, give the action an href and remove `disabled`.
export type Action = { label: string; href?: string; icon?: 'github' | 'external'; disabled?: boolean };

export type Project = {
  number: string;
  name: string;
  category: string;
  status: 'Running' | 'Shipped' | 'Building';
  summary: string;
  tech: string[];
  actions: Action[];
  panels: { col1a: Panel; col1b: Panel; col2: Panel };
  // a 16:9 video shown in place of the three panels (which stay as the fallback if it's removed)
  video?: { src: string; poster: string; label: string };
};

export const projects: Project[] = [
  {
    number: '01',
    name: 'Real-Time AI Voice Agent',
    category: 'AI Agents',
    status: 'Running',
    summary: 'A voice agent that answers calls in real time, looks up answers with RAG and books appointments on its own.',
    tech: ['LangGraph', 'Deepgram STT', 'Edge TTS', 'FastAPI', 'WebSockets', 'ChromaDB'],
    actions: [{ label: 'Source', href: 'https://github.com/abduljalilmemon/voice-agent', icon: 'github' }],
    panels: {
      col1a: { image: 'voice-agent-1.webp', alt: 'AI Voice Agent title card', fallback: { kind: 'stat', value: 'Real-time', caption: 'speech in, speech out over WebSockets' } },
      col1b: { image: 'voice-agent-2.webp', alt: 'Live transcript of a caller booking a cleaning', fallback: { kind: 'stack' } },
      col2: {
        image: 'voice-agent-3.webp',
        alt: 'Voice agent confirming a booking, with the live event log',
        position: 'right center',
        fallback: {
          kind: 'terminal',
          lines: [
            "$ caller: I'd like to book for Friday",
            '→ stt  deepgram  142ms',
            '→ graph  intent=booking',
            '→ rag  chromadb  top_k=4',
            '→ tool  create_booking()',
            '✓ booked · Fri 10:30',
          ],
        },
      },
    },
  },
  {
    number: '02',
    name: 'FireChronos',
    category: 'NASA Space Apps · 2nd place',
    status: 'Shipped',
    summary:
      'A geospatial platform for exploring 25 years of European fire activity from NASA MODIS and VIIRS data, with a method to correct for the sensor change.',
    tech: ['NASA MODIS', 'VIIRS', 'Geospatial', 'Remote sensing', 'Data science'],
    actions: [{ label: 'Live Demo', href: 'https://nasa-hackaton-2026.vercel.app', icon: 'external' }],
    panels: {
      col1a: { image: 'firechronos-1.webp', alt: 'FireChronos intro: our solar system, our planet’s fire story', fallback: { kind: 'stat', value: '25 years', caption: 'of European fire history' } },
      col1b: { image: 'firechronos-2.webp', alt: 'Heatmap of fire detections per month, 2020 to 2026', fallback: { kind: 'stat', value: '2nd', caption: 'NASA Space Apps · global judging nominee' } },
      col2: { image: 'firechronos-3.webp', alt: 'Map of satellite fire detections across Europe', fallback: { kind: 'stack' } },
    },
  },
  {
    number: '03',
    name: 'SwapCheck',
    category: 'Agent Evaluation',
    status: 'Shipped',
    summary:
      'Tells you, with statistics, whether a tool-using AI agent can safely move to a cheaper model: SHIP, HOLD or INCONCLUSIVE, decided by a paired bootstrap over realistic scenarios.',
    tech: ['Python', 'LiteLLM', 'Typer', 'SQLite', 'pytest', 'GitHub Actions', 'LLM-as-judge'],
    actions: [{ label: 'Source', href: 'https://github.com/abduljalilmemon/SwapCheck', icon: 'github' }],
    panels: {
      col1a: { image: 'swapcheck-1.webp', alt: 'SwapCheck demo run: verdict SHIP when both sides use the same model', fallback: { kind: 'stat', value: 'SHIP / HOLD', caption: 'or INCONCLUSIVE, with the sample size still needed' } },
      col1b: { image: 'swapcheck-2.webp', alt: 'SwapCheck report: refund edge cases fail for the cheaper model, verdict HOLD', fallback: { kind: 'stack' } },
      col2: {
        image: 'swapcheck-3.webp',
        alt: 'SwapCheck demo run in the terminal: an unsafe model gets HOLD with 129 critical policy violations',
        position: 'left center',
        fallback: {
          kind: 'terminal',
          lines: [
            '$ swapcheck run --baseline big --candidate cheap',
            'replaying scenarios × 3 repeats…',
            'checks  deterministic · policy · judge',
            'judge   calibrated (Cohen’s kappa)',
            'stats   paired bootstrap · 2,000 resamples',
            'VERDICT: SHIP ✅  (exit 0)',
          ],
        },
      },
    },
  },
  {
    number: '04',
    name: 'Human-AI Group Decision',
    category: 'Research Platform',
    status: 'Shipped',
    summary:
      'A real-time experiment where humans and AI agents chat and vote together without knowing who is who. The server never leaks a participant’s type, and the AI is tuned to type and reply like a person.',
    tech: ['FastAPI', 'WebSockets', 'React', 'PostgreSQL', 'Docker', 'Anthropic', 'Gemini'],
    actions: [{ label: 'Source', href: 'https://github.com/abduljalilmemon/human-ai-group-decision', icon: 'github' }],
    panels: {
      col1a: { image: 'group-decision-1.webp', alt: 'Three players, two rounds, one vote: who is human, who is AI?', fallback: { kind: 'stat', value: 'Blind', caption: 'no payload ever reveals human or AI' } },
      col1b: { image: 'group-decision-2.webp', alt: 'How the blind condition holds', fallback: { kind: 'stack' } },
      col2: {
        image: 'group-decision-3.webp',
        alt: 'The secret vote screen after a round',
        fallback: {
          kind: 'terminal',
          lines: [
            '$ docker compose up',
            'session  seats shuffled · A B C',
            'phase    waiting → chat round 1',
            'player B typing… (human-like delay)',
            'phase    vote → chat round 2 → vote',
            '✓ decision maker: Player C',
          ],
        },
      },
    },
  },
  {
    number: '05',
    name: 'AgentMeter',
    category: 'AI Cost Control',
    status: 'Shipped',
    summary:
      'A budget circuit breaker for AI agents. An OpenAI-compatible proxy gives every agent run a budget and refuses a call before it reaches the model when the run would overspend or is stuck in a loop.',
    tech: ['FastAPI', 'Redis', 'Prometheus', 'OpenAI-compatible', 'Webhooks', 'Docker', 'Python'],
    actions: [{ label: 'Source', href: 'https://github.com/abduljalilmemon/agentmeter', icon: 'github' }],
    video: { src: '/work/agentmeter-demo.mp4', poster: '/work/agentmeter-demo-poster.webp', label: 'AgentMeter demo video, 37 seconds' },
    panels: {
      col1a: { image: 'agentmeter-1.webp', alt: 'AgentMeter run report: breaker open, loop detected', fallback: { kind: 'stat', value: '429', caption: 'refused before the model is called, so it costs nothing' } },
      col1b: { image: 'agentmeter-2.webp', alt: 'Prometheus showing AgentMeter spend and breaker trips', fallback: { kind: 'stack' } },
      col2: {
        image: 'agentmeter-3.webp',
        alt: 'AgentMeter run budget, call stats and breaker history',
        position: 'left top',
        fallback: {
          kind: 'terminal',
          lines: [
            'POST /v1/chat/completions  run=nightly-42',
            '→ hold   worst-case cost on budget',
            '→ model  answer · charge real tokens',
            'alert   budget 90% used → slack',
            'POST /v1/chat/completions  run=nightly-42',
            '✗ 429 loop detected · model not called',
          ],
        },
      },
    },
  },
];

// Project cards with a case-study page at /work/<slug>/ (content in caseStudies.ts, kept out of
// this file so the home page doesn't load it). Add a pages.json entry for each new one too.
export const caseStudySlug: Record<string, string> = {
  'Real-Time AI Voice Agent': 'voice-agent',
  FireChronos: 'firechronos',
  SwapCheck: 'swapcheck',
  'Human-AI Group Decision': 'human-ai-group-decision',
  AgentMeter: 'agentmeter',
};

// German text for the cards. Names, tech chips and code panels stay as they are.
type PanelKey = 'col1a' | 'col1b' | 'col2';
export type ProjectDe = { category: string; summary: string; panels: Partial<Record<PanelKey, { alt: string; value?: string; caption?: string }>>; videoLabel?: string };

export const statusDe: Record<Project['status'], string> = { Running: 'Läuft', Shipped: 'Veröffentlicht', Building: 'In Arbeit' };
export const actionDe: Record<string, string> = { Source: 'Quellcode', 'Live Demo': 'Live-Demo', 'In progress': 'In Arbeit' };

export const projectsDe: Record<string, ProjectDe> = {
  'Real-Time AI Voice Agent': {
    category: 'KI-Agenten',
    summary: 'Ein Sprachagent, der Anrufe in Echtzeit beantwortet, Antworten per RAG nachschlägt und selbstständig Termine bucht.',
    panels: {
      col1a: { alt: 'Titelbild des KI-Sprachagenten', value: 'Echtzeit', caption: 'Sprache rein, Sprache raus über WebSockets' },
      col1b: { alt: 'Live-Transkript eines Anrufers, der eine Zahnreinigung bucht' },
      col2: { alt: 'Der Sprachagent bestätigt eine Buchung, daneben das Live-Ereignisprotokoll' },
    },
  },
  FireChronos: {
    category: 'NASA Space Apps · 2. Platz',
    summary: 'Eine Geodaten-Plattform, mit der sich 25 Jahre Brandaktivität in Europa aus NASA-MODIS- und VIIRS-Daten erkunden lassen, mit einer Methode, die den Sensorwechsel korrigiert.',
    panels: {
      col1a: { alt: 'FireChronos-Intro: unser Sonnensystem, die Brandgeschichte unseres Planeten', value: '25 Jahre', caption: 'europäische Brandgeschichte' },
      col1b: { alt: 'Heatmap der Branderkennungen pro Monat, 2020 bis 2026', value: '2.', caption: 'NASA Space Apps · für das globale Judging nominiert' },
      col2: { alt: 'Karte der Satelliten-Branderkennungen in Europa' },
    },
  },
  SwapCheck: {
    category: 'Agenten-Evaluation',
    summary: 'Zeigt statistisch belegt, ob ein KI-Agent mit Werkzeugen sicher auf ein günstigeres Modell wechseln kann: SHIP, HOLD oder INCONCLUSIVE, entschieden per gepaartem Bootstrap über realistische Szenarien.',
    panels: {
      col1a: { alt: 'SwapCheck-Demolauf: Urteil SHIP, wenn beide Seiten dasselbe Modell nutzen', caption: 'oder INCONCLUSIVE, mit der noch nötigen Stichprobengröße' },
      col1b: { alt: 'SwapCheck-Bericht: Erstattungs-Grenzfälle scheitern beim günstigeren Modell, Urteil HOLD' },
      col2: { alt: 'SwapCheck-Demolauf im Terminal: ein unsicheres Modell erhält HOLD mit 129 kritischen Regelverstößen' },
    },
  },
  'Human-AI Group Decision': {
    category: 'Forschungsplattform',
    summary: 'Ein Echtzeit-Experiment, in dem Menschen und KI-Agenten gemeinsam chatten und abstimmen, ohne zu wissen, wer wer ist. Der Server verrät nie, wer Mensch und wer KI ist, und die KI tippt und antwortet wie ein Mensch.',
    panels: {
      col1a: { alt: 'Drei Spieler, zwei Runden, eine Abstimmung: Wer ist Mensch, wer ist KI?', value: 'Blind', caption: 'keine Nachricht verrät Mensch oder KI' },
      col1b: { alt: 'Wie die Blindbedingung gewahrt bleibt' },
      col2: { alt: 'Der Bildschirm für die geheime Abstimmung nach einer Runde' },
    },
  },
  AgentMeter: {
    category: 'KI-Kostenkontrolle',
    summary: 'Ein Budget-Schutzschalter für KI-Agenten. Ein OpenAI-kompatibler Proxy gibt jedem Agentenlauf ein Budget und lehnt einen Aufruf ab, bevor er das Modell erreicht, wenn der Lauf das Budget sprengen würde oder in einer Schleife hängt.',
    panels: {
      col1a: { alt: 'AgentMeter-Laufbericht: Schutzschalter offen, Schleife erkannt', caption: 'abgelehnt, bevor das Modell aufgerufen wird, also kostenlos' },
      col1b: { alt: 'Prometheus zeigt Ausgaben und ausgelöste Schutzschalter von AgentMeter' },
      col2: { alt: 'AgentMeter-Laufbudget, Aufrufstatistik und Verlauf des Schutzschalters' },
    },
    videoLabel: 'AgentMeter-Demovideo, 37 Sekunden',
  },
};
