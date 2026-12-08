import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { startAnalytics } from './analytics';
import { LangProvider, stripLang } from './i18n';
import './index.css';

// Routes: / (home), /work/<slug>/ (case studies) and /privacy/, each also under /de/.
// The other pages load as separate chunks so the home page stays as light as before.
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const path = stripLang(location.pathname);
const work = path.match(/^\/work\/([a-z0-9-]+)\/?$/);
const privacy = /^\/privacy\/?$/.test(path);
const fallback = <div className="min-h-screen bg-[#0C0C0C]" />;

startAnalytics();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      {work ? (
        <Suspense fallback={fallback}>
          <CaseStudyPage slug={work[1]} />
        </Suspense>
      ) : privacy ? (
        <Suspense fallback={fallback}>
          <PrivacyPage />
        </Suspense>
      ) : (
        <App />
      )}
    </LangProvider>
  </StrictMode>,
);
