import { Check, ArrowRight } from 'lucide-react';
import { PACKAGES, PRICE_TABLE } from '../lib/content';
import type { ServiceId } from '../lib/pricing';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

interface Props {
  onSelect: (id: ServiceId) => void;
}

export default function Packages({ onSelect }: Props) {
  return (
    <Section id="prices" width="wide" className="bg-white">
      <SectionHeader
        eyebrow="Our cleaning packages"
        title="Flexible options for every need"
        lede="Choose the package that fits your property, business or rental. Every price below is what we publish — no quote-on-request games."
      />

      {/* ---------- Tiers ---------- */}
      <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
        {PACKAGES.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.08}>
            <article
              className={`relative flex h-full flex-col rounded-3xl border p-7 transition-all duration-300 sm:p-8 ${
                p.featured
                  ? 'border-accent/30 bg-accent-soft shadow-xl shadow-accent/10 lg:-translate-y-3'
                  : 'border-line bg-canvas hover:-translate-y-1 hover:shadow-lg'
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 font-display text-[0.625rem] font-bold uppercase tracking-[0.14em] text-white shadow-md">
                  Most popular
                </span>
              )}

              <div className="flex items-baseline gap-2">
                <span className="font-display text-xs font-bold text-subtle">{p.n}</span>
                <h3 className="font-display text-xl font-extrabold text-ink">{p.name}</h3>
              </div>
              {p.subtitle && (
                <p className="mt-1 font-display text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-accent-dark">
                  {p.subtitle}
                </p>
              )}

              <div className="mt-5 flex items-end gap-2">
                <span className="font-display text-[2.75rem] font-extrabold leading-none text-ink">
                  {p.price}
                </span>
                {p.priceNote && (
                  <span className="pb-1 text-[0.8125rem] font-medium leading-tight text-muted">
                    {p.priceNote}
                  </span>
                )}
              </div>

              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
                {p.summary}
              </p>

              <p className="eyebrow mt-7 text-accent-dark">{p.includesLabel}</p>
              <ul className="mt-3.5 flex-1 space-y-2.5">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={3}
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-7 rounded-2xl p-4 ${
                  p.featured ? 'bg-white' : 'bg-white'
                } border border-line`}
              >
                <p className="eyebrow text-subtle">Best for</p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
                  {p.bestFor}
                </p>
              </div>

              {p.footnote && (
                <p className="mt-3 text-center text-[0.75rem] font-semibold uppercase tracking-wider text-subtle">
                  {p.footnote}
                </p>
              )}

              <button
                type="button"
                onClick={() => onSelect(p.service)}
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${
                  p.featured
                    ? 'bg-accent text-white shadow-lg shadow-accent/25 hover:bg-accent-dark'
                    : 'bg-ink text-white hover:bg-accent'
                }`}
              >
                Get this quote
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      {/* ---------- Starting prices table ---------- */}
      <Reveal className="mt-16">
        <div className="rounded-3xl border border-line bg-canvas p-7 sm:p-9">
          <div className="text-center">
            <p className="eyebrow text-accent">Starting prices</p>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-ink">
              What it costs, up front
            </h3>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICE_TABLE.map((group) => (
              <div
                key={group.heading}
                className="flex flex-col rounded-2xl border border-line bg-white p-5"
              >
                <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.1em] text-accent-dark">
                  {group.heading}
                </h4>
                <dl className="mt-4 flex-1 space-y-2.5">
                  {group.rows.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-baseline justify-between gap-3 border-b border-dashed border-line pb-2.5 last:border-0 last:pb-0"
                    >
                      <dt className="text-[0.8125rem] text-muted">{r.label}</dt>
                      <dd className="shrink-0 font-display text-[0.9375rem] font-extrabold text-ink">
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                {group.note && (
                  <p className="mt-4 text-xs leading-relaxed text-subtle">{group.note}</p>
                )}
              </div>
            ))}
          </div>

          <p className="mt-7 text-center text-[0.8125rem] text-subtle">
            Prices are a guide based on a standard property in average condition.
            We confirm the final figure before any work begins.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
