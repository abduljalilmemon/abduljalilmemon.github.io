import { Linkedin, Quote } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { GRAD } from '../components/GradientDefs';
import LiveProjectButton from '../components/LiveProjectButton';
import { recommendations, recommendationsUrl } from '../data/recommendations';
import { useLang, useT } from '../i18n';

export default function RecommendationsSection() {
  const t = useT();
  const { lang } = useLang();
  return (
    <section id="recommendations" className="px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-32">
      <FadeIn y={40}>
        <h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.6rem, 10vw, 140px)' }}>
          {t({ en: 'Recommendations', de: 'Empfehlungen' })}
        </h2>
      </FadeIn>
      <FadeIn delay={0.1} y={20}>
        <p className="mx-auto mb-12 mt-6 max-w-xl text-center font-light text-[#D7E2EA]/70 sm:mb-16 sm:text-lg">
          {t({
            en: 'From managers and teammates, on LinkedIn.',
            de: 'Von Vorgesetzten und Teamkollegen auf LinkedIn (im englischen Original).',
          })}
        </p>
      </FadeIn>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2">
        {recommendations.map((r, i) => (
          <FadeIn key={r.name} as="figure" delay={(i % 2) * 0.1} className="flex flex-col rounded-[40px] border-2 border-[#D7E2EA]/20 p-8 sm:p-10">
            <Quote className="h-9 w-9 shrink-0" color={GRAD} strokeWidth={1.6} aria-hidden="true" />
            <blockquote lang="en" cite={recommendationsUrl} className="mt-5 flex-1 text-lg font-light leading-relaxed text-[#D7E2EA] sm:text-xl">
              “{r.quote}”
            </blockquote>
            <figcaption className="mt-8 border-t border-[#D7E2EA]/15 pt-5">
              <p className="font-bold uppercase tracking-wide text-[#D7E2EA]">{r.name}</p>
              <p className="mt-1 font-light text-[#D7E2EA]/60" lang="en">
                {r.role}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-[#E879F9]" lang={lang}>
                {t(r.relation)}
              </p>
            </figcaption>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.1} y={20} className="mt-12 flex justify-center">
        <LiveProjectButton label={t({ en: 'All on LinkedIn', de: 'Alle auf LinkedIn' })} href={recommendationsUrl} icon={Linkedin} />
      </FadeIn>
    </section>
  );
}
