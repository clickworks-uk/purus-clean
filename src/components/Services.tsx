import { Building2, Home, KeyRound, Sofa, Sparkles, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SERVICE_CARDS } from '../lib/content';
import type { ServiceId } from '../lib/pricing';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

const ICONS: Record<string, LucideIcon> = {
  home: Home,
  building: Building2,
  key: KeyRound,
  sofa: Sofa,
  sparkles: Sparkles,
};

interface Props {
  onSelect: (id: ServiceId) => void;
}

export default function Services({ onSelect }: Props) {
  return (
    <Section id="services" width="wide">
      <SectionHeader
        eyebrow="What we do"
        title="Flexible cleaning for every kind of space"
        lede="Five services, one standard of work. Pick the one that fits and we will drop it straight into your quote."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICE_CARDS.map((s, i) => {
          const Icon = ICONS[s.icon] ?? Sparkles;
          // The first card is given double width on large screens for a
          // bento-style rhythm rather than a flat 3x2 grid.
          const wide = i === 0;
          return (
            <Reveal
              key={s.id}
              delay={i * 0.06}
              className={wide ? 'lg:col-span-2' : ''}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-2xl hover:shadow-ink/[0.07]">
                <div className={`relative overflow-hidden ${wide ? 'h-44' : 'h-40'}`}>
                  <img
                    src={s.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 font-display text-[0.625rem] font-bold uppercase tracking-[0.14em] text-ink backdrop-blur">
                    {s.eyebrow}
                  </span>
                  <span className="absolute bottom-4 left-4 grid h-10 w-10 place-items-center rounded-xl bg-accent text-white shadow-lg">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                    {s.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-muted">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-5">
                    <div>
                      <p className="eyebrow text-subtle">Price</p>
                      <p className="mt-1 font-display text-[0.9375rem] font-extrabold text-ink">
                        {s.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelect(s.id)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[0.8125rem] font-semibold text-white transition-colors duration-300 hover:bg-accent"
                    >
                      Quote this
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
