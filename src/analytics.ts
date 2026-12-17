// Visitor stats with GoatCounter (https://www.goatcounter.com): no cookies, no personal data stored.
// Counts one page view per page load, plus clicks that matter: CV download, email, LinkedIn,
// GitHub and other outgoing links. The script comes from another server, and on a slow phone
// connecting to it competed with the portrait (about 0.8 s later on Lighthouse's mobile test), so it
// loads only on the visitor's first scroll, tap or key press, or 3 s after the page has loaded.
// Clicks before that are queued and sent once it is ready. A visit that leaves within those first
// seconds without touching anything is not counted. GoatCounter ignores localhost by itself.
// Leave CODE empty to turn stats off.
const CODE: string = 'abduljalilmemon';
/** The privacy page describes visitor stats only while they are switched on. */
export const analyticsOn = CODE !== '';

type GC = { count: (v: { path: string; title?: string; event?: boolean }) => void };
declare global {
  interface Window {
    goatcounter?: GC & { no_onload?: boolean };
  }
}

// what a click on a link should be counted as, or null for links that are not worth counting
function eventFor(a: HTMLAnchorElement): string | null {
  const href = a.getAttribute('href') ?? '';
  if (a.hasAttribute('download')) return 'cv-download';
  if (href.startsWith('mailto:')) return 'email'; // never the address itself
  let url: URL;
  try {
    url = new URL(href, location.href);
  } catch {
    return null;
  }
  if (url.origin === location.origin) return null; // internal pages are already counted as page views
  if (url.hostname.endsWith('linkedin.com')) return 'linkedin';
  if (url.hostname === 'github.com') {
    const repo = url.pathname.split('/').filter(Boolean)[1];
    return repo ? `github/${repo}` : 'github';
  }
  return `out/${url.hostname.replace(/^www\./, '')}`;
}

export function startAnalytics() {
  if (!CODE) return;
  const queue: string[] = [];
  const send = (name: string) => window.goatcounter?.count({ path: name, title: document.title, event: true });
  let started = false;
  const triggers = ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart'] as const;
  const load = () => {
    if (started) return;
    started = true;
    triggers.forEach(t => removeEventListener(t, load));
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
    s.onload = () => queue.splice(0).forEach(send);
    document.head.appendChild(s);
  };
  triggers.forEach(t => addEventListener(t, load, { once: true, passive: true }));
  const later = () => setTimeout(load, 3000);
  if (document.readyState === 'complete') later();
  else addEventListener('load', later, { once: true });

  // one listener for the whole page, so links in sections that mount later are counted too
  document.addEventListener(
    'click',
    e => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const name = eventFor(a);
      if (!name) return;
      if (window.goatcounter?.count) send(name);
      else queue.push(name);
    },
    { capture: true },
  );
}
