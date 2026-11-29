import { PACKAGES, PRICE_TABLE } from '../lib/content';
import type { ServiceId } from '../lib/pricing';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

interface Props {
  onSelect: (id: ServiceId) => void;
}

export default function Packages({ onSelect }: Props) {
  return (
    <Section id="prices" tone="ink" width="wide">
      <SectionHeader
        tone="ink"
        eyebrow="Our cleaning packages"
        title="Flexible options for every need"
        lede="Choose the package that fits your property, business or rental. Every figure below is published up front."
      />

      <div className="mt-20 grid gap-px bg-white/22 lg:grid-cols-3">
        {PACKAGES.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.07} className="h-full">
            <article className="flex h-full flex-col bg-ink px-8 py-10">
              <p className="eyebrow">{p.name}</p>
              {p.subtitle && (
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] opacity-55">
                  {p.subtitle}
                </p>
              )}

              <div className="mt-8 flex items-end gap-3">
                <span className="text-[2.75rem] font-medium leading-none">
                  {p.price}
                </span>
                {p.priceNote && (
                  <span className="pb-1.5 text-xs font-medium uppercase leading-tight tracking-[0.12em]">
                    {p.priceNote.split(', ').map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                )}
              </div>

              <p className="body-copy mt-7 text-[0.9375rem]">{p.summary}</p>

              <p className="mt-9 text-xs font-medium uppercase tracking-[0.16em]">
                {p.includesLabel}
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-3.5">
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-white" />
                    <span className="body-copy text-[0.9375rem] leading-relaxed">
                      {inc}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 border-t border-white/22 pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em]">
                  Best for
                </p>
                <p className="body-copy mt-2.5 text-[0.875rem]">{p.bestFor}</p>
                {p.footnote && (
                  <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em]">
                    {p.footnote}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelect(p.service)}
                className={`mt-8 w-full ${p.featured ? 'btn btn-on-ink' : 'btn btn-ghost-ink'}`}
              >
                Get this quote
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Starting prices */}
      <Reveal className="mt-24 text-center">
        <p className="eyebrow">Starting prices</p>
        <h3 className="mt-5 text-[1.5rem] sm:text-[1.875rem]">
          What it costs, up front
        </h3>
      </Reveal>

      <div className="mt-14 grid gap-px bg-white/22 sm:grid-cols-2 lg:grid-cols-4">
        {PRICE_TABLE.map((g, i) => (
          <Reveal key={g.heading} delay={i * 0.06} className="h-full">
            <div className="flex h-full flex-col bg-ink px-7 py-9">
              <h4 className="text-xs font-medium uppercase tracking-[0.16em]">
                {g.heading}
              </h4>

              {g.headline ? (
                <div className="mt-8">
                  <p className="text-[2rem] font-medium leading-none">
                    {g.headline.value}
                  </p>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em]">
                    {g.headline.unit}
                  </p>
                </div>
              ) : (
                <dl className="mt-7 flex-1">
                  {g.rows.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-baseline justify-between gap-3 border-b border-white/22 py-3 last:border-0"
                    >
                      <dt className="body-copy text-[0.875rem]">{r.label}</dt>
                      <dd className="shrink-0 text-[0.875rem] font-medium">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {g.note && (
                <p className="body-copy mt-auto pt-6 text-[0.8125rem]">{g.note}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.08}>
        <p className="body-copy mt-10 text-center text-[0.875rem]">
          Prices are a guide based on a standard property in average condition.
          We confirm the final figure before any work begins.
        </p>
      </Reveal>
    </Section>
  );
}
