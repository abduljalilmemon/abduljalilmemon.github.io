// Visitor stats with GoatCounter (https://www.goatcounter.com): no cookies, no personal data stored.
// Counts one page view per page load, plus clicks that matter: CV download, email, LinkedIn,
// GitHub and other outgoing links. The script loads after the page has finished loading, so it
// costs nothing on first paint. GoatCounter ignores localhost and the preview server by itself.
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
  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
    document.head.appendChild(s);
  };
  if (document.readyState === 'complete') load();
  else addEventListener('load', load, { once: true });

  // one listener for the whole page, so links in sections that mount later are counted too
  document.addEventListener(
    'click',
    e => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const name = eventFor(a);
      if (name) window.goatcounter?.count({ path: name, title: document.title, event: true });
    },
    { capture: true },
  );
}
