import { Download } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import LivingPortrait from '../components/LivingPortrait';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function HeroSection() {
  return (
    <section id="top" className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" delay={0} y={-20} className="relative z-20 px-6 pt-6 md:px-10 md:pt-8">
        <ul className="flex justify-between">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-medium uppercase tracking-wider text-[#D7E2EA] text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[17vw] sm:mt-4 sm:text-[18vw] md:-mt-5 md:text-[19vw] lg:text-[20vw]">
            Hi, i’m jay
            <span className="sr-only">Abdul Jalil Memon, Software Engineer</span>
          </h1>
        </FadeIn>
      </div>

      <LivingPortrait />

      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[10px] uppercase tracking-widest text-[#D7E2EA] sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            Available for opportunities
          </span>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[280px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a software engineer building backend systems that scale and llm evals that don't lie
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="flex flex-col items-end gap-3">
          <a
            href="/cv.pdf"
            download="Abdul-Jalil-Memon-CV.pdf"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA]/60 px-4 py-2 text-[10px] font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-5 sm:text-xs md:text-sm"
          >
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            Download CV
          </a>
          <ContactButton href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
