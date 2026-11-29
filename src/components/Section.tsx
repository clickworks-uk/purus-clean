import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface HeaderProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = 'center',
  className = '',
}: HeaderProps) {
  const centred = align === 'center';
  return (
    <Reveal className={`${centred ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 text-[1.875rem] sm:text-[2.375rem] lg:text-[2.75rem]">
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-5 text-[0.9375rem] font-light leading-relaxed text-muted ${
            centred ? 'mx-auto max-w-xl' : ''
          }`}
        >
          {lede}
        </p>
      )}
    </Reveal>
  );
}

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  width?: 'default' | 'narrow' | 'wide';
  raised?: boolean;
}

export function Section({
  id,
  children,
  className = '',
  width = 'default',
  raised = false,
}: SectionProps) {
  const max =
    width === 'narrow' ? 'max-w-4xl' : width === 'wide' ? 'max-w-[1400px]' : 'max-w-6xl';
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-20 lg:py-28 ${
        raised ? 'border-y border-white/8 bg-white/[0.03]' : 'bg-ink'
      } ${className}`}
    >
      <div className={`mx-auto w-full ${max} px-6 sm:px-10`}>{children}</div>
    </section>
  );
}
