import { PROCESS_STEPS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function Process() {
  return (
    <Section id="process" width="wide">
      <SectionHeader
        eyebrow="How it works"
        title="Four steps from enquiry to spotless"
        lede="No site visit before you get a price, and no contract you cannot leave."
      />

      <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {PROCESS_STEPS.map((s, i) => (
          <Reveal key={s.step} delay={i * 0.08}>
            <div className="border-t border-line pt-7">
              <p className="text-[0.6875rem] uppercase tracking-[0.24em] text-accent">
                {s.step}
              </p>
              <h3 className="mt-5 text-xl font-light text-fg-pure">{s.title}</h3>
              <p className="mt-3.5 text-[0.875rem] font-light leading-relaxed text-muted">
                {s.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
