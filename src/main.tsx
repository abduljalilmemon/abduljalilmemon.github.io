import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { LangProvider, stripLang } from './i18n';
import './index.css';

// Routes: / (home) and /work/<slug>/ (case studies), each also under /de/.
// Case studies load as a separate chunk so the home page stays as light as before.
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const work = stripLang(location.pathname).match(/^\/work\/([a-z0-9-]+)\/?$/);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      {work ? (
        <Suspense fallback={<div className="min-h-screen bg-[#0C0C0C]" />}>
          <CaseStudyPage slug={work[1]} />
        </Suspense>
      ) : (
        <App />
      )}
    </LangProvider>
  </StrictMode>,
);
