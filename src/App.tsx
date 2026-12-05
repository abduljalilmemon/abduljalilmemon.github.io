import GradientDefs from './components/GradientDefs';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectsSection from './sections/ProjectsSection';
import RecognitionSection from './sections/RecognitionSection';
import LeadershipSection from './sections/LeadershipSection';
import ContactSection from './sections/ContactSection';
import Terminal from './components/Terminal';
import Extras from './components/Extras';

export default function App() {
  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <GradientDefs />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      {/* Skills and Experience share one white block */}
      <div className="rounded-t-[40px] bg-white sm:rounded-t-[50px] md:rounded-t-[60px]">
        <SkillsSection />
        <ExperienceSection />
      </div>
      <ProjectsSection />
      <RecognitionSection />
      <LeadershipSection />
      <ContactSection />
      <Terminal />
      <Extras />
    </main>
  );
}
