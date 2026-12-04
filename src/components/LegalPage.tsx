import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LEGAL } from '../lib/content';
import Reveal from './Reveal';

/* Shared typography for the policy pages. */
export const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mt-14 text-[1.375rem] font-light text-fg-pure sm:text-[1.625rem]">
    {children}
  </h2>
);

export const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-5 text-[0.9375rem] font-light leading-relaxed text-muted">
    {children}
  </p>
);

export const UL = ({ children }: { children: ReactNode }) => (
  <ul className="mt-5 space-y-3">{children}</ul>
);

export const LI = ({ children }: { children: ReactNode }) => (
  <li className="flex items-start gap-3.5 text-[0.9375rem] font-light leading-relaxed text-muted">
    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
    <span>{children}</span>
  </li>
);

const linkClass =
  'text-accent underline underline-offset-2 transition-opacity hover:opacity-70';

export const A = ({ href, children }: { href: string; children: ReactNode }) => {
  // Internal paths go through the router so they do not reload the page.
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className={linkClass}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
};

interface Props {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}

export default function LegalPage({ eyebrow, title, intro, children }: Props) {
  return (
    <>
      <section className="bg-ink px-6 pb-12 pt-36 sm:px-10 lg:pt-44">
        <Reveal className="mx-auto w-full max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 text-[2rem] leading-[1.12] sm:text-[2.75rem]">{title}</h1>
          <p className="mt-6 text-[0.9375rem] font-light leading-relaxed text-fg/85">
            {intro}
          </p>
          <p className="mt-6 text-[0.75rem] uppercase tracking-[0.18em] text-muted">
            Last updated {LEGAL.lastUpdated}
          </p>
          <span aria-hidden className="mt-10 block h-px w-full bg-line" />
        </Reveal>
      </section>

      <section className="bg-ink px-6 pb-24 sm:px-10 lg:pb-32">
        <div className="mx-auto w-full max-w-3xl">{children}</div>
      </section>
    </>
  );
}
