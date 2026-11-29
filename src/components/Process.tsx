import { PROCESS_STEPS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function Process() {
  return (
    <Section id="process" width="wide">
      <SectionHeader eyebrow="How it works" title="Four steps to spotless" />

      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {PROCESS_STEPS.map((s, i) => (
          <Reveal key={s.step} delay={i * 0.07}>
            <div className="border-t border-line pt-6">
              <p className="text-[0.6875rem] uppercase tracking-[0.24em] text-accent">
                {s.step}
              </p>
              <h3 className="mt-4 text-lg font-light">{s.title}</h3>
              <p className="mt-2.5 text-[0.875rem] font-light leading-relaxed text-muted">
                {s.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
