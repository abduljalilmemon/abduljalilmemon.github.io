import type { MouseEventHandler, ReactNode } from 'react';

type Props = {
  label?: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  className?: string;
  ariaLabel?: string;
};

const style = {
  background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
  boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
};

// `contact-btn` is required: the living portrait shows heart eyes while one is hovered.
const cls =
  'outline outline-2 outline-white -outline-offset-[3px] focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-[3px] ' +
  'contact-btn inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest ' +
  'px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-200 hover:scale-[1.03]';

export default function ContactButton({ label = 'Contact Me', href, onClick, className = '', ariaLabel }: Props) {
  if (href) {
    return (
      <a href={href} onClick={onClick} className={`${cls} ${className}`} style={style} aria-label={ariaLabel}>
        {label}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`${cls} ${className}`} style={style} aria-label={ariaLabel}>
      {label}
    </button>
  );
}
