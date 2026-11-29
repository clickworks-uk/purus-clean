import { PROCESS_STEPS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function Process() {
  return (
    <Section id="process" tone="paper" width="wide">
      <SectionHeader
        tone="paper"
        eyebrow="How it works"
        title="Four steps from enquiry to spotless"
        lede="You get a price before anyone visits, and there is no contract to leave."
      />

      <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {PROCESS_STEPS.map((s, i) => (
          <Reveal key={s.step} delay={i * 0.07}>
            <div className="border-t border-black/16 pt-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em]">
                {s.step}
              </p>
              <h3 className="mt-6 text-lg">{s.title}</h3>
              <p className="body-copy mt-3 text-[0.9375rem]">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
