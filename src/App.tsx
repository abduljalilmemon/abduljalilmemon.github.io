import { useEffect, useState } from 'react';
import GradientDefs from './components/GradientDefs';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectsSection from './sections/ProjectsSection';
import RecommendationsSection from './sections/RecommendationsSection';
import RecognitionSection from './sections/RecognitionSection';
import LeadershipSection from './sections/LeadershipSection';
import ContactSection from './sections/ContactSection';
import Terminal from './components/Terminal';
import Extras from './components/Extras';

// The hero renders first and paints; everything below the fold mounts one idle moment later, so
// the first screen doesn't wait for nine sections of React and animation setup.
const idle = (fn: () => void) => (typeof requestIdleCallback === 'function' ? requestIdleCallback(fn, { timeout: 300 }) : setTimeout(fn, 1));

export default function App() {
  const [rest, setRest] = useState(false);
  useEffect(() => {
    idle(() => setRest(true));
  }, []);
  useEffect(() => {
    // the browser tried to jump to #contact etc. before that section existed
    if (rest && location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
  }, [rest]);

  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <GradientDefs />
      <HeroSection />
      {rest ? (
        <>
          <MarqueeSection />
          <AboutSection />
          {/* Skills and Experience share one white block */}
          <div className="rounded-t-[40px] bg-white sm:rounded-t-[50px] md:rounded-t-[60px]">
            <SkillsSection />
            <ExperienceSection />
          </div>
          <ProjectsSection />
          <RecommendationsSection />
          <RecognitionSection />
          <LeadershipSection />
          <ContactSection />
          <Terminal />
          <Extras />
        </>
      ) : null}
    </main>
  );
}
