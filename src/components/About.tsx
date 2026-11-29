import { COMPARISONS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function About() {
  return (
    <Section id="about" width="wide" raised>
      <SectionHeader
        eyebrow="Why Purus Clean"
        title="Reliable, transparent, genuinely eco-friendly"
        lede="Most cleaning complaints come down to three things: the price moved, the cleaner changed, or nobody put it right. We built the business around removing all three."
      />

      <div className="mt-20 grid gap-px bg-line">
        <div className="hidden bg-ink sm:grid sm:grid-cols-[0.9fr_1.1fr_1.1fr]">
          <div className="px-7 py-5" />
          <div className="px-7 py-5">
            <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-accent">
              Purus Clean
            </p>
          </div>
          <div className="px-7 py-5">
            <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-fg/35">
              Standard agency
            </p>
          </div>
        </div>

        {COMPARISONS.map((c, i) => (
          <Reveal key={c.point} delay={i * 0.05}>
            <div className="grid bg-ink sm:grid-cols-[0.9fr_1.1fr_1.1fr]">
              <div className="px-7 pt-6 sm:py-7">
                <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-fg/55">
                  {c.point}
                </p>
              </div>
              <div className="px-7 py-5 sm:py-7">
                <p className="flex items-start gap-3 text-[0.875rem] font-light leading-relaxed text-fg/80">
                  <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                  {c.purus}
                </p>
              </div>
              <div className="px-7 pb-6 sm:py-7">
                <p className="flex items-start gap-3 text-[0.875rem] font-light leading-relaxed text-fg/35">
                  <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-white/20" />
                  {c.others}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
