import type { LucideIcon } from 'lucide-react';

type Props = {
  label: string;
  href?: string;
  icon?: LucideIcon;
  disabled?: boolean;
  newTab?: boolean;
  className?: string;
};

const cls =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest ' +
  'px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 whitespace-nowrap';

export default function LiveProjectButton({ label, href, icon: Icon, disabled, newTab = true, className = '' }: Props) {
  const content = (
    <>
      {Icon ? <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" /> : null}
      {label}
    </>
  );
  if (disabled || !href) {
    return (
      <span className={`${cls} opacity-50 cursor-not-allowed ${className}`} aria-disabled="true">
        {content}
      </span>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`${cls} hover:bg-[#D7E2EA]/10 ${className}`}
      {...(newTab || external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  );
}
