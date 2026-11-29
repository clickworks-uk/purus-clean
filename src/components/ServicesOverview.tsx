import { SERVICES } from '../lib/pricing';
import type { ServiceId } from '../lib/pricing';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

const SHORT: Record<ServiceId, string> = {
  regular: 'Routine upkeep that keeps a home fresh and tidy.',
  deep: 'An intensive clean, top to bottom.',
  tenancy: 'Inventory-standard cleans for moving out.',
  carpet: 'Extraction cleaning for carpets and upholstery.',
  commercial: 'Offices and retail, cleaned around your hours.',
};

interface Props {
  onSelect: (id: ServiceId) => void;
}

export default function ServicesOverview({ onSelect }: Props) {
  return (
    <Section id="services" tone="paper" width="wide">
      <SectionHeader
        tone="paper"
        eyebrow="What we do"
        title="Five services, one standard"
        lede="Homes, workplaces and rental changeovers, handled by insured, DBS-checked teams across the West Midlands."
      />

      <div className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-5">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <button
              type="button"
              onClick={() => onSelect(s.id)}
              className="group block w-full border-t border-black/16 pt-7 text-left"
            >
              <h3 className="text-lg transition-opacity duration-300 group-hover:opacity-55">
                {s.short}
              </h3>
              <p className="body-copy mt-3 text-[0.9375rem]">{SHORT[s.id]}</p>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em]">
                {s.fromLabel}
              </p>
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-20 text-center">
        <a href="#prices" className="btn btn-on-paper">
          See all prices
        </a>
      </Reveal>
    </Section>
  );
}
