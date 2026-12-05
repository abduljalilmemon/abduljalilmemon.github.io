// Hidden flags. Any part of the site announces a discovery with
//   window.dispatchEvent(new CustomEvent('jalil:flag', { detail: { id } }))
// Found flags are saved in localStorage (a convenience: everything works without it).
import { useSyncExternalStore } from 'react';
import { flags, type FlagId } from '../data/incidents';

const KEY = 'jay.flags';
const valid = new Set<string>(flags.map(f => f.id));

const load = (): Set<string> => {
  try {
    return new Set((JSON.parse(localStorage.getItem(KEY) || '[]') as string[]).filter(id => valid.has(id)));
  } catch {
    return new Set();
  }
};

let found = load();
let snapshot = [...found];
const subs = new Set<() => void>();

export const emitFlag = (id: FlagId) => window.dispatchEvent(new CustomEvent('jalil:flag', { detail: { id } }));
export const toast = (message: string, ms = 3200) => window.dispatchEvent(new CustomEvent('jalil:toast', { detail: { message, ms } }));
export const mood = (face: string, ms = 1500) => window.dispatchEvent(new CustomEvent('jalil:mood', { detail: { face, ms } }));

// One listener for the whole app: record, persist, announce.
if (typeof window !== 'undefined') {
  window.addEventListener('jalil:flag', e => {
    const id = (e as CustomEvent<{ id: string }>).detail?.id;
    if (!id || !valid.has(id) || found.has(id)) return;
    found = new Set(found).add(id);
    snapshot = [...found];
    try {
      localStorage.setItem(KEY, JSON.stringify(snapshot));
    } catch {
      /* storage blocked */
    }
    const f = flags.find(x => x.id === id)!;
    if (found.size === flags.length) toast(`⚑ ${found.size}/${flags.length} flags: you've seen everything. Let's talk ↓`, 5000);
    else toast(`⚑ flag captured: ${f.label} (${found.size}/${flags.length})`);
    subs.forEach(fn => fn());
  });
}

export const foundFlags = () => snapshot;

export function useFlags() {
  return useSyncExternalStore(
    fn => {
      subs.add(fn);
      return () => subs.delete(fn);
    },
    () => snapshot,
  );
}
