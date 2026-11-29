import { COMPARISONS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function About() {
  return (
    <Section id="about" width="default" raised>
      <SectionHeader
        eyebrow="Why Purus Clean"
        title="Reliable, transparent, eco-friendly"
      />

      <div className="mt-14 border-t border-line">
        <div className="hidden sm:grid sm:grid-cols-[0.8fr_1.1fr_1.1fr]">
          <div className="px-5 py-4" />
          <div className="px-5 py-4">
            <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-accent">
              Purus Clean
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-muted">
              Standard agency
            </p>
          </div>
        </div>

        {COMPARISONS.map((c, i) => (
          <Reveal key={c.point} delay={i * 0.05}>
            <div className="grid border-t border-line sm:grid-cols-[0.8fr_1.1fr_1.1fr]">
              <div className="px-5 pt-5 sm:py-6">
                <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-fg/55">
                  {c.point}
                </p>
              </div>
              <div className="px-5 py-3 sm:py-6">
                <p className="text-[0.9375rem] font-light text-fg/90">{c.purus}</p>
              </div>
              <div className="px-5 pb-5 sm:py-6">
                <p className="text-[0.9375rem] font-light text-muted">{c.others}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
