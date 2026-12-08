import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { startAnalytics } from './analytics';
import { LangProvider, stripLang } from './i18n';
import './index.css';

// Routes: / (home), /work/<slug>/ (case studies) and /privacy/, each also under /de/; any other
// address gets the not-found page (GitHub Pages serves dist/404.html for it).
// The other pages load as separate chunks so the home page stays as light as before.
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const path = stripLang(location.pathname);
const work = path.match(/^\/work\/([a-z0-9-]+)\/?$/);
const home = path === '/' || path === '/index.html';
const fallback = <div className="min-h-screen bg-[#0C0C0C]" />;

function Page() {
  if (home) return <App />;
  return (
    <Suspense fallback={fallback}>
      {work ? <CaseStudyPage slug={work[1]} /> : /^\/privacy\/?$/.test(path) ? <PrivacyPage /> : <NotFoundPage />}
    </Suspense>
  );
}

startAnalytics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <Page />
    </LangProvider>
  </StrictMode>,
);
