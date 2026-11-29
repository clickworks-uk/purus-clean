import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface HeaderProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}

/**
 * Eyebrow + headline + lede block. Mirrors the rhythm of the reference
 * site: a small letterspaced label above a large, tight headline.
 */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = 'center',
  className = '',
}: HeaderProps) {
  const centred = align === 'center';
  return (
    <Reveal
      className={`${centred ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}
    >
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
        {title}
      </h2>
      {lede && (
        <p className={`mt-5 text-base leading-relaxed text-muted sm:text-lg ${centred ? 'mx-auto max-w-2xl' : ''}`}>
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
  /** Narrower container for reading-heavy sections. */
  width?: 'default' | 'narrow' | 'wide';
}

export function Section({ id, children, className = '', width = 'default' }: SectionProps) {
  const max =
    width === 'narrow' ? 'max-w-4xl' : width === 'wide' ? 'max-w-7xl' : 'max-w-6xl';
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className={`mx-auto w-full ${max} px-5 sm:px-8`}>{children}</div>
    </section>
  );
}
