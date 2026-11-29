import { PROCESS_STEPS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function Process() {
  return (
    <Section id="process" width="wide" className="bg-white">
      <SectionHeader
        eyebrow="How it works"
        title="Four steps from enquiry to spotless"
        lede="No site visit before you get a price, and no contract you cannot leave."
      />

      <div className="relative mt-14">
        {/* Connecting rule on large screens */}
        <div
          aria-hidden
          className="absolute left-0 right-0 top-[34px] hidden h-px bg-line lg:block"
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.08}>
              <div className="relative">
                <span className="relative z-10 grid h-[68px] w-[68px] place-items-center rounded-2xl border border-line bg-canvas font-display text-xl font-extrabold text-accent">
                  {s.step}
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
