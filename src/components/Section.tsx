import type { ReactNode } from 'react';
import Reveal from './Reveal';

export type Tone = 'ink' | 'paper';

/**
 * Tone-aware class fragments. The brand builds hierarchy by alternating
 * solid black and solid white areas, so every section declares which it is
 * and its contents take their colours from here.
 */
export const t = (tone: Tone) => ({
  surface: tone === 'ink' ? 'bg-ink text-paper' : 'bg-paper text-ink',
  text: tone === 'ink' ? 'text-paper' : 'text-ink',
  rule: tone === 'ink' ? 'border-white/22' : 'border-black/16',
  ruleBg: tone === 'ink' ? 'bg-white/22' : 'bg-black/16',
  btn: tone === 'ink' ? 'btn btn-on-ink' : 'btn btn-on-paper',
  btnGhost: tone === 'ink' ? 'btn btn-ghost-ink' : 'btn btn-ghost-paper',
});

interface HeaderProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'center' | 'left';
  tone: Tone;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = 'center',
  tone,
  className = '',
}: HeaderProps) {
  const centred = align === 'center';
  return (
    <Reveal className={`${centred ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-6 text-[1.875rem] sm:text-[2.375rem] lg:text-[2.75rem]">
        {title}
      </h2>
      {lede && (
        <p
          className={`body-copy mt-6 text-[0.9375rem] sm:text-base ${
            centred ? 'mx-auto max-w-2xl' : ''
          }`}
        >
          {lede}
        </p>
      )}
      <span aria-hidden className={`mt-8 block h-px w-14 ${t(tone).ruleBg} ${centred ? 'mx-auto' : ''}`} />
    </Reveal>
  );
}

interface SectionProps {
  id?: string;
  children: ReactNode;
  tone: Tone;
  className?: string;
  width?: 'default' | 'narrow' | 'wide';
}

export function Section({
  id,
  children,
  tone,
  className = '',
  width = 'default',
}: SectionProps) {
  const max =
    width === 'narrow' ? 'max-w-4xl' : width === 'wide' ? 'max-w-[1400px]' : 'max-w-6xl';
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-24 lg:py-32 ${t(tone).surface} ${className}`}
    >
      <div className={`mx-auto w-full ${max} px-6 sm:px-10`}>{children}</div>
    </section>
  );
}
