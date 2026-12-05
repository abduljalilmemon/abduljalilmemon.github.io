// On-call incident game, run inside the terminal. A scenario breaks the
// system; the visitor diagnoses it with status / logs / metrics, applies a
// fix, and gets a short postmortem with a grade.
import { incidents, type Incident } from '../data/incidents';
import { emitFlag, mood } from './flags';

export type Tone = 'key' | 'dim' | 'ok' | 'err' | 'val' | 'str' | 'cmd' | 'prompt';
export type Seg = string | { t: string; c?: Tone; href?: string };
export type Line = Seg[];

export type Mode = {
  prompt: string;
  complete: string[];
  run: (raw: string) => Line[];
};

export type TermApi = {
  print: (lines: Line[]) => void;
  setMode: (m: Mode | null) => void;
};

const SERVICES = ['kafka', 'rabbitmq', 'elasticsearch', 'llm-judge', 'producer'];
const SOLVED_KEY = 'jay.incidents';

const loadSolved = (): Set<string> => {
  try {
    return new Set(JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]') as string[]);
  } catch {
    return new Set();
  }
};
const saveSolved = (s: Set<string>) => {
  try {
    localStorage.setItem(SOLVED_KEY, JSON.stringify([...s]));
  } catch {
    /* storage blocked */
  }
};

const k = (t: string): Seg => ({ t, c: 'key' });
const dim = (t: string): Seg => ({ t, c: 'dim' });

export function startIncident(api: TermApi, arg = ''): Line[] {
  const solved = loadSolved();

  if (arg === 'list') {
    return [
      [dim('incidents (simulated):')],
      ...incidents.map((s): Line => [
        solved.has(s.id) ? { t: '  ✓ ', c: 'ok' } : dim('  ○ '),
        k(s.id.padEnd(15)),
        s.title,
      ]),
      [dim("start one with 'incident <id>', or just 'incident'")],
    ];
  }

  let s: Incident | undefined = arg ? incidents.find((x, i) => x.id === arg || String(i + 1) === arg) : undefined;
  if (arg && !s) return [[{ t: `no incident '${arg}'`, c: 'err' }, dim(", try 'incident list'")]];
  if (!s) {
    const open = incidents.filter(x => !solved.has(x.id));
    const pool = open.length ? open : incidents;
    s = pool[Math.floor(Math.random() * pool.length)];
  }
  const sc = s;

  const st = { start: performance.now(), commands: 0, hints: 0, wrong: 0 };
  const fixes = sc.fixes.map(f => ({ ...f, re: new RegExp(f.match) }));
  const wrong = sc.wrong.map(w => ({ ...w, re: new RegExp(w.match) }));
  const dot = (lvl: string): Seg =>
    ({ ok: { t: '● ok   ', c: 'ok' }, warn: { t: '▲ warn ', c: 'err' }, info: { t: '● info ', c: 'val' } } as Record<string, Seg>)[lvl] ?? dim('●      ');
  const svcList: Line = [dim(`services: ${SERVICES.join(', ')}`)];

  const finish = (resolved: boolean, note = '') => {
    api.setMode(null);
    if (!resolved) {
      api.print([[dim('incident aborted. the pager will be back.')]]);
      return;
    }
    const secs = Math.round((performance.now() - st.start) / 1000);
    const score = 100 - Math.max(0, st.commands - 4) * 3 - st.hints * 15 - st.wrong * 20 - Math.max(0, secs - 90) / 6;
    const grade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 55 ? 'B' : 'C';
    const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    solved.add(sc.id);
    saveSolved(solved);
    api.print([
      [{ t: '✓ resolved. ', c: 'ok' }, note],
      [k('postmortem')],
      [dim('  root cause  '), sc.rootCause],
      [dim('  response    '), `${time} · ${st.commands} commands · ${st.hints} hints · ${st.wrong} bad fixes → grade `, { t: grade, c: 'val' }],
      [dim('  in prod     '), { t: sc.realWorld, c: 'str' }],
      [dim(`${solved.size}/${incidents.length} incidents solved · 'incident' for another, 'incident list' for all`)],
    ]);
    mood('laugh', 1600);
    emitFlag('incident');
  };

  api.setMode({
    prompt: 'oncall#',
    complete: ['status', 'hint', 'abort', 'help', ...SERVICES.flatMap(x => [`logs ${x}`, `metrics ${x}`])],
    run(raw) {
      const cmd = raw.toLowerCase();
      st.commands++;
      if (cmd === 'help') {
        return [
          [k('status            '), dim('health of every service')],
          [k('logs <service>    '), dim('recent log lines')],
          [k('metrics <service> '), dim('key numbers')],
          [k('hint              '), dim('a nudge (costs points)')],
          [k('abort             '), dim('give up')],
          [dim('fixes are real-world verbs: scale, restart, rollback, reindex, set, pin…')],
        ];
      }
      if (cmd === 'status') return sc.status.map(([svc, lvl, msg]): Line => [dot(lvl), k(svc.padEnd(14)), msg]);
      const m = cmd.match(/^(logs|metrics) ?(.*)$/);
      if (m) {
        const svc = m[2].trim();
        if (!svc) return [[{ t: `usage: ${m[1]} <service>`, c: 'err' }], svcList];
        const src = (m[1] === 'logs' ? sc.logs : sc.metrics)[svc];
        if (src) return src.map((t): Line => [t.startsWith('[warn]') ? { t, c: 'err' } : dim(m[1] === 'metrics' ? `  ${t}` : t)]);
        if (SERVICES.includes(svc) || sc.status.some(([x]) => x === svc)) return [[dim(`${svc}: nothing unusual in the last 15 minutes`)]];
        return [[{ t: `unknown service '${svc}'`, c: 'err' }], svcList];
      }
      if (cmd === 'hint') {
        if (st.hints >= sc.hints.length) return [[dim('no more hints. you have everything you need.')]];
        return [[{ t: `hint ${st.hints + 1}/${sc.hints.length}: `, c: 'val' }, sc.hints[st.hints++]]];
      }
      if (cmd === 'abort' || cmd === 'exit' || cmd === 'quit') {
        finish(false);
        return [];
      }
      const fix = fixes.find(f => f.re.test(cmd));
      if (fix) {
        finish(true, fix.note);
        return [];
      }
      const bad = wrong.find(w => w.re.test(cmd));
      if (bad) {
        st.wrong++;
        return [[{ t: '✗ ', c: 'err' }, bad.out]];
      }
      if (/^(scale|restart|rollback|reindex|set|pin|kill|stop|deploy|flush|clear|add|drain|rerun|retry)\b/.test(cmd)) {
        st.wrong++;
        return [[{ t: '✗ ', c: 'err' }, `'${raw}' ran, but the alert is still firing.`]];
      }
      st.commands--; // typos don't count
      return [[{ t: "not an on-call command, try 'help'", c: 'err' }]];
    },
  });

  mood('shock', 1400); // not 'scared': that face is a flag of its own
  return [
    [{ t: '🔴 PAGE · sev2 · ', c: 'err' }, { t: sc.title, c: 'str' }, dim('  [simulated]')],
    [dim(sc.summary)],
    [dim("you're on call. try: "), k('status'), ', ', k('logs <service>'), ', ', k('metrics <service>'), ', ', k('hint'), ', ', k('abort')],
    [dim('the fix command is yours to figure out.')],
  ];
}
