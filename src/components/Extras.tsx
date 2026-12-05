// Site-wide extras: the toast, the Konami code and the "explorer" flag.
import { useEffect, useRef, useState } from 'react';
import { emitFlag, foundFlags, mood } from '../lib/flags';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function Extras() {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef(0);

  // toast: one polite message at a time
  useEffect(() => {
    const onToast = (e: Event) => {
      const d = (e as CustomEvent<{ message: string; ms: number }>).detail;
      setMsg(d.message);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setMsg(null), d.ms);
    };
    window.addEventListener('jalil:toast', onToast);
    return () => {
      window.removeEventListener('jalil:toast', onToast);
      clearTimeout(timer.current);
    };
  }, []);

  // Konami code: scroll up and make the portrait dizzy
  useEffect(() => {
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = key === KONAMI[i] ? i + 1 : key === KONAMI[0] ? 1 : 0;
      if (i < KONAMI.length) return;
      i = 0;
      const atTop = scrollY < innerHeight * 0.5;
      if (!atTop) scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => mood('dizzy', 2600), atTop ? 0 : 700);
      emitFlag('konami');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // explorer: every section has crossed the middle of the screen once
  useEffect(() => {
    if (foundFlags().includes('explorer') || !('IntersectionObserver' in window)) return;
    const sections = [...document.querySelectorAll('main section[id]')];
    if (!sections.length) return;
    const seen = new Set<string>();
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            seen.add(en.target.id);
            obs.unobserve(en.target);
          }
        });
        if (seen.size === sections.length) {
          obs.disconnect();
          emitFlag('explorer');
        }
      },
      { rootMargin: '-35% 0px -35% 0px' },
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // a hello for people who open the dev tools
  useEffect(() => {
    console.log('%cjay.sys', 'font: 900 28px Kanit, sans-serif; color: #B600A8');
    console.log('Curious? Press ` or Ctrl/⌘ K for a terminal. There are 6 hidden flags.');
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-5 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C]/90 px-5 py-2.5 text-center text-xs text-[#D7E2EA] shadow-lg backdrop-blur transition-all duration-300 sm:text-sm ${
        msg ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      {msg}
    </div>
  );
}
