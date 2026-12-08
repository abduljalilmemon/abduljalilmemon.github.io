import { Check, Copy, Download, Github, Linkedin, TerminalSquare } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import { flags } from '../data/incidents';
import { useFlags } from '../lib/flags';
import { LangToggle, useHref, useT } from '../i18n';

// The address is assembled at runtime so it never appears as one string in the HTML.
const parts = ['abduljaleelmemon3', '@', 'gmail.com'];

const ghost =
  'inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:h-14 sm:w-14';

const socials = [
  { label: 'GitHub', href: 'https://github.com/abduljalilmemon', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdul-jalil-memon', icon: Linkedin },
];

export default function ContactSection() {
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const found = useFlags();
  const t = useT();
  const href = useHref();

  useEffect(() => {
    setEmail(parts.join(''));
    return () => clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    const value = parts.join('');
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const t = document.createElement('textarea');
      t.value = value;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section id="contact" className="flex min-h-[80vh] flex-col items-center justify-center px-5 py-24 text-center">
      <FadeIn y={40}>
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 14vw, 200px)' }}>
          {t({ en: "Let's talk", de: 'Kontakt' })}
        </h2>
      </FadeIn>
      <FadeIn delay={0.1} y={20}>
        <p className="mt-6 max-w-xl font-light text-[#D7E2EA] sm:text-lg">
          {t({
            en: 'Open to working student and internship roles now, and full-time from 2028, in Cottbus, Berlin, Dresden, remote or anywhere in Germany.',
            de: 'Offen für Werkstudenten- und Praktikumsstellen ab sofort und für Vollzeitstellen ab 2028, in Cottbus, Berlin, Dresden, remote oder überall in Deutschland.',
          })}
        </p>
      </FadeIn>

      <FadeIn delay={0.2} y={20} className="mt-10 flex items-center gap-3">
        <ContactButton label={t({ en: 'Email me', de: 'E-Mail schreiben' })} href={email ? `mailto:${email}` : '#contact'} />
        <button
          type="button"
          onClick={copy}
          className="relative inline-flex h-11 items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA]/60 px-4 text-xs uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
          aria-label={copied ? t({ en: 'Email address copied', de: 'E-Mail-Adresse kopiert' }) : t({ en: 'Copy email address', de: 'E-Mail-Adresse kopieren' })}
        >
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? <span>{t({ en: 'Copied', de: 'Kopiert' })}</span> : null}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? t({ en: 'Copied', de: 'Kopiert' }) : ''}
        </span>
      </FadeIn>

      <FadeIn delay={0.3} y={20} className="mt-8 flex items-center gap-4">
        {socials.map(s => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={ghost} aria-label={s.label} title={s.label}>
            <s.icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </a>
        ))}
        <a
          href="/cv.pdf"
          download="Abdul-Jalil-Memon-CV.pdf"
          className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:h-14 sm:px-6 sm:text-sm"
        >
          <Download className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          {t({ en: 'Download CV', de: 'Lebenslauf (EN)' })}
        </a>
      </FadeIn>

      <div className="mt-24 flex flex-col items-center gap-3 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('jalil:term-open'))}
          className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 px-3 py-1.5 font-mono normal-case tracking-normal text-[#D7E2EA]/60 transition-colors hover:border-[#D7E2EA]/50 hover:text-[#D7E2EA]"
          title="Open the terminal (Ctrl/⌘ K or `)"
        >
          <TerminalSquare className="h-3.5 w-3.5" aria-hidden="true" />
          {t({ en: 'open terminal', de: 'Terminal öffnen' })}
          <span className={found.length === flags.length ? 'text-[#4ADE80]' : ''}>
            <span aria-hidden="true">⚑ {found.length}/{flags.length}</span>
            <span className="sr-only">{t({ en: `, ${found.length} of ${flags.length} hidden flags found`, de: `, ${found.length} von ${flags.length} versteckten Flags gefunden` })}</span>
          </span>
        </button>
        <LangToggle />
        <p>
          © {new Date().getFullYear()} Abdul Jalil Memon · {t({ en: 'Built with React and Claude Code', de: 'Gebaut mit React und Claude Code' })}
        </p>
        <a href={href('/privacy/')} className="underline-offset-4 transition-colors hover:text-[#D7E2EA] hover:underline">
          {t({ en: 'Privacy', de: 'Datenschutz' })}
        </a>
      </div>
    </section>
  );
}
