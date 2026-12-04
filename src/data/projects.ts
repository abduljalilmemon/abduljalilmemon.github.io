// Project cards. Panel images load from public/projects/<image>; if one is missing the panel
// renders its `fallback` in code instead, so cards never look broken.

export type Fallback =
  | { kind: 'terminal'; lines: string[] }
  | { kind: 'stat'; value: string; caption: string }
  | { kind: 'stack' }; // renders the project's tech chips as a tag cloud

export type Panel = { image: string; alt: string; fallback: Fallback };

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
      col1a: { image: 'voice-agent-1.webp', alt: 'Voice agent screenshot', fallback: { kind: 'stat', value: 'Real-time', caption: 'speech in, speech out over WebSockets' } },
      col1b: { image: 'voice-agent-2.webp', alt: 'Voice agent screenshot', fallback: { kind: 'stack' } },
      col2: {
        image: 'voice-agent-3.webp',
        alt: 'Voice agent screenshot',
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
      col1a: { image: 'firechronos-1.webp', alt: 'FireChronos screenshot', fallback: { kind: 'stat', value: '25 years', caption: 'of European fire history' } },
      col1b: { image: 'firechronos-2.webp', alt: 'FireChronos screenshot', fallback: { kind: 'stat', value: '2nd', caption: 'NASA Space Apps · global judging nominee' } },
      col2: { image: 'firechronos-3.webp', alt: 'FireChronos screenshot', fallback: { kind: 'stack' } },
    },
  },
  {
    number: '03',
    name: 'SwapCheck',
    category: 'Agent Evaluation',
    status: 'Building',
    summary: 'An evaluation harness that replays real scenarios and gives a clear SHIP or HOLD verdict when you swap the model behind an agent.',
    tech: ['Python', 'LLM-as-judge', 'Scenario replay', 'Rule-based scoring'],
    actions: [{ label: 'In progress', disabled: true }],
    panels: {
      col1a: { image: 'swapcheck-1.webp', alt: 'SwapCheck screenshot', fallback: { kind: 'stat', value: 'SHIP / HOLD', caption: 'one verdict per model swap' } },
      col1b: { image: 'swapcheck-2.webp', alt: 'SwapCheck screenshot', fallback: { kind: 'stack' } },
      col2: {
        image: 'swapcheck-3.webp',
        alt: 'SwapCheck screenshot',
        fallback: {
          kind: 'terminal',
          lines: [
            '$ swapcheck run --from gpt-4o --to claude',
            'replaying 120 scenarios…',
            'rules   118/120 pass',
            'judge   0.94 agreement',
            'latency  -18%',
            'VERDICT: SHIP ✅',
          ],
        },
      },
    },
  },
];
