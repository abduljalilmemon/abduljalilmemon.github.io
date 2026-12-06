import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Database, Download, Terminal, Trophy, type LucideIcon } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import LiveProjectButton from '../components/LiveProjectButton';
import { GRAD } from '../components/GradientDefs';
import { useT } from '../i18n';

type Deco = {
  icon: LucideIcon;
  rotate: number;
  className: string; // size + position
  x: number;
  delay: number;
  bob: { duration: number; phase: number };
};

const decos: Deco[] = [
  { icon: Terminal, rotate: -10, className: 'w-[64px] sm:w-[150px] md:w-[190px] top-[2%] sm:top-[4%] left-[1%] sm:left-[2%] md:left-[4%]', x: -80, delay: 0.1, bob: { duration: 5.5, phase: 0 } },
  { icon: Database, rotate: 8, className: 'hidden sm:block w-[90px] sm:w-[130px] md:w-[160px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]', x: -80, delay: 0.25, bob: { duration: 6.5, phase: 1.4 } },
  { icon: BrainCircuit, rotate: 12, className: 'w-[64px] sm:w-[150px] md:w-[190px] top-[2%] sm:top-[4%] right-[1%] sm:right-[2%] md:right-[4%]', x: 80, delay: 0.15, bob: { duration: 6, phase: 0.8 } },
  { icon: Trophy, rotate: -6, className: 'hidden sm:block w-[120px] sm:w-[160px] md:w-[200px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]', x: 80, delay: 0.3, bob: { duration: 7, phase: 2.2 } },
];

function GlossyTile({ icon: Icon, rotate, bob }: Pick<Deco, 'icon' | 'rotate' | 'bob'>) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={reduce ? undefined : { y: [-8, 8, -8] }}
      transition={{ duration: bob.duration, ease: 'easeInOut', repeat: Infinity, delay: bob.phase }}
    >
      <div
        className="flex aspect-square w-full items-center justify-center rounded-[32px]"
        style={{
          background: 'linear-gradient(145deg, #2A2133 0%, #120F16 100%)',
          boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.12), 0 30px 60px -20px rgba(182,0,168,0.45)',
          transform: `rotate(${rotate}deg)`,
        }}
      >
        <Icon className="h-[45%] w-[45%]" color={GRAD} strokeWidth={1.6} aria-hidden="true" />
      </div>
    </motion.div>
  );
}

const TEXT = {
  en: "With more than five years in backend engineering, i build python systems that stay fast under load, from search and messaging pipelines in cybersecurity to llm evaluation at turing. Now i'm doing my master's in ai in cottbus and building tools that test ai agents before they ship. Let's build something reliable together!",
  de: 'Seit mehr als fünf Jahren baue ich im Backend Python-Systeme, die auch unter Last schnell bleiben: von Such- und Messaging-Pipelines in der Cybersicherheit bis zur LLM-Evaluation bei Turing. Jetzt mache ich meinen Master in KI in Cottbus und entwickle Werkzeuge, die KI-Agenten testen, bevor sie live gehen. Lassen Sie uns gemeinsam etwas Zuverlässiges bauen!',
};

const chips = { en: ['5+ years', 'M.Sc. AI · BTU', 'Cottbus, DE'], de: ['5+ Jahre', 'M.Sc. KI · BTU', 'Cottbus, DE'] };

export default function AboutSection() {
  const t = useT();
  return (
    <section id="about" className="relative flex min-h-screen items-center justify-center px-5 py-20 sm:px-8 md:px-10">
      {decos.map((d, i) => (
        <FadeIn key={i} delay={d.delay} x={d.x} y={0} duration={0.9} className={`pointer-events-none absolute ${d.className}`}>
          <GlossyTile icon={d.icon} rotate={d.rotate} bob={d.bob} />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
              {t({ en: 'About me', de: 'Über mich' })}
            </h2>
          </FadeIn>
          <div className="flex flex-col items-center gap-8">
            <AnimatedText
              text={t(TEXT)}
              className="max-w-[600px] text-center font-medium leading-relaxed text-[#D7E2EA]"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
            />
            <ul className="flex flex-wrap justify-center gap-3">
              {t(chips).map((c, i) => (
                <FadeIn as="li" key={c} delay={i * 0.1} y={16}>
                  <span className="inline-block rounded-full border border-[#D7E2EA]/25 px-4 py-2 text-xs uppercase tracking-widest text-[#D7E2EA] sm:text-sm">
                    {c}
                  </span>
                </FadeIn>
              ))}
            </ul>
          </div>
        </div>
        <FadeIn y={20} className="flex flex-wrap items-center justify-center gap-4">
          <ContactButton href="#contact" label={t({ en: 'Contact Me', de: 'Kontakt' })} />
          <LiveProjectButton label={t({ en: 'Download CV', de: 'Lebenslauf' })} href="/cv.pdf" icon={Download} />
        </FadeIn>
      </div>
    </section>
  );
}
