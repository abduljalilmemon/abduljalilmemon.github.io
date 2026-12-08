// Terminal overlay: Ctrl/⌘ K or ` opens it (or the footer button, or any
// 'jalil:term-open' event). Hosts the on-call incident game and the flags list.
import { X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { flags } from '../data/incidents';
import { projects } from '../data/projects';
import { roles } from '../sections/ExperienceSection';
import { emitFlag, foundFlags, mood } from '../lib/flags';
import { startIncident, type Line, type Mode, type Seg, type Tone } from '../lib/incident';

const tones: Record<Tone, string> = {
  key: 'text-[#7DD3FC]',
  dim: 'text-[#D7E2EA]/55',
  ok: 'text-[#4ADE80]',
  err: 'text-[#F87171]',
  val: 'text-[#FBBF24]',
  str: 'text-[#E879F9]',
  cmd: 'text-white',
  prompt: 'text-[#B600A8]',
};

const email = () => ['abduljaleelmemon3', '@', 'gmail.com'].join('');
const pad = (s: string, n: number) => s + ' '.repeat(Math.max(1, n - s.length));
const k = (t: string): Seg => ({ t, c: 'key' });
const dim = (t: string): Seg => ({ t, c: 'dim' });

const HELP: [string, string][] = [
  ['whoami', 'who is this'],
  ['experience', 'where I have worked'],
  ['projects', 'things I have built'],
  ['contact', 'how to reach me'],
  ['cv', 'open my CV (PDF)'],
  ['hire', 'jump to the contact section'],
  ['incident', 'go on call: fix a simulated outage'],
  ['flags', 'hidden flags you have found'],
  ['clear', 'clear the screen'],
  ['exit', 'close the terminal (or Esc)'],
];
const COMPLETE = [...HELP.map(([c]) => c), 'incident list', 'sudo hire jay'];

const motionOK = () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [mode, setModeState] = useState<Mode | null>(null);
  const [value, setValue] = useState('');
  const modeRef = useRef<Mode | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const history = useRef<string[]>([]);
  const hIdx = useRef(0);
  const greeted = useRef(false);

  const print = useCallback((ls: Line[]) => setLines(prev => [...prev, ...ls]), []);
  const setMode = useCallback((m: Mode | null) => {
    modeRef.current = m;
    setModeState(m);
  }, []);
  const api = useRef({ print, setMode });

  const show = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    emitFlag('terminal');
    if (!greeted.current) {
      greeted.current = true;
      setLines([
        [{ t: 'jay.sys', c: 'str' }, dim(' · interactive shell')],
        [dim('type '), k('help'), dim(' for commands, or '), k('incident'), dim(' to go on call.')],
      ]);
    }
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus?.({ preventScroll: true });
  }, []);

  // open / close shortcuts
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) hide();
        else show();
      } else if (e.key === '`' && !typing && !open) {
        e.preventDefault();
        show();
      } else if (e.key === 'Escape' && open) {
        hide();
      }
    };
    const onOpen = (e: Event) => {
      show();
      const cmd = (e as CustomEvent<{ cmd?: string }>).detail?.cmd;
      if (cmd) setTimeout(() => run(cmd), 0);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('jalil:term-open', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('jalil:term-open', onOpen);
    };
  });

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    const b = bodyRef.current;
    if (b) b.scrollTop = b.scrollHeight;
  }, [lines, open]);

  const echo = (cmd: string): Line => [{ t: modeRef.current ? modeRef.current.prompt : '$', c: 'prompt' }, ' ', { t: cmd, c: 'cmd' }];

  const commands: Record<string, () => Line[]> = {
    help: () => HELP.map(([c, d]): Line => [k(pad(c, 12)), dim(d)]),
    whoami: () => [
      [{ t: 'Abdul Jalil Memon (Jay)', c: 'str' }, ' · Software Engineer · Cottbus, Germany'],
      [dim("Backend systems that scale and LLM evals that don't lie. M.Sc. AI student at BTU.")],
      [{ t: 'open to working student and internship roles now, full-time from 2028', c: 'ok' }],
    ],
    experience: () => roles.map((r): Line => [{ t: pad(r.dates, 21), c: 'val' }, `${r.title} @ `, { t: r.company, c: 'str' }]),
    projects: () => projects.map((p): Line => [{ t: pad(`[${p.status}]`, 11), c: p.status === 'Building' ? 'val' : 'ok' }, p.name, dim(` · ${p.category}`)]),
    contact: () => [
      [k(pad('email', 10)), { t: email(), href: `mailto:${email()}` }],
      [k(pad('linkedin', 10)), { t: 'abdul-jalil-memon', href: 'https://www.linkedin.com/in/abdul-jalil-memon' }],
      [k(pad('github', 10)), { t: 'abduljalilmemon', href: 'https://github.com/abduljalilmemon' }],
    ],
    cv: () => {
      window.open('/cv.pdf', '_blank', 'noopener');
      return [[dim('opening cv.pdf …')]];
    },
    hire: () => {
      hide();
      document.getElementById('contact')?.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto' });
      return [[{ t: '→ routing to #contact', c: 'ok' }]];
    },
    flags: () => {
      const got = new Set(foundFlags());
      return [
        [k(`⚑ ${got.size}/${flags.length} flags`), dim(got.size === flags.length ? "  you've seen everything. let's talk: 'hire'" : '  hidden around the site')],
        ...flags.map((f): Line => (got.has(f.id) ? [{ t: '  ✓ ', c: 'ok' }, f.label] : [dim('  ○ '), dim(`hint: ${f.hint}`)])),
      ];
    },
    clear: () => {
      setLines([]);
      return [];
    },
    exit: () => {
      hide();
      return [];
    },
  };
  commands.resume = commands.cv;
  commands.ls = commands.help;

  function run(raw: string) {
    const cmd = raw.trim().replace(/\s+/g, ' ');
    const low = cmd.toLowerCase();
    if (!cmd) return print([echo('')]);
    if (modeRef.current) {
      if (low === 'clear') return setLines([]);
      print([echo(cmd)]);
      print(modeRef.current.run(cmd));
      return;
    }
    if (low === 'clear') return void commands.clear();
    const im = low.match(/^incident(?: (.+))?$/);
    if (im) return print([echo(cmd), ...startIncident(api.current, (im[1] || '').trim())]);
    if (/^sudo\b/.test(low)) {
      emitFlag('sudo');
      mood('grin', 1600);
      if (/^sudo hire (jay|jalil)/.test(low)) {
        return print([
          echo(cmd),
          [dim('[sudo] password for recruiter: ********')],
          [{ t: '✓ permission granted.', c: 'ok' }, " offer queued on topic 'offers', partition 0."],
          ['  consumer jay.sys is listening at ', { t: email(), href: `mailto:${email()}` }],
        ]);
      }
      return print([echo(cmd), [{ t: 'recruiter is not in the sudoers file. ', c: 'err' }, dim("this incident will be reported. (try 'sudo hire jay')")]]);
    }
    const fn = commands[low];
    print([echo(cmd), ...(fn ? fn() : [[{ t: `command not found: ${cmd}`, c: 'err' }, dim(" · try 'help'")] as Line])]);
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim()) history.current.push(value.trim());
    hIdx.current = history.current.length;
    const v = value;
    setValue('');
    run(v);
  };

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const h = history.current;
    if (e.key === 'ArrowUp' && h.length) {
      e.preventDefault();
      hIdx.current = Math.max(0, hIdx.current - 1);
      setValue(h[hIdx.current]);
    } else if (e.key === 'ArrowDown' && h.length) {
      e.preventDefault();
      hIdx.current = Math.min(h.length, hIdx.current + 1);
      setValue(h[hIdx.current] ?? '');
    } else if (e.key === 'Tab' && value.trim()) {
      const v = value.trimStart().toLowerCase();
      const matches = (modeRef.current ? modeRef.current.complete : COMPLETE).filter(c => c.startsWith(v));
      if (!matches.length) return;
      e.preventDefault();
      if (matches.length === 1) setValue(matches[0]);
      else {
        const common = matches.reduce((a, b) => {
          let i = 0;
          while (a[i] && a[i] === b[i]) i++;
          return a.slice(0, i);
        });
        setValue(common);
        print([echo(common), [dim(matches.join('   '))]]);
      }
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-3 sm:items-center sm:p-6" onMouseDown={e => e.target === e.currentTarget && hide()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal"
        onKeyDown={e => {
          // keep Tab inside the dialog (close button, links in the output, the input)
          if (e.key !== 'Tab') return;
          const items = [...e.currentTarget.querySelectorAll<HTMLElement>('button, a[href], input')];
          if (!items.length) return;
          const first = items[0], last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }}
        className="flex h-[70vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#D7E2EA]/15 bg-[#0C0C0C] shadow-[0_20px_80px_rgba(118,33,176,0.35)]"
      >
        <div className="flex items-center gap-2 border-b border-[#D7E2EA]/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#F87171]" />
          <span className="h-3 w-3 rounded-full bg-[#FBBF24]" />
          <span className="h-3 w-3 rounded-full bg-[#4ADE80]" />
          <span className="ml-3 font-mono text-xs text-[#D7E2EA]/60">{mode ? 'oncall — jay.sys' : 'jay@portfolio: ~'}</span>
          <button type="button" onClick={hide} className="ml-auto rounded p-1 text-[#D7E2EA]/60 hover:bg-white/10 hover:text-white" aria-label="Close terminal">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div
          ref={bodyRef}
          className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[12px] leading-relaxed text-[#D7E2EA] sm:text-[13px]"
          onClick={() => !String(window.getSelection()) && inputRef.current?.focus({ preventScroll: true })}
        >
          <div role="log" aria-live="polite" aria-label="Terminal output">
            {lines.map((l, i) => (
              <div key={i} className="whitespace-pre-wrap break-words">
                {l.map((s, j) =>
                  typeof s === 'string' ? (
                    <span key={j}>{s}</span>
                  ) : s.href ? (
                    <a key={j} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-[#7DD3FC] underline underline-offset-2">
                      {s.t}
                    </a>
                  ) : (
                    <span key={j} className={s.c ? tones[s.c] : undefined}>
                      {s.t}
                    </span>
                  ),
                )}
                {l.length === 0 ? ' ' : null}
              </div>
            ))}
          </div>
          <form onSubmit={submit} className="flex items-center gap-2">
            <label htmlFor="term-input" className="sr-only">
              {mode ? 'On-call shell command (type help)' : 'Terminal command (type help for a list)'}
            </label>
            <span className={mode ? 'text-[#F87171]' : tones.prompt} aria-hidden="true">
              {mode ? mode.prompt : '$'}
            </span>
            <input
              ref={inputRef}
              id="term-input"
              value={value}
              onChange={e => setValue(e.target.value)}
              onKeyDown={onInputKey}
              className="flex-1 bg-transparent text-white caret-[#B600A8] outline-none"
              type="text"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              enterKeyHint="send"
              maxLength={80}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
