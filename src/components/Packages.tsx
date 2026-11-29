import { PACKAGES, PRICE_TABLE } from '../lib/content';
import type { ServiceId } from '../lib/pricing';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

interface Props {
  onSelect: (id: ServiceId) => void;
}

export default function Packages({ onSelect }: Props) {
  return (
    <Section id="prices" width="wide">
      <SectionHeader
        eyebrow="Our cleaning packages"
        title="Flexible options for every need"
        lede="Choose the package that fits your property, business or rental. Every figure below is published up front."
      />

      <div className="mt-14 grid gap-px bg-line lg:grid-cols-3">
        {PACKAGES.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.07} className="h-full">
            <article className="flex h-full flex-col bg-ink px-7 py-9">
              <p className="eyebrow">{p.name}</p>
              {p.subtitle && (
                <p className="mt-2 text-[0.6875rem] uppercase tracking-[0.18em] text-muted">
                  {p.subtitle}
                </p>
              )}

              <div className="mt-8 flex items-end gap-3">
                <span className="text-[2.75rem] font-extralight leading-none">
                  {p.price}
                </span>
                {p.priceNote && (
                  <span className="pb-1.5 text-[0.625rem] uppercase leading-tight tracking-[0.14em] text-muted">
                    {p.priceNote.split(', ').map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                )}
              </div>

              <p className="mt-6 text-[0.9375rem] font-light leading-relaxed text-muted">{p.summary}</p>

              <p className="mt-8 text-[0.625rem] uppercase tracking-[0.2em] text-accent">
                {p.includesLabel}
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-3.5">
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                    <span className="text-[0.9375rem] font-light leading-relaxed text-fg/80">
                      {inc}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-5">
                <p className="text-[0.625rem] uppercase tracking-[0.2em] text-muted">
                  Best for
                </p>
                <p className="mt-2 text-[0.875rem] font-light text-muted">{p.bestFor}</p>
                {p.footnote && (
                  <p className="mt-3 text-[0.625rem] uppercase tracking-[0.18em] text-accent">
                    {p.footnote}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelect(p.service)}
                className={`mt-7 w-full ${p.featured ? 'btn' : 'btn-ghost'}`}
              >
                Get this quote
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Starting prices */}
      <Reveal className="mt-20 text-center">
        <p className="eyebrow">Starting prices</p>
        <h3 className="mt-5 text-[1.5rem] sm:text-[1.875rem]">
          What it costs, up front
        </h3>
      </Reveal>

      <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {PRICE_TABLE.map((g, i) => (
          <Reveal key={g.heading} delay={i * 0.06} className="h-full">
            <div className="flex h-full flex-col bg-ink px-6 py-8">
              <h4 className="text-[0.6875rem] uppercase tracking-[0.2em] text-accent">
                {g.heading}
              </h4>

              {g.headline ? (
                <div className="mt-8">
                  <p className="text-[2rem] font-extralight leading-none">
                    {g.headline.value}
                  </p>
                  <p className="mt-3 text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                    {g.headline.unit}
                  </p>
                </div>
              ) : (
                <dl className="mt-7 flex-1">
                  {g.rows.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 last:border-0"
                    >
                      <dt className="text-[0.875rem] font-light text-muted">{r.label}</dt>
                      <dd className="shrink-0 text-[0.875rem] font-light">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {g.note && (
                <p className="mt-auto pt-5 text-[0.75rem] font-light text-muted">{g.note}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.08}>
        <p className="mt-8 text-center text-[0.8125rem] font-light text-muted">
          Prices are a guide based on a standard property in average condition.
          We confirm the final figure before any work begins.
        </p>
      </Reveal>
    </Section>
  );
}
