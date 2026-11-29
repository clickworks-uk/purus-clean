import { SERVICES } from '../lib/pricing';
import type { ServiceId } from '../lib/pricing';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

const SHORT: Record<ServiceId, string> = {
  regular: 'Routine upkeep that keeps a home fresh.',
  deep: 'An intensive reset, top to bottom.',
  tenancy: 'Inventory-standard moving-out cleans.',
  carpet: 'Extraction cleaning for carpets and sofas.',
  commercial: 'Offices and retail, cleaned around your hours.',
};

interface Props {
  onSelect: (id: ServiceId) => void;
}

export default function ServicesOverview({ onSelect }: Props) {
  return (
    <Section id="services" width="wide" raised>
      <SectionHeader
        eyebrow="Complete care"
        title="Every service, one standard"
        lede="Homes, workplaces and rental changeovers — handled by insured, DBS-checked teams across Birmingham, Solihull, Wolverhampton and the wider Midlands."
      />

      <div className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-5">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.07}>
            <button
              type="button"
              onClick={() => onSelect(s.id)}
              className="group block w-full text-left"
            >
              <h3 className="text-xl font-light text-fg-pure transition-colors duration-300 group-hover:text-accent">
                {s.short}
              </h3>
              <p className="mt-3.5 text-[0.875rem] font-light leading-relaxed text-muted">
                {SHORT[s.id]}
              </p>
              <p className="mt-5 text-[0.6875rem] uppercase tracking-[0.2em] text-accent/80">
                {s.fromLabel}
              </p>
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.12} className="mt-20 text-center">
        <a href="#prices" className="btn-ghost">
          View All Prices
          <span aria-hidden>→</span>
        </a>
      </Reveal>
    </Section>
  );
}
