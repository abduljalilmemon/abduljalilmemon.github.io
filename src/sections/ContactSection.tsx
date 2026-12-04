import { Check, Copy, FileText, Github, Linkedin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';

// The address is assembled at runtime so it never appears as one string in the HTML.
const parts = ['abduljaleelmemon3', '@', 'gmail.com'];

const ghost =
  'inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:h-14 sm:w-14';

const socials = [
  { label: 'GitHub', href: 'https://github.com/abduljalilmemon', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdul-jalil-memon', icon: Linkedin },
  { label: 'CV (PDF)', href: '/cv.pdf', icon: FileText },
];

export default function ContactSection() {
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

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
          Let's talk
        </h2>
      </FadeIn>
      <FadeIn delay={0.1} y={20}>
        <p className="mt-6 max-w-xl font-light text-[#D7E2EA] sm:text-lg">
          Open to working student, internship and full-time roles in Berlin, Cottbus, Dresden or remote.
        </p>
      </FadeIn>

      <FadeIn delay={0.2} y={20} className="mt-10 flex items-center gap-3">
        <ContactButton label="Email me" href={email ? `mailto:${email}` : '#contact'} />
        <button
          type="button"
          onClick={copy}
          className="relative inline-flex h-11 items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA]/60 px-4 text-xs uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
          aria-label={copied ? 'Email address copied' : 'Copy email address'}
        >
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? <span>Copied</span> : null}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Copied' : ''}
        </span>
      </FadeIn>

      <FadeIn delay={0.3} y={20} className="mt-8 flex gap-4">
        {socials.map(s => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={ghost} aria-label={s.label} title={s.label}>
            <s.icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </a>
        ))}
      </FadeIn>

      <p className="mt-24 text-xs uppercase tracking-widest text-[#D7E2EA]/40">
        © {new Date().getFullYear()} Abdul Jalil Memon · Built with React and Claude Code
      </p>
    </section>
  );
}
